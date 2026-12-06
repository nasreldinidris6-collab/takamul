import { TopBar } from "@/components/TopBar";
import { Card, CardHeader, StatusPill } from "@/components/ui/Card";
import { INITIATIVES } from "@/data/initiatives";
import { entityById } from "@/data/entities";
import { trackById } from "@/data/tracks";
import { fmt } from "@/lib/utils";

const STAGES = [
  { id: "discovery", labelAr: "الاستكشاف" },
  { id: "alignment", labelAr: "المواءمة" },
  { id: "planning", labelAr: "التخطيط" },
  { id: "enablement", labelAr: "التمكين" },
  { id: "execution", labelAr: "التنفيذ" },
  { id: "measurement", labelAr: "القياس" },
] as const;

export default function InitiativesPage() {
  return (
    <>
      <TopBar titleAr="المبادرات التنموية" subtitleAr="دورة حياة المبادرة حسب منهجية تكامل التشغيلية" />

      <div className="p-6 space-y-5">
        <div className="card p-5">
          <CardHeader titleAr="لوحة المراحل" subtitleAr="توزيع المبادرات حسب المرحلة الحالية في دورة الحياة" />
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {STAGES.map((s, i) => {
              const items = INITIATIVES.filter((x) => x.stage === s.id);
              return (
                <div key={s.id} className="rounded-xl border border-brand-border bg-white p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[0.76rem] font-semibold text-brand-muted">
                      {i + 1}. {s.labelAr}
                    </span>
                    <span className="text-[1.3rem] font-extrabold text-brand-green-900 nums">{items.length}</span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {items.slice(0, 4).map((it) => (
                      <li key={it.id} className="text-[0.76rem] text-brand-ink truncate">• {it.nameAr}</li>
                    ))}
                    {items.length > 4 && (
                      <li className="text-[0.7rem] text-brand-muted">+ {items.length - 4} مبادرة</li>
                    )}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <CardHeader titleAr="جميع المبادرات" subtitleAr={`${INITIATIVES.length} مبادرة`} />
          <div className="overflow-x-auto rounded-xl border border-brand-border bg-white">
            <table className="min-w-full text-[0.85rem]">
              <thead className="bg-brand-ivory text-brand-muted text-[0.72rem] uppercase">
                <tr>
                  <th className="text-right px-4 py-3">المبادرة</th>
                  <th className="text-right px-4 py-3">المسار</th>
                  <th className="text-right px-4 py-3">الجهة المالكة</th>
                  <th className="text-right px-4 py-3">المرحلة</th>
                  <th className="text-right px-4 py-3">مؤشر النجاح</th>
                  <th className="text-right px-4 py-3">تاريخ الاستحقاق</th>
                </tr>
              </thead>
              <tbody>
                {INITIATIVES.map((i) => {
                  const tracks = i.trackIds.map(trackById).filter(Boolean);
                  const owner = entityById(i.ownerEntityId);
                  const stageLabel = STAGES.find((s) => s.id === i.stage)?.labelAr ?? "—";
                  return (
                    <tr key={i.id} className="border-t border-brand-border hover:bg-brand-ivory/50">
                      <td className="px-4 py-3 font-semibold text-brand-ink">{i.nameAr}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {tracks.map((t) => (
                            <span key={t!.id} className="text-[0.7rem] rounded-full px-2 py-0.5 font-semibold" style={{ background: `${t!.color}18`, color: t!.color }}>{t!.nameAr}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[0.8rem]">{owner?.nameAr ?? "—"}</td>
                      <td className="px-4 py-3"><StatusPill tone={i.stage === "measurement" ? "ok" : i.stage === "execution" ? "info" : "neutral"}>{stageLabel}</StatusPill></td>
                      <td className="px-4 py-3 text-[0.8rem] text-brand-ink">{i.kpiAr}</td>
                      <td className="px-4 py-3 text-[0.8rem] text-brand-muted">{fmt.date(i.dueDate)}</td>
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
