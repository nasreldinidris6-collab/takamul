"use client";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { monthlyTrend } from "@/lib/selectors";

export function TrendChart() {
  const data = monthlyTrend();
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -8, bottom: 8 }}>
          <defs>
            <linearGradient id="gPlanned" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B49A50" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#B49A50" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="gActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#086348" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#086348" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#EEF2EC" />
          <XAxis dataKey="period" stroke="#718078" fontSize={11} />
          <YAxis stroke="#718078" fontSize={11} tickFormatter={(v) => `${v}٪`} domain={[0, 100]} />
          <Tooltip
            contentStyle={{ borderRadius: 10, border: "1px solid #E1E7E2", fontFamily: "Tajawal" }}
            formatter={(v: number, k) => [`${v}٪`, k === "planned" ? "مخطط" : "فعلي"]}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => (v === "planned" ? "مخطط" : "فعلي")} />
          <Area type="monotone" dataKey="planned" stroke="#B49A50" strokeWidth={2} fill="url(#gPlanned)" strokeDasharray="4 4" />
          <Area type="monotone" dataKey="actual" stroke="#086348" strokeWidth={2.5} fill="url(#gActual)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
