import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import type { RiskLevel } from "@/types";

const subscriptions: { type: string; ltvRatio: number; avgLtv: number; customerCount: number; risk: RiskLevel }[] = [
  { type: "SIM Only", ltvRatio: 31.4, avgLtv: 41.2, customerCount: 14200, risk: "CRITICAL" },
  { type: "약정 (24개월)", ltvRatio: 12.3, avgLtv: 78.6, customerCount: 48300, risk: "MEDIUM" },
  { type: "약정 (12개월)", ltvRatio: 18.7, avgLtv: 62.1, customerCount: 22100, risk: "HIGH" },
  { type: "무약정", ltvRatio: 24.5, avgLtv: 53.4, customerCount: 9800, risk: "HIGH" },
  { type: "번호이동", ltvRatio: 19.2, avgLtv: 59.8, customerCount: 17600, risk: "HIGH" },
  { type: "기기변경", ltvRatio: 9.8, avgLtv: 82.3, customerCount: 31200, risk: "LOW" },
];

export default function SubscriptionAnalysisPage() {
  return (
    <AppLayout>
      <PageHeader
        title="구독 분석"
        subtitle="가입 유형별 저LTV 위험도 및 평균 LTV 점수"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "구독 분석" },
        ]}
      />

      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader title="가입 유형별 저LTV 현황" />
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["가입 유형", "저LTV 비율", "평균 LTV 점수", "가입 고객 수", "위험도"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-neutral-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {subscriptions.map((s) => (
              <tr key={s.type} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="px-4 py-3 font-semibold text-neutral-800">{s.type}</td>
                <td className="px-4 py-3 text-neutral-700">{s.ltvRatio.toFixed(1)}%</td>
                <td className="px-4 py-3 text-neutral-600">{s.avgLtv.toFixed(1)}</td>
                <td className="px-4 py-3 text-neutral-600">{s.customerCount.toLocaleString()}명</td>
                <td className="px-4 py-3">
                  <Badge variant="risk" risk={s.risk}>
                    {{ LOW: "낮음", MEDIUM: "보통", HIGH: "높음", CRITICAL: "긴급" }[s.risk]}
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
