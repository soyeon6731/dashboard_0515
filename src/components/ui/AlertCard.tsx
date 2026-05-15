import { AlertTriangle, Info, XCircle, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge, SeverityDot } from "./Badge";
import type { AlertEvent } from "@/types";

interface AlertCardProps {
  alert: AlertEvent;
  onClick?: () => void;
  compact?: boolean;
}

const severityIcon = {
  INFO: Info,
  WARNING: AlertTriangle,
  CRITICAL: XCircle,
};

const statusLabel: Record<string, string> = {
  OPEN: "미처리",
  INVESTIGATING: "조사중",
  RESOLVED: "해결",
};

const statusStyle: Record<string, string> = {
  OPEN: "text-critical-500 bg-red-50",
  INVESTIGATING: "text-warning-500 bg-amber-50",
  RESOLVED: "text-success-500 bg-green-50",
};

export function AlertCard({ alert, onClick, compact = false }: AlertCardProps) {
  const Icon = severityIcon[alert.severity];

  return (
    <div
      onClick={onClick}
      className={cn(
        "bg-white rounded-xl border border-neutral-200 hover:border-neutral-300 hover:shadow-soft transition-all cursor-pointer",
        compact ? "p-4" : "p-5"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "mt-0.5 shrink-0",
            alert.severity === "CRITICAL"
              ? "text-critical-500"
              : alert.severity === "WARNING"
              ? "text-warning-500"
              : "text-neutral-400"
          )}
        >
          <Icon size={19} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <SeverityDot severity={alert.severity} />
            <Badge variant="severity" severity={alert.severity}>
              {{ INFO: "정보", WARNING: "경고", CRITICAL: "긴급" }[alert.severity]}
            </Badge>
            <span
              className={cn(
                "text-[13px] font-semibold px-2.5 py-1 rounded-md",
                statusStyle[alert.status]
              )}
            >
              {statusLabel[alert.status]}
            </span>
          </div>

          <p className="text-[17px] font-semibold text-neutral-800 truncate">
            {alert.title}
          </p>

          {!compact && (
            <p className="text-[15px] text-neutral-500 mt-1 line-clamp-2">
              {alert.description}
            </p>
          )}

          <div className="flex items-center gap-4 mt-2 text-[14px] text-neutral-400">
            <span className="flex items-center gap-1">
              <User size={14} />
              {alert.owner}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {alert.createdAt}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
