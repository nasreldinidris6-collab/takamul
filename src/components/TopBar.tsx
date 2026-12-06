"use client";
import { Bell, Search, Download, Maximize2 } from "lucide-react";
import Link from "next/link";

export function TopBar({ titleAr, subtitleAr }: { titleAr: string; subtitleAr?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-brand-border bg-brand-ivory/85 backdrop-blur">
      <div className="flex items-center justify-between gap-4 px-6 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[0.75rem] text-brand-muted">
            <span>المشروع التنموي المتكامل لمحافظة الخرج</span>
            <span className="opacity-60">•</span>
            <span>جهود تتكامل .. لتعظيم الأثر</span>
          </div>
          <h1 className="truncate text-[1.35rem] font-bold text-brand-ink leading-tight">
            {titleAr}
          </h1>
          {subtitleAr && <p className="text-[0.85rem] text-brand-muted mt-0.5">{subtitleAr}</p>}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 rounded-lg border border-brand-border bg-white px-3 py-1.5 w-72">
            <Search size={15} className="text-brand-muted" />
            <input
              placeholder="بحث في المشاريع والمبادرات…"
              className="bg-transparent text-[0.88rem] outline-none w-full placeholder:text-brand-muted"
            />
          </div>

          <Link
            href="/briefing"
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-brand-border bg-white px-3 py-1.5 text-[0.82rem] font-medium text-brand-ink hover:bg-white/80"
            title="وضع العرض للاجتماعات التنفيذية"
          >
            <Maximize2 size={14} /> وضع العرض
          </Link>

          <button className="relative rounded-lg border border-brand-border bg-white p-2 text-brand-ink hover:bg-white/80" aria-label="إشعارات">
            <Bell size={16} />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-status-crit" />
          </button>
          <button className="rounded-lg border border-brand-border bg-white p-2 text-brand-ink hover:bg-white/80" aria-label="تنزيل">
            <Download size={16} />
          </button>

          <div className="mr-1 flex items-center gap-2 rounded-lg bg-brand-green-900 px-3 py-1.5 text-white">
            <div className="h-7 w-7 rounded-full bg-brand-gold-500/80 grid place-items-center text-brand-green-900 font-bold text-[0.82rem]">
              م
            </div>
            <div className="hidden lg:flex flex-col leading-tight">
              <span className="text-[0.78rem] font-semibold">مكتب سمو المحافظ</span>
              <span className="text-[0.68rem] text-brand-gold-400">مستخدم تنفيذي</span>
            </div>
          </div>
        </div>
      </div>
      <div className="px-6 pb-2">
        <DemoBanner />
      </div>
    </header>
  );
}

export function DemoBanner() {
  return (
    <div className="flex items-center gap-2 rounded-md bg-brand-gold-400/25 border border-brand-gold-500/40 px-3 py-1.5 text-[0.76rem] text-brand-green-900">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-gold-700" />
      <strong>بيانات تجريبية</strong>
      <span className="opacity-80">— لأغراض العرض فقط. لا تمثّل أرقاماً حكومية معتمدة.</span>
    </div>
  );
}
