import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { CheckCircle, Clock, AlertTriangle, RefreshCw } from "lucide-react";

const models = [
  {
    id: "m1",
    name: "저LTV 세그먼트 탐지기",
    version: "v2.3",
    type: "의사결정나무 회귀",
    status: "ACTIVE",
    accuracy: 87.4,
    lastTrained: "2026-05-10",
    nextRetrain: "2026-05-17",
    driftScore: 0.04,
    approvedBy: "최분석",
  },
  {
    id: "m2",
    name: "채널 위험 점수 모델",
    version: "v1.8",
    type: "XGBoost",
    status: "ACTIVE",
    accuracy: 83.1,
    lastTrained: "2026-05-08",
    nextRetrain: "2026-05-15",
    driftScore: 0.11,
    approvedBy: "이모델",
  },
  {
    id: "m3",
    name: "LTV 예측 모델",
    version: "v1.2",
    type: "랜덤 포레스트",
    status: "RETRAINING",
    accuracy: 79.6,
    lastTrained: "2026-04-30",
    nextRetrain: "진행 중",
    driftScore: 0.23,
    approvedBy: "승인 대기",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ACTIVE: "bg-green-50 text-success-500 border-green-200",
    RETRAINING: "bg-amber-50 text-warning-500 border-amber-200",
    PENDING: "bg-neutral-100 text-neutral-500 border-neutral-200",
  };
  const icons: Record<string, React.ReactNode> = {
    ACTIVE: <CheckCircle size={11} />,
    RETRAINING: <RefreshCw size={11} className="animate-spin" />,
    PENDING: <Clock size={11} />,
  };
  const labels: Record<string, string> = {
    ACTIVE: "운영 중",
    RETRAINING: "재학습 중",
    PENDING: "승인 대기",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-[13px] font-semibold border ${styles[status] || styles.PENDING}`}>
      {icons[status]}
      {labels[status] ?? status}
    </span>
  );
}

export default function ModelOpsPage() {
  return (
    <AppLayout>
      <PageHeader
        title="모델 운영"
        subtitle="AI 모델 버전 관리 및 MLOps 워크플로우"
        breadcrumbs={[{ label: "대시보드", href: "/dashboard" }, { label: "모델 운영" }]}
        actions={
          <button className="px-4 py-2 text-[15px] font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            재학습 스케줄 설정
          </button>
        }
      />

      <div className="space-y-4">
        {models.map((model) => (
          <div key={model.id} className="bg-white rounded-xl shadow-soft p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-[20px] font-semibold text-neutral-800">{model.name}</h3>
                  <StatusBadge status={model.status} />
                  <span className="text-[14px] text-neutral-400">{model.version}</span>
                </div>
                <p className="text-[15px] text-neutral-500">{model.type}</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
                  상세보기
                </button>
                <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
                  재학습 요청
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4 text-[15px]">
              {[
                { label: "정확도", value: `${model.accuracy}%` },
                { label: "최근 학습일", value: model.lastTrained },
                { label: "다음 재학습", value: model.nextRetrain },
                {
                  label: "드리프트 점수",
                  value: model.driftScore.toFixed(2),
                  highlight: model.driftScore > 0.1 ? "text-warning-500 font-semibold" : "text-success-500 font-semibold",
                },
                { label: "승인자", value: model.approvedBy },
              ].map(({ label, value, highlight }) => (
                <div key={label}>
                  <p className="text-neutral-400 mb-0.5">{label}</p>
                  <p className={`font-medium text-neutral-700 ${highlight || ""}`}>{value}</p>
                </div>
              ))}
            </div>

            {model.driftScore > 0.1 && (
              <div className="mt-4 flex items-center gap-2 px-4 py-3 bg-amber-50 rounded-lg text-[15px] text-warning-500">
                <AlertTriangle size={13} />
                드리프트 점수가 임계값(0.10)을 초과했습니다. 재학습을 검토하세요.
              </div>
            )}
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
