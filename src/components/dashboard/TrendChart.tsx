"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { TrendDataPoint } from "@/types";

interface TrendChartProps {
  data: TrendDataPoint[];
  threshold?: number;
  color?: string;
  label?: string;
}

interface TooltipEntry {
  color: string;
  name: string;
  value: number;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-neutral-200 rounded-lg px-4 py-3 shadow-card text-[15px]">
      <p className="text-neutral-500 mb-1 font-medium">{label}</p>
      {payload.map((entry, i: number) => (
        <p key={i} style={{ color: entry.color }} className="font-bold text-[16px]">
          {entry.name}: {entry.value.toFixed(1)}%
        </p>
      ))}
    </div>
  );
};

export function TrendChart({ data, threshold, color = "#4B2BE3", label = "저LTV 비율" }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <LineChart data={data} margin={{ top: 10, right: 24, bottom: 4, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ECEEF2" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 14, fill: "#5A6272", fontWeight: 500 }}
          tickLine={false}
          axisLine={false}
          dy={6}
        />
        <YAxis
          tick={{ fontSize: 14, fill: "#5A6272", fontWeight: 500 }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v}%`}
          width={44}
        />
        <Tooltip content={<CustomTooltip />} />
        {threshold && (
          <ReferenceLine
            y={threshold}
            stroke="#DC2626"
            strokeDasharray="4 4"
            label={{ value: "임계치", position: "insideTopRight", fontSize: 13, fill: "#DC2626", fontWeight: 600 }}
          />
        )}
        <Line
          type="monotone"
          dataKey="value"
          name={label}
          stroke={color}
          strokeWidth={2.5}
          dot={false}
          activeDot={{ r: 5, fill: color }}
        />
        {data[0]?.baseline !== undefined && (
          <Line
            type="monotone"
            dataKey="baseline"
            name="기준선"
            stroke="#B0B8C5"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            dot={false}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
