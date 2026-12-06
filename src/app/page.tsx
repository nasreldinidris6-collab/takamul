import { TopBar } from "@/components/TopBar";
import { KpiCard } from "@/components/ui/KpiCard";
import { Card, CardHeader, StatusPill } from "@/components/ui/Card";
import { TrackBars } from "@/components/charts/TrackBars";
import { TrendChart } from "@/components/charts/TrendChart";
import { StatusDonut } from "@/components/charts/StatusDonut";
import { EntityCompliance } from "@/components/charts/EntityCompliance";
import { AttentionPanel } from "@/components/AttentionPanel";
import { ProjectTable } from "@/components/ProjectTable";
import MapWrapper from "@/components/MapWrapper";
import Link from "next/link";
import { ChevronLeft, Clock } from "lucide-react";
import { kpis, upcomingMilestones } from "@/lib/selectors";
import { INDICATORS } from "@/data/indicators";
import { TRACKS } from "@/data/tracks";
import { fmt } from "@/lib/utils";

export default function DashboardPage() {
  const k = kpis();
  const milestones = upcomingMilestones(5);

  return (
    <>
      <TopBar
        titleAr="لوحة القيادة التنفيذية"
        subtitleAr={`آخر تحديث: ${fmt.date(new Date().toISOString())} — دورة ٢٠٢٧–٢٠٣٠`}
      />

      <div className="p-6 space-y-6">
        {/* HERO: Overall progress */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-5 card p-5 relative overflow-hidden">
            <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-brand-green-800/8" />
            <div className="absolute -bottom-20 -right-14 h-56 w-56 rounded-full bg-brand-gold-500/8" />
            <div className="relative">
              <div className="h-section">نسبة إنجاز المحفظة</div>
              <div className="mt-1 flex items-end gap-3">
                <div className="text-[4.2rem] leading-none font-black text-brand-green-900 nums">
                  {k.progressActual}<span className="text-[1.8rem] text-brand-gold-600">٪</span>
                </div>
                <div className="pb-2">
                  <div className="text-[0.82rem] text-brand-muted">مقابل مخطط {k.progressPlanned}٪</div>
                  <div className={"text-[0.88rem] font-semibold nums " + (k.variance >= 0 ? "text-status-ok" : "text-status-risk")}>
                    {k.variance >= 0 ? "▲ +" : "▼ "}{k.variance} نقطة
                  </div>
                </div>
              </div>

              {/* Comparison bar */}
              <div className="mt-4">
                <div className="relative h-5 w-full rounded-full bg-brand-ivory overflow-hidden">
                  <div className="absolute inset-y-0 right-0 rounded-full bg-gradient-to-l from-brand-green-700 to-brand-green-800" style={{ width: `${k.progressActual}%` }} />
                  <div className="absolute top-0 bottom-0 w-[2px] bg-brand-gold-600" style={{ right: `${k.progressPlanned}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-[0.7rem] text-brand-muted">
                  <span>٠٪</span>
                  <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full bg-brand-green-800" /> فعلي {k.progressActual}٪</span>
                  <span className="flex items-center gap-1"><span className="inline-block h-2 w-2 rounded-full bg-brand-gold-600" /> مخطط {k.progressPlanned}٪</span>
                  <span>١٠٠٪</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <MiniStat labelAr="مشاريع نشطة" value={k.activeProjects} tone="ok" />
                <MiniStat labelAr="متأخرة" value={k.delayedProjects} tone="warn" />
                <MiniStat labelAr="تحت الخطر" value={k.atRiskProjects} tone="risk" />
              </div>
            </div>
          </div>

          {/* KPI stack */}
          <div className="xl:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-3">
            <KpiCard
              labelAr="إجمالي المشاريع"
              value={fmt.num(k.totalProjects)}
              unitAr="مشروع"
              href="/projects"
              accent="green"
              footAr={`${k.completedProjects} مكتمل • ${k.activeProjects} قيد التنفيذ`}
            />
            <KpiCard
              labelAr="المبادرات التنموية"
              value={fmt.num(k.totalInitiatives)}
              unitAr="مبادرة"
              href="/initiatives"
              accent="gold"
              footAr="عبر ٦ مراحل من دورة الحياة"
            />
            <KpiCard
              labelAr="الجهات المشاركة"
              value={fmt.num(k.totalEntities)}
              unitAr="جهة"
              href="/entities"
              accent="info"
              footAr="تتضمن جهات حكومية وشركاء"
            />
            <KpiCard
              labelAr="المنجزات الموثّقة"
              value={fmt.num(k.verifiedAchievements)}
              unitAr="إنجاز"
              href="/achievements"
              accent="green"
              trendAr="آخر 30 يوم"
              trendTone="up"
            />
            <KpiCard
              labelAr="معوّقات مفتوحة"
              value={fmt.num(k.openRisks)}
              unitAr="معوّق"
              href="/risks"
              accent="warn"
              trendAr={`${k.criticalRisks} حرج`}
              trendTone="crit"
            />
            <KpiCard
              labelAr="قرارات تنتظر الاعتماد"
              value={fmt.num(k.pendingDecisions)}
              unitAr="قرار"
              href="/decisions"
              accent="crit"
              trendAr="أولوية تنفيذية"
              trendTone="warn"
            />
          </div>
        </section>

        {/* ATTENTION PANEL */}
        <section className="card p-5">
          <CardHeader
            titleAr="ما يتطلّب اهتمام سمو المحافظ"
            subtitleAr="بنود مرتّبة حسب الأثر والعاجلية — اضغط للعرض الكامل"
            actions={
              <Link href="/risks" className="text-[0.78rem] font-semibold text-brand-green-800 hover:underline inline-flex items-center gap-1">
                عرض الكل <ChevronLeft size={14} />
              </Link>
            }
          />
          <AttentionPanel />
        </section>

        {/* CHARTS ROW 1 */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 card p-5">
            <CardHeader titleAr="التقدّم حسب المسار التنموي" subtitleAr="المقارنة بين المخطط والفعلي عبر المسارات السبعة" />
            <TrackBars />
          </div>
          <div className="xl:col-span-4 card p-5">
            <CardHeader titleAr="توزيع المشاريع حسب الحالة" />
            <StatusDonut />
          </div>
        </section>

        {/* CHARTS ROW 2 */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7 card p-5">
            <CardHeader titleAr="أداء المحفظة عبر الزمن" subtitleAr="الإنجاز التراكمي ربع السنوي (مخطط مقابل فعلي)" />
            <TrendChart />
          </div>

          <div className="xl:col-span-5 card p-5">
            <CardHeader
              titleAr="التزام الجهات بتحديث البيانات"
              subtitleAr="نسبة انتظام تحديث البيانات التشغيلية"
              actions={<Link href="/entities" className="text-[0.78rem] font-semibold text-brand-green-800 hover:underline inline-flex items-center gap-1">كل الجهات <ChevronLeft size={14} /></Link>}
            />
            <EntityCompliance />
          </div>
        </section>

        {/* MAP + MILESTONES */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-8 card p-0 overflow-hidden">
            <div className="p-5 pb-3 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[1.02rem] font-bold text-brand-ink">التوزيع الجغرافي للمشاريع</h3>
                <p className="text-[0.78rem] text-brand-muted mt-0.5">محافظة الخرج — {k.totalProjects} موقع مشروع</p>
              </div>
              <Link href="/map" className="text-[0.78rem] font-semibold text-brand-green-800 hover:underline inline-flex items-center gap-1">
                الخارطة الكاملة <ChevronLeft size={14} />
              </Link>
            </div>
            <MapWrapper height={420} />
          </div>

          <div className="xl:col-span-4 card p-5">
            <CardHeader titleAr="معالم قادمة" subtitleAr="أهم المعالم في الـ ٩٠ يوماً القادمة" />
            <ul className="space-y-3">
              {milestones.map((m, i) => (
                <li key={i}>
                  <Link href={`/projects/${m.projectId}`} className="block group">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 h-8 w-8 rounded-lg bg-brand-green-900 text-white grid place-items-center text-[0.72rem] font-bold leading-tight text-center">
                        {fmt.dateShort(m.dueDate)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[0.88rem] font-semibold text-brand-ink group-hover:text-brand-green-800 truncate">{m.title}</div>
                        <div className="text-[0.74rem] text-brand-muted truncate">{m.nameAr}</div>
                      </div>
                      <Clock size={14} className="text-brand-muted shrink-0 mt-1" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PROJECTS TABLE */}
        <section className="card p-5">
          <CardHeader
            titleAr="أبرز المشاريع الاستراتيجية"
            subtitleAr="المشاريع ذات الأولوية الاستراتيجية والعالية"
            actions={<Link href="/projects" className="text-[0.78rem] font-semibold text-brand-green-800 hover:underline inline-flex items-center gap-1">كل المشاريع <ChevronLeft size={14} /></Link>}
          />
          <ProjectTable showFilters={false} limit={8} compact />
        </section>

        {/* INDICATORS + TRACKS */}
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-7 card p-5">
            <CardHeader titleAr="أبرز المؤشرات التنموية" subtitleAr="المؤشرات الرئيسية مقابل المستهدفات" />
            <ul className="divide-y divide-brand-border">
              {INDICATORS.slice(0, 6).map((ind) => {
                const pct = ind.target ? Math.min(100, Math.max(0, ind.betterIs === "higher" ? ((ind.actual ?? 0) / ind.target) * 100 : (ind.target / Math.max(0.001, ind.actual ?? 0.001)) * 100)) : 0;
                const tone = pct >= 85 ? "ok" : pct >= 60 ? "warn" : "risk";
                return (
                  <li key={ind.id} className="py-3 flex items-center gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="text-[0.88rem] font-semibold text-brand-ink truncate">{ind.nameAr}</div>
                      <div className="text-[0.72rem] text-brand-muted">{ind.period} • المصدر: {ind.source}{!ind.verified && " • غير موثّق"}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="nums text-[0.95rem] font-bold text-brand-ink">{ind.actual ?? "—"}</span>
                      <span className="text-brand-muted text-[0.72rem]">/ {ind.target ?? "—"} {ind.unit}</span>
                    </div>
                    <div className="h-2 w-28 rounded-full bg-brand-ivory overflow-hidden shrink-0">
                      <div
                        className={tone === "ok" ? "bg-status-ok h-full" : tone === "warn" ? "bg-status-warn h-full" : "bg-status-risk h-full"}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="xl:col-span-5 card p-5">
            <CardHeader titleAr="المسارات التنموية السبعة" subtitleAr="بوابات دخول لصفحة كل مسار" />
            <div className="grid grid-cols-2 gap-2.5">
              {TRACKS.map((t) => (
                <Link
                  key={t.id}
                  href={`/tracks/${t.id}`}
                  className="group rounded-xl border border-brand-border bg-white p-3 hover:border-brand-green-700 transition"
                >
                  <div className="h-1.5 w-10 rounded-full mb-2" style={{ background: t.color }} />
                  <div className="text-[0.86rem] font-semibold text-brand-ink group-hover:text-brand-green-800 leading-tight">{t.nameAr}</div>
                  <div className="text-[0.7rem] text-brand-muted mt-1">{t.nameEn}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <footer className="pt-2 pb-6 text-center text-[0.72rem] text-brand-muted">
          منصة تكامل — المشروع التنموي المتكامل لمحافظة الخرج • جميع الأرقام الظاهرة لأغراض العرض فقط ولا تمثّل بيانات حكومية معتمدة.
        </footer>
      </div>
    </>
  );
}

function MiniStat({ labelAr, value, tone }: { labelAr: string; value: number; tone: "ok" | "warn" | "risk" }) {
  const toneClass =
    tone === "ok" ? "text-status-ok" : tone === "warn" ? "text-status-warn" : "text-status-risk";
  return (
    <div className="rounded-xl border border-brand-border bg-brand-ivory/60 px-3 py-2.5">
      <div className="text-[0.7rem] text-brand-muted">{labelAr}</div>
      <div className={"text-[1.4rem] font-extrabold nums " + toneClass}>{value}</div>
    </div>
  );
}
