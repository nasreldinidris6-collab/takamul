"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { countByStatus, statusLabel, statusColor } from "@/lib/selectors";
import type { ProjectStatus } from "@/lib/types";

export function StatusDonut() {
  const counts = countByStatus();
  const data = (Object.keys(counts) as ProjectStatus[])
    .filter((k) => counts[k] > 0)
    .map((k) => ({ nameAr: statusLabel(k), value: counts[k], fill: statusColor(k) }));

  const total = data.reduce((a, b) => a + b.value, 0);

  return (
    <div className="h-[260px] w-full relative">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="nameAr" innerRadius={62} outerRadius={92} strokeWidth={2} stroke="#fff">
            {data.map((d, i) => <Cell key={i} fill={d.fill} />)}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: 10, border: "1px solid #E1E7E2", fontFamily: "Tajawal" }}
            formatter={(v: number, k) => [`${v} مشروع`, k]}
          />
          <Legend
            iconType="circle"
            wrapperStyle={{ fontSize: 11.5, fontFamily: "Tajawal" }}
            formatter={(v) => <span className="text-brand-ink">{v}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1">
        <div className="text-[1.75rem] font-extrabold text-brand-ink nums">{total}</div>
        <div className="text-[0.7rem] text-brand-muted -mt-1">إجمالي المشاريع</div>
      </div>
    </div>
  );
}
