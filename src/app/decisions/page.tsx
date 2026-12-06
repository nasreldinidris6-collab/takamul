import { TopBar } from "@/components/TopBar";
import { CardHeader, StatusPill } from "@/components/ui/Card";
import { DECISIONS } from "@/data/decisions";
import { entityById } from "@/data/entities";
import { projectById } from "@/data/projects";
import { fmt } from "@/lib/utils";
import Link from "next/link";

const STATUS = {
  drafted: { ar: "مسودة", tone: "neutral" as const },
  under_review: { ar: "قيد المراجعة", tone: "warn" as const },
  approved: { ar: "معتمد", tone: "ok" as const },
  implementing: { ar: "قيد التنفيذ", tone: "info" as const },
  completed: { ar: "منجز", tone: "ok" as const },
  returned: { ar: "أُعيد للتوضيح", tone: "risk" as const },
};

export default function DecisionsPage() {
  return (
    <>
      <TopBar titleAr="القرارات والتوجيهات" subtitleAr={`${DECISIONS.length} قرار — مركز متابعة القرارات التنفيذية`} />
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {Object.entries(STATUS).map(([k, v]) => {
            const n = DECISIONS.filter((d) => d.status === k).length;
            return (
              <div key={k} className="card p-3 text-center">
                <div className="text-[0.7rem] text-brand-muted">{v.ar}</div>
                <div className="text-[1.5rem] font-extrabold text-brand-ink nums">{n}</div>
              </div>
            );
          })}
        </div>

        <div className="card p-5">
          <CardHeader titleAr="قائمة القرارات" />
          <ul className="space-y-3">
            {DECISIONS.map((d) => {
              const ent = entityById(d.requestingEntityId);
              const projs = d.relatedProjectIds.map(projectById).filter(Boolean);
              return (
                <li key={d.id} className="rounded-xl border border-brand-border p-4 hover:border-brand-green-700 transition">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <StatusPill tone={STATUS[d.status].tone}>{STATUS[d.status].ar}</StatusPill>
                    <span className="text-[0.72rem] text-brand-muted">الاستحقاق: {fmt.date(d.dueDate)}</span>
                  </div>
                  <div className="font-semibold text-brand-ink text-[0.98rem]">{d.titleAr}</div>
                  <p className="text-[0.82rem] text-brand-muted mt-1">{d.summaryAr}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[0.74rem] text-brand-muted">
                    <span>الجهة الطالبة: <span className="text-brand-ink">{ent?.nameAr}</span></span>
                    {d.implementationOwnerAr && <span>• مالك التنفيذ: <span className="text-brand-ink">{d.implementationOwnerAr}</span></span>}
                    {projs.length > 0 && (
                      <span>• المشاريع: {projs.map((p) => (
                        <Link key={p!.id} href={`/projects/${p!.id}`} className="text-brand-green-800 hover:underline ml-2">{p!.nameAr}</Link>
                      ))}</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
