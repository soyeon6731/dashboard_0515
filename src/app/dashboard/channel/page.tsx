import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { mockChannelRisks } from "@/lib/mock-data";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChannelAnalysisPage() {
  return (
    <AppLayout>
      <PageHeader
        title="채널 분석"
        subtitle="채널별 저LTV 유입 비율 및 위험도 현황"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "채널 분석" },
        ]}
      />

      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader title="채널별 저LTV 위험 현황" subtitle="최근 기준 저LTV 비율 및 주간 변동" />
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["채널", "저LTV 비율", "주간 변동", "알림 건수", "위험도"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-neutral-500 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mockChannelRisks.map((ch) => (
              <tr key={ch.channel} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="px-4 py-3 font-semibold text-neutral-800">{ch.channel}</td>
                <td className="px-4 py-3 text-neutral-700">{ch.lowLtvRatio.toFixed(1)}%</td>
                <td className={cn("px-4 py-3 font-medium flex items-center gap-1",
                  ch.trend > 0 ? "text-critical-500" : "text-success-500"
                )}>
                  {ch.trend > 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                  {ch.trend > 0 ? "+" : ""}{ch.trend.toFixed(1)}%p
                </td>
                <td className="px-4 py-3 text-neutral-600">{ch.alertCount}건</td>
                <td className="px-4 py-3">
                  <Badge variant="risk" risk={ch.riskLevel}>
                    {{ LOW: "낮음", MEDIUM: "보통", HIGH: "높음", CRITICAL: "긴급" }[ch.riskLevel]}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
