import Link from "next/link";
import { ChevronLeft, Clock } from "lucide-react";
import { attentionItems } from "@/lib/selectors";
import { fmt } from "@/lib/utils";

export function AttentionPanel() {
  const items = attentionItems();
  return (
    <div className="space-y-2.5">
      {items.length === 0 && (
        <p className="text-brand-muted text-[0.85rem]">لا توجد بنود تتطلب اهتماماً حالياً.</p>
      )}
      {items.map((it) => (
        <Link
          key={it.id}
          href={it.href ?? "#"}
          className="group flex items-center gap-3 rounded-xl border border-brand-border bg-white px-3.5 py-3 hover:border-brand-green-700 transition"
        >
          <span className={"shrink-0 rounded-md px-2 py-0.5 text-[0.65rem] font-semibold whitespace-nowrap " + it.severityClass}>
            {it.severityAr}
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[0.92rem] font-semibold text-brand-ink truncate">{it.titleAr}</div>
            <div className="text-[0.76rem] text-brand-muted truncate">{it.detailAr}</div>
          </div>
          {it.dueDate && (
            <div className="hidden md:flex items-center gap-1 text-[0.72rem] text-brand-muted shrink-0">
              <Clock size={12} /> {fmt.dateShort(it.dueDate)}
            </div>
          )}
          <ChevronLeft size={16} className="text-brand-muted group-hover:text-brand-green-800 shrink-0" />
        </Link>
      ))}
    </div>
  );
}
