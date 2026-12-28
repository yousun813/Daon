# Task 006: 제작과정 및 개인정보처리방침 페이지 UI 완성

## 목표

신뢰 확보용 안내 페이지인 `/process`와 `/privacy`를 `lib/data/` 더미 데이터로 완성한다.

## 관련 기능

- F005 제작과정 안내
- F015 개인정보처리방침

## 관련 파일

- `types/domain.ts`, `lib/mock/process.ts` — `ProcessStep.preparation`(준비하실 것) 추가, 단계명·설명·준비물 교체
- `docs/db-schema.md`, `docs/PRD.md` — `preparation` 필드 반영
- `lib/mock/site-content.ts` — `process.*`, `privacy.*` 문구 키 추가, `home.story.process` 단계명 갱신
- `app/process/page.tsx` — 헤더와 섹션 조합
- `components/sections/process-steps.tsx` — 5단계 카드
- `components/sections/process-guide.tsx` — 개인/기업 안내 카드
- `components/sections/faq-list.tsx`, `app/faq/page.tsx` — FAQ 분리 페이지
- `app/privacy/page.tsx` — 문서형 방침 페이지

## 수락 기준

- [x] 모든 문구가 `lib/data/`에서 공급
- [x] 5단계가 목업의 문구와 세로 카드 배치를 따름 (모바일은 사진 위, `md`부터 사진 왼쪽)
- [x] FAQ 아코디언이 키보드로 조작 가능
- [x] 360 / 768 / 1280px 라이트·다크모드에서 가로 스크롤 없음
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 작업 문서, `preparation` 필드, 문구 키
- [x] `/process` 섹션과 페이지
- [x] `/privacy` 페이지
- [x] 빌드와 브라우저 검증, 문서 갱신

## 테스트 체크리스트

- [x] `/process`에 STEP 1~5 카드, 개인/기업 안내, CTA 표시, `/faq`에 FAQ 표시
- [x] FAQ를 Tab, Enter/Space, 방향키로 조작
- [x] CTA 버튼이 `/contact`로 이동
- [x] `/privacy`에 수집 항목, 이용 목적, 보관기간, 파기, 문의처 표시
- [x] 360 / 768 / 1280px, 다크모드 확인

## 결정 사항

- 로드맵의 "데스크톱 가로 타임라인" 대신 목업의 세로 카드 배치를 따른다.
- 예상 기간은 목업의 `[기간]` 대신 기존 임시 `duration` 값을 표시한다.
- 안내의 납기·시안 횟수, FAQ 기간, 방침 문구는 임시 값이다 (법률 검토 전, Q7).
- 헤더는 기존 헤더를 그대로 쓴다.

## 검증 메모

- `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과
- 프로덕션 서버에서 360 / 768 / 1280px 라이트·다크모드 확인, 콘솔 오류 없음
- FAQ는 Enter, Space, 방향키, Home, End, Tab 조작 확인
- `components/ui/accordion.tsx`의 열림/닫힘 애니메이션은 동작하지 않음(`tw-animate-css` 미설치). 이번 작업에서는 수정하지 않음
- 기업 문의에서 받을 회사/단체명, 부서·직함 등은 방침의 수집 항목에 아직 없음. Task 007에서 확정 필요
