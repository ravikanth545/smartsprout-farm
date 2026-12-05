import { createFileRoute, Link } from "@tanstack/react-router";
import { Sprout, Plus, CloudSun, ArrowRight, Box, Bug, FileText, CheckCircle2, Wallet, Droplets } from "lucide-react";
import { toast } from "sonner";
import { useFarms, useSaveFarm } from "@/hooks/use-farms";
import { useLang } from "@/lib/i18n";
import { cropById, districtById } from "@/lib/agri/data";
import { currentWeek, stageAt, seasonalWeather, diseaseRisk, estimateCost, inr } from "@/lib/agri/engine";
import { Page, Card, EstimateTag, RiskBadge } from "@/components/app/Page";
import { Loading } from "@/components/app/States";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "My farming dashboard — RAITHU MITRA" }, { name: "description", content: "Your farms, weekly cultivation work, crop risks and budgets." }, { property: "og:title", content: "My farming dashboard — RAITHU MITRA" }, { property: "og:description", content: "Your farms and this week's work." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Dashboard,
});
function Dashboard() {
  const { lang, l } = useLang(); const te = lang === "te";
  const q = useFarms(); const save = useSaveFarm(); const f = q.data?.[0]; const crop = cropById(f?.crop_id);
  const w = currentWeek(f?.start_date, crop?.weeks ?? 18);
  const weather = f ? seasonalWeather(f.details.district, f.details.season, w) : null;
  const stage = crop ? stageAt(crop, w) : null;
  const risk = crop && weather ? diseaseRisk(crop, w, weather)[0] : null;
  if (q.isLoading) return <Loading />;
  return <Page title={te ? "నమస్కారం, రైతు మిత్ర!" : "Welcome, farmer!"} subtitle={te ? "ఈరోజు మీ పొలం ప్రణాళిక" : "Your farm, your next step"} actions={<Button asChild><Link to="/farms/new"><Plus className="h-4 w-4" />{te ? "కొత్త పొలం" : "Add farm"}</Link></Button>}>
    {!f ? <div className="rounded-lg bg-secondary px-6 py-12 text-center"><Sprout className="mx-auto h-12 w-12 text-primary" /><h2 className="mt-4 text-xl font-semibold">{te ? "మీ మొదటి పొలం జోడించండి" : "Add your first farm"}</h2><p className="mt-2 text-muted-foreground">{te ? "మీ నేల, నీరు, బడ్జెట్‌కు సరైన పంటను కనుగొనండి." : "Find a crop that fits your soil, water and budget."}</p><Button asChild className="mt-6"><Link to="/farms/new">{te ? "పొలం వివరాలు" : "Enter farm details"}<ArrowRight className="h-4 w-4" /></Link></Button></div> : <>
      <div className="mb-6 flex items-center gap-2 rounded-lg border border-accent/50 bg-accent/10 p-3 text-sm"><CloudSun className="h-5 w-5 shrink-0 text-soil" />{te ? "వాతావరణం కాలానుగుణ నమూనా మాత్రమే — ప్రత్యక్ష అంచనా కాదు." : "Weather shown is a seasonal sample, not a live forecast."}</div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><div className="flex items-center justify-between"><h2 className="font-semibold">{l(districtById(f.details.district)?.name ?? { en: "Weather", te: "వాతావరణం" })}</h2><CloudSun className="h-7 w-7 text-warning" /></div><div className="mt-4 flex items-baseline gap-2"><span className="text-4xl font-bold">{Math.round(weather?.tempC ?? 28)}°</span><EstimateTag /></div><div className="mt-3 flex gap-4 text-sm text-muted-foreground"><span><Droplets className="mr-1 inline h-4 w-4" />{weather?.rainMm} mm/{te ? "వారం" : "week"}</span><span>{weather?.humidity}% {te ? "తేమ" : "humidity"}</span></div></Card>
        <Card className="md:col-span-2"><div className="flex items-center justify-between"><h2 className="font-semibold">{te ? "ఈ వారం పని" : "This week's task"}</h2><span className="text-sm text-muted-foreground">{te ? "వారం" : "Week"} {w}</span></div><p className="mt-3 text-lg">{stage ? l(stage.work) : te ? "ముందుగా మీ పొలానికి పంట ఎంచుకోండి." : "Choose a crop for your farm to start your weekly plan."}</p>{crop ? <Button disabled={save.isPending || f.done_weeks.includes(w)} onClick={() => save.mutate({ id: f.id, patch: { done_weeks: [...f.done_weeks, w] } }, { onSuccess: () => toast.success(te ? "పని పూర్తయింది" : "Task completed") })} className="mt-4"><CheckCircle2 className="h-4 w-4" />{f.done_weeks.includes(w) ? (te ? "పూర్తయింది" : "Completed") : (te ? "పూర్తయినట్లు గుర్తించండి" : "Mark as done")}</Button> : <Button asChild className="mt-4"><Link to="/farms/$farmId/crops" params={{ farmId: f.id }}>{te ? "పంట ఎంచుకోండి" : "Choose a crop"}</Link></Button>}</Card>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3"><Card><Sprout className="h-5 w-5 text-primary" /><p className="mt-2 text-sm text-muted-foreground">{f.name} · {f.details.acres} {te ? "ఎకరాలు" : "acres"}</p><h3 className="mt-1 text-xl font-bold">{crop ? l(crop.name) : te ? "పంట ఎంచుకోలేదు" : "No crop selected"}</h3>{crop && <><div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full bg-success" style={{ width: `${Math.round(w / crop.weeks * 100)}%` }} /></div><p className="mt-1 text-xs text-muted-foreground">{te ? "వారం" : "Week"} {w} / {crop.weeks} · {stage && l(stage.name)}</p></>}</Card><Card><Bug className="h-5 w-5 text-soil" /><p className="my-2 text-sm text-muted-foreground">{te ? "తెగులు ప్రమాదం" : "Disease risk"}</p>{risk ? <><RiskBadge level={risk.level} /><p className="mt-2 text-sm">{l(risk.disease.name)}</p></> : <span>—</span>}</Card><Card><Wallet className="h-5 w-5 text-primary" /><p className="my-2 text-sm text-muted-foreground">{te ? "అంచనా ఖర్చు / బడ్జెట్" : "Estimated cost / budget"}</p><h3 className="text-xl font-bold">{crop ? inr(estimateCost(crop, f.details.acres, f.details.irrigation)) : "—"}</h3><p className="text-sm text-muted-foreground">/ {inr(f.details.budget)}</p></Card></div>
      <h2 className="mb-3 mt-8 text-lg font-semibold">{te ? "మీ పొలం కోసం" : "For your farm"}</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{([{ to: "/farms/$farmId/crops", icon: Sprout, label: te ? "పంట సలహా" : "Crop advice" },{ to: "/farms/$farmId/disease", icon: Bug, label: te ? "తెగులు తనిఖీ" : "Disease check" },{ to: "/farms/$farmId/twin", icon: Box, label: te ? "డిజిటల్ ట్విన్" : "Digital Twin" },{ to: "/farms/$farmId/report", icon: FileText, label: te ? "నివేదిక" : "My report" }] as const).map((x) => <Link key={x.to} to={x.to} params={{ farmId: f.id }} className="flex items-center gap-3 rounded-lg border border-border bg-card p-5 text-sm font-semibold hover:border-primary"><x.icon className="h-6 w-6 text-primary" />{x.label}<ArrowRight className="ml-auto h-4 w-4" /></Link>)}</div>
    </>}
  </Page>;
}
