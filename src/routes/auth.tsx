import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useLang } from "@/lib/i18n";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { LogoMark } from "@/components/app/Logo";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Sign in — RAITHU MITRA" }, { name: "description", content: "Sign in or create your RAITHU MITRA farmer account." },
    { property: "og:title", content: "Sign in — RAITHU MITRA" }, { property: "og:description", content: "Sign in or create your farmer account." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  component: AuthPage,
});

function AuthPage() {
  const { lang } = useLang();
  const te = lang === "te";
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  useEffect(() => { if (user) navigate({ to: "/dashboard" }); }, [user, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    if (mode === "up") {
      if (!consent) { toast.error(te ? "దయచేసి సమ్మతి ఇవ్వండి" : "Please give consent to continue"); setBusy(false); return; }
      const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.origin + "/dashboard" } });
      if (error) toast.error(error.message); else setSent(true);
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) toast.error(te ? "ఇమెయిల్ లేదా పాస్‌వర్డ్ తప్పు" : "Wrong email or password");
    }
    setBusy(false);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
        <div className="flex items-center gap-3"><LogoMark className="h-12 w-12" /><div><h1 className="font-display text-2xl font-bold text-primary-deep">{mode === "in" ? (te ? "లాగిన్" : "Sign in") : (te ? "కొత్త ఖాతా" : "Create account")}</h1><p className="text-sm text-muted-foreground">{te ? "మీ పొలం ప్రణాళికలు సురక్షితంగా సేవ్ అవుతాయి" : "Your farm plans are saved securely"}</p></div></div>
        {sent ? (
          <div className="mt-6 rounded-lg bg-secondary p-4 text-sm">{te ? "మీ ఇమెయిల్‌కు నిర్ధారణ లింక్ పంపాము. దాన్ని నొక్కి లాగిన్ చేయండి." : "We sent a confirmation link to your email. Open it to finish signing up, then sign in."}</div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="space-y-1.5"><Label htmlFor="email">{te ? "ఇమెయిల్" : "Email"}</Label><Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 text-base" /></div>
            <div className="space-y-1.5"><Label htmlFor="pw">{te ? "పాస్‌వర్డ్" : "Password"}</Label><Input id="pw" type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} className="h-12 text-base" /></div>
            {mode === "up" && (
              <label className="flex items-start gap-2 text-sm"><Checkbox checked={consent} onCheckedChange={(v) => setConsent(v === true)} className="mt-0.5" /><span>{te ? "నా పొలం వివరాలు మరియు వాయిస్ ఇన్‌పుట్ సలహా కోసం ఉపయోగించడానికి అంగీకరిస్తున్నాను. ఎప్పుడైనా తొలగించమని కోరవచ్చు." : "I agree that my farm details and voice input are used to give advice. I can ask for deletion anytime."}</span></label>
            )}
            <Button type="submit" disabled={busy} className="h-12 w-full text-base font-semibold">{busy ? "…" : mode === "in" ? (te ? "లాగిన్" : "Sign in") : (te ? "ఖాతా తెరవండి" : "Create account")}</Button>
          </form>
        )}
        <button onClick={() => { setMode(mode === "in" ? "up" : "in"); setSent(false); }} className="mt-5 w-full text-center text-sm text-primary underline-offset-4 hover:underline">
          {mode === "in" ? (te ? "ఖాతా లేదా? కొత్తది తెరవండి" : "No account? Create one") : (te ? "ఇప్పటికే ఖాతా ఉందా? లాగిన్" : "Have an account? Sign in")}
        </button>
      </div>
    </div>
  );
}
