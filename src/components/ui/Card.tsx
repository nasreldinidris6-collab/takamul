import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("card p-5", className)}>{children}</div>;
}

export function CardHeader({
  titleAr, subtitleAr, actions, className,
}: { titleAr: string; subtitleAr?: string; actions?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start justify-between gap-3 mb-4", className)}>
      <div>
        <h3 className="text-[1.02rem] font-bold text-brand-ink leading-tight">{titleAr}</h3>
        {subtitleAr && <p className="text-[0.78rem] text-brand-muted mt-0.5">{subtitleAr}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatusPill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "ok" | "warn" | "risk" | "crit" | "info" | "gold" }) {
  const map = {
    neutral: "bg-brand-ivory text-brand-ink border border-brand-border",
    ok: "bg-status-ok/10 text-status-ok border border-status-ok/20",
    warn: "bg-status-warn/10 text-status-warn border border-status-warn/20",
    risk: "bg-status-risk/10 text-status-risk border border-status-risk/20",
    crit: "bg-status-crit/10 text-status-crit border border-status-crit/25",
    info: "bg-status-info/10 text-status-info border border-status-info/20",
    gold: "bg-brand-gold-400/25 text-brand-gold-700 border border-brand-gold-500/40",
  };
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold", map[tone])}>{children}</span>;
}
