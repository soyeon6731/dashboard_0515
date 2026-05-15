"use client";

import { cn } from "@/lib/utils";

interface HeatmapCell {
  row: string;
  col: string;
  value: number;
}

interface RiskHeatmapProps {
  rows: string[];
  cols: string[];
  data: HeatmapCell[];
}

function getRiskColor(value: number): string {
  if (value >= 30) return "bg-red-100 text-critical-500 font-semibold";
  if (value >= 20) return "bg-orange-100 text-orange-600 font-semibold";
  if (value >= 10) return "bg-amber-50 text-warning-500";
  return "bg-green-50 text-success-500";
}

export function RiskHeatmap({ rows, cols, data }: RiskHeatmapProps) {
  const getValue = (row: string, col: string) =>
    data.find((d) => d.row === row && d.col === col)?.value ?? 0;

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[15px]">
        <thead>
          <tr>
            <th className="text-left px-3 py-2.5 text-neutral-500 font-medium w-32" />
            {cols.map((col) => (
              <th
                key={col}
                className="text-center px-3 py-2.5 text-neutral-500 font-semibold"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row}>
              <td className="px-3 py-2.5 text-neutral-600 font-semibold">{row}</td>
              {cols.map((col) => {
                const val = getValue(row, col);
                return (
                  <td key={col} className="px-3 py-2.5 text-center">
                    <span
                      className={cn(
                        "inline-block px-2.5 py-1.5 rounded-md text-[14px] font-semibold min-w-[56px]",
                        getRiskColor(val)
                      )}
                    >
                      {val.toFixed(1)}%
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 범례 */}
      <div className="flex items-center gap-5 mt-4 px-3 text-[14px] text-neutral-500">
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-green-100 inline-block" /> &lt;10%
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-amber-100 inline-block" /> 10~20%
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-orange-100 inline-block" /> 20~30%
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded bg-red-100 inline-block" /> ≥30%
        </span>
      </div>
    </div>
  );
}
