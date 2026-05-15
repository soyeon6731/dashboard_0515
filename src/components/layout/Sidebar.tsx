"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingDown,
  Bell,
  Activity,
  Shield,
  History,
  Search,
  BrainCircuit,
  GitBranch,
  RefreshCw,
  UserCheck,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

const sectionNavMap: Record<string, { title: string; items: NavItem[] }> = {
  dashboard: {
    title: "대시보드",
    items: [
      { label: "KPI 개요", href: "/dashboard", icon: LayoutDashboard },
      { label: "채널 분석", href: "/dashboard/channel", icon: Activity },
      { label: "상품 분석", href: "/dashboard/product", icon: TrendingDown },
      { label: "구독 분석", href: "/dashboard/subscription", icon: BarChart3 },
    ],
  },
  segments: {
    title: "세그먼트 탐색",
    items: [
      { label: "세그먼트 목록", href: "/segments", icon: Search },
      { label: "설명형 AI", href: "/segments/explainer", icon: BrainCircuit },
    ],
  },
  alerts: {
    title: "알림 센터",
    items: [
      { label: "활성 알림", href: "/alerts", icon: Bell },
      { label: "알림 이력", href: "/alerts/history", icon: History },
    ],
  },
  simulation: {
    title: "시뮬레이션",
    items: [
      { label: "워크스페이스", href: "/simulation", icon: GitBranch },
    ],
  },
  "model-ops": {
    title: "모델 운영",
    items: [
      { label: "모델 목록", href: "/model-ops", icon: BrainCircuit },
      { label: "재학습 이력", href: "/model-ops/retrain", icon: RefreshCw },
    ],
  },
  governance: {
    title: "거버넌스",
    items: [
      { label: "접근 제어", href: "/governance", icon: UserCheck },
      { label: "감사 로그", href: "/governance/audit", icon: Shield },
    ],
  },
};

function getSection(pathname: string): string {
  const segment = pathname.split("/")[1];
  return segment || "dashboard";
}

export function Sidebar() {
  const pathname = usePathname();
  const section = getSection(pathname);
  const nav = sectionNavMap[section] ?? sectionNavMap.dashboard;

  return (
    <aside className="fixed top-14 left-0 bottom-0 w-[220px] bg-white border-r border-neutral-200 overflow-y-auto z-40 flex flex-col">
      {/* 섹션 타이틀 */}
      <div className="px-4 py-3 border-b border-neutral-100">
        <p className="text-[12px] font-semibold text-neutral-400 uppercase tracking-widest">
          {nav.title}
        </p>
      </div>

      {/* 네비게이션 항목 */}
      <nav className="py-2 px-2 flex-1">
        {nav.items.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors mb-0.5",
                isActive
                  ? "bg-primary-50 text-primary-600"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-800"
              )}
            >
              <Icon
                size={15}
                className={isActive ? "text-primary-500" : "text-neutral-400"}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* 하단 정보 */}
      <div className="p-4 border-t border-neutral-200">
        <div className="flex items-center gap-2">
          <History size={13} className="text-neutral-400" />
          <span className="text-caption text-neutral-400">최근 갱신 5분 전</span>
        </div>
      </div>
    </aside>
  );
}
