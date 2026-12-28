# Task 012: 문의 접수 Server Action 및 스팸·중복 방지 구현

## 목표

더미 제출을 서버 처리로 교체합니다. 문의를 DB에 저장하고 알림 메일을 보내며, 스팸과 중복 제출을 막습니다.

## 관련 기능

- F006 제작 문의
- F007 문의 접수 처리

## 관련 파일

- `lib/inquiry/types.ts` — 제출 결과 타입
- `lib/inquiry/ip-hash.ts` — IP 솔트 해시 (server-only)
- `app/contact/actions.ts` — 문의 접수 Server Action
- `components/contact/inquiry-form.tsx` — 액션 연결, `clientToken` 발급
- `app/contact/complete/page.tsx` — 쿠키 검사
- `lib/mock/site-content.ts`, `app/privacy/page.tsx` — 처리 위탁·국외 이전 안내

## 처리 순서

1. `inquirySchema` 재검증
2. honeypot이 채워져 있으면 저장 없이 성공 처리
3. 같은 `clientToken`이 있으면 성공 처리
4. 같은 IP 해시가 10분 안에 3건이면 거부
5. `inquiry` 저장(`pending`) → 메일 발송 → `sent`/`failed` 기록
6. HttpOnly 쿠키 설정 후 `/contact/complete`로 이동

## 결정 사항

- 횟수 제한은 조회 후 저장 방식이라 동시 요청은 3건을 조금 넘을 수 있습니다. 이 한계를 받아들입니다.
- `fieldErrors`는 필드당 문자열 1개입니다.

## 수락 기준

- [x] 정상 제출 시 DB 행 생성, 메일 수신, 완료 페이지 이동
- [x] 실패 시 입력값 유지와 오류 표시
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] T12-1 작업 문서와 서버 유틸
- [x] T12-2 Server Action
- [x] T12-3 폼 연결과 완료 페이지 가드
- [x] T12-4 개인정보 안내, 검증, 문서

## 테스트 체크리스트

- [x] 개인 문의 정상 제출 → 완료 페이지, `email_status = 'sent'`
- [x] 기업 문의 정상 제출, `?work=<slug>` 진입 시 `work_id`와 스냅샷 저장
- [x] 필드별 오류 표시
- [x] 제출 버튼 연속 클릭 시 1건만 저장
- [x] honeypot이 채워진 제출은 저장되지 않음
- [x] 10분 내 4번째 제출 거부
- [x] 메일 키가 잘못되어도 성공, `failed`와 `email_error` 기록
- [x] `/contact/complete` 직접 접근 시 `/contact`로 이동

## 검증 기록 (2026-12-28)

- `npm run lint`, `npx tsc --noEmit`, `npm run build`가 통과했습니다.
- 로컬 프로덕션 서버에서 Playwright로 체크리스트를 확인했습니다. 시험 IP는 `x-forwarded-for` 헤더로 구분했습니다.
- 서버 재검증 오류는 요청 본문의 이름을 비워 보내 확인했습니다.
- 같은 요청을 다시 보내면 행이 늘지 않고 성공 처리됩니다. 연속 클릭(요청 3건)도 1건만 저장됐습니다.
- 메일 발송 성공 3건은 `email_status = 'sent'`로 확인했습니다. 수신함 도착은 사용자가 확인했습니다.
- 잘못된 API 키에서는 `failed`와 `validation_error: API key is invalid`가 기록됐습니다.
- 배포 환경에서의 확인은 Task 014에서 합니다.
