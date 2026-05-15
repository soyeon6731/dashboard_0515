export type AlertSeverity = "INFO" | "WARNING" | "CRITICAL";
export type AlertStatus = "OPEN" | "INVESTIGATING" | "RESOLVED";
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  unit: "percent" | "count" | "currency" | "days";
  trend: number; // % change vs previous period
  status: "normal" | "warning" | "critical";
}

export interface AlertEvent {
  id: string;
  severity: AlertSeverity;
  status: AlertStatus;
  title: string;
  description: string;
  kpiImpact: string;
  rootCause: string;
  owner: string;
  createdAt: string;
  updatedAt: string;
}

export interface Segment {
  id: string;
  name: string;
  channel: string;
  product: string;
  subscriptionType: string;
  ageGroup: string;
  riskLevel: RiskLevel;
  ltvScore: number;
  ltvRatio: number;
  customerCount: number;
  trend: number;
  rules: SegmentRule[];
}

export interface SegmentRule {
  feature: string;
  operator: string;
  value: string | number;
  importance: number;
}

export interface SimulationScenario {
  id: string;
  name: string;
  description: string;
  channelMix: Record<string, number>;
  productMix: Record<string, number>;
  expectedLtvImpact: number;
  riskReduction: number;
  createdAt: string;
}

export interface TrendDataPoint {
  date: string;
  value: number;
  baseline?: number;
}

export interface ChannelRisk {
  channel: string;
  lowLtvRatio: number;
  trend: number;
  alertCount: number;
  riskLevel: RiskLevel;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
  children?: NavItem[];
  roles?: string[];
}

export type UserRole = "EXECUTIVE" | "OPERATOR" | "ANALYST" | "ADMIN";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department: string;
}
