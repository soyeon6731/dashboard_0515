import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import type { RiskLevel } from "@/types";

const productRisks: { name: string; type: string; ltvRatio: number; customerCount: number; risk: RiskLevel }[] = [
  { name: "5G 라이트", type: "5G", ltvRatio: 26.4, customerCount: 18200, risk: "HIGH" },
  { name: "5G 스탠다드", type: "5G", ltvRatio: 14.1, customerCount: 31400, risk: "MEDIUM" },
  { name: "5G 프리미엄", type: "5G", ltvRatio: 8.3, customerCount: 22100, risk: "LOW" },
  { name: "LTE 베이직", type: "LTE", ltvRatio: 21.7, customerCount: 12800, risk: "HIGH" },
  { name: "LTE 스탠다드", type: "LTE", ltvRatio: 11.2, customerCount: 9600, risk: "MEDIUM" },
  { name: "알뜰폰 요금제", type: "MVNO", ltvRatio: 32.1, customerCount: 5400, risk: "CRITICAL" },
];

export default function ProductAnalysisPage() {
  return (
    <AppLayout>
      <PageHeader
        title="상품 분석"
        subtitle="요금제·상품 유형별 저LTV 위험도 분석"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "상품 분석" },
        ]}
      />

      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader title="요금제별 저LTV 현황" />
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["요금제명", "유형", "저LTV 비율", "가입 고객 수", "위험도"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-neutral-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productRisks.map((p) => (
              <tr key={p.name} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="px-4 py-3 font-semibold text-neutral-800">{p.name}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 bg-neutral-100 rounded text-neutral-500 text-[12px] font-semibold">
                    {p.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-neutral-700">{p.ltvRatio.toFixed(1)}%</td>
                <td className="px-4 py-3 text-neutral-600">{p.customerCount.toLocaleString()}명</td>
                <td className="px-4 py-3">
                  <Badge variant="risk" risk={p.risk}>
                    {{ LOW: "낮음", MEDIUM: "보통", HIGH: "높음", CRITICAL: "긴급" }[p.risk]}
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
