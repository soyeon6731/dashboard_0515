import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { mockAlerts } from "@/lib/mock-data";
import { AlertCard } from "@/components/ui/AlertCard";

export default function AlertHistoryPage() {
  return (
    <AppLayout>
      <PageHeader
        title="알림 이력"
        subtitle="전체 알림 발생 이력 및 처리 결과"
        breadcrumbs={[
          { label: "알림 센터", href: "/alerts" },
          { label: "알림 이력" },
        ]}
        actions={
          <button className="px-3 py-1.5 text-[13px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
            CSV 내보내기
          </button>
        }
      />

      <div className="bg-white rounded-xl shadow-soft p-5 mb-4">
        <div className="flex items-center gap-4 flex-wrap">
          {["심각도", "상태", "담당자", "기간"].map((f) => (
            <div key={f} className="flex items-center gap-2">
              <label className="text-caption text-neutral-500 font-medium">{f}</label>
              <select className="text-[13px] border border-neutral-200 rounded-lg px-2 py-1.5 text-neutral-700 bg-white focus:outline-none focus:ring-1 focus:ring-primary-300">
                <option>전체</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <SectionHeader
          title={`전체 알림 ${mockAlerts.length}건`}
          subtitle="최신순 정렬"
        />
        {mockAlerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </AppLayout>
  );
}
