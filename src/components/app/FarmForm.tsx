import { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { toast } from "sonner";
import { DISTRICTS, IRRIGATIONS, SEASONS, SOILS, WATER_LEVELS, WATER_SOURCES, type L } from "@/lib/agri/data";
import type { FarmDetails } from "@/lib/agri/engine";
import { parseSpeech } from "@/lib/agri/voice";
import { useLang, type DictKey } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Card } from "./Page";

export const DEFAULT_DETAILS: FarmDetails = { district: "guntur", acres: 2, soil: "black", season: "kharif", waterSource: "borewell", water: "medium", irrigation: "furrow", budget: 60000 };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SR = any;

export function FarmForm({ initial, initialName, submitLabel, onSubmit, busy }: { initial: FarmDetails; initialName: string; submitLabel: string; onSubmit: (d: FarmDetails, name: string) => void; busy: boolean }) {
  const { t, l, lang } = useLang();
  const te = lang === "te";
  const [d, setD] = useState<FarmDetails>(initial);
  const [name, setName] = useState(initialName);
  const [listening, setListening] = useState<SR>(null);
  const [heard, setHeard] = useState("");
  const [confirm, setConfirm] = useState(false);
  const set = <K extends keyof FarmDetails>(k: K, v: FarmDetails[K]) => setD((p) => ({ ...p, [k]: v }));

  const startVoice = () => {
    const W = window as unknown as Record<string, SR>;
    const Ctor = W["SpeechRecognition"] ?? W["webkitSpeechRecognition"];
    if (!Ctor) { toast.error(te ? "ఈ బ్రౌజర్‌లో వాయిస్ పనిచేయదు. దయచేసి టైప్ చేయండి." : "Voice input isn't supported in this browser. Please type instead."); return; }
    if (listening) { listening.stop(); return; }
    const r = new Ctor(); r.lang = te ? "te-IN" : "en-IN"; r.interimResults = false;
    r.onresult = (e: SR) => {
      const text = e.results[0][0].transcript as string; setHeard(text);
      const p = parseSpeech(text);
      const n = Object.keys(p).length;
      setD((prev) => ({ ...prev, ...p }));
      if (n) toast.success(te ? `${n} వివరాలు నింపాము — దయచేసి సరిచూడండి` : `Filled ${n} field(s) — please check them`); else toast.message(te ? "అర్థం కాలేదు, మళ్ళీ ప్రయత్నించండి" : "Didn't catch any details, try again");
    };
    r.onend = () => setListening(null);
    r.onerror = () => { setListening(null); toast.error(te ? "వినలేకపోయాము" : "Couldn't hear you"); };
    r.start(); setListening(r);
  };

  const sel = (key: keyof FarmDetails, label: DictKey, opts: { id: string; name: L }[]) => (
    <div className="space-y-1.5">
      <Label>{t(label)}</Label>
      <Select value={String(d[key])} onValueChange={(v) => set(key, v as never)}>
        <SelectTrigger className="h-12 text-base" aria-label={t(label)}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map((o) => <SelectItem key={o.id} value={o.id}>{l(o.name)}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
  const valid = d.acres > 0 && d.acres <= 500 && d.budget >= 0 && name.trim().length > 0;

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (valid) setConfirm(true); }}>
      <Card className="mb-4 flex flex-col gap-3 border-accent/50 bg-accent/10 sm:flex-row sm:items-center">
        <Button type="button" onClick={startVoice} variant={listening ? "destructive" : "default"} className="h-12 shrink-0 gap-2 text-base">
          {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}{listening ? (te ? "ఆపండి" : "Stop") : (te ? "మాట్లాడి నింపండి" : "Fill by speaking")}
        </Button>
        <p className="text-sm text-muted-foreground">{heard ? <>“{heard}”</> : te ? "ఉదా: “గుంటూరు, 3 ఎకరాలు, నల్ల రేగడి, ఖరీఫ్, బోరుబావి, బడ్జెట్ 80000”" : "e.g. “Guntur, 3 acres, black soil, kharif, borewell, budget 80000”"}</p>
      </Card>
      <Card>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5"><Label htmlFor="fname">{t("farmName")}</Label><Input id="fname" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} className="h-12 text-base" /></div>
          {sel("district", "district", DISTRICTS)}
          <div className="space-y-1.5"><Label htmlFor="acres">{t("acres")}</Label><Input id="acres" type="number" step="0.1" min={0.1} max={500} value={d.acres} onChange={(e) => set("acres", Number(e.target.value))} className="h-12 text-base" /></div>
          {sel("soil", "soil", SOILS)}
          {sel("season", "season", SEASONS)}
          {sel("waterSource", "waterSource", WATER_SOURCES)}
          {sel("water", "water", WATER_LEVELS)}
          {sel("irrigation", "irrigation", IRRIGATIONS)}
          <div className="space-y-1.5"><Label htmlFor="budget">{t("budget")}</Label><Input id="budget" type="number" min={0} step={1000} value={d.budget} onChange={(e) => set("budget", Number(e.target.value))} className="h-12 text-base" /></div>
        </div>
        {!valid && <p className="mt-4 text-sm text-destructive">{te ? "దయచేసి సరైన ఎకరాలు (0.1–500) మరియు పేరు ఇవ్వండి." : "Please enter a farm name and land size between 0.1 and 500 acres."}</p>}
        <div className="mt-6 flex justify-end"><Button type="submit" disabled={!valid || busy} className="h-12 px-8 text-base font-semibold">{submitLabel}</Button></div>
      </Card>
      <AlertDialog open={confirm} onOpenChange={setConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{te ? "వివరాలు సరిచూడండి" : "Check your details"}</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-foreground">
                <dt className="text-muted-foreground">{t("district")}</dt><dd>{l(DISTRICTS.find((x) => x.id === d.district)!.name)}</dd>
                <dt className="text-muted-foreground">{t("acres")}</dt><dd>{d.acres}</dd>
                <dt className="text-muted-foreground">{t("soil")}</dt><dd>{l(SOILS.find((x) => x.id === d.soil)!.name)}</dd>
                <dt className="text-muted-foreground">{t("season")}</dt><dd>{l(SEASONS.find((x) => x.id === d.season)!.name)}</dd>
                <dt className="text-muted-foreground">{t("water")}</dt><dd>{l(WATER_LEVELS.find((x) => x.id === d.water)!.name)} · {l(WATER_SOURCES.find((x) => x.id === d.waterSource)!.name)}</dd>
                <dt className="text-muted-foreground">{t("irrigation")}</dt><dd>{l(IRRIGATIONS.find((x) => x.id === d.irrigation)!.name)}</dd>
                <dt className="text-muted-foreground">{t("budget")}</dt><dd>₹{d.budget.toLocaleString("en-IN")}</dd>
              </dl>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{te ? "మార్చండి" : "Edit"}</AlertDialogCancel>
            <AlertDialogAction onClick={() => onSubmit(d, name.trim())}>{te ? "సరైనవి, కొనసాగండి" : "Correct, continue"}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  );
}
