# Task 002: 도메인 타입, 더미 데이터, 데이터 접근 인터페이스 설계

## 목표

PRD 8장 데이터 모델과 동일한 타입과 더미 데이터를 만들고, 화면이 사용할 `lib/data/` 함수의 시그니처를 고정합니다.

## 관련 기능

- F009 DB 콘텐츠 로드(인터페이스), F003, F004, F006

## 관련 파일

- `lib/enums.ts`, `types/domain.ts`, `types/index.ts`
- `lib/mock/`, `lib/data/`
- `docs/db-schema.md`

## 수락 기준

- [x] 모든 데이터 함수가 타입 오류 없이 더미 데이터를 반환
- [x] 8장 필드와 1:1 대응표 작성
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 도메인 타입과 enum 정의
- [x] 더미 데이터 작성
- [x] 데이터 접근 함수와 이미지 헬퍼
- [x] DB 스키마 초안 문서
- [x] Q8 빌드 확인과 문서 마감

## 테스트 체크리스트

- [x] 비공개 작품이 카테고리 목록/대표/관련 작품/단건 조회에 나타나지 않음
- [x] 카테고리와 slug가 맞지 않으면 `null`
- [x] 비공개 카테고리 소속 작품이 모든 조회에서 제외됨

## Q8 사전 확인 결과 (Next.js 16.2.6)

임시로 `/works/[category]`가 `lib/data/`를 호출하게 하고, `on` 조건에서는 카테고리/작품 함수에 `'use cache'`를 붙여 빌드한 뒤 원복했습니다.

| 조건 | 결과 |
| --- | --- |
| `cacheComponents` off, `'use cache'` 없음 (현재 코드) | 빌드 성공 |
| on, 푸터 그대로 | 실패: `components/layout/footer.tsx`의 `new Date()` |
| on, 푸터 연도 고정, Suspense 없음 | 실패: `/works/[category]/[slug]`의 `params` 접근이 `<Suspense>` 밖 |
| on, 위에 `/works/[category]` `generateStaticParams` 추가 | 상세 라우트에서 같은 오류 |
| on, 푸터 연도 고정, `app/works/[category]/loading.tsx` 추가 | 빌드 성공 (두 동적 라우트가 Partial Prerender) |

- Task 010에서 `cacheComponents`를 켠다면 푸터 연도 처리(클라이언트 컴포넌트 또는 `'use cache'`)와 동적 라우트의 `loading.tsx`/Suspense가 필요합니다.
- 상세 라우트에 `generateStaticParams`를 둔 경우는 확인하지 않았습니다 (Task 005에서 확인).
- `'use cache'`는 `cacheComponents`를 켜야 하는 기능이라 현재 `lib/data/`에는 붙이지 않았습니다.

## 변경 사항 요약

- `lib/enums.ts`, `types/domain.ts`: 8장 도메인 타입과 enum, 한국어 라벨
- `lib/mock/`: 카테고리 4종, 작품 13개(비공개 1개), 제작단계 5개, FAQ 6개, 페이지별 문구
- `lib/data/`: `async` 함수 10개와 `getImageUrl()`
- 작품 함수는 링크 생성을 위해 `category.slug`/`name`을 더한 `WorkWithCategory`를 반환
- `getRelatedWorks(workId, limit)`는 작품 id를 받음
- `docs/db-schema.md`: 스키마 초안과 8장 대응표
- 화면 코드는 바꾸지 않음 (Task 004 이후)
