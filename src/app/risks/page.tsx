import { TopBar } from "@/components/TopBar";
import { CardHeader, StatusPill } from "@/components/ui/Card";
import { RISKS } from "@/data/risks";
import { entityById } from "@/data/entities";
import { projectById } from "@/data/projects";
import { fmt } from "@/lib/utils";
import Link from "next/link";

const SEV = {
  critical: { labelAr: "حرج", tone: "crit" as const },
  high: { labelAr: "عالٍ", tone: "risk" as const },
  medium: { labelAr: "متوسط", tone: "warn" as const },
  low: { labelAr: "منخفض", tone: "neutral" as const },
};

const STATUS = {
  new: "جديد",
  in_progress: "قيد المعالجة",
  coordinating: "جارٍ التنسيق",
  escalation_required: "يتطلّب تصعيداً",
  awaiting_decision: "بانتظار قرار",
  resolved: "تمّت المعالجة",
  closed: "مغلق",
};

export default function RisksPage() {
  const sorted = RISKS.slice().sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return order[a.severity] - order[b.severity];
  });
  const open = RISKS.filter((r) => r.status !== "closed" && r.status !== "resolved").length;
  const crit = RISKS.filter((r) => r.severity === "critical").length;

  return (
    <>
      <TopBar titleAr="المعوّقات والمخاطر" subtitleAr={`${open} معوّق مفتوح — ${crit} منها بدرجة حرجة`} />
      <div className="p-6">
        <div className="card p-5">
          <CardHeader titleAr="قائمة المعوّقات" subtitleAr="مرتّبة حسب شدّة الأثر والعاجلية" />
          <div className="overflow-x-auto rounded-xl border border-brand-border bg-white">
            <table className="min-w-full text-[0.86rem]">
              <thead className="bg-brand-ivory text-brand-muted text-[0.72rem] uppercase">
                <tr>
                  <th className="text-right px-4 py-3">المعوّق</th>
                  <th className="text-right px-4 py-3">الشدّة</th>
                  <th className="text-right px-4 py-3">الحالة</th>
                  <th className="text-right px-4 py-3">الجهة</th>
                  <th className="text-right px-4 py-3">المشروع</th>
                  <th className="text-right px-4 py-3">المسؤول</th>
                  <th className="text-right px-4 py-3">الاستحقاق</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((r) => {
                  const ent = entityById(r.entityId);
                  const proj = r.projectId ? projectById(r.projectId) : null;
                  return (
                    <tr key={r.id} className="border-t border-brand-border hover:bg-brand-ivory/50">
                      <td className="px-4 py-3">
                        <div className="font-semibold text-brand-ink">{r.titleAr}</div>
                        <div className="text-[0.74rem] text-brand-muted">{r.descriptionAr}</div>
                      </td>
                      <td className="px-4 py-3"><StatusPill tone={SEV[r.severity].tone}>{SEV[r.severity].labelAr}</StatusPill></td>
                      <td className="px-4 py-3 text-[0.8rem]">{STATUS[r.status]}</td>
                      <td className="px-4 py-3 text-[0.8rem]">{ent?.nameAr ?? "—"}</td>
                      <td className="px-4 py-3 text-[0.8rem]">
                        {proj ? <Link href={`/projects/${proj.id}`} className="text-brand-green-800 hover:underline">{proj.nameAr}</Link> : "—"}
                      </td>
                      <td className="px-4 py-3 text-[0.8rem]">{r.ownerAr}</td>
                      <td className="px-4 py-3 text-[0.8rem]">{r.dueDate ? fmt.date(r.dueDate) : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
