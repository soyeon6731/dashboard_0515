"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  {
    label: "대시보드",
    href: "/dashboard",
    children: [
      { label: "KPI 개요", href: "/dashboard" },
      { label: "채널 분석", href: "/dashboard/channel" },
      { label: "상품 분석", href: "/dashboard/product" },
      { label: "구독 분석", href: "/dashboard/subscription" },
    ],
  },
  {
    label: "세그먼트 탐색",
    href: "/segments",
    children: [
      { label: "세그먼트 목록", href: "/segments" },
      { label: "설명형 AI", href: "/segments/explainer" },
    ],
  },
  {
    label: "알림 센터",
    href: "/alerts",
    children: [
      { label: "활성 알림", href: "/alerts" },
      { label: "알림 이력", href: "/alerts/history" },
    ],
  },
  {
    label: "시뮬레이션",
    href: "/simulation",
    children: [
      { label: "워크스페이스", href: "/simulation" },
    ],
  },
  {
    label: "모델 운영",
    href: "/model-ops",
    children: [
      { label: "모델 목록", href: "/model-ops" },
      { label: "재학습 이력", href: "/model-ops/retrain" },
    ],
  },
  {
    label: "거버넌스",
    href: "/governance",
    children: [
      { label: "접근 제어", href: "/governance" },
      { label: "감사 로그", href: "/governance/audit" },
    ],
  },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-neutral-200 flex items-center px-8 gap-10">
      {/* 로고 */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-9 h-9 rounded-xl bg-primary-500 flex items-center justify-center">
          <span className="text-white text-sm font-bold">AX</span>
        </div>
        <span className="text-[18px] font-bold text-neutral-800 leading-tight">
          LTV Monitor
        </span>
      </div>

      {/* 상단 네비게이션 */}
      <nav className="flex items-center gap-1 flex-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const hasSubs = item.children.length > 1;

          return (
            <div key={item.href} className="relative group">
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-lg text-[16px] font-medium transition-colors",
                  isActive
                    ? "bg-primary-50 text-primary-600"
                    : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                )}
              >
                {item.label}
                {hasSubs && (
                  <ChevronDown
                    size={15}
                    className="text-neutral-400 group-hover:text-neutral-600 transition-transform group-hover:rotate-180 duration-200"
                  />
                )}
              </Link>

              {/* 드롭다운 */}
              {hasSubs && (
                <div className="absolute top-full left-0 mt-1.5 w-52 bg-white border border-neutral-200 rounded-xl shadow-card py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 translate-y-1 group-hover:translate-y-0 z-50">
                  {item.children.map((child) => {
                    const isChildActive = pathname === child.href;
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "flex items-center px-5 py-2.5 text-[15px] font-medium transition-colors",
                          isChildActive
                            ? "text-primary-600 bg-primary-50"
                            : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                        )}
                      >
                        {child.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 우측 액션 */}
      <div className="flex items-center gap-3 shrink-0">
        <button className="w-10 h-10 flex items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 transition-colors">
          <Search size={19} />
        </button>
        <button className="relative w-10 h-10 flex items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 transition-colors">
          <Bell size={19} />
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-critical-500 rounded-full" />
        </button>
        <div className="flex items-center gap-2.5 pl-3 border-l border-neutral-200 cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-primary-600 text-sm font-semibold">김</span>
          </div>
          <span className="text-[16px] text-neutral-700 font-medium">김운영자</span>
          <ChevronDown size={15} className="text-neutral-400" />
        </div>
      </div>
    </header>
  );
}
