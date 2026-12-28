# Task 003-2: 로딩 스피너 및 스켈레톤 UI 구현

## 목표

버튼 처리 중 표시와 페이지 로딩 화면에 쓰는 공통 로딩 UI를 만든다. 짧은 동작은 스피너, 페이지·목록 로딩은 스켈레톤을 사용한다.

## 관련 기능

- F003 카테고리/상품 그리드
- F004 작품 상세
- F006 제작 문의 폼

## 관련 파일

- `components/ui/spinner.tsx` — shadcn `spinner` 설치
- `components/common/loading-button.tsx` — `LoadingButton`
- `components/common/card-grid.tsx` — 실제 카드와 스켈레톤이 공유하는 `CardGrid`
- `components/common/skeleton-parts.tsx` — 스켈레톤 조각, 텍스트 줄, 로딩 안내
- `components/common/category-card-skeleton.tsx`, `work-card-skeleton.tsx` — 카드 스켈레톤
- `components/common/category-grid-skeleton.tsx`, `work-grid-skeleton.tsx` — 그리드 스켈레톤
- `components/common/work-detail-skeleton.tsx` — 작품 상세 스켈레톤
- `app/globals.css` — `atelier-skeleton` 토큰 추가

## 결정 사항

- 설치 시 생성된 `cn` 패키지 import는 `@/lib/utils`로 바꾸고 패키지는 제거했다.
- `LoadingButton`은 내용을 감싸서 투명하게 남기므로 `asChild`를 지원하지 않는다.
- 로딩 안내("불러오는 중")는 그리드·상세 단위의 `role="status"`에서만 제공하고, 조각과 카드 스켈레톤은 `aria-hidden` 처리한다.
- 카드 설명 줄 수는 현재 더미 데이터에 맞춰 `lg` 미만 1줄, `lg` 이상 2줄로 둔다. 문구가 길어지면 높이 차이가 생길 수 있다.
- 작품 상세 스켈레톤은 상세 화면이 아직 없어 Task 005의 구성을 기준으로 만들었다. Task 005에서 실제 화면에 맞춰 조정한다.
- 라우트의 `loading.tsx`/Suspense 배치는 Task 008에서 진행한다.

## 수락 기준

- [x] 스켈레톤이 실제 카드로 바뀔 때 레이아웃이 밀리지 않음 (640px 카테고리 그리드 16px 예외, 검증 메모 참고)
- [x] 360px/768px/1280px와 다크모드에서 확인
- [x] `prefers-reduced-motion`에서 애니메이션 중지
- [x] 서버 컴포넌트에서 스켈레톤 사용 가능
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] shadcn `spinner` 설치 및 한국어 문구 지정
- [x] `LoadingButton`
- [x] `CardGrid`와 카드·그리드 스켈레톤
- [x] 작품 상세 스켈레톤
- [x] 임시 확인 페이지(`app/dialog-test`)에 확인 영역 추가

## 테스트 체크리스트

임시 확인 페이지에서 Playwright MCP로 검증합니다.

- [x] `LoadingButton` 처리 중 비활성화, 너비 유지, 접근 가능한 이름 확인
- [x] 카테고리·작품 그리드의 스켈레톤과 실제 카드 높이 비교
- [x] 다크모드 대비와 `prefers-reduced-motion` 확인

## 검증 메모

- 360px, 768px, 1280px에서 카테고리·작품 그리드 높이가 스켈레톤과 실제 카드에서 같았다.
- 640px 카테고리 그리드는 721px → 737px로 16px 늘어난다. 첫 행의 설명 하나가 두 줄이 되기 때문이다.
- `LoadingButton`은 처리 중에도 너비가 같고 `disabled`, `aria-busy`가 적용된다.
- 스크린리더 낭독과 작품 상세 화면의 레이아웃 이동은 확인하지 않았다.
