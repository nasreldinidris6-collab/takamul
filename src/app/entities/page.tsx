import { TopBar } from "@/components/TopBar";
import { CardHeader, StatusPill } from "@/components/ui/Card";
import { ENTITIES } from "@/data/entities";
import { trackById } from "@/data/tracks";
import { PROJECTS } from "@/data/projects";
import Link from "next/link";

export default function EntitiesPage() {
  return (
    <>
      <TopBar titleAr="الجهات الشريكة" subtitleAr={`${ENTITIES.length} جهة مشاركة في المنظومة التنموية`} />
      <div className="p-6">
        <div className="card p-5">
          <CardHeader titleAr="دليل الجهات" subtitleAr="الجهات الحكومية والشركاء المشاركين في مشاريع المحافظة" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {ENTITIES.map((e) => {
              const projects = PROJECTS.filter((p) => p.leadEntityId === e.id);
              const comp = e.compliance ?? 0;
              const compTone = comp >= 85 ? "ok" : comp >= 70 ? "warn" : "risk";
              return (
                <div key={e.id} className="card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-brand-ink text-[0.95rem]">{e.nameAr}</div>
                      <div className="text-[0.7rem] text-brand-muted mt-0.5">
                        {e.type === "govt" ? "جهة حكومية" : e.type === "municipal" ? "بلدية" : e.type === "private" ? "قطاع خاص" : e.type === "ngo" ? "غير ربحية" : "أكاديمية"}
                      </div>
                    </div>
                    <StatusPill tone={compTone as any}>التزام {comp}٪</StatusPill>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {e.trackIds.map((id) => {
                      const t = trackById(id);
                      return t ? (
                        <span key={id} className="text-[0.68rem] rounded-full px-2 py-0.5 font-semibold" style={{ background: `${t.color}18`, color: t.color }}>{t.nameAr}</span>
                      ) : null;
                    })}
                  </div>
                  <div className="mt-3 grid grid-cols-2 text-[0.78rem] text-brand-muted">
                    <div>المشاريع القائدة <span className="block text-brand-ink font-bold text-[1.1rem] nums">{projects.length}</span></div>
                    <div>الممثّل <span className="block text-brand-ink text-[0.82rem]">{e.representativeAr}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
