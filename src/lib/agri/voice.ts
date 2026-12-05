import { DISTRICTS, IRRIGATIONS, SEASONS, SOILS, WATER_LEVELS, WATER_SOURCES } from "./data";
import type { FarmDetails } from "./engine";

const KEYWORDS: Record<string, [keyof FarmDetails, string][]> = {};
const add = (k: keyof FarmDetails, id: string, words: string[]) => words.forEach((w) => (KEYWORDS[w.toLowerCase()] ??= []).push([k, id]));
DISTRICTS.forEach((d) => add("district", d.id, [d.name.en, d.name.te, d.id.replace("_", " ")]));
add("soil", "black", ["black", "నల్ల", "రేగడి"]); add("soil", "red", ["red", "ఎర్ర"]); add("soil", "alluvial", ["alluvial", "delta", "ఒండ్రు"]);
add("soil", "sandy", ["sandy", "sand", "ఇసుక"]); add("soil", "loamy", ["loam", "loamy", "గరప"]); add("soil", "laterite", ["laterite"]);
add("season", "kharif", ["kharif", "ఖరీఫ్", "వానాకాలం"]); add("season", "rabi", ["rabi", "రబీ", "యాసంగి"]); add("season", "zaid", ["summer", "వేసవి"]);
add("waterSource", "borewell", ["borewell", "bore", "బోరు"]); add("waterSource", "canal", ["canal", "కాలువ"]); add("waterSource", "tank", ["tank", "pond", "చెరువు"]); add("waterSource", "river", ["river", "నది"]);
add("irrigation", "drip", ["drip", "బిందు"]); add("irrigation", "sprinkler", ["sprinkler", "తుంపర"]); add("irrigation", "flood", ["flood", "వరద"]); add("irrigation", "rainfed", ["rainfed", "వర్షాధారం"]);
void SOILS; void SEASONS; void WATER_SOURCES; void WATER_LEVELS; void IRRIGATIONS;

/** Turn a Telugu/English spoken sentence into farm fields (FR-05). Farmer confirms before saving. */
export function parseSpeech(text: string): Partial<FarmDetails> {
  const out: Partial<FarmDetails> = {};
  const low = text.toLowerCase();
  for (const [w, hits] of Object.entries(KEYWORDS)) if (low.includes(w)) for (const [k, id] of hits) (out as Record<string, unknown>)[k] = id;
  const acres = low.match(/(\d+(?:\.\d+)?)\s*(acre|acres|ఎకరా|ఎకరాలు)/);
  if (acres) out.acres = Number(acres[1]);
  const money = low.match(/(?:budget|బడ్జెట్|₹|rs\.?|రూపాయలు)\s*(\d[\d,]*)|(\d[\d,]*)\s*(?:rupees|రూపాయలు)/);
  const m = money?.[1] ?? money?.[2];
  if (m) out.budget = Number(m.replace(/,/g, ""));
  if (/(low|తక్కువ) water|నీరు తక్కువ/.test(low)) out.water = "low";
  else if (/(high|plenty|ఎక్కువ) water|నీరు ఎక్కువ/.test(low)) out.water = "high";
  return out;
}
