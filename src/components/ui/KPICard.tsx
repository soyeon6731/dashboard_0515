import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn, formatPercent } from "@/lib/utils";
import type { KPIMetric } from "@/types";

interface KPICardProps {
  metric: KPIMetric;
  className?: string;
}

function formatValue(value: number, unit: KPIMetric["unit"]): string {
  if (unit === "percent") return `${value.toFixed(1)}%`;
  if (unit === "currency") return `${(value / 10000).toFixed(0)}만원`;
  if (unit === "days") return `${value}일`;
  return value.toLocaleString("ko-KR");
}

const statusBorderColor: Record<string, string> = {
  normal: "border-l-success-500",
  warning: "border-l-warning-500",
  critical: "border-l-critical-500",
};

export function KPICard({ metric, className }: KPICardProps) {
  const isPositive = metric.trend > 0;
  const isNeutral = metric.trend === 0;

  const TrendIcon = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown;

  const trendColor =
    metric.status === "critical"
      ? "text-critical-500"
      : metric.status === "warning"
      ? "text-warning-500"
      : isPositive
      ? "text-critical-500"
      : "text-success-500";

  return (
    <div
      className={cn(
        "bg-white rounded-xl shadow-soft p-7 border-l-4 flex flex-col gap-4",
        statusBorderColor[metric.status],
        className
      )}
    >
      <p className="text-[15px] text-neutral-500 font-semibold uppercase tracking-wide">
        {metric.label}
      </p>
      <p className="kpi-number text-neutral-800">
        {formatValue(metric.value, metric.unit)}
      </p>
      <div className={cn("flex items-center gap-1.5 text-[15px] font-semibold", trendColor)}>
        <TrendIcon size={16} />
        <span>
          {isNeutral ? "변동 없음" : `${isPositive ? "+" : ""}${formatPercent(metric.trend)} 전주 대비`}
        </span>
      </div>
    </div>
  );
}
