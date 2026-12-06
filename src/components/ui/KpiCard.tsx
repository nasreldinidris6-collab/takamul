import Link from "next/link";
import { cn } from "@/lib/utils";

interface Props {
  labelAr: string;
  value: string;
  unitAr?: string;
  trendAr?: string;
  trendTone?: "up" | "down" | "flat" | "warn" | "crit";
  href?: string;
  accent?: "green" | "gold" | "warn" | "crit" | "info";
  footAr?: string;
  size?: "sm" | "md" | "lg";
}

const toneMap = {
  up: "text-status-ok bg-status-ok/10",
  down: "text-status-risk bg-status-risk/10",
  flat: "text-brand-muted bg-brand-ivory",
  warn: "text-status-warn bg-status-warn/10",
  crit: "text-status-crit bg-status-crit/10",
};

const accentMap = {
  green: "before:bg-brand-green-800",
  gold: "before:bg-brand-gold-600",
  warn: "before:bg-status-warn",
  crit: "before:bg-status-crit",
  info: "before:bg-status-info",
};

export function KpiCard({ labelAr, value, unitAr, trendAr, trendTone = "flat", href, accent = "green", footAr, size = "md" }: Props) {
  const Wrapper: any = href ? Link : "div";
  return (
    <Wrapper
      href={href}
      className={cn(
        "card relative overflow-hidden transition hover:shadow-card group",
        "before:absolute before:inset-y-0 before:right-0 before:w-1 before:content-['']",
        accentMap[accent],
        size === "sm" ? "p-3.5" : size === "lg" ? "p-5" : "p-4",
        href && "cursor-pointer"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={cn("text-brand-muted font-medium", size === "sm" ? "text-[0.72rem]" : "text-[0.78rem]")}>
          {labelAr}
        </span>
        {trendAr && (
          <span className={cn("rounded px-1.5 py-0.5 text-[0.65rem] font-semibold", toneMap[trendTone])}>
            {trendAr}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-baseline gap-1 nums">
        <span className={cn(
          "font-extrabold text-brand-ink tabular-nums",
          size === "sm" ? "text-[1.5rem]" : size === "lg" ? "text-[2.1rem]" : "text-[1.85rem]"
        )}>{value}</span>
        {unitAr && <span className="text-[0.78rem] text-brand-muted">{unitAr}</span>}
      </div>
      {footAr && <div className="mt-1 text-[0.72rem] text-brand-muted">{footAr}</div>}
    </Wrapper>
  );
}
