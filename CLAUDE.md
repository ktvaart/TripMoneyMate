# TripMoneyMate - 여행 경비 정산 앱

## 프로젝트 개요

여행 경비를 기록하고 참가자 간 최소 거래 횟수로 자동 정산하는 SPA 웹 애플리케이션.

- **프레임워크**: React 19 + Vite 7
- **스타일링**: Tailwind CSS 4 (PostCSS, `@import "tailwindcss"` 방식)
- **폰트**: Pretendard Variable (CDN)
- **차트**: Recharts 3
- **아이콘**: Lucide React
- **날짜**: date-fns
- **데이터 저장**: localStorage (`tripmoneymate_data` 키)
- **라우팅**: 상태 기반 (react-router 미사용)

## 디렉토리 구조

```
src/
├── App.jsx                 # 메인 앱 (상태관리 + 페이지 라우팅)
├── main.jsx                # 엔트리포인트
├── index.css               # Tailwind v4 설정, 커스텀 애니메이션
├── components/
│   ├── Modal.jsx           # 범용 모달 (Glassmorphism, backdrop-blur)
│   ├── EmptyState.jsx      # 데이터 없을 때 빈 상태 UI
│   ├── Navigation.jsx      # 탭 네비게이션 (경비/통계/정산)
│   ├── ExpenseCard.jsx     # 경비 항목 카드 (카테고리 아이콘 포함)
│   └── StatCard.jsx        # 통계 지표 카드
├── pages/
│   ├── TripList.jsx        # 여행 목록 + 생성 모달
│   ├── TripDetail.jsx      # 여행 상세 (경비 목록, 요약)
│   ├── ExpenseForm.jsx     # 경비 입력 폼 모달
│   ├── Settlement.jsx      # 정산 결과 화면
│   └── Dashboard.jsx       # 통계 대시보드 (파이차트, 바차트)
└── utils/
    ├── constants.js         # 카테고리 정의, formatCurrency, generateId
    ├── settlement.js        # 정산 알고리즘, 통계 계산 함수
    └── storage.js           # localStorage 읽기/쓰기
```

## 데이터 모델

### Trip
```js
{
  id: string,              // generateId()로 생성
  name: string,            // 여행 이름
  startDate: string,       // "YYYY-MM-DD" (선택)
  endDate: string,         // "YYYY-MM-DD" (선택)
  participants: string[],  // 참가자 이름 배열 (최소 2명)
  expenses: Expense[],     // 경비 목록
  settlements: number[],   // 정산 완료 표시된 인덱스 배열
  createdAt: string        // ISO 날짜
}
```

### Expense
```js
{
  id: string,
  payer: string,           // 지불자 이름
  amount: number,          // 금액 (원)
  category: string,        // 'food' | 'accommodation' | 'transport' | 'shopping' | 'activity' | 'other'
  memo: string,            // 메모 (선택)
  beneficiaries: string[], // 수혜자 이름 배열
  createdAt: string
}
```

## 주요 기능

### 1. 여행 관리 (TripList)
- 여행 생성: 이름, 시작일/종료일, 참가자 (쉼표 구분 입력)
- 여행 카드에 총 지출, 경비 건수 요약 표시
- 여행 삭제 (hover 시 삭제 버튼 노출)

### 2. 경비 입력 (ExpenseForm → TripDetail)
- 지불자 선택 (드롭다운)
- 금액 입력
- 카테고리 선택 (6종: 식비, 숙박, 교통, 쇼핑, 액티비티, 기타)
- 수혜자: 전체 선택 또는 개별 토글
- 메모 입력
- 최신순 정렬로 카드 표시

### 3. 자동 정산 (Settlement)
- `calculateSettlement()`: 최소 거래 횟수 알고리즘
  - 각 참가자의 순 잔액 계산 → 채권자/채무자 분리 → 큰 금액부터 매칭
- 정산 항목별 완료 체크 토글
- 정산 건수/총액 요약 헤더

### 4. 통계 대시보드 (Dashboard)
- 4개 주요 지표: 총 지출, 1인당 평균, 경비 건수, 참가자 수
- 카테고리별 도넛 차트 (Recharts PieChart)
- 사람별 수평 막대 차트 (Recharts BarChart)

## 디자인 시스템

### 컬러
- **배경**: `bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50`
- **카드**: `bg-white/60 backdrop-blur-xl border border-white/40`
- **프라이머리 버튼**: `bg-gradient-to-r from-indigo-500 to-purple-600`
- **텍스트**: `text-gray-900` (제목), `text-gray-500` (보조)

### 컴포넌트 패턴
- **카드**: `rounded-2xl p-6 shadow-sm hover:shadow-xl hover:scale-[1.03]`
- **버튼**: `rounded-full px-6 py-3 shadow-lg hover:scale-105 active:scale-95`
- **인풋**: `rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500`
- **모달**: `backdrop-blur-sm` 오버레이 + `bg-white/90 backdrop-blur-xl rounded-2xl p-8`

### 반응형
- 모바일: 1열, `px-6`
- 태블릿(md): 2열, `px-12`
- 데스크탑(lg): 3열 또는 4열

### 애니메이션
- `animate-fade-in`: 페이지 진입 시 fadeIn (0.3s)
- `animate-scale-in`: 모달 등장 시 scaleIn (0.2s)
- hover transition: scale, shadow, color

## 개발 명령어

```bash
npm run dev       # 개발 서버 (http://localhost:5173)
npm run build     # 프로덕션 빌드 (dist/)
npm run preview   # 빌드 결과 미리보기
npm run lint      # ESLint 검사
```

## 코딩 컨벤션

- JSX 확장자 사용 (TypeScript 미사용)
- 컴포넌트는 `export default function` 방식
- 상태관리: `useState` + `useEffect`로 localStorage 동기화
- 통화 포맷: `Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' })`
- ID 생성: `Date.now().toString(36) + Math.random().toString(36).substr(2)`
