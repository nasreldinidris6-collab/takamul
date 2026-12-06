"use client";
import { entityCompliance } from "@/lib/selectors";

export function EntityCompliance() {
  const items = entityCompliance().slice(0, 10);
  return (
    <ul className="space-y-2.5">
      {items.map((e) => {
        const tone =
          e.compliance >= 85 ? "bg-status-ok"
          : e.compliance >= 70 ? "bg-brand-green-600"
          : e.compliance >= 55 ? "bg-status-warn"
          : "bg-status-risk";
        return (
          <li key={e.nameAr}>
            <div className="flex items-center justify-between gap-2 text-[0.82rem]">
              <span className="text-brand-ink truncate">{e.nameAr}</span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-brand-muted text-[0.72rem]">{e.activeProjects} مشروع</span>
                <span className="font-semibold text-brand-ink nums w-9 text-left">{e.compliance}٪</span>
              </div>
            </div>
            <div className="mt-1 h-1.5 w-full rounded-full bg-brand-ivory overflow-hidden">
              <div className={tone + " h-full rounded-full"} style={{ width: `${e.compliance}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
