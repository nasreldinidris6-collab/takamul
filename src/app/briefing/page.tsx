"use client";
import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { ChevronRight, ChevronLeft, X } from "lucide-react";
import { kpis, trackProgress, countByStatus, statusLabel, statusColor, attentionItems, upcomingMilestones } from "@/lib/selectors";
import { INDICATORS } from "@/data/indicators";
import { fmt } from "@/lib/utils";

const slides = [
  { id: "title" },
  { id: "overview" },
  { id: "tracks" },
  { id: "attention" },
  { id: "upcoming" },
];

export default function BriefingPage() {
  const [i, setI] = useState(0);
  const next = () => setI((v) => Math.min(slides.length - 1, v + 1));
  const prev = () => setI((v) => Math.max(0, v - 1));
  const k = kpis();

  return (
    <div className="briefing-bg min-h-screen">
      <div className="min-h-screen flex flex-col">
        <div className="flex items-center justify-between px-8 py-5">
          <Logo size="lg" variant="inverse" />
          <div className="flex items-center gap-3">
            <span className="text-brand-gold-400 text-[0.85rem]">
              وضع العرض التنفيذي — {i + 1} / {slides.length}
            </span>
            <Link href="/" className="rounded-lg bg-white/10 hover:bg-white/15 px-3 py-1.5 inline-flex items-center gap-1 text-[0.82rem]">
              <X size={14} /> خروج
            </Link>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-8 py-6">
          {slides[i].id === "title" && (
            <div className="text-center max-w-4xl">
              <div className="text-brand-gold-400 text-[0.9rem] tracking-[0.25em] uppercase">المشروع التنموي المتكامل لمحافظة الخرج</div>
              <h1 className="mt-4 text-[5rem] md:text-[6rem] leading-none font-black text-white">تكامل</h1>
              <p className="mt-6 text-brand-gold-400 text-[1.3rem]">جهود تتكامل .. لتعظيم الأثر</p>
              <p className="mt-10 text-white/75 text-[1rem]">إحاطة تنفيذية لسمو المحافظ — الدورة التنموية ٢٠٢٧–٢٠٣٠</p>
              <div className="mt-10 inline-block rounded-full border border-brand-gold-400/60 px-4 py-1.5 text-[0.75rem] text-brand-gold-400">
                بيانات تجريبية — لأغراض العرض فقط
              </div>
            </div>
          )}

          {slides[i].id === "overview" && (
            <div className="w-full max-w-6xl">
              <h2 className="text-brand-gold-400 text-[0.95rem] tracking-wider mb-2">نظرة عامة</h2>
              <div className="text-white text-[3.2rem] font-bold leading-tight mb-8">نسبة إنجاز المحفظة {k.progressActual}٪</div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <Big labelAr="إجمالي المشاريع" value={k.totalProjects} />
                <Big labelAr="مشاريع نشطة" value={k.activeProjects} tone="ok" />
                <Big labelAr="متأخرة / تحت الخطر" value={k.delayedProjects + k.atRiskProjects} tone="warn" />
                <Big labelAr="قرارات تنتظر" value={k.pendingDecisions} tone="gold" />
                <Big labelAr="المبادرات التنموية" value={k.totalInitiatives} />
                <Big labelAr="الجهات المشاركة" value={k.totalEntities} />
                <Big labelAr="المنجزات الموثّقة" value={k.verifiedAchievements} tone="ok" />
                <Big labelAr="معوّقات مفتوحة" value={k.openRisks} tone="risk" />
              </div>
            </div>
          )}

          {slides[i].id === "tracks" && (
            <div className="w-full max-w-6xl">
              <h2 className="text-brand-gold-400 text-[0.95rem] tracking-wider mb-6">التقدّم حسب المسار التنموي</h2>
              <ul className="space-y-3">
                {trackProgress().map((tp) => (
                  <li key={tp.track.id} className="flex items-center gap-4">
                    <div className="w-80 text-white text-[1.1rem] font-semibold">{tp.track.nameAr}</div>
                    <div className="flex-1 h-5 rounded-full bg-white/10 overflow-hidden relative">
                      <div className="absolute inset-y-0 right-0 rounded-full" style={{ background: tp.track.color, width: `${tp.actual}%` }} />
                      <div className="absolute top-0 bottom-0 w-[2px] bg-brand-gold-400" style={{ right: `${tp.planned}%` }} />
                    </div>
                    <div className="w-20 text-white font-bold text-left nums">{tp.actual}٪</div>
                    <div className="w-16 text-white/50 text-[0.82rem] text-left">{tp.count} مشروع</div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {slides[i].id === "attention" && (
            <div className="w-full max-w-6xl">
              <h2 className="text-brand-gold-400 text-[0.95rem] tracking-wider mb-6">ما يتطلّب اهتمام سمو المحافظ</h2>
              <ul className="space-y-3">
                {attentionItems().slice(0, 5).map((it) => (
                  <li key={it.id} className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-4">
                    <span className={"rounded-md px-2.5 py-1 text-[0.75rem] font-bold whitespace-nowrap " + it.severityClass}>{it.severityAr}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-white text-[1.1rem] font-semibold">{it.titleAr}</div>
                      <div className="text-white/70 text-[0.9rem] mt-1">{it.detailAr}</div>
                    </div>
                    {it.dueDate && <div className="text-brand-gold-400 text-[0.85rem]">{fmt.dateShort(it.dueDate)}</div>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {slides[i].id === "upcoming" && (
            <div className="w-full max-w-6xl">
              <h2 className="text-brand-gold-400 text-[0.95rem] tracking-wider mb-6">معالم قادمة خلال ٩٠ يوماً</h2>
              <ol className="space-y-3">
                {upcomingMilestones(8).map((m, idx) => (
                  <li key={idx} className="flex items-start gap-4 rounded-xl bg-white/5 border border-white/10 p-4">
                    <div className="h-14 w-14 rounded-xl bg-brand-gold-500 text-brand-green-950 grid place-items-center text-center text-[0.8rem] font-bold leading-tight">{fmt.dateShort(m.dueDate)}</div>
                    <div>
                      <div className="text-white text-[1.05rem] font-semibold">{m.title}</div>
                      <div className="text-white/60 text-[0.85rem]">{m.nameAr}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-8 py-5">
          <button onClick={prev} disabled={i === 0} className="rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-30 px-4 py-2 text-white inline-flex items-center gap-1">
            <ChevronRight size={16} /> السابق
          </button>
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <span key={idx} className={"h-1.5 rounded-full transition-all " + (idx === i ? "w-10 bg-brand-gold-400" : "w-2 bg-white/25")} />
            ))}
          </div>
          <button onClick={next} disabled={i === slides.length - 1} className="rounded-lg bg-brand-gold-500 text-brand-green-950 hover:bg-brand-gold-400 disabled:opacity-40 px-4 py-2 font-semibold inline-flex items-center gap-1">
            التالي <ChevronLeft size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

function Big({ labelAr, value, tone }: { labelAr: string; value: number; tone?: "ok" | "warn" | "risk" | "gold" }) {
  const color =
    tone === "ok" ? "#5EA572" : tone === "warn" ? "#E0B548" : tone === "risk" ? "#E27960" : tone === "gold" ? "#D7C18A" : "#F8F6EF";
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 p-5">
      <div className="text-white/60 text-[0.85rem]">{labelAr}</div>
      <div className="mt-1 text-[3rem] font-black leading-none nums" style={{ color }}>{value}</div>
    </div>
  );
}
