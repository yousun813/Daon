# Task 011: 이메일 발송 서비스 확정 및 검증

## 목표

문의 알림 이메일 서비스를 Resend로 확정하고, Task 012에서 쓸 서버 전용 발송 모듈을 만들어 실제 발송을 검증합니다.

## 관련 기능

- F007 문의 접수 처리

## 관련 파일

- `lib/email/inquiry-template.ts` — 문의 알림 제목/본문 생성 (순수 함수)
- `lib/email/send-inquiry-notification.ts` — 발송 모듈 (server-only)
- `scripts/send-test-email.ts` — 발송 검증 스크립트 (`npm run email:test`)
- `.env.example` — 이메일 환경변수

## 결정 사항

- 서비스는 Resend입니다.
- (Q10) 무료 플랜은 하루 100통(UTC 기준), 월 3,000통입니다. 도메인 인증 전에는 `onboarding@resend.dev`에서 Resend 계정 이메일로만 보낼 수 있습니다.
- (Q9) `after()`는 오류나 `redirect`에도 실행되지만 라우트의 `maxDuration` 안에서만 실행되고 재시도가 없습니다. 발송 결과를 DB에 남겨야 하므로 `await`를 유지합니다.
- 본문은 텍스트만 사용합니다. 입력값이 HTML로 해석되지 않습니다.

## 수락 기준

- [x] 테스트 발송이 수신함에 도착
- [x] 실패 시 오류 사유를 반환
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] T11-1 준비와 작업 문서
- [x] T11-2 문의 알림 템플릿
- [x] T11-3 발송 모듈
- [x] T11-4 발송 검증
- [x] T11-5 Vercel 환경변수와 문서

## 테스트 체크리스트

- [x] 개인/기업 문의 알림 발송 성공 및 수신 확인
- [x] 잘못된 API 키에서 실패 사유 반환
- [x] 잘못된 수신 주소에서 실패 사유 반환
- [x] API 키가 없을 때 실패 사유 반환

## 검증 기록 (2026-12-28)

- `npm run email:test` 5개 항목이 모두 통과했습니다.
- 테스트 메일 수신과 Vercel Production 환경변수 등록은 사용자가 확인했습니다.
