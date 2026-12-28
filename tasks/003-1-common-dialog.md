# Task 003-1: 에러 및 확인 공통 팝업 구현

## 목표

오류 안내와 실행 전 확인에 쓰는 팝업을 공통 컴포넌트로 한 번만 만든다. 완료·안내 메시지는 팝업을 만들지 않고 `sonner` 토스트로 표시한다.

## 관련 기능

- 공통 UI (첫 사용처는 F013, F014의 삭제 확인)

## 관련 파일

- `components/ui/alert-dialog.tsx` — shadcn `alert-dialog` 설치
- `components/common/confirm-dialog.tsx` — `ConfirmDialog`
- `components/common/error-dialog.tsx` — `ErrorDialog`
- `components/common/use-return-focus.ts` — 닫을 때 원래 버튼으로 포커스 복귀

## 결정 사항

- 응답이 필요한 팝업이므로 `Dialog` 대신 `AlertDialog`를 사용한다.
- 열림 상태는 `open`/`onOpenChange` props로 제어한다 (전역 상태 없음).
- 완료·안내는 설치된 `sonner`와 `app/layout.tsx`의 `Toaster`를 재사용하며 완료 팝업 컴포넌트는 만들지 않는다.
- "다시 시도"는 팝업이 닫히고 포커스가 복귀한 뒤 `onRetry`를 1회 실행한다.
- 설치 시 생성된 `cn` 패키지 import는 프로젝트의 `@/lib/utils`로 바꾸고 패키지는 제거했다.
- 알림 표시 기준은 `docs/guides/component-patterns.md`의 "알림 표시 기준"에 정리했다.

## 수락 기준

- [x] 두 팝업이 360px 모바일과 다크모드에서 깨지지 않음
- [x] 키보드로 조작 가능하고 닫으면 원래 버튼으로 포커스 복귀
- [x] 처리 중 중복 실행 없음
- [x] `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과

## 구현 단계

- [x] shadcn `alert-dialog` 설치
- [x] 포커스 복귀 훅
- [x] `ConfirmDialog`
- [x] `ErrorDialog`
- [x] 알림 표시 기준 가이드 정리
- [x] 임시 확인 페이지로 검증 후 페이지 삭제

## 테스트 체크리스트

임시 확인 페이지에서 Playwright MCP로 검증한 뒤 페이지를 제거합니다.

- [x] 확인 클릭 시 콜백 1회 실행, 취소와 Esc는 콜백 없이 닫힘
- [x] 비동기 처리 중 연속 클릭해도 1회만 실행되고, 실패하면 팝업이 유지됨
- [x] `ErrorDialog`의 메시지 표시와 "다시 시도" 동작
- [x] 완료·안내 토스트가 360px 모바일과 다크모드에서 깨지지 않고 표시됨

## 검증 메모

- Playwright로 위 항목을 확인한 뒤 임시 페이지를 삭제했다. 콘솔 오류·경고 없음.
- 열기/닫기 애니메이션은 확인하지 않았다. `app/globals.css`에 `animate-in` 계열 유틸리티를 제공하는 import가 없어 동작하지 않을 것으로 보이며, 기존 `dialog.tsx`도 같은 상태다.
