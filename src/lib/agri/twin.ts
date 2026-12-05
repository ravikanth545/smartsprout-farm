// Farmland Digital Twin physics: 1-D Richards equation (θ-form) with van Genuchten–Mualem soil hydraulics.
// This finite-difference solver is the numerical reference that the PINN is validated against (AI-06..AI-08);
// in this prototype the twin uses the reference solution directly.
import type { Crop, Irrigation, Soil } from "./data";
import type { Observation } from "./engine";

interface VG { thr: number; ths: number; alpha: number; n: number; Ks: number } // Ks cm/day, alpha 1/cm
const SOIL_VG: Record<Soil, VG> = {
  sandy: { thr: 0.045, ths: 0.43, alpha: 0.145, n: 2.68, Ks: 712 },
  loamy: { thr: 0.078, ths: 0.43, alpha: 0.036, n: 1.56, Ks: 25 },
  red: { thr: 0.065, ths: 0.41, alpha: 0.075, n: 1.89, Ks: 106 },
  alluvial: { thr: 0.067, ths: 0.45, alpha: 0.02, n: 1.41, Ks: 11 },
  black: { thr: 0.068, ths: 0.38, alpha: 0.008, n: 1.09, Ks: 4.8 },
  laterite: { thr: 0.1, ths: 0.39, alpha: 0.059, n: 1.48, Ks: 31 },
};

function K(p: VG, th: number) {
  const m = 1 - 1 / p.n;
  const Se = Math.min(1, Math.max(1e-4, (th - p.thr) / (p.ths - p.thr)));
  return p.Ks * Math.sqrt(Se) * (1 - (1 - Se ** (1 / m)) ** m) ** 2;
}
function D(p: VG, th: number) {
  const m = 1 - 1 / p.n;
  const Se = Math.min(0.99, Math.max(1e-3, (th - p.thr) / (p.ths - p.thr)));
  const dhdSe = (1 / (p.alpha * p.n * m * (p.ths - p.thr))) * Se ** (-1 / m - 1) * (Se ** (-1 / m) - 1) ** (1 / p.n - 1);
  return Math.min(500, K(p, th) * dhdSe);
}

export interface MoistureProfile { depthCm: number[]; theta: number[] }
export interface TwinWeek { week: number; profile: MoistureProfile; rootZone: number; stress: number; heightCm: number; drainageMm: number }

/** Simulate week by week. inputMm: rain + irrigation per week; etMm: crop water use per week. */
export function simulateTwin(opts: {
  crop: Crop; soil: Soil; irrigation: Irrigation; weeks: number;
  rainMm: (w: number) => number; observations?: Observation[];
}): TwinWeek[] {
  const p = SOIL_VG[opts.soil];
  const N = 20, dz = 5; // 100 cm column
  const depth = Array.from({ length: N }, (_, i) => i * dz + dz / 2);
  let th = depth.map(() => p.thr + 0.55 * (p.ths - p.thr));
  const fc = p.thr + 0.7 * (p.ths - p.thr), wp = p.thr + 0.15 * (p.ths - p.thr);
  const weeklyNeed = opts.crop.waterMm / opts.crop.weeks;
  const eff = opts.irrigation === "drip" ? 0.9 : opts.irrigation === "sprinkler" ? 0.8 : opts.irrigation === "rainfed" ? 0 : 0.65;
  const out: TwinWeek[] = [];
  let height = 2;
  const obs = new Map((opts.observations ?? []).filter((o) => o.heightCm).map((o) => [o.week, o.heightCm!]));
  for (let w = 1; w <= opts.weeks; w++) {
    const rain = opts.rainMm(w);
    const irr = Math.max(0, weeklyNeed - rain) * eff;
    const topFlux = (rain + irr) / 10 / 7; // cm/day
    const kc = 0.4 + 0.8 * Math.sin(Math.min(1, w / (opts.crop.weeks * 0.6)) * Math.PI / 2);
    const et = (weeklyNeed * kc) / 10 / 7; // cm/day
    const rootN = Math.max(2, Math.min(N, Math.round((opts.crop.rootDepthCm * Math.min(1, w / (opts.crop.weeks * 0.5) + 0.2)) / dz)));
    let drained = 0;
    let t = 0;
    while (t < 7) {
      const Dmax = Math.max(...th.map((x) => D(p, x)), 1e-3);
      const dt = Math.min(0.05, (0.4 * dz * dz) / Dmax, 7 - t);
      const flux = new Array<number>(N + 1).fill(0); // downward positive, at faces
      flux[0] = Math.min(topFlux, p.Ks);
      for (let i = 1; i < N; i++) {
        const a = th[i - 1]!, b = th[i]!;
        const tm = (a + b) / 2;
        flux[i] = -D(p, tm) * (b - a) / dz + K(p, tm);
      }
      flux[N] = K(p, th[N - 1]!); // free drainage
      drained += flux[N]! * dt * 10;
      th = th.map((x, i) => {
        const sink = i < rootN ? (et / (rootN * dz)) * Math.min(1, Math.max(0, (x - wp) / (fc - wp))) : 0;
        const nx = x + dt * ((flux[i]! - flux[i + 1]!) / dz - sink);
        return Math.min(p.ths, Math.max(p.thr, nx));
      });
      t += dt;
    }
    const rz = th.slice(0, rootN);
    const rootZone = rz.reduce((s, x) => s + x, 0) / rz.length;
    const stress = Math.max(0, Math.min(1, 1 - (rootZone - wp) / (fc - wp)));
    // logistic growth with water stress penalty
    const H = opts.crop.maxHeightCm, r = 8 / opts.crop.weeks;
    const target = H / (1 + Math.exp(-r * (w - opts.crop.weeks * 0.45)));
    height = Math.max(height, height + (target - height) * (1 - 0.6 * stress));
    const seen = obs.get(w);
    if (seen !== undefined) height = seen; // data assimilation from farmer observation (FR-17)
    out.push({ week: w, profile: { depthCm: depth, theta: [...th] }, rootZone, stress, heightCm: Math.round(height), drainageMm: Math.round(drained) });
  }
  return out;
}
export const soilLimits = (soil: Soil) => { const p = SOIL_VG[soil]; return { thr: p.thr, ths: p.ths, fc: p.thr + 0.7 * (p.ths - p.thr), wp: p.thr + 0.15 * (p.ths - p.thr) }; };
