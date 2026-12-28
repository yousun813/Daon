# Task 007: 제작 문의 폼 및 접수 완료 페이지 UI

## 목표

`/contact` 문의 폼의 화면과 클라이언트 동작(검증, 더미 제출)을 완성하고 `/contact/complete` 접수 완료 화면을 만듭니다. 서버 처리(DB, 이메일, Server Action, 쿠키 검사)는 Task 012에서 합니다.

## 관련 기능

- F006 제작 문의 폼
- F007 문의 접수 처리(완료 화면)
- F015 개인정보처리방침(동의 링크)

## 관련 파일

- `lib/validators.ts` — `customerType` 기준 discriminated union 문의 스키마
- `lib/inquiry/submit-inquiry.ts` — 더미 제출
- `components/contact/` — 폼, 유형 토글, 필드, 참고 사진, 참고 작품, 안내 카드
- `components/ui/checkbox.tsx`, `components/ui/radio-group.tsx` — shadcn 추가
- `app/contact/page.tsx`, `app/contact/complete/page.tsx`
- `lib/mock/site-content.ts` — `contact.*`, `privacy.items` 문구
- `types/domain.ts`, `docs/db-schema.md` — 문의 항목 변경

## 결정 사항 (사용자 목업 우선)

- 필수: 이름, 연락처 또는 이메일, 설명, 개인정보 동의, 회사/단체명(기업). 나머지는 선택
- 연락처와 이메일은 한 칸으로 받고 검증 결과에서 `phone`/`email`로 분리
- 문의 유형(`inquiryType`)은 화면에 두지 않고 `custom_order` 고정 기본값
- 참고 사진은 파일 선택 UI까지만 제공(이미지, 10MB 이하). 전송·저장하지 않음
- 수량·예산은 한 줄 자유 입력

## 수락 기준

- [x] 검증 오류가 필드별로 표시된다
- [x] 개인/기업 전환 시 기업 항목이 표시/숨김되고 공통 입력값이 유지된다
- [x] `?type=`, `?work=` 사전 입력이 동작하고 잘못된 값은 무시된다
- [x] 더미 제출 성공 시 `/contact/complete` 이동, 실패 시 토스트와 필드 오류 표시
- [x] 360px~데스크톱, 다크모드에서 깨지지 않는다
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] 패키지 설치, shadcn 컴포넌트 추가
- [x] 스키마, 타입, 더미 제출
- [x] 폼 컴포넌트와 페이지
- [x] 검증과 문서 갱신

## 테스트 체크리스트

- [x] 빈 값 제출 시 필수 항목 오류 표시와 첫 오류 필드 포커스
- [x] 연락처 형식 오류, 전화번호/이메일 각각 통과
- [x] 유형 전환 시 공통 입력값 유지, 기업은 회사명 필수
- [x] `?type=business`, `?work=<slug>`, 잘못된 값
- [x] 정상 제출 → 완료 화면, `fail@example.com` → 토스트와 필드 오류
- [x] 360px / 1280px / 다크모드

## 변경 사항 요약

- `react-hook-form`, `@hookform/resolvers@^5` 설치, shadcn `checkbox`, `radio-group` 추가(variant를 `data-[state=checked]:`로 수정)
- 문의 스키마, 더미 제출, `components/contact/`, 문의/접수 완료 페이지 구현
- `Inquiry` 타입과 DB 스키마 초안: `department`, `categoryId`, `desiredSize` 추가, `quantity` 문자열, `phone`/`email` null 허용
- 개인정보처리방침의 수집 항목 문구를 폼 항목에 맞춰 갱신
