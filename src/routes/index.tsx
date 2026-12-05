import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardList, Leaf, Box, ArrowRight, ShieldCheck, Languages, Droplets } from "lucide-react";
import hero from "@/assets/hero-field.jpg.asset.json";
import { useLang } from "@/lib/i18n";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RAITHU MITRA — AI Farming Assistant in Telugu & English" },
      { name: "description", content: "Get crop advice, input quantities, budgets, disease risk and a week-by-week Digital Twin of your farm." },
      { property: "og:title", content: "RAITHU MITRA — AI Farming Assistant" },
      { property: "og:description", content: "Crop advice, budgets, disease risk and a farmland Digital Twin for farmers in Andhra Pradesh and Telangana." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { lang } = useLang();
  const { user } = useAuth();
  const te = lang === "te";
  const steps = [
    { icon: <ClipboardList className="h-6 w-6" />, t: te ? "పొలం వివరాలు చెప్పండి" : "Tell us about your farm", d: te ? "జిల్లా, నేల, నీరు, బడ్జెట్ — టైప్ చేయండి లేదా మాట్లాడండి." : "District, soil, water and budget — type or speak." },
    { icon: <Leaf className="h-6 w-6" />, t: te ? "పంట సలహా పొందండి" : "Get crop advice", d: te ? "మీకు సరిపోయే 3 పంటలు, ఖర్చు, కారణాలతో." : "Top 3 crops with reasons, water need and cost." },
    { icon: <Box className="h-6 w-6" />, t: te ? "డిజిటల్ ట్విన్ చూడండి" : "See your Digital Twin", d: te ? "వారం వారం పంట ఎదుగుదల, నేల తేమ, తెగులు ప్రమాదం." : "Week-by-week growth, soil moisture and disease risk." },
  ];
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={hero.url} alt={te ? "పచ్చని వరి పొలంలో రైతు" : "Farmer walking along a green paddy field"} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-linear-to-r from-primary-deep/95 via-primary-deep/75 to-primary-deep/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="max-w-xl text-primary-foreground">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">AI · Digital Twin · PINN</span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">{te ? "మీ పొలానికి సరైన పంట, సరైన ప్రణాళిక." : "The right crop and the right plan for your land."}</h1>
            <p className="mt-4 text-lg text-primary-foreground/85">{te ? "రైతు మిత్ర మీ నేల, నీరు, బడ్జెట్‌ను చూసి పంట సూచిస్తుంది, విత్తనం–ఎరువు లెక్కలు చెబుతుంది, తెగుళ్ళ గురించి ముందే హెచ్చరిస్తుంది." : "RAITHU MITRA reads your soil, water and budget, suggests crops, calculates seed and fertilizer, and warns you about diseases early."}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={user ? "/dashboard" : "/auth"} className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-bold text-accent-foreground shadow-lg hover:brightness-105">{te ? "ప్రారంభించండి" : "Get started"}<ArrowRight className="h-5 w-5" /></Link>
              <Link to="/help" className="inline-flex items-center rounded-lg border border-primary-foreground/40 px-6 py-3 font-semibold text-primary-foreground hover:bg-primary-foreground/10">{te ? "ఎలా పనిచేస్తుంది" : "How it works"}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-2xl font-bold text-primary-deep">{te ? "మూడు సులభ దశలు" : "Three simple steps"}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">{s.icon}</span><span className="font-display text-3xl font-bold text-soil-light">0{i + 1}</span></div>
              <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
          {[
            { i: <Languages className="h-5 w-5" />, t: te ? "తెలుగు ముందు" : "Telugu first", d: te ? "తెలుగులో చదవండి, వినండి, మాట్లాడండి." : "Read, listen and speak in Telugu or English." },
            { i: <Droplets className="h-5 w-5" />, t: te ? "భౌతిక శాస్త్ర ఆధారిత ట్విన్" : "Physics-based twin", d: te ? "రిచర్డ్స్ సమీకరణంతో నేల తేమ అనుకరణ." : "Soil moisture simulated with the Richards equation." },
            { i: <ShieldCheck className="h-5 w-5" />, t: te ? "నిజాయితీ అంచనాలు" : "Honest estimates", d: te ? "ప్రతి అంచనా స్పష్టంగా గుర్తించబడుతుంది." : "Every number is clearly marked as an estimate." },
          ].map((f) => (
            <div key={f.t} className="flex gap-3"><span className="mt-0.5 text-primary">{f.i}</span><div><div className="font-semibold">{f.t}</div><div className="text-sm text-muted-foreground">{f.d}</div></div></div>
          ))}
        </div>
      </section>
    </div>
  );
}
