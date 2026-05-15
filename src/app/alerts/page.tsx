import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AlertCard } from "@/components/ui/AlertCard";
import { mockAlerts } from "@/lib/mock-data";

const statusCounts = {
  OPEN: 2,
  INVESTIGATING: 1,
  RESOLVED: 1,
};

export default function AlertsPage() {
  const criticalAlerts = mockAlerts.filter((a) => a.severity === "CRITICAL");
  const warningAlerts = mockAlerts.filter((a) => a.severity === "WARNING");
  const infoAlerts = mockAlerts.filter((a) => a.severity === "INFO");

  return (
    <AppLayout>
      <PageHeader
        title="알림 센터"
        subtitle="이상징후 탐지 및 조사 워크플로우 관리"
        breadcrumbs={[
          { label: "대시보드", href: "/dashboard" },
          { label: "알림 센터" },
        ]}
        actions={
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-[15px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
              임계값 설정
            </button>
            <button className="px-4 py-2 text-[15px] font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
              알림 규칙 관리
            </button>
          </div>
        }
      />

      {/* 요약 통계 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "전체 알림", value: mockAlerts.length, color: "text-neutral-700" },
          { label: "긴급", value: criticalAlerts.length, color: "text-critical-500" },
          { label: "경고", value: warningAlerts.length, color: "text-warning-500" },
          { label: "해결 완료", value: statusCounts.RESOLVED, color: "text-success-500" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl shadow-soft p-5">
            <p className="text-[15px] text-neutral-500 mb-1">{label}</p>
            <p className={`text-[34px] font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Alert Lifecycle Flow */}
      <div className="bg-white rounded-xl shadow-soft p-5 mb-6">
        <SectionHeader title="알림 처리 과정" subtitle="탐지 → 알림 → 조사 → 액션 → 해결 → 검증" />
        <div className="flex items-center gap-2 text-[15px]">
          {["탐지", "알림 발송", "담당자 지정", "원인 조사", "액션 등록", "해결", "검증"].map(
            (step, idx) => (
              <div key={step} className="flex items-center gap-2">
                {idx > 0 && (
                  <span className="text-neutral-300 text-[16px]">→</span>
                )}
                <div
                  className={`px-3 py-1.5 rounded-lg font-medium ${
                    idx <= 2
                      ? "bg-primary-50 text-primary-600"
                      : idx <= 4
                      ? "bg-amber-50 text-warning-500"
                      : "bg-green-50 text-success-500"
                  }`}
                >
                  {step}
                </div>
              </div>
            )
          )}
        </div>
      </div>

      {/* CRITICAL 알림 */}
      {criticalAlerts.length > 0 && (
        <div className="mb-6">
          <SectionHeader
            title="긴급"
            subtitle={`${criticalAlerts.length}건 — 즉시 조치 필요`}
          />
          <div className="space-y-3">
            {criticalAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}

      {/* WARNING 알림 */}
      {warningAlerts.length > 0 && (
        <div className="mb-6">
          <SectionHeader title="경고" subtitle={`${warningAlerts.length}건`} />
          <div className="space-y-3">
            {warningAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}

      {/* INFO / 해결된 알림 */}
      {infoAlerts.length > 0 && (
        <div>
          <SectionHeader title="정보 / 해결" />
          <div className="space-y-3">
            {infoAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
