# Task 008: 오류 페이지 완성 및 UI 전체 점검

## 목표

오류 폴백 화면을 완성하고, 기능 개발 전에 공개 화면 전체를 검수해 UI를 동결합니다.

## 관련 기능

- F016 오류·장애 폴백, F008 공통 내비게이션/푸터

## 관련 파일

- `components/common/status-screen.tsx` — 404·오류 공용 화면 (`page-placeholder.tsx`는 삭제)
- `app/not-found.tsx`, `app/error.tsx`, `app/contact/complete/page.tsx`, `components/layout/footer.tsx`, `lib/constants.ts`
- `app/works/**/page.tsx`, `components/sections/category-list.tsx`, `category-works.tsx`
- `app/dialog-test/` — 삭제

## 수락 기준

- [x] 404 화면에 홈/상품소개 버튼, 오류 화면에 "다시 시도"와 연락처 표시
- [x] 푸터 문구 조회가 실패해도 상수 연락처 표시
- [x] 없는 카테고리·작품 경로가 HTTP 404
- [x] 360/768/1280px, 라이트·다크에서 가로 스크롤 없음
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 404·오류 화면
- [x] 로딩 경계
- [x] 임시 페이지 제거
- [x] UI 점검과 수정
- [x] 사용자 여정 테스트
- [x] 코드 리뷰 반영

## 테스트 체크리스트

- [x] 홈 → 상품소개 → 카테고리 → 상세 → 문의 → 완료
- [x] 빈 제출 시 필드 오류와 첫 필드 포커스, `fail@example.com` 실패 토스트와 입력값 유지
- [x] 회사소개·제작과정·FAQ·개인정보처리방침 이동, FAQ 키보드 열기
- [x] 모바일 메뉴 Esc 닫기와 포커스 복귀, 이동 후 닫힘
- [x] 임시 오류 주입 빌드에서 오류 화면, "다시 시도"의 서버 재요청, 푸터 폴백

## 결정 사항

- `loading.tsx`는 하위 라우트까지 감싸 `notFound()`가 200이 될 수 있어 쓰지 않고, 존재 확인 뒤 페이지 안에 `Suspense`를 둡니다.
- 더미 데이터와 정적 생성에서는 스켈레톤이 거의 보이지 않습니다. `WorkDetailSkeleton`은 아직 사용처가 없습니다.
- `cacheComponents`를 켜면 상세 라우트의 `params` 접근에 Suspense가 필요해 404 상태와 충돌할 수 있습니다. Task 010에서 결정합니다.
- 오류 화면의 연락처는 임시 값(`CONTACT_FALLBACK`)입니다. 실제 값으로 교체해야 합니다.

## 변경 사항 요약

- 404·오류 화면 완성, 푸터 연락처 폴백
- 상품 라우트 3곳에 `Suspense`와 스켈레톤 배치
- 임시 확인 페이지 삭제
- 라이트 모드 보조 글자색(`atelier-soft`) 대비 상향, FAQ 제목 단계, 모바일 메뉴 닫기 문구, 날짜 입력 포커스 표시
- 코드 리뷰 반영: 포커스 링 색을 atelier 강조색으로 변경, 접수 완료 화면도 `StatusScreen` 사용, 연락처 상수 일원화, 푸터 폴백 로그, 관련 작품 스켈레톤 3개, 대화상자 닫기 문구
