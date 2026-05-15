import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Shield, Eye, EyeOff, Clock } from "lucide-react";

const auditLogs = [
  { id: 1, user: "최분석", action: "임계값 변경", target: "저LTV 비율 임계값: 15% → 18%", time: "2026-05-15 10:23", role: "분석가" },
  { id: 2, user: "이모델", action: "모델 배포 승인", target: "채널 위험 점수 모델 v1.8", time: "2026-05-14 14:30", role: "관리자" },
  { id: 3, user: "박상품", action: "세그먼트 정의 수정", target: "온라인-5G라이트 세그먼트", time: "2026-05-14 11:05", role: "분석가" },
  { id: 4, user: "김채널", action: "알림 규칙 생성", target: "대리점 채널 긴급 임계값", time: "2026-05-13 16:48", role: "운영자" },
  { id: 5, user: "관리자", action: "권한 변경", target: "이운영 → 분석가 역할 부여", time: "2026-05-13 09:15", role: "관리자" },
];

const maskedFields = [
  { field: "고객 전화번호", masked: true, reason: "PII 개인정보 보호" },
  { field: "주민등록번호", masked: true, reason: "PII 개인정보 보호" },
  { field: "고객 이름", masked: false, reason: "운영 필요" },
  { field: "LTV 점수", masked: false, reason: "분석 필요" },
  { field: "가입 채널", masked: false, reason: "분석 필요" },
];

export default function GovernancePage() {
  return (
    <AppLayout>
      <PageHeader
        title="거버넌스"
        subtitle="감사 로그, 접근 제어, 민감정보 마스킹 관리"
        breadcrumbs={[{ label: "대시보드", href: "/dashboard" }, { label: "거버넌스" }]}
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "총 감사 로그", value: "1,284건", icon: Shield },
          { label: "오늘 변경 사항", value: "5건", icon: Clock },
          { label: "마스킹 적용 필드", value: "2개", icon: EyeOff },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-white rounded-xl shadow-soft p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center">
              <Icon size={22} className="text-primary-500" />
            </div>
            <div>
              <p className="text-[15px] text-neutral-400">{label}</p>
              <p className="text-[26px] font-bold text-neutral-800">{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* 감사 로그 */}
        <div className="col-span-2 bg-white rounded-xl shadow-soft p-5">
          <SectionHeader title="최근 감사 로그" subtitle="임계값/세그먼트/권한 변경 이력" />
          <table className="w-full text-[15px]">
            <thead>
              <tr className="border-b border-neutral-200">
                {["사용자", "역할", "액션", "대상", "시각"].map((h) => (
                  <th key={h} className="text-left px-3 py-3 text-neutral-500 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id} className="border-b border-neutral-100 hover:bg-neutral-50">
                  <td className="px-3 py-2.5 font-medium text-neutral-700">{log.user}</td>
                  <td className="px-3 py-2.5">
                    <span className="px-2 py-1 bg-neutral-100 rounded text-neutral-500 text-[13px] font-semibold">
                      {log.role}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-neutral-600">{log.action}</td>
                  <td className="px-3 py-2.5 text-neutral-500 max-w-[200px] truncate">{log.target}</td>
                  <td className="px-3 py-2.5 text-neutral-400 whitespace-nowrap">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 민감정보 마스킹 상태 */}
        <div className="bg-white rounded-xl shadow-soft p-5">
          <SectionHeader title="민감정보 마스킹" subtitle="PII 필드 노출 상태" />
          <div className="space-y-3">
            {maskedFields.map((field) => (
              <div key={field.field} className="flex items-start gap-3">
                <div className={`mt-0.5 ${field.masked ? "text-critical-500" : "text-success-500"}`}>
                  {field.masked ? <EyeOff size={17} /> : <Eye size={17} />}
                </div>
                <div className="flex-1">
                  <p className="text-[16px] font-medium text-neutral-700">{field.field}</p>
                  <p className="text-[14px] text-neutral-400">{field.reason}</p>
                </div>
                <span
                  className={`text-[13px] font-semibold px-2.5 py-1 rounded ${
                    field.masked
                      ? "bg-red-50 text-critical-500"
                      : "bg-green-50 text-success-500"
                  }`}
                >
                  {field.masked ? "마스킹" : "노출"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
