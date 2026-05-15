"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TrendChart } from "@/components/dashboard/TrendChart";
import type { TrendDataPoint } from "@/types";

const baselineTrend: TrendDataPoint[] = [
  { date: "1주", value: 18.4, baseline: 18.4 },
  { date: "2주", value: 18.2, baseline: 18.4 },
  { date: "3주", value: 18.0, baseline: 18.4 },
  { date: "4주", value: 17.8, baseline: 18.4 },
  { date: "5주", value: 17.5, baseline: 18.4 },
  { date: "6주", value: 17.2, baseline: 18.4 },
  { date: "7주", value: 16.9, baseline: 18.4 },
  { date: "8주", value: 16.5, baseline: 18.4 },
];

const optimizedTrend: TrendDataPoint[] = [
  { date: "1주", value: 18.4, baseline: 18.4 },
  { date: "2주", value: 17.8, baseline: 18.4 },
  { date: "3주", value: 17.1, baseline: 18.4 },
  { date: "4주", value: 16.3, baseline: 18.4 },
  { date: "5주", value: 15.6, baseline: 18.4 },
  { date: "6주", value: 15.0, baseline: 18.4 },
  { date: "7주", value: 14.5, baseline: 18.4 },
  { date: "8주", value: 14.0, baseline: 18.4 },
];

const channels = ["대리점", "온라인", "파트너", "직영점", "홈쇼핑"];

export default function SimulationPage() {
  const [channelMix, setChannelMix] = useState<Record<string, number>>({
    대리점: 30,
    온라인: 25,
    파트너: 20,
    직영점: 15,
    홈쇼핑: 10,
  });
  const [simEnabled, setSimEnabled] = useState(false);

  const displayData = simEnabled ? optimizedTrend : baselineTrend;
  const projectedLtv = simEnabled ? 14.0 : 16.5;
  const reduction = simEnabled ? 4.4 : 1.9;

  return (
    <AppLayout>
      <PageHeader
        title="시뮬레이션 워크스페이스"
        subtitle="채널/상품 믹스 변경 시 예상 저LTV 영향 분석"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "시뮬레이션" },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
              시나리오 저장
            </button>
            <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
              비교 히스토리
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* 시나리오 입력 패널 */}
        <div className="bg-white rounded-xl shadow-soft p-5">
          <SectionHeader title="시나리오 입력" subtitle="채널 믹스 비율 조정 (%)" />

          <div className="space-y-4">
            {channels.map((ch) => (
              <div key={ch}>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[15px] font-medium text-neutral-700">{ch}</label>
                  <span className="text-[15px] font-semibold text-primary-600">
                    {channelMix[ch]}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60}
                  value={channelMix[ch]}
                  onChange={(e) =>
                    setChannelMix((prev) => ({ ...prev, [ch]: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 rounded-full accent-primary-500 cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-neutral-200 space-y-2">
            <p className="text-[14px] text-neutral-400 uppercase tracking-wide font-medium">
              시뮬레이션 가정
            </p>
            <div className="text-[14px] text-neutral-500 space-y-1">
              <p>• 분석 기간: 8주</p>
              <p>• 기준 저LTV 비율: 18.4%</p>
              <p>• 모델: Decision Tree v2.3</p>
              <p className="text-[12px] text-neutral-400 mt-2">
                ⚠ 본 수치는 예측 추정값이며 실제 결과와 다를 수 있습니다.
              </p>
            </div>
          </div>

          <button
            onClick={() => setSimEnabled((v) => !v)}
            className="w-full mt-4 px-4 py-3 bg-primary-500 text-white text-[16px] font-semibold rounded-lg hover:bg-primary-600 transition-colors"
          >
            {simEnabled ? "기준값으로 복귀" : "시뮬레이션 실행"}
          </button>
        </div>

        {/* 결과 차트 */}
        <div className="col-span-2 bg-white rounded-xl shadow-soft p-5">
          <SectionHeader
            title={simEnabled ? "최적화 시나리오 예측" : "기준 시나리오 (현행 유지)"}
            subtitle="향후 8주 저LTV 비율 예측"
            action={
              simEnabled ? (
                <span className="text-[14px] font-semibold px-3 py-1.5 bg-green-50 text-success-500 rounded-lg">
                  최적화 적용 중
                </span>
              ) : (
                <span className="text-[14px] text-neutral-400">기준값</span>
              )
            }
          />
          <TrendChart
            data={displayData}
            threshold={15}
            color={simEnabled ? "#16A34A" : "#4B2BE3"}
            label={simEnabled ? "최적화 예측" : "기준 예측"}
          />

          {/* 요약 지표 */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-neutral-200">
            {[
              {
                label: "8주 후 예상 저LTV",
                value: `${projectedLtv.toFixed(1)}%`,
                color: simEnabled ? "text-success-500" : "text-neutral-700",
              },
              {
                label: "기준 대비 개선",
                value: `-${reduction.toFixed(1)}%p`,
                color: simEnabled ? "text-success-500" : "text-neutral-400",
              },
              {
                label: "임계값(15%) 도달",
                value: simEnabled ? "6주차 예상" : "미도달",
                color: simEnabled ? "text-primary-600" : "text-neutral-400",
              },
            ].map(({ label, value, color }) => (
              <div key={label} className="text-center">
                <p className="text-[14px] text-neutral-400 mb-1">{label}</p>
                <p className={`text-[26px] font-bold ${color}`}>{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 리스크 영향 테이블 */}
      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader
          title="채널별 예상 리스크 영향"
          subtitle={simEnabled ? "최적화 시나리오 기준" : "현행 유지 기준"}
        />
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["채널", "현재 저LTV 비율", "예상 저LTV 비율", "개선폭", "고객 영향"].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-neutral-500 font-medium"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { channel: "대리점", current: 34.2, projected: simEnabled ? 28.1 : 33.0, customers: 12480 },
              { channel: "온라인", current: 23.1, projected: simEnabled ? 19.4 : 22.8, customers: 8920 },
              { channel: "파트너", current: 16.7, projected: simEnabled ? 14.2 : 16.5, customers: 5340 },
              { channel: "직영점", current: 9.4, projected: simEnabled ? 8.9 : 9.3, customers: 3210 },
              { channel: "홈쇼핑", current: 12.8, projected: simEnabled ? 11.1 : 12.6, customers: 2180 },
            ].map((row) => {
              const delta = row.projected - row.current;
              return (
                <tr key={row.channel} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="px-3 py-2.5 font-medium text-neutral-700">{row.channel}</td>
                  <td className="px-3 py-2.5 text-neutral-600">{row.current.toFixed(1)}%</td>
                  <td className="px-3 py-2.5 text-neutral-600">{row.projected.toFixed(1)}%</td>
                  <td className={`px-3 py-2.5 font-semibold ${delta < 0 ? "text-success-500" : "text-neutral-400"}`}>
                    {delta > 0 ? "+" : ""}{delta.toFixed(1)}%p
                  </td>
                  <td className="px-3 py-2.5 text-neutral-500">{row.customers.toLocaleString()}명</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
