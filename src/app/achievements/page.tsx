import { TopBar } from "@/components/TopBar";
import { CardHeader, StatusPill } from "@/components/ui/Card";
import { ACHIEVEMENTS } from "@/data/achievements";
import { entityById } from "@/data/entities";
import { projectById } from "@/data/projects";
import { trackById } from "@/data/tracks";
import { fmt } from "@/lib/utils";
import Link from "next/link";

export default function AchievementsPage() {
  const verified = ACHIEVEMENTS.filter((a) => a.verified).length;
  const beneficiaries = ACHIEVEMENTS.reduce((a, b) => a + (b.beneficiaries ?? 0), 0);
  return (
    <>
      <TopBar titleAr="منجزات محافظة الخرج" subtitleAr={`${verified} إنجاز موثّق — المستفيدون التقديريون: ${fmt.num(beneficiaries)}`} />
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {ACHIEVEMENTS.map((a) => {
            const ent = entityById(a.entityId);
            const proj = a.projectId ? projectById(a.projectId) : null;
            const tracks = a.trackIds.map(trackById).filter(Boolean);
            return (
              <div key={a.id} className="card p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <StatusPill tone={a.verified ? "ok" : "warn"}>{a.verified ? "موثّق" : "قيد التحقق"}</StatusPill>
                  <span className="text-[0.72rem] text-brand-muted">{fmt.date(a.dateAchieved)}</span>
                </div>
                <div className="font-bold text-brand-ink text-[1rem] leading-snug">{a.titleAr}</div>
                <p className="text-[0.82rem] text-brand-muted mt-1.5">{a.descriptionAr}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {tracks.map((t) => (
                    <span key={t!.id} className="text-[0.68rem] rounded-full px-2 py-0.5 font-semibold" style={{ background: `${t!.color}18`, color: t!.color }}>{t!.nameAr}</span>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-brand-border text-[0.76rem] text-brand-muted space-y-0.5">
                  <div>الجهة: <span className="text-brand-ink">{ent?.nameAr}</span></div>
                  {proj && <div>المشروع: <Link href={`/projects/${proj.id}`} className="text-brand-green-800 hover:underline">{proj.nameAr}</Link></div>}
                  {a.beneficiaries && <div>المستفيدون التقديريون: <span className="text-brand-ink nums">{fmt.num(a.beneficiaries)}</span></div>}
                  <div>ملفات الإثبات: <span className="text-brand-ink nums">{a.evidenceCount}</span></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
