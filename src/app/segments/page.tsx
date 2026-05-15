import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { mockSegments } from "@/lib/mock-data";
import { Filter, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

function RuleCard({ rules }: { rules: typeof mockSegments[0]["rules"] }) {
  return (
    <div className="bg-neutral-50 rounded-lg p-4 border border-neutral-200 text-[14px]">
      <p className="text-neutral-400 font-medium mb-2 uppercase tracking-wide text-[13px]">
        탐지 조건
      </p>
      <div className="space-y-1 mb-3">
        {rules.map((rule, i) => (
          <div key={i} className="flex items-center gap-1.5 text-neutral-700">
            <span className="font-semibold">{rule.feature}</span>
            <span className="text-neutral-400">{rule.operator}</span>
            <span className="font-semibold text-primary-600">{String(rule.value)}</span>
            <span className="ml-auto text-neutral-400">
              중요도 {(rule.importance * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>
      <div className="pt-2 border-t border-neutral-200 text-neutral-500">
        <span className="font-medium">결과:</span>{" "}
        <span className="text-critical-500 font-semibold">저LTV 위험 높음</span>
      </div>
    </div>
  );
}

export default function SegmentsPage() {
  return (
    <AppLayout>
      <PageHeader
        title="세그먼트 탐색"
        subtitle="저LTV 위험 세그먼트 탐색 및 설명형 AI 규칙 분석"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "세그먼트 탐색" },
        ]}
        actions={
          <button className="flex items-center gap-2 px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
            <Filter size={15} />
            필터 설정
          </button>
        }
      />

      {/* 필터 패널 */}
      <div className="bg-white rounded-xl shadow-soft p-4 mb-6 flex items-center gap-4 flex-wrap">
        {["채널", "요금제", "연령대", "가입유형", "위험도"].map((filter) => (
          <div key={filter} className="flex items-center gap-2">
            <label className="text-[15px] text-neutral-500 font-medium whitespace-nowrap">
              {filter}
            </label>
            <select className="text-[15px] border border-neutral-200 rounded-lg px-3 py-2 text-neutral-700 bg-white focus:outline-none focus:ring-1 focus:ring-primary-300">
              <option>전체</option>
            </select>
          </div>
        ))}
        <button className="ml-auto px-4 py-2 bg-primary-500 text-white text-[15px] font-medium rounded-lg hover:bg-primary-600 transition-colors">
          조회
        </button>
      </div>

      {/* 세그먼트 카드 목록 */}
      <div className="space-y-4">
        {mockSegments.map((seg) => (
          <div key={seg.id} className="bg-white rounded-xl shadow-soft p-5">
            <div className="flex items-start gap-4">
              {/* 세그먼트 메타 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="risk" risk={seg.riskLevel}>
                    {{ LOW: "낮음", MEDIUM: "보통", HIGH: "높음", CRITICAL: "긴급" }[seg.riskLevel]}
                  </Badge>
                  <h3 className="text-[18px] font-semibold text-neutral-800">
                    {seg.name}
                  </h3>
                </div>

                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: "채널", value: seg.channel },
                    { label: "요금제", value: seg.product },
                    { label: "연령대", value: seg.ageGroup },
                    { label: "가입유형", value: seg.subscriptionType },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-[14px] text-neutral-400">{label}</p>
                      <p className="text-[16px] font-medium text-neutral-700">{value}</p>
                    </div>
                  ))}
                </div>

                {/* 통계 지표 */}
                <div className="flex items-center gap-6 text-[15px]">
                  <div>
                    <span className="text-neutral-400">고객 수</span>{" "}
                    <span className="font-semibold text-neutral-700">
                      {seg.customerCount.toLocaleString()}명
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400">저LTV 비율</span>{" "}
                    <span className="font-semibold text-neutral-700">
                      {seg.ltvRatio.toFixed(1)}%
                    </span>
                  </div>
                  <div>
                    <span className="text-neutral-400">평균 LTV 점수</span>{" "}
                    <span className="font-semibold text-neutral-700">
                      {seg.ltvScore.toFixed(1)}
                    </span>
                  </div>
                  <div className={cn("flex items-center gap-1 font-semibold",
                    seg.trend > 0 ? "text-critical-500" : "text-success-500"
                  )}>
                    {seg.trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {seg.trend > 0 ? "+" : ""}{seg.trend.toFixed(1)}%p
                  </div>
                </div>
              </div>

              {/* Explainable AI 규칙 */}
              <div className="w-72 shrink-0">
                <p className="text-[14px] text-neutral-400 font-medium mb-2 uppercase tracking-wide">
                  설명형 AI 탐지 규칙
                </p>
                <RuleCard rules={seg.rules} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
