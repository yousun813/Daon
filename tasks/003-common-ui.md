# Task 003: 공통 UI 컴포넌트 구성

## 목표

여러 페이지에서 반복되는 UI 조각을 `components/common/`에 한 번만 만든다.

## 관련 기능

- F008, F003, F004

## 관련 파일

- `components/common/image-panel.tsx` — 선택 `src`, `sizes` 추가 (사진이 없으면 SVG 일러스트)
- `components/common/category-illustration.tsx` — 카테고리 slug별 대체 일러스트
- `components/common/audience-badge.tsx` — 주문 대상 배지
- `components/common/page-header.tsx`, `section-heading.tsx`, `empty-state.tsx`, `back-link.tsx`, `cta-banner.tsx`
- `components/common/category-card.tsx`, `work-card.tsx` — 카드 전체가 링크, 데이터는 props로 전달

## 결정 사항

- `components/sections/work-card.tsx`는 홈에서 사용 중이므로 유지하고, Task 004에서 홈을 교체할 때 삭제한다.
- 헤더 "제작 문의" 버튼과 푸터 개인정보처리방침 링크는 이미 구현되어 있어 변경하지 않았다.
- `radio-group`, `select`, `checkbox`, `form`, `breadcrumb`는 사용하는 Task에서 설치한다.

## 수락 기준

- [x] 360px 모바일, 다크모드에서 깨지지 않음
- [x] 순환 참조 없음 (`common`은 `ui`, `illustrations`, `lib`, `types`, `common`만 import)
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 이미지 자리와 배지
- [x] 텍스트 조각
- [x] 카드 컴포넌트
- [x] 임시 확인 페이지로 검증 후 페이지 삭제

## 검증 메모

- 360px 다크모드에서 가로 스크롤 없음, 카드 링크 경로와 포커스 링 확인, 콘솔 오류 없음.
- 실제 사진 경로(`src`)를 넣은 표시는 사진이 없어 확인하지 못했다.
