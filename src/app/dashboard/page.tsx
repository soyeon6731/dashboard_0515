import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { KPICard } from "@/components/ui/KPICard";
import { AlertCard } from "@/components/ui/AlertCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { RiskHeatmap } from "@/components/dashboard/RiskHeatmap";
import { Badge } from "@/components/ui/Badge";
import {
  mockKPIs,
  mockTrendData,
  mockAlerts,
  mockSegments,
  heatmapRows,
  heatmapCols,
  heatmapData,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const topAlerts = mockAlerts.filter((a) => a.status !== "RESOLVED").slice(0, 3);

  return (
    <AppLayout>
      <PageHeader
        title="경영진 대시보드"
        subtitle="전체 영업 품질 현황 및 저LTV 리스크 모니터링"
        breadcrumbs={[{ label: "대시보드" }, { label: "KPI 개요" }]}
        actions={
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-neutral-400">기준일: 2026-05-15</span>
            <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
              내보내기
            </button>
          </div>
        }
      />

      {/* KPI 카드 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {mockKPIs.map((metric) => (
          <KPICard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* 중단: 트렌드 + 히트맵 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* 저LTV 트렌드 */}
        <div className="col-span-2 bg-white rounded-xl shadow-soft p-5">
          <SectionHeader
            title="저LTV 비율 추이"
            subtitle="주간 채널 전체 저LTV 고객 유입 비율"
            action={
              <span className="text-caption text-neutral-400">최근 5주</span>
            }
          />
          <TrendChart data={mockTrendData} threshold={15} />
        </div>

        {/* 채널 리스크 순위 */}
        <div className="bg-white rounded-xl shadow-soft p-5">
          <SectionHeader title="채널별 위험 순위" />
          <div className="space-y-2">
            {mockSegments.map((seg, idx) => (
              <div
                key={seg.id}
                className="flex items-center gap-3 py-2 border-b border-neutral-100 last:border-0"
              >
                <span className="text-[14px] text-neutral-400 w-5 shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-medium text-neutral-700 truncate">
                    {seg.name}
                  </p>
                  <p className="text-[14px] text-neutral-400">{seg.channel}</p>
                </div>
                <div className="text-right shrink-0">
                  <Badge variant="risk" risk={seg.riskLevel}>
                    {{ LOW: "낮음", MEDIUM: "보통", HIGH: "높음", CRITICAL: "긴급" }[seg.riskLevel]}
                  </Badge>
                  <p className="text-[14px] text-neutral-500 mt-0.5">
                    {seg.ltvRatio.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 하단: 히트맵 + 알림 피드 */}
      <div className="grid grid-cols-3 gap-4">
        {/* 채널 × 연령대 히트맵 */}
        <div className="col-span-2 bg-white rounded-xl shadow-soft p-5">
          <SectionHeader
            title="채널 × 연령대 저LTV 히트맵"
            subtitle="저LTV 비율 (%) — 색상이 진할수록 고위험"
          />
          <RiskHeatmap
            rows={heatmapRows}
            cols={heatmapCols}
            data={heatmapData}
          />
        </div>

        {/* 알림 피드 */}
        <div className="bg-white rounded-xl shadow-soft p-5">
          <SectionHeader
            title="최근 알림"
            action={
              <a
                href="/alerts"
                className="text-[14px] text-primary-500 hover:underline font-medium"
              >
                전체보기
              </a>
            }
          />
          <div className="space-y-2">
            {topAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} compact />
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
