import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import { Play, Pause, ArrowLeft, ArrowRight, Plus, Droplets, Sprout } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { useLang } from "@/lib/i18n";
import { seasonalWeather, stageAt } from "@/lib/agri/engine";
import { simulateTwin } from "@/lib/agri/twin";
import { useFarmPage } from "@/components/app/useFarmPage";
import { useSaveFarm } from "@/hooks/use-farms";
import { Page, EstimateTag, NavButtons } from "@/components/app/Page";
import { FarmView } from "@/components/app/FarmView";
import { FarmMissing, Loading, NeedCrop } from "@/components/app/States";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogTitle, DialogHeader } from "@/components/ui/dialog";
import { toast } from "sonner";
export const Route=createFileRoute("/_authenticated/farms/$farmId/twin")({head:()=>({meta:[{title:"Farmland Digital Twin — RAITHU MITRA"},{name:"description",content:"Explore estimated crop development and soil moisture week by week."},{property:"og:title",content:"Farmland Digital Twin — RAITHU MITRA"},{property:"og:description",content:"Explore your farm's estimated growth and moisture."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}]}),component:Twin});
function Twin(){
 const {farmId}=Route.useParams();const {farm,crop,isLoading}=useFarmPage(farmId);const {lang,l,t}=useLang();const te=lang==="te";const [week,setWeek]=useState(1);const [playing,setPlaying]=useState(false);const [view,setView]=useState("growth");const [open,setOpen]=useState(false);const [height,setHeight]=useState(30);const [note,setNote]=useState("");const save=useSaveFarm();
 const model=useMemo(()=>farm&&crop?simulateTwin({crop,soil:farm.details.soil,irrigation:farm.details.irrigation,weeks:crop.weeks,rainMm:w=>seasonalWeather(farm.details.district,farm.details.season,w).rainMm,observations:farm.observations}):[],[farm,crop]);
 useEffect(()=>{if(!playing||!crop)return;const timer=setInterval(()=>setWeek(w=>{if(w>=crop.weeks){setPlaying(false);return w;}return w+1;}),1100);return()=>clearInterval(timer);},[playing,crop]);
 if(isLoading)return <Loading/>;if(!farm)return <FarmMissing/>;if(!crop)return <NeedCrop farmId={farmId}/>;
 const selected=model[week-1];if(!selected)return <Loading/>;const stage=stageAt(crop,week);
 return <Page title={te?"పొలం డిజిటల్ ట్విన్":"Farmland Digital Twin"} subtitle={`${farm.name} · ${l(crop.name)}`} step={{n:5,farmId}}>
 <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex gap-1" role="group" aria-label="Twin view">{([{id:"growth",en:"Growth",te:"ఎదుగుదల"},{id:"moisture",en:"Soil moisture",te:"నేల తేమ"},{id:"symptoms",en:"Disease example",te:"తెగులు ఉదాహరణ"}] as const).map(v=><Button key={v.id} variant={view===v.id?"default":"outline"} onClick={()=>setView(v.id)}>{v[lang]}</Button>)}</div><EstimateTag/></div>
 <div className="overflow-hidden bg-secondary">{view==="moisture"?<div className="h-72 p-5"><ResponsiveContainer width="100%" height="100%"><LineChart data={selected.profile.depthCm.map((depth,i)=>({depth,moisture:Math.round((selected.profile.theta[i]??0)*100)}))}><CartesianGrid stroke="var(--border)"/><XAxis dataKey="depth" label={{value:te?"లోతు (సెం.మీ)":"Depth (cm)",position:"insideBottom",offset:-5}}/><YAxis unit="%"/><Tooltip/><Line dataKey="moisture" name={te?"తేమ":"Moisture"} stroke="var(--water)" strokeWidth={3}/></LineChart></ResponsiveContainer></div>:<FarmView crop={crop} week={week} heightCm={selected.heightCm} symptoms={view==="symptoms"}/>}
 {view==="symptoms"&&<p className="bg-accent/20 p-3 text-center text-sm">{te?"లక్షణాలు ఎలా కనిపించవచ్చో ఉదాహరణ — వ్యాధి నిర్ధారణ కాదు.":"Example of how symptoms may look — not a diagnosis."}</p>}
 </div>
 <div className="flex items-center gap-4 border-y border-border py-5"><Button variant="outline" size="icon" aria-label={playing?"Pause growth":"Play growth"} onClick={()=>setPlaying(!playing)}>{playing?<Pause className="h-4 w-4"/>:<Play className="h-4 w-4"/>}</Button><span className="shrink-0 text-sm font-bold">{t("week")} {week}/{crop.weeks}</span><Slider min={1} max={crop.weeks} step={1} value={[week]} onValueChange={v=>{setWeek(v[0]??1);setPlaying(false);}} aria-label="Growth week"/></div>
 <div className="grid gap-6 py-6 sm:grid-cols-3"><div><h2 className="flex gap-2 text-sm text-muted-foreground"><Sprout className="h-4 w-4"/>{te?"పంట దశ":"Crop stage"}</h2><p className="mt-2 text-xl font-bold">{l(stage.name)}</p><p className="mt-1 text-sm">{te?"ఎత్తు":"Height"}: {selected.heightCm} cm</p></div><div><h2 className="flex gap-2 text-sm text-muted-foreground"><Droplets className="h-4 w-4"/>{te?"వేర్ల వద్ద తేమ":"Root-zone moisture"}</h2><p className="mt-2 text-xl font-bold">{Math.round(selected.rootZone*100)}%</p><p className="mt-1 text-sm text-muted-foreground">{te?"నీటి ఒత్తిడి":"Water stress"}: {Math.round(selected.stress*100)}%</p></div><div><h2 className="text-sm text-muted-foreground">{te?"ఈ వారం పని":"This week's work"}</h2><p className="mt-2 text-sm font-medium">{l(stage.work)}</p></div></div>
 <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5"><p className="max-w-2xl text-xs text-muted-foreground">{te?"రిచర్డ్స్ సమీకరణ సంఖ్యాత్మక సూచన నమూనా. శిక్షణ పొందిన PINN కాదు. వాతావరణం, నేల పరామితులు నమూనాలు; సెన్సార్ కొలతలు కాదు.":"Richards-equation numerical reference model, not a trained PINN. Weather and soil parameters are illustrative; these are not sensor measurements."}</p><Button variant="outline" onClick={()=>setOpen(true)}><Plus className="h-4 w-4"/>{te?"వారపు నమోదు":"Add weekly update"}</Button></div>
 <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>{te?"వారపు నమోదు":"Weekly observation"} · {t("week")} {week}</DialogTitle></DialogHeader><form onSubmit={e=>{e.preventDefault();save.mutate({id:farmId,patch:{observations:[...farm.observations.filter(o=>o.week!==week),{week,heightCm:height,note}]}},{onSuccess:()=>{setOpen(false);toast.success(te?"ట్విన్ నవీకరించబడింది":"Twin updated with your observation");},onError:()=>toast.error("Couldn't save observation")});}} className="space-y-4"><div><Label htmlFor="height">{te?"మొక్క ఎత్తు (సెం.మీ)":"Plant height (cm)"}</Label><Input id="height" type="number" min={1} max={500} value={height} onChange={e=>setHeight(Number(e.target.value))}/></div><div><Label htmlFor="note">{te?"గమనిక":"Observation note"}</Label><Input id="note" maxLength={500} value={note} onChange={e=>setNote(e.target.value)}/></div><Button type="submit" disabled={save.isPending}>{te?"సేవ్ చేయండి":"Save observation"}</Button></form></DialogContent></Dialog>
 <NavButtons back={<Button asChild variant="outline"><Link to="/farms/$farmId/disease" params={{farmId}}><ArrowLeft className="h-4 w-4"/>{t("back")}</Link></Button>} next={<Button asChild><Link to="/farms/$farmId/report" params={{farmId}}>{t("next")}<ArrowRight className="h-4 w-4"/></Link></Button>}/>
 </Page>;
}
