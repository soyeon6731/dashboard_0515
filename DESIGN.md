# Enterprise AX Analytics Platform Design Guide
## T world-inspired Operational Analytics Design System

---

# 1. Design System Overview

## Product Design Vision

본 시스템은 저LTV 세그먼트 탐지 및 운영 관리를 위한 Enterprise AX Analytics Platform이다.

디자인 목표:

- 빠른 KPI 스캐닝
- 높은 데이터 가독성
- 운영 효율성 극대화
- Explainable AI 시각화
- Enterprise 신뢰감
- 장시간 사용 가능한 Dashboard UX
- 한국형 대기업/통신사 스타일 UX 완성도

본 디자인 시스템은 아래 두 가지 철학을 결합한다:

- SK Telecom T world 스타일의 깔끔하고 신뢰감 있는 UI
- Tableau / Datadog / Grafana 스타일의 운영형 Analytics UX

---

# 2. Core Design Philosophy

## UX Principles

### 1. Operational-first UX
- 장식보다 운영 효율 우선
- KPI와 이상징후를 즉시 인지 가능해야 함
- 빠른 Drill-down 탐색 지원

### 2. T world-inspired Visual Simplicity
- 밝은 White 기반 UI
- 여백 중심 레이아웃
- 카드 기반 정보 구조
- Soft Gray section separation
- 과하지 않은 인터랙션

### 3. Enterprise Trust
- 안정적이고 신뢰감 있는 디자인
- 과도한 애니메이션 금지
- 데이터 중심 정보 구조 유지

### 4. Explainable AI UX
- AI 결과를 사람이 이해 가능하게 표현
- 통계 근거 시각화
- Confidence / Significance 명확히 노출

---

# 3. Color System

## TailwindCSS Color Palette

```js
colors: {
  primary: {
    50: '#F3F0FF',
    100: '#E9E2FF',
    200: '#D4C7FF',
    300: '#B39CFF',
    400: '#8B6BFF',
    500: '#4B2BE3',
    600: '#3617CE',
    700: '#2A11A8',
    800: '#1F0C7D',
    900: '#140852'
  },

  neutral: {
    50: '#FAFAFB',
    100: '#F5F6F8',
    200: '#ECEEF2',
    300: '#D8DCE3',
    400: '#B0B8C5',
    500: '#7B8494',
    600: '#5A6272',
    700: '#3D4451',
    800: '#252A34',
    900: '#151922'
  },

  success: {
    500: '#16A34A'
  },

  warning: {
    500: '#F59E0B'
  },

  critical: {
    500: '#DC2626'
  }
}
```

---

# 4. Typography System

## Font Family

```css
font-family:
- Pretendard
- SUIT
- Noto Sans KR
- sans-serif
```

## Typography Hierarchy

| Type | Size | Weight | Usage |
|---|---|---|---|
| Display | 32px | 700 | Dashboard Main KPI |
| H1 | 28px | 700 | Page Title |
| H2 | 24px | 600 | Section Header |
| H3 | 20px | 600 | Card Header |
| Body | 14px | 400 | General Text |
| Caption | 12px | 400 | Metadata |
| Table | 13px | 500 | Dense Tables |

## Typography Rules

- 긴 문장보다 짧은 정보 단위 우선
- KPI 숫자는 Bold 강조
- 운영 테이블은 Compact spacing 사용
- Line-height 과도하게 늘리지 않음

---

# 5. Layout System

## Breakpoints

```scss
$breakpoints: (
  'mobile': 320px,
  'tablet': 768px,
  'desktop': 1280px,
  'wide': 1600px
);
```

---

## Grid System

| Device | Columns |
|---|---|
| Mobile | 4 |
| Tablet | 8 |
| Desktop | 12 |
| Wide | 12 |

---

# 6. Navigation System

## Navigation Structure

```txt
Top Navigation
 ├── Dashboard
 ├── Segment Explorer
 ├── Alert Center
 ├── Simulation
 ├── Model Ops
 ├── Governance
 └── Admin

Left Sidebar
 ├── KPI Overview
 ├── Channel Analysis
 ├── Product Analysis
 ├── Subscription Analysis
 ├── Explainable AI
 ├── Alert History
 └── Audit Logs
```

---

## Navigation UX Principles

- T world 스타일의 Lightweight Navigation
- Active 상태는 Soft Background 사용
- Hover 효과 최소화
- 메뉴 깊이는 최대 3 depth 유지
- 현재 위치 Breadcrumb 제공

---

# 7. Dashboard Design Principles

## Dashboard Philosophy

- KPI를 3초 안에 이해 가능해야 함
- 정보 밀도는 높지만 피로감은 낮게 유지
- 카드 기반 모듈형 구조 사용
- 중요 이상징후 우선 노출

---

## KPI Card UX

| Property | Rule |
|---|---|
| Shape | Rounded XL |
| Shadow | Soft |
| Padding | 24px |
| Number Emphasis | Large |
| Trend Indicator | Small inline |
| Status Color | Minimal semantic usage |

---

## Example KPI Layout

```txt
 ---------------------------------------------------
| Total Low-LTV Ratio | Channel Risk | Alert Count |
 ---------------------------------------------------

 ---------------------------------------------------
| Trend Chart                                  |
 ---------------------------------------------------

 ---------------------------------------------------
| Segment Explorer Table                       |
 ---------------------------------------------------
```

---

# 8. Page Design Guidelines

---

## 8.1 Executive Dashboard

### Core Purpose
전체 영업 Quality 현황 모니터링

### Key Components
- KPI Cards
- Weekly Trends
- Risk Heatmap
- Alert Summary
- Segment Ranking

