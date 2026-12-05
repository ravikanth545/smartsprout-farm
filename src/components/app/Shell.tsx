import { Link, useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Home, Sprout, Leaf, Bug, Box, FileText, HelpCircle, Mic, MoreHorizontal, LogOut, User as UserIcon, Wallet } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useAuth } from "@/hooks/use-auth";
import { useFarms } from "@/hooks/use-farms";
import { supabase } from "@/integrations/supabase/client";
import { LogoMark } from "./Logo";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

type Section = "crops" | "resources" | "disease" | "twin" | "report";
function useFarmLink() {
  const { user } = useAuth();
  const { data } = useFarms(!!user);
  const farm = data?.[0];
  return (s: Section) => (farm ? { to: `/farms/$farmId/${s}` as const, params: { farmId: farm.id } } : { to: "/farms/new" as const });
}

function NavLink({ to, params, children, icon }: { to: string; params?: Record<string, string>; children: ReactNode; icon: ReactNode }) {
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Link to={to as any} params={params as any} className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-primary-foreground/90 hover:bg-primary-foreground/10 [&.active]:bg-primary-foreground/15 [&.active]:text-primary-foreground" activeProps={{ className: "active" }}>
      {icon}{children}
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { t, lang, setLang, scale, setScale } = useLang();
  const { user } = useAuth();
  const fl = useFarmLink();
  const navigate = useNavigate();
  const signOut = async () => { await supabase.auth.signOut(); navigate({ to: "/" }); };
  const items = [
    { ...(user ? { to: "/dashboard" } : { to: "/" }), label: t("home"), icon: <Home className="h-4 w-4" /> },
    { to: "/farms", label: t("myFarm"), icon: <Sprout className="h-4 w-4" /> },
    { ...fl("crops"), label: t("cropAdvice"), icon: <Leaf className="h-4 w-4" /> },
    { ...fl("resources"), label: t("resources"), icon: <Wallet className="h-4 w-4" /> },
    { ...fl("disease"), label: t("disease"), icon: <Bug className="h-4 w-4" /> },
    { ...fl("twin"), label: t("twin"), icon: <Box className="h-4 w-4" /> },
    { ...fl("report"), label: t("reports"), icon: <FileText className="h-4 w-4" /> },
    { to: "/help", label: t("help"), icon: <HelpCircle className="h-4 w-4" /> },
  ];
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-accent focus:p-2">{t("skip")}</a>
      <header className="no-print">
        <div className="bg-primary-deep text-primary-foreground/85">
          <div className="mx-auto flex max-w-6xl items-center justify-end gap-4 px-4 py-1.5 text-xs">
            <div className="flex items-center gap-1" role="group" aria-label="Text size">
              <button onClick={() => setScale(scale - 0.1)} className="rounded px-1.5 hover:bg-primary-foreground/10" aria-label="Smaller text">A-</button>
              <button onClick={() => setScale(1)} className="rounded px-1.5 hover:bg-primary-foreground/10" aria-label="Default text">A</button>
              <button onClick={() => setScale(scale + 0.1)} className="rounded px-1.5 hover:bg-primary-foreground/10" aria-label="Larger text">A+</button>
            </div>
            <div className="flex overflow-hidden rounded-full border border-primary-foreground/30">
              <button onClick={() => setLang("te")} aria-pressed={lang === "te"} className={`px-3 py-0.5 ${lang === "te" ? "bg-accent text-accent-foreground" : ""}`}>తెలుగు</button>
              <button onClick={() => setLang("en")} aria-pressed={lang === "en"} className={`px-3 py-0.5 ${lang === "en" ? "bg-accent text-accent-foreground" : ""}`}>English</button>
            </div>
          </div>
        </div>
        <div className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
            <Link to={user ? "/dashboard" : "/"} className="flex min-w-0 items-center gap-3">
              <LogoMark className="h-11 w-11 shrink-0" />
              <div className="min-w-0">
                <div className="font-display text-xl font-bold leading-none tracking-wide text-primary-deep">{t("appName")}</div>
                <div className="truncate text-xs text-muted-foreground">{t("tagline")}</div>
              </div>
            </Link>
            <div className="flex items-center gap-2">
              <Link to="/help" className="hidden items-center gap-1 rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted sm:flex"><HelpCircle className="h-4 w-4" />{t("help")}</Link>
              {user ? (
                <button onClick={signOut} className="flex items-center gap-1 rounded-md border border-border px-3 py-2 text-sm hover:bg-muted"><LogOut className="h-4 w-4" /><span className="hidden sm:inline">{t("signOut")}</span></button>
              ) : (
                <Link to="/auth" className="flex items-center gap-1 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"><UserIcon className="h-4 w-4" />{t("signIn")}</Link>
              )}
            </div>
          </div>
        </div>
        {user && (
          <nav className="hidden bg-primary md:block" aria-label="Main">
            <div className="mx-auto flex max-w-6xl flex-wrap gap-1 px-3 py-1.5">
              {items.map((i) => <NavLink key={i.label} to={i.to} params={"params" in i ? i.params : undefined} icon={i.icon}>{i.label}</NavLink>)}
            </div>
          </nav>
        )}
      </header>

      <main id="main" className="flex-1 pb-24 md:pb-8">{children}</main>

      <footer className="no-print border-t border-border bg-card">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-6 text-xs text-muted-foreground">
          <div className="flex flex-wrap gap-4"><Link to="/help" className="hover:text-foreground">{t("help")}</Link><span>Privacy</span><span>Terms</span><span>Last updated: 05 Dec 2026</span></div>
          <p className="font-medium">{t("notOfficial")}</p>
        </div>
      </footer>

      {user && (
        <>
          <Link to="/assistant" aria-label={t("assistant")} className="no-print fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg ring-4 ring-background md:bottom-6"><Mic className="h-6 w-6" /></Link>
          <nav className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-border bg-card md:hidden" aria-label="Mobile">
            {items.slice(0, 3).concat(items[6]!).map((i) => (
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              <Link key={i.label} to={i.to as any} params={("params" in i ? i.params : undefined) as any} className="flex flex-col items-center gap-0.5 py-2 text-[11px] text-muted-foreground [&.active]:text-primary" activeProps={{ className: "active" }}>
                {i.icon}<span className="truncate">{i.label}</span>
              </Link>
            ))}
            <Sheet>
              <SheetTrigger className="flex flex-col items-center gap-0.5 py-2 text-[11px] text-muted-foreground"><MoreHorizontal className="h-4 w-4" />{t("more")}</SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl">
                <SheetTitle>{t("more")}</SheetTitle>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[items[3]!, items[4]!, items[5]!, items[7]!, { to: "/assistant", label: t("assistant"), icon: <Mic className="h-4 w-4" /> }].map((i) => (
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    <Link key={i.label} to={i.to as any} params={("params" in i ? i.params : undefined) as any} className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm">{i.icon}{i.label}</Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </nav>
        </>
      )}
    </div>
  );
}
