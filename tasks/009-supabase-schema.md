# Task 009: Supabase 프로젝트, 스키마, RLS, 시드 구축

## 목표

`docs/db-schema.md`의 초안을 실제 Supabase 스키마로 만들고 `lib/mock/`의 더미 데이터를 시드로 옮깁니다. 화면과 `lib/data/`는 바꾸지 않습니다(Task 010).

## 관련 기능

- F009 콘텐츠 DB 관리
- F007 문의 저장소

## 관련 파일

- `supabase/config.jsonc` — 로컬 설정
- `supabase/migrations/` — 스키마, RLS, Storage 버킷
- `supabase/seed.sql` — 시드 (`scripts/generate-seed.ts`로 생성)
- `scripts/verify-rls.ts` — 접근 권한 검증
- `types/database.ts` — 생성 타입
- `.env.example` — 환경변수 이름

## 수락 기준

- [x] 마이그레이션을 다시 실행해도 성공한다
- [x] 공개 키로 비공개 작품과 문의를 조회할 수 없다
- [x] 시드 데이터가 더미 데이터와 일치한다 (카테고리 6, 작품 13, 단계 5, FAQ 6)
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] T9-1 준비와 프로젝트 연결
- [x] T9-2 마이그레이션
- [x] T9-3 시드
- [x] T9-4 접근 권한 검증과 원격 적용 (개발 프로젝트. 운영은 Task 014)
- [x] T9-5 타입 생성과 비교표
- [x] T9-6 환경변수, Q11, 문서 (Vercel Production 등록. Preview는 사용하지 않음)

## 테스트 체크리스트

- [x] 공개 키로 `inquiry` SELECT/INSERT 시 거부
- [x] 공개 키로 `is_published = false` 작품 미조회
- [x] 비공개 카테고리의 작품 미조회
- [x] 공개 키로 문구 쓰기 거부
- [x] 시드 행 수가 더미 데이터와 일치

위 항목은 로컬 Supabase에서 확인했습니다. 원격 프로젝트에서는 `npm run db:verify`로 다시 확인합니다.

## 원격 적용 기록

- 운영 프로젝트: Supabase `TOYGARDEN` (ref `raiciaccgyimzrhwxlea`, `ap-northeast-2` 서울). 처음 적용했던 유럽 리전의 `TOYFARM`은 리전을 바꿀 수 없어 이 프로젝트로 교체
- 2026-12-28 `db push --include-seed` 적용. SQL 조회로 행 수(카테고리 6, 작품 13 중 비공개 1, 단계 5, FAQ 6, 문구 144), RLS 6개 테이블, `images` 버킷, `anon`의 문의 조회·등록과 문구 수정 권한 없음을 확인
- `.env.local` 키 입력 후 `npm run db:verify` 9개 항목 통과
- Vercel Production 환경변수 등록(사용자 등록, 2026-12-28). 개발은 로컬 Supabase를 사용

## 후속 작업

- Vercel Preview 환경은 사용하지 않기로 함(환경변수 미등록)
- Task 012 전: `IP_HASH_SALT` 등록, `.env.local`을 로컬 Supabase 값으로 바꿔 시험 문의가 운영 DB에 쌓이지 않게 하기
- `npm run db:verify`의 시드 일치 항목은 대시보드에서 내용을 고친 뒤에는 실패하는 것이 정상
