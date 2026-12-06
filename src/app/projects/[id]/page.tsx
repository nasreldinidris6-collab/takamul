import { TopBar } from "@/components/TopBar";
import { Card, CardHeader, StatusPill } from "@/components/ui/Card";
import { PROJECTS, projectById } from "@/data/projects";
import { entityById } from "@/data/entities";
import { trackById } from "@/data/tracks";
import { statusLabel, phaseLabel, statusColor } from "@/lib/selectors";
import { fmt, daysBetween } from "@/lib/utils";
import { notFound } from "next/navigation";
import { RISKS } from "@/data/risks";
import { DECISIONS } from "@/data/decisions";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const p = projectById(params.id);
  if (!p) return notFound();
  const lead = entityById(p.leadEntityId);
  const partners = p.partnerEntityIds.map(entityById).filter(Boolean);
  const tracks = p.trackIds.map(trackById).filter(Boolean);
  const relatedRisks = RISKS.filter((r) => r.projectId === p.id);
  const relatedDecisions = DECISIONS.filter((d) => d.relatedProjectIds.includes(p.id));
  const variance = p.actualProgress - p.plannedProgress;
  const daysLeft = daysBetween(new Date().toISOString(), p.plannedEndDate);

  const tone: any =
    p.status === "completed" ? "ok" : p.status === "active" ? "ok" :
    p.status === "delayed" ? "warn" : p.status === "at_risk" ? "risk" : "neutral";

  return (
    <>
      <TopBar titleAr={p.nameAr} subtitleAr={`${p.code} • ${lead?.nameAr ?? ""}`} />
      <div className="p-6 space-y-5">
        <div className="flex items-center gap-2 text-[0.78rem] text-brand-muted">
          <Link href="/projects" className="hover:text-brand-green-800">المشاريع</Link>
          <ChevronRight size={14} />
          <span className="text-brand-ink">{p.code}</span>
        </div>

        {/* Header card */}
        <div className="card p-5">
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex-1 min-w-[260px]">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <StatusPill tone={tone}>{statusLabel(p.status)}</StatusPill>
                <StatusPill tone="neutral">{phaseLabel(p.phase)}</StatusPill>
                {p.priority !== "normal" && <StatusPill tone="gold">{p.priority === "strategic" ? "استراتيجي" : "أولوية عالية"}</StatusPill>}
                {!p.verified && <StatusPill tone="warn">غير موثّق</StatusPill>}
                {tracks.map((t) => (
                  <span key={t!.id} className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold" style={{ background: `${t!.color}18`, color: t!.color }}>
                    <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: t!.color }} /> {t!.nameAr}
                  </span>
                ))}
              </div>
              <h2 className="text-[1.5rem] font-bold text-brand-ink leading-tight">{p.nameAr}</h2>
              <p className="text-[0.92rem] text-brand-muted mt-2 max-w-3xl">{p.descriptionAr}</p>
            </div>

            <div className="w-full md:w-[340px] rounded-xl border border-brand-border bg-brand-ivory/50 p-4">
              <div className="h-section">نسبة الإنجاز</div>
              <div className="flex items-end gap-2 mt-1">
                <div className="text-[3rem] leading-none font-black nums" style={{ color: statusColor(p.status) }}>{p.actualProgress}٪</div>
                <div className="pb-1.5 text-[0.78rem] text-brand-muted">من {p.plannedProgress}٪ مخطط</div>
              </div>
              <div className="mt-2 relative h-3 rounded-full bg-white border border-brand-border overflow-hidden">
                <div className="absolute inset-y-0 right-0" style={{ width: `${p.actualProgress}%`, background: statusColor(p.status) }} />
                <div className="absolute top-0 bottom-0 w-[2px] bg-brand-gold-600" style={{ right: `${p.plannedProgress}%` }} />
              </div>
              <div className={"mt-2 text-[0.82rem] font-semibold nums " + (variance >= 0 ? "text-status-ok" : "text-status-risk")}>
                الانحراف: {variance >= 0 ? "+" : ""}{variance} نقطة
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Core info */}
          <div className="card p-5 lg:col-span-2 space-y-4">
            <CardHeader titleAr="معلومات المشروع" />
            <dl className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 text-[0.86rem]">
              <Field labelAr="الجهة القائدة" value={lead?.nameAr ?? "—"} />
              <Field labelAr="الجهات الشريكة" value={partners.map((e) => e!.nameAr).join("، ") || "—"} />
              <Field labelAr="الموقع" value={p.location.areaAr} />
              <Field labelAr="تاريخ البدء" value={fmt.date(p.startDate)} />
              <Field labelAr="التسليم المخطط" value={fmt.date(p.plannedEndDate)} />
              <Field labelAr="التسليم المتوقع" value={p.forecastEndDate ? fmt.date(p.forecastEndDate) : "—"} />
              <Field labelAr="الموازنة المعتمدة" value={fmt.money(p.budgetApproved)} />
              <Field labelAr="المصروف" value={fmt.money(p.budgetSpent)} />
              <Field labelAr="نسبة الصرف" value={p.budgetApproved && p.budgetSpent ? fmt.pct((p.budgetSpent / p.budgetApproved) * 100) : "—"} />
              <Field labelAr="الأيام المتبقية" value={daysLeft >= 0 ? `${daysLeft} يوم` : `متأخر ${-daysLeft} يوم`} />
              <Field labelAr="آخر تحديث" value={fmt.date(p.lastUpdate)} />
              <Field labelAr="حالة التوثيق" value={p.verified ? "موثّق" : "قيد التحقق"} />
            </dl>
          </div>

          {/* Milestones */}
          <div className="card p-5">
            <CardHeader titleAr="المعالم الرئيسية" />
            {p.milestones.length === 0 ? (
              <p className="text-brand-muted text-[0.85rem]">لا توجد معالم مسجّلة.</p>
            ) : (
              <ol className="space-y-3">
                {p.milestones.map((m) => (
                  <li key={m.id} className="flex items-start gap-3">
                    <div className={"mt-1 h-5 w-5 rounded-full grid place-items-center text-[0.65rem] font-bold shrink-0 " + (m.completed ? "bg-status-ok text-white" : "bg-white border border-brand-border text-brand-muted")}>
                      {m.completed ? "✓" : ""}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={"text-[0.88rem] font-semibold " + (m.completed ? "text-brand-ink" : "text-brand-ink")}>{m.title}</div>
                      <div className="text-[0.72rem] text-brand-muted">{fmt.date(m.dueDate)}{m.completed && " • مُنجَز"}</div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>

        {/* Related */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card p-5">
            <CardHeader titleAr="المعوّقات المرتبطة" subtitleAr={`${relatedRisks.length} معوّق`} />
            {relatedRisks.length === 0 && <p className="text-brand-muted text-[0.85rem]">لا توجد معوّقات مرتبطة.</p>}
            <ul className="space-y-2">
              {relatedRisks.map((r) => (
                <li key={r.id} className="rounded-lg border border-brand-border p-3">
                  <div className="flex items-center gap-2">
                    <StatusPill tone={r.severity === "critical" ? "crit" : r.severity === "high" ? "risk" : r.severity === "medium" ? "warn" : "neutral"}>
                      {r.severity === "critical" ? "حرج" : r.severity === "high" ? "عالٍ" : r.severity === "medium" ? "متوسط" : "منخفض"}
                    </StatusPill>
                    <span className="font-semibold text-brand-ink text-[0.88rem]">{r.titleAr}</span>
                  </div>
                  <p className="text-[0.78rem] text-brand-muted mt-1">{r.descriptionAr}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-5">
            <CardHeader titleAr="القرارات ذات الصلة" subtitleAr={`${relatedDecisions.length} قرار`} />
            {relatedDecisions.length === 0 && <p className="text-brand-muted text-[0.85rem]">لا توجد قرارات مرتبطة.</p>}
            <ul className="space-y-2">
              {relatedDecisions.map((d) => (
                <li key={d.id} className="rounded-lg border border-brand-border p-3">
                  <div className="flex items-center gap-2">
                    <StatusPill tone={d.status === "approved" ? "ok" : d.status === "under_review" ? "warn" : "neutral"}>
                      {d.status === "approved" ? "معتمد" : d.status === "under_review" ? "قيد المراجعة" : d.status === "drafted" ? "مسودة" : d.status}
                    </StatusPill>
                    <span className="font-semibold text-brand-ink text-[0.88rem]">{d.titleAr}</span>
                  </div>
                  <p className="text-[0.78rem] text-brand-muted mt-1">{d.summaryAr}</p>
                  <div className="text-[0.72rem] text-brand-muted mt-1">تاريخ الاستحقاق: {fmt.date(d.dueDate)}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

function Field({ labelAr, value }: { labelAr: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.72rem] text-brand-muted">{labelAr}</dt>
      <dd className="text-brand-ink font-medium nums">{value}</dd>
    </div>
  );
}
