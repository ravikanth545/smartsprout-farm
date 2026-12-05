import { describe, expect, it } from "vitest";
import { cropById } from "@/lib/agri/data";
import { budgetStatus, diseaseRisk, estimateCost, recommend, resources, type FarmDetails } from "@/lib/agri/engine";
import { simulateTwin } from "@/lib/agri/twin";

const farm: FarmDetails = { district: "anantapur", acres: 2, soil: "red", season: "kharif", waterSource: "rain", water: "low", irrigation: "rainfed", budget: 40000 };

describe("crop recommendation", () => {
  it("returns at most three crops, all valid for the season", () => {
    const r = recommend(farm);
    expect(r.length).toBeLessThanOrEqual(3);
    r.forEach((x) => expect(x.crop.seasons).toContain("kharif"));
  });
  it("does not put a high-water crop first for a dry rainfed farm", () => {
    expect(recommend(farm)[0]?.crop.water).not.toBe("high");
  });
  it("only rabi crops for rabi", () => {
    recommend({ ...farm, season: "rabi" }).forEach((x) => expect(x.crop.seasons).toContain("rabi"));
  });
});

describe("resources and budget", () => {
  const paddy = cropById("paddy")!;
  it("scales quantities with land size", () => {
    const one = resources(paddy, 1)[0]!.qty, three = resources(paddy, 3)[0]!.qty;
    expect(three).toBeCloseTo(one * 3);
  });
  it("flags a shortfall when cost exceeds budget", () => {
    const cost = estimateCost(paddy, 2);
    expect(budgetStatus(cost, cost - 5000)).toMatchObject({ ok: false, shortfall: 5000 });
    expect(budgetStatus(cost, cost + 1).ok).toBe(true);
  });
});

describe("disease risk", () => {
  const paddy = cropById("paddy")!;
  it("is high for blast in humid, mild, rainy tillering weeks", () => {
    const r = diseaseRisk(paddy, 8, { tempC: 25, humidity: 92, rainMm: 40 });
    expect(r.find((x) => x.disease.id === "rice_blast")?.level).toBe("high");
  });
  it("is low outside the stage window in dry weather", () => {
    const r = diseaseRisk(paddy, 1, { tempC: 35, humidity: 40, rainMm: 0 });
    r.forEach((x) => expect(x.level).toBe("low"));
  });
});

describe("digital twin", () => {
  it("keeps soil moisture within physical bounds and grows the crop", () => {
    const crop = cropById("maize")!;
    const res = simulateTwin({ crop, soil: "black", irrigation: "flood", weeks: crop.weeks, rainMm: () => 30 });
    expect(res).toHaveLength(crop.weeks);
    res.forEach((w) => w.profile.theta.forEach((t) => { expect(t).toBeGreaterThan(0); expect(t).toBeLessThan(0.5); }));
    expect(res.at(-1)!.heightCm).toBeGreaterThan(res[0]!.heightCm);
  });
  it("uses the farmer's observed height", () => {
    const crop = cropById("maize")!;
    const res = simulateTwin({ crop, soil: "red", irrigation: "drip", weeks: 6, rainMm: () => 10, observations: [{ week: 4, heightCm: 77 }] });
    expect(res[3]!.heightCm).toBe(77);
  });
});
