"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { trackProgress } from "@/lib/selectors";

export function TrackBars() {
  const data = trackProgress().map((t) => ({
    nameAr: t.track.nameAr,
    nameShort: t.track.nameAr.length > 18 ? t.track.nameAr.slice(0, 16) + "…" : t.track.nameAr,
    planned: t.planned,
    actual: t.actual,
    color: t.track.color,
    count: t.count,
  }));

  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer>
        <BarChart data={data} layout="vertical" margin={{ top: 8, right: 12, left: 60, bottom: 8 }}>
          <CartesianGrid horizontal={false} stroke="#EEF2EC" />
          <XAxis type="number" domain={[0, 100]} stroke="#718078" fontSize={11} tickFormatter={(v) => `${v}٪`} />
          <YAxis
            type="category"
            dataKey="nameShort"
            stroke="#172D25"
            fontSize={11.5}
            width={160}
            tick={{ textAnchor: "end" }}
          />
          <Tooltip
            cursor={{ fill: "rgba(23,45,37,0.04)" }}
            contentStyle={{ borderRadius: 10, border: "1px solid #E1E7E2", fontFamily: "Tajawal" }}
            formatter={(v: number, name) => [`${v}٪`, name === "actual" ? "فعلي" : "مخطط"]}
            labelFormatter={(l: string, items: any) => {
              const d = items?.[0]?.payload;
              return d ? `${d.nameAr} — ${d.count} مشروع` : l;
            }}
          />
          <Bar dataKey="planned" fill="#D5DCD6" radius={[6, 6, 6, 6]} barSize={10} name="مخطط" />
          <Bar dataKey="actual" radius={[6, 6, 6, 6]} barSize={14} name="فعلي">
            {data.map((d, i) => <Cell key={i} fill={d.color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
