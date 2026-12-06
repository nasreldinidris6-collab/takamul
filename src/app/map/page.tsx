import { TopBar } from "@/components/TopBar";
import MapWrapper from "@/components/MapWrapper";

export default function MapPage() {
  return (
    <>
      <TopBar titleAr="الخارطة المكانية للمشاريع" subtitleAr="التوزيع الجغرافي لمشاريع ومبادرات محافظة الخرج" />
      <div className="p-6">
        <div className="card p-0 overflow-hidden">
          <MapWrapper height={720} />
        </div>
      </div>
    </>
  );
}
