import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useLang } from "@/lib/i18n";
import { Page, Card } from "@/components/app/Page";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
export const Route=createFileRoute("/_authenticated/profile")({head:()=>({meta:[{title:"Farmer profile — RAITHU MITRA"},{name:"description",content:"Save your display name and preferred language."},{property:"og:title",content:"Farmer profile — RAITHU MITRA"},{property:"og:description",content:"Manage your personal farming profile."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}]}),component:Profile});
function Profile(){
 const {user}=useAuth();const {lang,setLang}=useLang();const te=lang==="te";const [name,setName]=useState("");
 const q=useQuery({queryKey:["profile",user?.id],enabled:!!user,queryFn:async()=>{if(!user)return null;const {data,error}=await supabase.from("profiles").select("display_name,language").eq("id",user.id).single();if(error)throw error;return data;}});
 useEffect(()=>{if(q.data)setName(q.data.display_name);},[q.data]);
 const save=useMutation({mutationFn:async()=>{if(!user)throw new Error("Sign in required");const {error}=await supabase.from("profiles").update({display_name:name.trim(),language:lang}).eq("id",user.id);if(error)throw error;},onSuccess:()=>toast.success(te?"ప్రొఫైల్ సేవ్ అయింది":"Profile saved"),onError:()=>toast.error("Couldn't save profile")});
 return <Page title={te?"నా ప్రొఫైల్":"My profile"}><Card className="max-w-xl"><form onSubmit={e=>{e.preventDefault();save.mutate();}} className="space-y-5"><div><Label htmlFor="displayname">{te?"పేరు":"Display name"}</Label><Input id="displayname" value={name} maxLength={80} onChange={e=>setName(e.target.value)}/></div><div><Label>{te?"భాష":"Preferred language"}</Label><div className="mt-2 flex gap-2"><Button type="button" variant={te?"default":"outline"} onClick={()=>setLang("te")}>తెలుగు</Button><Button type="button" variant={!te?"default":"outline"} onClick={()=>setLang("en")}>English</Button></div></div><Button type="submit" disabled={save.isPending}>{te?"సేవ్ చేయండి":"Save profile"}</Button></form></Card></Page>;
}
