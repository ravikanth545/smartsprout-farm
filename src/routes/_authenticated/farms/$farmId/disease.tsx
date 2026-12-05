import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Bug, ArrowLeft, ArrowRight, Phone, ShieldCheck } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { currentWeek, seasonalWeather, diseaseRisk } from "@/lib/agri/engine";
import { useFarmPage } from "@/components/app/useFarmPage";
import { Page, Card, RiskBadge, EstimateTag, NavButtons } from "@/components/app/Page";
import { FarmMissing, Loading, NeedCrop } from "@/components/app/States";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
export const Route=createFileRoute("/_authenticated/farms/$farmId/disease")({head:()=>({meta:[{title:"Disease risk — RAITHU MITRA"},{name:"description",content:"Seasonal crop disease risk and safe preventive actions."},{property:"og:title",content:"Disease risk — RAITHU MITRA"},{property:"og:description",content:"Review your crop's seasonal disease risks."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}]}),component:Disease});
function Disease(){
 const {farmId}=Route.useParams();const {farm,crop,isLoading}=useFarmPage(farmId);const {lang,l,t}=useLang();const te=lang==="te";const [symptoms,setSymptoms]=useState(false);
 if(isLoading)return <Loading/>;if(!farm)return <FarmMissing/>;if(!crop)return <NeedCrop farmId={farmId}/>;
 const week=currentWeek(farm.start_date,crop.weeks);const w=seasonalWeather(farm.details.district,farm.details.season,week);const risks=diseaseRisk(crop,week,w,symptoms);
 return <Page title={te?"తెగులు ప్రమాదం":"Disease risk"} subtitle={`${l(crop.name)} · ${te?"వారం":"Week"} ${week}`} step={{n:4,farmId}}>
 <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-y border-border py-4"><label className="flex items-center gap-2"><Checkbox checked={symptoms} onCheckedChange={v=>setSymptoms(v===true)}/><Label>{te?"పంటలో మచ్చలు లేదా వాడిపోవడం చూశాను":"I have seen spots or wilting in my crop"}</Label></label><EstimateTag/></div>
 <div className="grid gap-4 lg:grid-cols-2">{risks.map(r=><Card key={r.disease.id}><div className="flex items-start gap-3"><div className="rounded-lg bg-secondary p-3"><Bug className="h-6 w-6 text-primary"/></div><div className="min-w-0 flex-1"><h2 className="text-lg font-bold">{l(r.disease.name)}</h2><p className="mt-1 text-xs text-muted-foreground">{te?"కాలం, తేమ, ఉష్ణోగ్రత ఆధారంగా":"Based on stage, humidity and temperature"}</p></div><RiskBadge level={r.level}/></div><h3 className="mb-1 mt-5 text-sm font-semibold">{te?"లక్షణాలు":"Symptoms"}</h3><p className="text-sm text-muted-foreground">{l(r.disease.symptoms)}</p><h3 className="mb-1 mt-4 flex items-center gap-1 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-success"/>{te?"సురక్షిత చర్యలు":"Safe next steps"}</h3><p className="text-sm text-muted-foreground">{te?"మొక్కల ఆకులు, కాండం పరిశీలించండి. ఫొటోలు తీసి స్థానిక వ్యవసాయ అధికారికి చూపించండి. వ్యాధి నిర్ధారణ లేకుండా మందులు వాడవద్దు.":"Inspect leaves and stems, photograph symptoms, and show them to your local agriculture officer. Do not apply a pesticide without a confirmed diagnosis."}</p><div className="mt-4 rounded-md bg-accent/10 p-3 text-xs text-muted-foreground">{te?"ధృవీకరించిన చికిత్స సమాచారం ఇంకా అందుబాటులో లేదు. నమూనా మందుల మోతాదులు చూపించడం లేదు.":"Verified treatment guidance is not yet available. Unreviewed sample pesticide doses are withheld."}</div></Card>)}</div>
 <div className="mt-6 flex flex-wrap items-center gap-3 bg-secondary p-4"><Phone className="h-5 w-5 text-primary"/><div className="flex-1"><p className="font-semibold">{te?"వ్యవసాయ అధికారిని సంప్రదించండి":"Ask an agriculture officer"}</p><p className="text-sm text-muted-foreground">{te?"కిసాన్ కాల్ సెంటర్":"Kisan Call Centre"}: 1800-180-1551</p></div><Button asChild variant="outline"><a href="tel:18001801551">{te?"కాల్ చేయండి":"Call now"}</a></Button></div>
 <NavButtons back={<Button asChild variant="outline"><Link to="/farms/$farmId/resources" params={{farmId}}><ArrowLeft className="h-4 w-4"/>{t("back")}</Link></Button>} next={<Button asChild><Link to="/farms/$farmId/twin" params={{farmId}}>{t("next")}<ArrowRight className="h-4 w-4"/></Link></Button>}/>
 </Page>;
}
