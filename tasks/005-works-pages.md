# Task 005: 상품소개 3단 화면 UI 완성

## 목표

카테고리 → 상품 그리드 → 작품 상세로 이어지는 포트폴리오 탐색 흐름을 `lib/data/` 더미 데이터로 완성한다.

## 관련 기능

- F003 카테고리/상품 그리드
- F004 작품 상세

## 관련 파일

- `types/domain.ts`, `lib/mock/works.ts` — `Work.productionPeriod`(제작기간) 추가
- `docs/db-schema.md`, `docs/PRD.md` — 제작기간 필드 반영
- `lib/mock/site-content.ts` — `works.*` 문구 키 추가
- `app/works/page.tsx` — 카테고리 카드 그리드
- `app/works/[category]/page.tsx` — 작품 카드 그리드
- `app/works/[category]/[slug]/page.tsx` — 작품 상세
- `components/sections/work-gallery.tsx`, `work-info.tsx`, `related-works.tsx` — 작품 상세 섹션

## 수락 기준

- [x] 3단 이동과 복귀가 모두 동작
- [x] 비공개 작품은 목록과 관련 작품에 나타나지 않음
- [x] 없는 카테고리, 카테고리-작품 불일치, 비공개 작품 URL은 404
- [x] 360 / 768 / 1280px 라이트·다크모드에서 가로 스크롤 없음
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 작업 문서, 제작기간 필드, 상품 문구 키
- [x] 카테고리 목록과 상품 그리드 페이지
- [x] 작품 상세 페이지
- [x] 빌드와 브라우저 검증, 문서 갱신

## 테스트 체크리스트

- [x] `/works` → 카테고리 카드 → 작품 카드 → "상품소개 복귀" → "전체 카테고리" 이동
- [x] 작품 상세의 "이 작품으로 제작 문의"가 `/contact?work=<slug>`로 이동
- [x] 관련 작품에 자기 자신과 비공개 작품이 없음
- [x] `/works/nope`, `/works/rabbit/classic-cotton-doll`, `/works/bear/unreleased-sample-doll`이 404
- [x] 360 / 768 / 1280px, 다크모드, 키보드 포커스 확인
- [x] 카테고리 0건, 작품 0건의 빈 상태 확인 (더미 데이터 임시 변경 후 원복)

## 결정 사항

- 화면 제목 단계를 맞추는 `sr-only` h2는 새 문구 키를 만들지 않고 `works.title`, 카테고리명을 재사용한다.
- 상세 갤러리는 상태 없는 정적 표시이며, 사진이 없는 썸네일 자리는 스크린리더에서 숨긴다.
- 배경(`bg-atelier-paper`) 위에서 구분되도록 갤러리는 `atelier-mint`, 제작 사양 상자는 `atelier-butter`를 쓴다.
- 제작기간 값은 임시 더미 값이다.
- `metadata`는 정적 값을 유지한다 (`generateMetadata`는 Task 013).

## 검증 메모

- `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과. 카테고리 4개, 작품 상세 12개 경로가 정적 생성됨.
- 프로덕션 서버(3107 포트)에서 Playwright로 확인: 3단 이동과 복귀, 문의 링크, 404 4종(없는 카테고리, 카테고리-작품 불일치, 비공개 작품, 없는 카테고리의 작품), 콘솔 오류 없음, 키보드 포커스 링.
- 360 / 768 / 1280px 라이트·다크모드에서 가로 스크롤 없음. 열 수는 목록 1 / 2 / 4, 상세 1 / 1 / 2.
- 빈 상태는 더미 데이터를 임시 변경해 확인한 뒤 원복했다.
- 실제 사진이 있는 경우의 갤러리 표시는 사진이 없어 확인하지 않았다.
- `work-detail-skeleton.tsx`의 사양 상자는 `bg-atelier-paper`라 페이지 배경과 구분되지 않는다. 로딩 화면을 배치하는 Task 008에서 조정한다.

## 추가 변경: 상품소개 시안 반영

- 카테고리를 6종(`bear`, `plush`, `rabbit`, `star`, `flag`, `special`)으로 늘리고 더미 작품을 다시 배치했다.
- `Category`에 `size`, `material`, `minQuantity`를 추가했다. 값은 임시다.
- `/works`: 상단 안내 상자, 3열 카드(사진 위, 카테고리별 색), 하단 문의 배너.
- 홈 제작 분야 아이콘은 6개에 맞춰 배치를 조정했다.
