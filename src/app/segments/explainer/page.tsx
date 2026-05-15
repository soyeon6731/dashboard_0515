import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { mockSegments } from "@/lib/mock-data";

export default function ExplainerPage() {
  return (
    <AppLayout>
      <PageHeader
        title="설명형 AI"
        subtitle="저LTV 탐지 모델의 의사결정 규칙 및 변수 중요도"
        breadcrumbs={[
          { label: "세그먼트 탐색", href: "/segments" },
          { label: "설명형 AI" },
        ]}
      />

      <div className="grid grid-cols-2 gap-4">
        {mockSegments.map((seg) => (
          <div key={seg.id} className="bg-white rounded-xl shadow-soft p-5">
            <SectionHeader title={seg.name} subtitle={`저LTV 비율 ${seg.ltvRatio.toFixed(1)}% · 고객 ${seg.customerCount.toLocaleString()}명`} />

            <p className="text-[13px] text-neutral-400 font-medium uppercase tracking-wide mb-3">변수 중요도</p>
            <div className="space-y-2 mb-5">
              {seg.rules.map((rule, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1 text-[13px]">
                    <span className="text-neutral-700 font-medium">{rule.feature}</span>
                    <span className="text-neutral-500">{(rule.importance * 100).toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-400 rounded-full"
                      style={{ width: `${rule.importance * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[13px] text-neutral-400 font-medium uppercase tracking-wide mb-2">탐지 조건</p>
            <div className="bg-neutral-50 rounded-lg p-3 text-[13px] space-y-1 border border-neutral-200">
              {seg.rules.map((rule, i) => (
                <div key={i} className="flex items-center gap-1.5 text-neutral-700">
                  <span className="font-semibold">{rule.feature}</span>
                  <span className="text-neutral-400">{rule.operator}</span>
                  <span className="text-primary-600 font-semibold">{String(rule.value)}</span>
                </div>
              ))}
              <div className="pt-2 mt-1 border-t border-neutral-200">
                <span className="text-critical-500 font-semibold">→ 저LTV 위험 높음</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
