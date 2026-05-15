import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RefreshCw, CheckCircle, XCircle } from "lucide-react";

const retrainHistory = [
  { id: 1, model: "저LTV 세그먼트 탐지기", version: "v2.3", status: "SUCCESS", duration: "42분", triggeredBy: "스케줄", accuracy: 87.4, startedAt: "2026-05-10 02:00" },
  { id: 2, model: "채널 위험 점수 모델", version: "v1.8", status: "SUCCESS", duration: "31분", triggeredBy: "수동 요청", accuracy: 83.1, startedAt: "2026-05-08 03:00" },
  { id: 3, model: "LTV 예측 모델", version: "v1.2 → v1.3", status: "RUNNING", duration: "진행 중", triggeredBy: "드리프트 감지", accuracy: null, startedAt: "2026-05-15 01:00" },
  { id: 4, model: "저LTV 세그먼트 탐지기", version: "v2.2", status: "SUCCESS", duration: "38분", triggeredBy: "스케줄", accuracy: 85.9, startedAt: "2026-05-03 02:00" },
  { id: 5, model: "채널 위험 점수 모델", version: "v1.7", status: "FAILED", duration: "12분", triggeredBy: "스케줄", accuracy: null, startedAt: "2026-05-01 03:00" },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  SUCCESS: { label: "성공", color: "text-success-500 bg-green-50", icon: CheckCircle },
  FAILED: { label: "실패", color: "text-critical-500 bg-red-50", icon: XCircle },
  RUNNING: { label: "진행 중", color: "text-warning-500 bg-amber-50", icon: RefreshCw },
};

export default function RetrainPage() {
  return (
    <AppLayout>
      <PageHeader
        title="재학습 이력"
        subtitle="AI 모델 재학습 실행 이력 및 결과"
        breadcrumbs={[
          { label: "모델 운영", href: "/model-ops" },
          { label: "재학습 이력" },
        ]}
        actions={
          <button className="px-3 py-1.5 text-[13px] font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            재학습 수동 실행
          </button>
        }
      />

      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader title={`전체 재학습 이력 ${retrainHistory.length}건`} />
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["모델명", "버전", "상태", "소요 시간", "트리거", "정확도", "시작 시각"].map((h) => (
                <th key={h} className="text-left px-3 py-2.5 text-neutral-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {retrainHistory.map((row) => {
              const cfg = statusConfig[row.status];
              const Icon = cfg.icon;
              return (
                <tr key={row.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="px-3 py-3 font-medium text-neutral-800">{row.model}</td>
                  <td className="px-3 py-3 text-neutral-500 font-mono text-[12px]">{row.version}</td>
                  <td className="px-3 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[12px] font-semibold ${cfg.color}`}>
                      <Icon size={10} className={row.status === "RUNNING" ? "animate-spin" : ""} />
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-neutral-600">{row.duration}</td>
                  <td className="px-3 py-3 text-neutral-500">{row.triggeredBy}</td>
                  <td className="px-3 py-3 text-neutral-600">
                    {row.accuracy != null ? `${row.accuracy}%` : "—"}
                  </td>
                  <td className="px-3 py-3 text-neutral-400 whitespace-nowrap">{row.startedAt}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
