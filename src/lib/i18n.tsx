import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { L } from "./agri/data";

export type Lang = "te" | "en";
const DICT = {
  appName: { en: "RAITHU MITRA", te: "రైతు మిత్ర" },
  tagline: { en: "AI farming assistant with a Digital Twin", te: "డిజిటల్ ట్విన్‌తో AI వ్యవసాయ సహాయకుడు" },
  skip: { en: "Skip to content", te: "విషయానికి వెళ్ళండి" },
  home: { en: "Home", te: "హోమ్" }, myFarm: { en: "My Farm", te: "నా పొలం" }, cropAdvice: { en: "Crop Advice", te: "పంట సలహా" },
  resources: { en: "Resources & Budget", te: "వనరులు & బడ్జెట్" }, disease: { en: "Disease Check", te: "తెగులు తనిఖీ" },
  twin: { en: "Digital Twin", te: "డిజిటల్ ట్విన్" }, reports: { en: "Reports", te: "నివేదికలు" }, help: { en: "Help", te: "సహాయం" },
  assistant: { en: "Ask Mitra", te: "మిత్రను అడగండి" }, more: { en: "More", te: "మరిన్ని" },
  signIn: { en: "Sign in", te: "లాగిన్" }, signOut: { en: "Sign out", te: "లాగౌట్" }, signUp: { en: "Create account", te: "ఖాతా తెరవండి" },
  start: { en: "Get started", te: "ప్రారంభించండి" }, listen: { en: "Listen", te: "వినండి" }, back: { en: "Back", te: "వెనక్కి" }, next: { en: "Next", te: "తర్వాత" },
  estimate: { en: "Estimate", te: "అంచనా" },
  notOfficial: { en: "Not an official government website. Estimates are for planning only; consult your local agriculture officer.", te: "ఇది అధికారిక ప్రభుత్వ వెబ్‌సైట్ కాదు. అంచనాలు ప్రణాళిక కోసం మాత్రమే; స్థానిక వ్యవసాయ అధికారిని సంప్రదించండి." },
  stepOf: { en: "Step {a} of {b}", te: "దశ {a} / {b}" },
  district: { en: "District", te: "జిల్లా" }, acres: { en: "Land size (acres)", te: "భూమి (ఎకరాలు)" }, soil: { en: "Soil type", te: "నేల రకం" },
  season: { en: "Season", te: "కాలం" }, waterSource: { en: "Water source", te: "నీటి వనరు" }, water: { en: "Water availability", te: "నీటి లభ్యత" },
  irrigation: { en: "Irrigation method", te: "సాగు నీటి పద్ధతి" }, budget: { en: "Budget (₹)", te: "బడ్జెట్ (₹)" }, farmName: { en: "Farm name", te: "పొలం పేరు" },
  sowing: { en: "Sowing / start date", te: "విత్తిన తేదీ" },
  low: { en: "Low", te: "తక్కువ" }, medium: { en: "Medium", te: "మధ్యస్థం" }, high: { en: "High", te: "ఎక్కువ" },
  week: { en: "Week", te: "వారం" },
} satisfies Record<string, L>;
export type DictKey = keyof typeof DICT;

interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey, vars?: Record<string, string | number>) => string; l: (x: L) => string; scale: number; setScale: (n: number) => void }
const LangCtx = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("te");
  const [scale, setScaleState] = useState(1);
  useEffect(() => {
    const s = localStorage.getItem("rm-lang"); if (s === "en" || s === "te") setLangState(s);
    const z = Number(localStorage.getItem("rm-scale")); if (z >= 0.9 && z <= 1.3) setScaleState(z);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => { document.documentElement.style.fontSize = `${scale * 100}%`; }, [scale]);
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem("rm-lang", l); };
  const setScale = (n: number) => { const v = Math.min(1.3, Math.max(0.9, n)); setScaleState(v); localStorage.setItem("rm-scale", String(v)); };
  const l = (x: L) => x[lang];
  const t = (k: DictKey, vars?: Record<string, string | number>) => {
    let s = DICT[k][lang];
    if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace(`{${a}}`, String(b));
    return s;
  };
  return <LangCtx.Provider value={{ lang, setLang, t, l, scale, setScale }}>{children}</LangCtx.Provider>;
}
export function useLang() {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useLang outside LangProvider");
  return c;
}
/** Text-to-speech for the "Listen" buttons. */
export function speak(text: string, lang: Lang) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "te" ? "te-IN" : "en-IN";
  window.speechSynthesis.speak(u);
  return true;
}
