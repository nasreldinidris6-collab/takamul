"use client";
import dynamic from "next/dynamic";
const MapView = dynamic(() => import("./MapView").then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="grid place-items-center bg-brand-ivory text-brand-muted text-[0.88rem]" style={{ height: 480 }}>
      جاري تحميل الخارطة…
    </div>
  ),
});
export default function MapWrapper(props: { height?: number }) {
  return <MapView {...props} />;
}
