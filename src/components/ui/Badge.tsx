import { cn } from "@/lib/utils";
import type { AlertSeverity, RiskLevel } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "severity" | "risk" | "status";
  severity?: AlertSeverity;
  risk?: RiskLevel;
  className?: string;
}

const severityStyles: Record<AlertSeverity, string> = {
  INFO: "bg-neutral-100 text-neutral-600 border-neutral-200",
  WARNING: "bg-amber-50 text-warning-500 border-amber-200",
  CRITICAL: "bg-red-50 text-critical-500 border-red-200",
};

const riskStyles: Record<RiskLevel, string> = {
  LOW: "bg-green-50 text-success-500 border-green-200",
  MEDIUM: "bg-amber-50 text-warning-500 border-amber-200",
  HIGH: "bg-orange-50 text-orange-600 border-orange-200",
  CRITICAL: "bg-red-50 text-critical-500 border-red-200",
};

export function Badge({ children, variant = "default", severity, risk, className }: BadgeProps) {
  const base = "inline-flex items-center px-3 py-1 rounded-md text-[13px] font-semibold border";

  let style = "bg-neutral-100 text-neutral-600 border-neutral-200";
  if (variant === "severity" && severity) style = severityStyles[severity];
  if (variant === "risk" && risk) style = riskStyles[risk];

  return <span className={cn(base, style, className)}>{children}</span>;
}

export function SeverityDot({ severity }: { severity: AlertSeverity }) {
  const colors: Record<AlertSeverity, string> = {
    INFO: "bg-neutral-400",
    WARNING: "bg-warning-500",
    CRITICAL: "bg-critical-500",
  };
  return (
    <span
      className={cn("inline-block w-2 h-2 rounded-full shrink-0", colors[severity])}
    />
  );
}
