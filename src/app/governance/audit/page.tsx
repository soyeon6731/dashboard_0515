import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";

const auditLogs = [
  { id: 1, user: "최분석", role: "분석가", action: "임계값 변경", target: "저LTV 비율 임계값: 15% → 18%", ip: "10.0.1.42", time: "2026-05-15 10:23" },
  { id: 2, user: "이모델", role: "관리자", action: "모델 배포 승인", target: "채널 위험 점수 모델 v1.8", ip: "10.0.1.15", time: "2026-05-14 14:30" },
  { id: 3, user: "박상품", role: "분석가", action: "세그먼트 정의 수정", target: "온라인-5G라이트 세그먼트", ip: "10.0.1.73", time: "2026-05-14 11:05" },
  { id: 4, user: "김채널", role: "운영자", action: "알림 규칙 생성", target: "대리점 채널 긴급 임계값", ip: "10.0.1.88", time: "2026-05-13 16:48" },
  { id: 5, user: "관리자", role: "관리자", action: "권한 변경", target: "이운영 → 분석가 역할 부여", ip: "10.0.1.1", time: "2026-05-13 09:15" },
  { id: 6, user: "최분석", role: "분석가", action: "대시보드 조회", target: "경영진 대시보드", ip: "10.0.1.42", time: "2026-05-13 08:52" },
  { id: 7, user: "이운영", role: "운영자", action: "세그먼트 조회", target: "대리점-20대-SIM Only", ip: "10.0.1.91", time: "2026-05-12 17:30" },
];

export default function AuditPage() {
  return (
    <AppLayout>
      <PageHeader
        title="감사 로그"
        subtitle="사용자 활동 및 시스템 변경 전체 이력"
        breadcrumbs={[
          { label: "거버넌스", href: "/governance" },
          { label: "감사 로그" },
        ]}
        actions={
          <button className="px-3 py-1.5 text-[13px] font-medium bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors">
            CSV 내보내기
          </button>
        }
      />

      <div className="bg-white rounded-xl shadow-soft p-5 mb-4">
        <div className="flex items-center gap-4 flex-wrap">
          {["사용자", "역할", "액션 유형", "기간"].map((f) => (
            <div key={f} className="flex items-center gap-2">
              <label className="text-caption text-neutral-500 font-medium">{f}</label>
              <select className="text-[13px] border border-neutral-200 rounded-lg px-2 py-1.5 text-neutral-700 bg-white focus:outline-none focus:ring-1 focus:ring-primary-300">
                <option>전체</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-soft p-5">
        <SectionHeader title={`전체 로그 ${auditLogs.length}건`} subtitle="최신순 정렬" />
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b border-neutral-200">
              {["사용자", "역할", "액션", "대상", "IP 주소", "시각"].map((h) => (
                <th key={h} className="text-left px-3 py-2.5 text-neutral-500 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {auditLogs.map((log) => (
              <tr key={log.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                <td className="px-3 py-2.5 font-medium text-neutral-800">{log.user}</td>
                <td className="px-3 py-2.5">
                  <span className="px-1.5 py-0.5 bg-neutral-100 rounded text-neutral-500 text-[12px] font-semibold">
                    {log.role}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-neutral-600">{log.action}</td>
                <td className="px-3 py-2.5 text-neutral-500 max-w-[220px] truncate">{log.target}</td>
                <td className="px-3 py-2.5 text-neutral-400 font-mono">{log.ip}</td>
                <td className="px-3 py-2.5 text-neutral-400 whitespace-nowrap">{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}