### Layout Structure

```txt
 ------------------------------------------------
| KPI Cards                                     |
 ------------------------------------------------
| Trend Charts                                  |
 ------------------------------------------------
| Channel/Product Heatmap                       |
 ------------------------------------------------
| Alert Feed | Segment Ranking                  |
 ------------------------------------------------
```

---

## 8.2 Segment Explorer

### Core Purpose
저LTV 세그먼트 탐색 및 Drill-down 분석

### Key Components
- Multi Filter Panel
- Segment Table
- Explainable AI Rules
- Statistical Evidence
- Trend Comparison

---

## 8.3 Alert Center

### Core Purpose
이상징후 탐지 및 Investigation Workflow 관리

### Alert Severity

| Severity | Color |
|---|---|
| INFO | Neutral |
| WARNING | Warning |
| CRITICAL | Critical |

### Alert UX Rules
- Severity 우선 정렬
- Escalation 상태 표시
- 담당자 표시
- Action Status 표시

---

## 8.4 Simulation Workspace

### Core Purpose
정책 변경 시 예상 LTV 영향 분석

### Layout

```txt
 -----------------------------------------
| Scenario Inputs                        |
 -----------------------------------------
| Comparison Charts                      |
 -----------------------------------------
| Forecast Table                         |
 -----------------------------------------
```

---

# 9. Enterprise Table UX

## Table Principles

- Dense mode 지원
- Sticky Header
- Sticky First Column
- Multi-filter 지원
- Saved View 지원
- Export 기능 제공

---

## Table States

| State | Description |
|---|---|
| Default | 기본 상태 |
| Hover | Row Highlight |
| Selected | Primary Border |
| Expanded | Detail Panel |
| Loading | Skeleton UI |
| Empty | Empty State |

---

# 10. Explainable AI UX

## Explainability Components

### Decision Tree Rule Card

```txt
IF:
- SIM Only = TRUE
- Channel = Dealer
- Age < 25

THEN:
Predicted Low-LTV Risk = HIGH
Confidence = 84%
```

---

## Explainability Rules

- Rule은 카드 형태 사용
- Statistical Evidence 표시
- Confidence Score 표시
- 중요 변수 순위 제공
- 과도한 AI 느낌 금지
- 사람이 이해 가능한 설명 중심

---

# 11. Alert UX

## Alert Lifecycle

```txt
Detection
 → Notification
 → Investigation
 → Action Assignment
 → Resolution
 → Verification
```

---

## Alert Card Structure

| Component | Description |
|---|---|
| Severity | INFO/WARNING/CRITICAL |
| KPI Impact | 영향 수치 |
| Root Cause | 원인 세그먼트 |
| Owner | 담당자 |
| Status | 진행 상태 |
| Created Time | 발생 시각 |

---

# 12. Simulation UX

## Simulation Principles

- 실시간 비교 중심
- Side-by-side Scenario 비교
- 가정값 투명하게 표시
- 예측값과 실제값 명확히 구분

---

## Simulation Layout

```txt
 --------------------------------------------------
| Baseline Scenario | Modified Scenario           |
 --------------------------------------------------

 --------------------------------------------------
| Expected LTV Trend Comparison                    |
 --------------------------------------------------

 --------------------------------------------------
| Risk Impact Table                                |
 --------------------------------------------------
```

---

# 13. Interaction Patterns

## Interaction Rules

- Hover animation 최소화
- 클릭 영역 충분히 확보
- Filter 상태 유지
- Drill-down 시 Context 유지
- Side-panel investigation 사용

---

## Recommended UX Patterns

- Sticky Filter
- Expandable Side Panel
- Multi-tab Analysis
- Drill-through Navigation
- Persistent Dashboard State

---

# 14. Responsive Design

| Device | Strategy |
|---|---|
| Mobile | KPI 중심 요약 |
| Tablet | 제한적 Drill-down |
| Desktop | Full Analytics Experience |
| Wide | Multi-panel Dashboard |

---

# 15. Accessibility Guidelines

## WCAG 2.2 Checklist

| Item | Status |
|---|---|
| Color Contrast | AA 이상 |
| Keyboard Navigation | 지원 |
| Screen Reader | 고려 |
| Focus State | 명확히 표시 |
| Accessible Tables | 지원 |
| Semantic HTML | 사용 |

---

# 16. Governance UX

## Sensitive Data UX

- 개인정보 Masking
- 권한 기반 필드 노출
- Audit Visibility 제공
- 변경 이력 표시

---

# 17. Recommended Frontend Stack

## Frontend

```txt
- Next.js
- React
- TypeScript
- TailwindCSS
- shadcn/ui
- TanStack Table
- Zustand
- Recharts / ECharts
```

---

# 18. Design Keywords

```txt
T world-inspired
Enterprise
Operational
Analytics
Explainable AI
Modern Korean UX
Data-centric
Trustworthy
Minimal
Readable
Professional
```

---

# 19. Dashboard Image References

```txt
https://picsum.photos/1200/800
https://picsum.photos/1400/900
https://picsum.photos/1600/900
```

---

# 20. Final UX Direction

최종 UX 방향성:

“T world의 깔끔하고 신뢰감 있는 디자인 감성과
Tableau/Grafana 스타일 운영형 Analytics UX를 결합한
Enterprise AX Monitoring Platform”

핵심 UX 목표:

- 빠른 KPI 인지
- Explainable AI 이해 가능성
- 운영 효율 극대화
- 데이터 신뢰감
- 장시간 사용 가능한 Dashboard 경험

---