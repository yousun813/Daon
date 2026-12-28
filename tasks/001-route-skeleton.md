# Task 001: 공개 라우트 골격 및 내비게이션 개편

## 목표

관리자를 제외한 모든 공개 페이지의 빈 껍데기와 새 메뉴 구조를 만들어 전체 사이트 이동을 먼저 체험할 수 있게 합니다.

## 관련 기능

- F008 공통 내비게이션/푸터
- F010 SEO 메타데이터 (기본 `metadata`)

## 관련 파일

- `types/index.ts`, `lib/constants.ts` — 메뉴 타입과 상수
- `components/layout/` — 헤더, 모바일 메뉴, 푸터
- `components/common/page-placeholder.tsx` — 공용 자리표시
- `app/` — 새 페이지 7개, `not-found.tsx`, `error.tsx`

## 수락 기준

- [x] 헤더/모바일 메뉴/푸터에서 메뉴의 공개 페이지로 이동할 수 있다
- [x] 없는 경로는 `not-found` 화면으로 표시된다
- [x] `npx tsc --noEmit`, `npm run build` 통과
- [x] `npm run lint` 통과 (`theme-toggle.tsx`의 `react-hooks/set-state-in-effect` 오류 수정)

## 구현 단계

- [x] 작업 문서 생성
- [x] 내비게이션 데이터와 헤더/푸터/모바일 메뉴 개편
- [x] 공개 라우트 자리표시 페이지 생성
- [x] `not-found.tsx`, `error.tsx` 생성
- [x] 문서 갱신과 통합 검증

## 테스트 체크리스트

- [x] 데스크톱: 헤더와 푸터 링크 이동
- [x] 360px 모바일: 메뉴 이동 후 Sheet가 닫힘
- [x] 없는 경로에서 404 화면 표시

## 변경 사항 요약

- `NAV_ITEMS`를 페이지 링크로 교체하고 `FOOTER_ITEMS`, `NavItem.highlight`를 추가
- 공개 페이지와 404/오류 화면의 자리표시 생성, 루트 `metadata`에 title template 적용
- `/works/[category]`의 카테고리 검증은 Task 005에서 적용
