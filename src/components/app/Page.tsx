import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Volume2, Check } from "lucide-react";
import { speak, useLang } from "@/lib/i18n";
import { toast } from "sonner";

export function Page({ title, subtitle, listenText, children, actions, step }: { title: string; subtitle?: string; listenText?: string; children: ReactNode; actions?: ReactNode; step?: { n: number; farmId: string } }) {
  const { t, lang } = useLang();
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {step && <Steps n={step.n} farmId={step.farmId} />}
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-bold text-primary-deep sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="no-print flex shrink-0 gap-2">
          {listenText && (
            <button onClick={() => { if (!speak(listenText, lang)) toast.error("Voice not supported on this device"); }} className="flex items-center gap-1 rounded-full border border-border bg-card px-3 py-2 text-sm hover:bg-muted">
              <Volume2 className="h-4 w-4" />{t("listen")}
            </button>
          )}
          {actions}
        </div>
      </div>
      {children}
    </div>
  );
}

const STEPS = [
  { s: "details", en: "Farm details", te: "పొలం వివరాలు" },
  { s: "crops", en: "Crops", te: "పంటలు" },
  { s: "resources", en: "Budget", te: "బడ్జెట్" },
  { s: "disease", en: "Disease risk", te: "తెగులు" },
  { s: "twin", en: "Digital Twin", te: "ట్విన్" },
  { s: "report", en: "Report", te: "నివేదిక" },
] as const;

export function Steps({ n, farmId }: { n: number; farmId: string }) {
  const { lang, t } = useLang();
  return (
    <nav aria-label="Progress" className="no-print mb-5">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t("stepOf", { a: n, b: 6 })}</div>
      <ol className="flex gap-1 overflow-x-auto">
        {STEPS.map((st, i) => {
          const done = i + 1 < n, cur = i + 1 === n;
          return (
            <li key={st.s} className="min-w-[6.5rem] flex-1">
              <Link to={`/farms/$farmId/${st.s}`} params={{ farmId }} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-xs ${cur ? "border-primary bg-primary text-primary-foreground" : done ? "border-success/40 bg-success/10 text-foreground" : "border-border bg-card text-muted-foreground"}`}>
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${cur ? "bg-primary-foreground text-primary" : done ? "bg-success text-primary-foreground" : "bg-muted"}`}>{done ? <Check className="h-3 w-3" /> : i + 1}</span>
                <span className="truncate">{st[lang]}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-border bg-card p-5 shadow-card ${className}`}>{children}</div>;
}

export function RiskBadge({ level }: { level: "low" | "medium" | "high" }) {
  const { t } = useLang();
  const cls = level === "high" ? "bg-destructive text-destructive-foreground" : level === "medium" ? "bg-warning text-accent-foreground" : "bg-success text-primary-foreground";
  const icon = level === "high" ? "▲" : level === "medium" ? "●" : "▼";
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${cls}`}>{icon} {t(level)}</span>;
}

export function EstimateTag() {
  const { t } = useLang();
  return <span className="rounded border border-dashed border-muted-foreground/50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{t("estimate")}</span>;
}

export function NavButtons({ back, next }: { back?: ReactNode; next?: ReactNode }) {
  return <div className="no-print mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">{back ?? <span />}{next}</div>;
}
