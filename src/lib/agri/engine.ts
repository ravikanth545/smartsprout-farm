import { CROPS, DISEASES, districtById, type Crop, type Disease, type Irrigation, type L, type Season, type Soil, type WaterLevel, type WaterSource } from "./data";

export interface FarmDetails {
  district: string; acres: number; soil: Soil; season: Season; waterSource: WaterSource;
  water: WaterLevel; irrigation: Irrigation; budget: number;
}
export interface Observation { week: number; heightCm?: number; note?: string; symptoms?: boolean }

const WATER_RANK: Record<WaterLevel, number> = { low: 0, medium: 1, high: 2 };

export interface Recommendation { crop: Crop; score: number; reasons: L[]; cost: number; profit: number }

/** Rule filter (district zone, season, soil, water) then rank — AI-01, AI-04. */
export function recommend(d: FarmDetails): Recommendation[] {
  const dist = districtById(d.district);
  const out: Recommendation[] = [];
  for (const crop of CROPS) {
    if (!crop.seasons.includes(d.season)) continue;
    const reasons: L[] = [];
    let score = 40;
    if (crop.soils.includes(d.soil)) { score += 20; reasons.push({ en: "Suits your soil type", te: "మీ నేలకు అనుకూలం" }); }
    else score -= 15;
    let have = WATER_RANK[d.water] + (d.irrigation === "rainfed" ? -0.5 : 0) + (d.season === "kharif" && (dist?.rainfallMm ?? 800) > 950 ? 0.5 : 0);
    if (d.irrigation === "drip" || d.irrigation === "sprinkler") have += 0.5;
    const need = WATER_RANK[crop.water];
    if (have >= need) { score += 20; reasons.push({ en: "Your water is enough", te: "మీ నీరు సరిపోతుంది" }); }
    else score -= 25 * (need - have);
    if (dist && crop.zones.includes(dist.zone)) { score += 10; reasons.push({ en: `Commonly grown in ${dist.name.en}`, te: `${dist.name.te}లో సాధారణంగా పండిస్తారు` }); }
    const cost = estimateCost(crop, d.acres);
    if (cost <= d.budget) { score += 10; reasons.push({ en: "Fits within your budget", te: "మీ బడ్జెట్‌లో సరిపోతుంది" }); }
    else score -= Math.min(25, ((cost - d.budget) / Math.max(d.budget, 1)) * 30);
    const revenue = crop.yieldQtlPerAcre * crop.priceInrPerQtl * d.acres;
    const profit = revenue - cost;
    score += Math.max(-5, Math.min(10, (profit / Math.max(cost, 1)) * 5));
    out.push({ crop, score: Math.round(Math.max(0, Math.min(100, score))), reasons, cost, profit });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, 3);
}

export interface ResourceLine { item: L; kind: string; qty: number; unit: L; cost: number }
export function resources(crop: Crop, acres: number, irrigation: Irrigation = "flood"): ResourceLine[] {
  const eff = irrigation === "drip" ? 0.6 : irrigation === "sprinkler" ? 0.75 : 1;
  return crop.inputs.map((i) => {
    const qty = i.perAcre * acres * (i.kind === "water" ? eff : 1);
    return { item: i.item, kind: i.kind, qty: Math.round(qty * 10) / 10, unit: i.unit, cost: Math.round(qty * i.rateInr) };
  });
}
export const estimateCost = (crop: Crop, acres: number, irrigation?: Irrigation) =>
  resources(crop, acres, irrigation).reduce((s, r) => s + r.cost, 0);

export function budgetStatus(cost: number, budget: number) {
  const shortfall = Math.max(0, cost - budget);
  return { ok: shortfall === 0, shortfall, remaining: Math.max(0, budget - cost), pct: budget > 0 ? Math.round((cost / budget) * 100) : 100 };
}

/** Seasonal climatology estimate per district & week (used when live weather is unavailable). */
export interface WeekWeather { tempC: number; humidity: number; rainMm: number }
export function seasonalWeather(districtId: string, season: Season, week: number): WeekWeather {
  const d = districtById(districtId);
  const rain = d?.rainfallMm ?? 850;
  const phase = Math.sin((week / 18) * Math.PI);
  if (season === "kharif") return { tempC: 29 - 2 * phase, humidity: Math.round(72 + 14 * phase + (rain - 850) / 40), rainMm: Math.round((rain * 0.7 / 17) * (0.6 + phase)) };
  if (season === "rabi") return { tempC: 24 - 3 * phase, humidity: Math.round(60 + 8 * phase), rainMm: Math.round((rain * 0.12 / 17) * (1.2 - phase)) };
  return { tempC: 33 + 3 * phase, humidity: Math.round(45 + 10 * phase), rainMm: Math.round(rain * 0.05 / 15) };
}

export type RiskLevel = "low" | "medium" | "high";
export interface DiseaseRisk { disease: Disease; level: RiskLevel; score: number }
/** Expert-rule risk (FR-11): stage window × humidity × temperature × rain. */
export function diseaseRisk(crop: Crop, week: number, w: WeekWeather, symptomsSeen = false): DiseaseRisk[] {
  return DISEASES.filter((x) => x.cropId === crop.id).map((disease) => {
    let score = 0;
    const inStage = week >= disease.fromWeek && week <= disease.toWeek;
    if (inStage) score += 35;
    if (w.humidity >= disease.humidityMin) score += 30; else if (w.humidity >= disease.humidityMin - 10) score += 15;
    if (w.tempC >= disease.tempMin && w.tempC <= disease.tempMax) score += 20;
    if (disease.rainSensitive && w.rainMm >= 20) score += 15;
    if (symptomsSeen) score += 15;
    if (!inStage) score = Math.min(score, 45);
    const level: RiskLevel = score >= 70 ? "high" : score >= 45 ? "medium" : "low";
    return { disease, level, score };
  }).sort((a, b) => b.score - a.score);
}

export function stageAt(crop: Crop, week: number) {
  let s = crop.stages[0]!;
  for (const st of crop.stages) if (week >= st.fromWeek) s = st;
  return s;
}
export function weeklyPlan(crop: Crop) {
  return Array.from({ length: crop.weeks }, (_, i) => ({ week: i + 1, stage: stageAt(crop, i + 1) }));
}
export function currentWeek(startDate: string | null | undefined, weeks: number, now = new Date()) {
  if (!startDate) return 1;
  const diff = Math.floor((now.getTime() - new Date(startDate).getTime()) / (7 * 864e5)) + 1;
  return Math.max(1, Math.min(weeks, diff));
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
