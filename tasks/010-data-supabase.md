# Task 010: 데이터 접근 계층 Supabase 전환 및 캐시 적용

## 목표

`lib/data/` 내부만 Supabase 조회로 교체해 화면 코드 변경 없이 DB 데이터를 표시합니다.

## 관련 기능

- F009 DB 콘텐츠 로드, F001~F005, F015, F016

## 관련 파일

- `lib/supabase/public.ts` — 공개 읽기 클라이언트 (캐시 태그·주기 지정)
- `lib/supabase/admin.ts` — 비밀 키 클라이언트 (server-only, Task 012에서 사용)
- `lib/data/` — 조회 전환, 행 매핑, 이미지 공개 URL

## 결정 사항

- (Q8) `cacheComponents`는 켜지 않습니다. 켜면 푸터의 `new Date()`와 동적 라우트의 `params` 때문에 화면 수정이 필요하고 404 상태 코드가 흔들립니다. `'use cache'` 대신 `fetch`의 `next: { tags, revalidate }`를 사용합니다.
- 캐시 주기: 문구·제작과정·FAQ 1시간, 카테고리·작품 10분. 태그: `site-content`, `categories`, `works`, `process`, `faq`
- DB는 개발/운영을 분리하지 않고 하나를 씁니다. 개발이 끝나면 개발 데이터를 지웁니다.

## 수락 기준

- [x] `app/`, `components/` 수정 없이 DB 데이터가 표시된다
- [x] 화면 경로에 `lib/mock` import가 없다
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] T10-1 클라이언트, 행 매핑, 이미지 URL
- [x] T10-2 조회 전환과 캐시
- [x] T10-3 빌드와 동작 검증
- [x] T10-4 리뷰와 문서

## 테스트 체크리스트

- [x] 홈/회사소개/상품소개/카테고리/상세/제작과정/개인정보처리방침이 DB 내용을 표시
- [x] 작품을 `is_published = false`로 바꾸면(캐시 만료 뒤) 목록·대표·관련 작품에서 사라지고 상세는 404
- [x] 잘못된 `[category]`, 카테고리-작품 불일치 URL이 404
- [x] 잘못된 Supabase URL에서 오류 폴백(연락처 안내) 표시

## 검증 기록 (2026-12-28)

- 원격 DB(`TOYGARDEN`) 대상으로 `npm run build`, `next start`로 확인했습니다.
- 캐시 반영은 재검증 주기를 11초/13초로 잠시 낮춰 확인한 뒤 원래 값으로 되돌렸습니다.
- 오류 폴백은 실행 시점에만 잘못된 URL을 읽는 임시 코드로 `/contact`에서 확인한 뒤 제거했습니다.
- 시험으로 바꾼 데이터는 원복했고 `npm run db:verify`가 모두 통과했습니다.
- 실제 사진이 없어 Storage 이미지 표시는 확인하지 못했습니다.

## 후속 작업

- `SUPABASE_SECRET_KEY` 클라이언트(`lib/supabase/admin.ts`)는 Task 012에서 사용합니다.
- 출시 전에 개발 데이터를 삭제합니다.
