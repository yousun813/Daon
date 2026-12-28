# Task 004: 홈 개편 및 회사소개 페이지 UI 완성

## 목표

홈 섹션과 회사소개 페이지를 `lib/data/` 더미 데이터로 완성한다.

## 관련 기능

- F001, F002, F008

## 관련 파일

- `lib/mock/site-content.ts` — `home.story.*`, `home.works.empty`, `about.*` 문구 키 추가
- `components/sections/hero.tsx`, `studio.tsx`, `studio-category-item.tsx` — 문구 키와 `getCategories()` 연결, 원형 아이콘 카테고리 링크
- `components/sections/works.tsx` — `getFeaturedWorks()` 기반 대표 작품 카드, "더보기" 링크, 빈 상태
- `components/sections/work-card.tsx` — 삭제 (`components/common/work-card.tsx`로 대체)
- `components/sections/studio-story.tsx`, `order-cta.tsx` — 문구 키 적용, 새 경로 링크
- `components/sections/about-story.tsx`, `about-strengths.tsx`, `about-contact.tsx` — 회사소개 섹션
- `app/about/page.tsx` — 자리표시를 실제 페이지로 교체
- `components/sections/hero-scene.tsx` — 중간 폭에서 일러스트 높이 제한

## 결정 사항

- 홈의 카테고리는 첫 화면 높이를 넘기지 않도록 `CategoryCard` 대신 원형 아이콘 링크를 사용한다.
- 각 섹션은 async 서버 컴포넌트로 문구를 직접 읽고, 페이지는 조합만 담당한다.
- 768px 홈에서 인형 일러스트가 화면 밖으로 넘쳐, 히어로의 중간 폭 글자 크기·여백과 장면 높이를 조정했다.
- 푸터 문구 연동과 문의 폼의 `?type=` 처리는 범위 밖이다.

## 수락 기준

- [x] 홈/회사소개의 문구와 카드가 `lib/data/`에서 공급됨 (회사소개의 `metadata`는 정적 값 유지)
- [x] 홈/회사소개의 링크가 새 경로로 이동
- [x] 360 / 768 / 1280px 라이트·다크모드에서 가로 스크롤 없음
- [x] 1280×720에서 히어로와 스튜디오 영역이 스크롤 없이 보임
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 문구 키 추가, 히어로와 스튜디오 섹션 교체
- [x] 대표 작품, 공방 이야기, 주문 안내 섹션 교체
- [x] 회사소개 페이지 구현
- [x] 빌드와 브라우저 검증, 문서 갱신

## 검증 메모

- 프로덕션 서버에서 Playwright로 확인: 콘솔 오류 없음, 홈 링크 응답 200, 대표 링크 클릭 이동, `#portfolio` 스크롤, 카테고리 링크 키보드 포커스 링.
- `tel:`/`mailto:` 링크는 `href` 값만 확인했고 실제 앱 실행은 확인하지 않았다.
- 대표 작품 0건의 빈 상태는 더미 데이터에 작품이 있어 화면으로 확인하지 않았다.
- 문의 페이지는 자리표시라 `?type=` 값이 화면에 반영되지 않는다 (Task 007).

## 추가 변경: 목업 반영

- 회사소개를 상단 안내 상자, 공방의 시작, 우리가 지키는 것, 연락처·오시는 길, 문의 배너 순서로 재구성했다. 기존 아이콘과 연락처 영역은 유지했다.
- 헤더는 둥근 막대와 현재 페이지 강조(`header-nav.tsx`), 푸터는 연락처 한 줄과 개인정보처리방침으로 바꿨다 (전체 페이지 공통).
