import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { Send, Volume2, Sprout, Loader2 } from "lucide-react";
import { useFarms } from "@/hooks/use-farms";
import { useLang, speak } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { Page } from "@/components/app/Page";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
export const Route=createFileRoute("/_authenticated/assistant")({head:()=>({meta:[{title:"Ask Mitra — RAITHU MITRA"},{name:"description",content:"Ask your AI farming assistant questions in Telugu or English."},{property:"og:title",content:"Ask Mitra — RAITHU MITRA"},{property:"og:description",content:"A farming assistant in Telugu and English."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}]}),component:Assistant});
type Message={role:"user"|"assistant";content:string};
function Assistant(){
 const {lang}=useLang();const te=lang==="te";const farms=useFarms();const [messages,setMessages]=useState<Message[]>([]);const [text,setText]=useState("");const [busy,setBusy]=useState(false);const end=useRef<HTMLDivElement>(null);
 useEffect(()=>end.current?.scrollIntoView({block:"nearest"}),[messages]);
 const send=async(input:string)=>{
  if(!input.trim()||busy)return;const next:Message[]=[...messages,{role:"user",content:input.trim()}];setMessages([...next,{role:"assistant",content:""}]);setText("");setBusy(true);
  try{
   const {data}=await supabase.auth.getSession();if(!data.session)throw new Error("Please sign in again");
   const response=await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json",authorization:`Bearer ${data.session.access_token}`},body:JSON.stringify({lang,context:JSON.stringify(farms.data??[]),messages:next.slice(-20)})});
   if(!response.ok)throw new Error(response.status===402?"AI credits are unavailable. Please add credits before trying again.":response.status===429?"The assistant is busy. Please wait before trying again.":"The assistant is unavailable. Please try again later.");
   const reader=response.body?.getReader();if(!reader)throw new Error("No response received");const decoder=new TextDecoder();let answer="";
   for(;;){const {done,value}=await reader.read();if(done)break;answer+=decoder.decode(value,{stream:true});setMessages([...next,{role:"assistant",content:answer}]);}
  }catch(e){toast.error(e instanceof Error?e.message:"Assistant unavailable");setMessages(next);}finally{setBusy(false);}
 };
 return <Page title={te?"మిత్రను అడగండి":"Ask Mitra"} subtitle={te?"మీ పొలం వివరాలతో వ్యవసాయ ప్రశ్నలు అడగండి":"Ask a farming question with your saved farm details"}>
 <div className="mx-auto max-w-3xl"><div className="min-h-80 space-y-5 pb-6">{!messages.length&&<div className="py-10 text-center"><Sprout className="mx-auto h-12 w-12 text-primary"/><h2 className="mt-4 text-xl font-bold">{te?"నమస్కారం! నేను మిత్ర." :"Hello! I'm Mitra."}</h2><div className="mt-6 flex flex-wrap justify-center gap-2">{(te?["నా పొలానికి ఏ పంట మంచిది?","నీరు ఎలా ఆదా చేయాలి?","నేల పరీక్ష ఎందుకు చేయాలి?"]:["Which crop suits my farm?","How can I save irrigation water?","Why should I test my soil?"]).map(s=><Button key={s} variant="outline" onClick={()=>send(s)}>{s}</Button>)}</div></div>}{messages.map((m,i)=><div key={i} className={`flex ${m.role==="user"?"justify-end":"justify-start"}`}><div className={`max-w-[90%] rounded-lg p-4 text-sm leading-relaxed ${m.role==="user"?"bg-primary text-primary-foreground":"border border-border bg-card"}`}><p className="whitespace-pre-wrap">{m.content||<Loader2 className="h-5 w-5 animate-spin"/>}</p>{m.role==="assistant"&&m.content&&<Button variant="ghost" size="icon" aria-label="Listen to answer" onClick={()=>speak(m.content,lang)} className="mt-2"><Volume2 className="h-4 w-4"/></Button>}</div></div>)}<div ref={end}/></div><form onSubmit={e=>{e.preventDefault();send(text);}} className="flex gap-2 border-t border-border pt-4"><Input value={text} onChange={e=>setText(e.target.value)} maxLength={4000} aria-label="Your farming question" placeholder={te?"మీ ప్రశ్న రాయండి…":"Write your question…"} className="h-12"/><Button type="submit" disabled={busy||!text.trim()} className="h-12" aria-label="Send question"><Send className="h-5 w-5"/></Button></form><p className="mt-3 text-xs text-muted-foreground">{te?"AI సమాధానాలు తప్పవచ్చు. మందులు, మోతాదులు వ్యవసాయ అధికారితో నిర్ధారించండి.":"AI answers can be wrong. Confirm pesticide treatments and doses with an agriculture officer."}</p></div>
 </Page>;
}
