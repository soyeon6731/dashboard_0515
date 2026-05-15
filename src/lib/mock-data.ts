import type {
  KPIMetric,
  AlertEvent,
  Segment,
  TrendDataPoint,
  ChannelRisk,
} from "@/types";

export const mockKPIs: KPIMetric[] = [
  {
    id: "ltv-ratio",
    label: "전체 저LTV 비율",
    value: 18.4,
    unit: "percent",
    trend: 2.1,
    status: "warning",
  },
  {
    id: "channel-risk",
    label: "고위험 채널 수",
    value: 3,
    unit: "count",
    trend: 1,
    status: "critical",
  },
  {
    id: "alert-count",
    label: "활성 알림 건수",
    value: 12,
    unit: "count",
    trend: 4,
    status: "critical",
  },
  {
    id: "detection-lead",
    label: "탐지 리드타임",
    value: 3.2,
    unit: "days",
    trend: -0.8,
    status: "normal",
  },
];

export const mockTrendData: TrendDataPoint[] = [
  { date: "4/14", value: 14.2, baseline: 15.0 },
  { date: "4/21", value: 15.1, baseline: 15.0 },
  { date: "4/28", value: 16.3, baseline: 15.0 },
  { date: "5/5", value: 17.0, baseline: 15.0 },
  { date: "5/12", value: 18.4, baseline: 15.0 },
];

export const mockAlerts: AlertEvent[] = [
  {
    id: "a1",
    severity: "CRITICAL",
    status: "OPEN",
    title: "대리점 채널 저LTV 유입 급증 — 20대 SIM Only",
    description:
      "대리점 채널 내 20대 SIM Only 고객의 저LTV 비율이 전주 대비 +8.3%p 상승하여 임계값(30%)을 초과했습니다.",
    kpiImpact: "+8.3%p",
    rootCause: "대리점 × 20대 × SIM Only",
    owner: "김채널",
    createdAt: "2026-05-15 09:14",
    updatedAt: "2026-05-15 09:14",
  },
  {
    id: "a2",
    severity: "WARNING",
    status: "INVESTIGATING",
    title: "온라인 채널 5G 라이트 요금제 저LTV 비율 상승",
    description:
      "온라인 채널 5G 라이트 요금제의 저LTV 비율이 23.1%로 경보 수준(20%)에 도달했습니다.",
    kpiImpact: "+3.1%p",
    rootCause: "온라인 × 5G라이트",
    owner: "박상품",
    createdAt: "2026-05-14 16:42",
    updatedAt: "2026-05-15 08:30",
  },
  {
    id: "a3",
    severity: "WARNING",
    status: "OPEN",
    title: "패밀리 할인 3년 미만 고객 이탈 위험 증가",
    description:
      "패밀리 할인 가입 3년 미만 고객군에서 저LTV 세그먼트 유입이 증가 추세입니다.",
    kpiImpact: "+2.0%p",
    rootCause: "패밀리할인 < 3년",
    owner: "이운영",
    createdAt: "2026-05-14 11:20",
    updatedAt: "2026-05-14 11:20",
  },
  {
    id: "a4",
    severity: "INFO",
    status: "RESOLVED",
    title: "직영점 중장년 고객 저LTV 비율 정상 복귀",
    description: "직영점 40~50대 고객의 저LTV 비율이 기준값 이하로 복귀했습니다.",
    kpiImpact: "-1.5%p",
    rootCause: "직영점 × 40~50대",
    owner: "최분석",
    createdAt: "2026-05-13 09:00",
    updatedAt: "2026-05-14 15:00",
  },
];

export const mockSegments: Segment[] = [
  {
    id: "s1",
    name: "대리점-20대-SIM Only",
    channel: "대리점",
    product: "5G 라이트",
    subscriptionType: "SIM Only",
    ageGroup: "20대",
    riskLevel: "CRITICAL",
    ltvScore: 42.1,
    ltvRatio: 34.2,
    customerCount: 12480,
    trend: 8.3,
    rules: [
      { feature: "채널", operator: "=", value: "대리점", importance: 0.38 },
      { feature: "연령", operator: "<", value: 25, importance: 0.27 },
      { feature: "SIM Only", operator: "=", value: "TRUE", importance: 0.22 },
    ],
  },
  {
    id: "s2",
    name: "온라인-5G라이트-가입1년미만",
    channel: "온라인",
    product: "5G 라이트",
    subscriptionType: "약정",
    ageGroup: "전체",
    riskLevel: "HIGH",
    ltvScore: 58.3,
    ltvRatio: 23.1,
    customerCount: 8920,
    trend: 3.1,
    rules: [
      { feature: "채널", operator: "=", value: "온라인", importance: 0.31 },
      { feature: "요금제", operator: "=", value: "5G 라이트", importance: 0.29 },
      { feature: "가입기간", operator: "<", value: 12, importance: 0.24 },
    ],
  },
  {
    id: "s3",
    name: "파트너-번호이동-단말가입",
    channel: "파트너",
    product: "전체",
    subscriptionType: "단말가입",
    ageGroup: "전체",
    riskLevel: "MEDIUM",
    ltvScore: 71.2,
    ltvRatio: 16.7,
    customerCount: 5340,
    trend: 0.9,
    rules: [
      { feature: "채널", operator: "=", value: "파트너", importance: 0.35 },
      { feature: "가입유형", operator: "=", value: "번호이동", importance: 0.28 },
    ],
  },
];

export const mockChannelRisks: ChannelRisk[] = [
  { channel: "대리점", lowLtvRatio: 34.2, trend: 8.3, alertCount: 3, riskLevel: "CRITICAL" },
  { channel: "온라인", lowLtvRatio: 23.1, trend: 3.1, alertCount: 2, riskLevel: "HIGH" },
  { channel: "파트너", lowLtvRatio: 16.7, trend: 0.9, alertCount: 1, riskLevel: "MEDIUM" },
  { channel: "직영점", lowLtvRatio: 9.4, trend: -1.5, alertCount: 0, riskLevel: "LOW" },
  { channel: "홈쇼핑", lowLtvRatio: 12.8, trend: 0.3, alertCount: 0, riskLevel: "MEDIUM" },
];

export const heatmapRows = ["대리점", "온라인", "파트너", "직영점", "홈쇼핑"];
export const heatmapCols = ["20대", "30대", "40대", "50대+"];
export const heatmapData = [
  { row: "대리점", col: "20대", value: 34.2 },
  { row: "대리점", col: "30대", value: 18.5 },
  { row: "대리점", col: "40대", value: 11.2 },
  { row: "대리점", col: "50대+", value: 8.9 },
  { row: "온라인", col: "20대", value: 24.3 },
  { row: "온라인", col: "30대", value: 19.8 },
  { row: "온라인", col: "40대", value: 14.1 },
  { row: "온라인", col: "50대+", value: 10.3 },
  { row: "파트너", col: "20대", value: 20.1 },
  { row: "파트너", col: "30대", value: 16.4 },
  { row: "파트너", col: "40대", value: 12.3 },
  { row: "파트너", col: "50대+", value: 9.1 },
  { row: "직영점", col: "20대", value: 13.2 },
  { row: "직영점", col: "30대", value: 10.1 },
  { row: "직영점", col: "40대", value: 7.8 },
  { row: "직영점", col: "50대+", value: 6.2 },
  { row: "홈쇼핑", col: "20대", value: 18.4 },
  { row: "홈쇼핑", col: "30대", value: 12.9 },
  { row: "홈쇼핑", col: "40대", value: 9.7 },
  { row: "홈쇼핑", col: "50대+", value: 8.1 },
];
