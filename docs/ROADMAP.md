# 토이가든 개발 로드맵

수제인형 제작 사업(개인 주문 + B2B 맞춤 제작)의 신뢰도를 높이고, 제작 문의를 온라인으로 받아 DB에 저장하고 이메일로 전달하는 포트폴리오 사이트를 만든다.

> 기준 문서: `docs/PRD.md` (2026-12-28 개정판) | 작성일: 2026-12-28
> 기준 스택: Next.js 16.2 (App Router), React 19.2, TypeScript 5, Tailwind CSS v4, shadcn/ui(radix-nova), Zod 3, Supabase, Vercel

## 개요

토이가든은 맞춤 인형 제작을 고민하는 개인 고객과 캐릭터 인형·전시 조형·홍보물 제작을 맡길 기업/단체 담당자를 위한 포트폴리오 및 제작 문의 사이트입니다. 다음 기능을 제공합니다.

- **포트폴리오 탐색 (F001, F003, F004)**: 홈 → 카테고리 카드(`/works`) → 카테고리별 작품 그리드(`/works/[category]`) → 작품 상세(`/works/[category]/[slug]`)
- **신뢰 정보 (F002, F005, F015)**: 회사소개, 제작과정(5단계), FAQ, 개인정보처리방침
- **제작 문의 (F006, F007)**: 고객 유형별(개인/기업) 문의 폼, 서버 재검증 → DB 저장 → 이메일 발송, 스팸·중복 제출 방지
- **DB 콘텐츠 운영 (F009, F011~F014)**: Supabase에 저장한 문구/카테고리/작품을 화면에 표시하고, 마지막 단계에서 관리자 페이지로 편집

---

## PRD 대비 변경 사항: UI 우선 구성

이 로드맵은 **모든 공개 화면의 UI를 더미 데이터로 먼저 일괄 완성한 뒤 기능 개발로 넘어가는 순서**를 따릅니다. PRD 11장은 "DB 선도입" 순서(단계 0에서 Supabase 스키마/데이터 계층부터 구축)이므로 아래처럼 순서가 다릅니다.

### 순서 비교

| 구분 | PRD 11장 (DB 선도입) | 이 로드맵 (UI 우선) |
| --- | --- | --- |
| 1순위 | 단계 0-a: Supabase 스키마·RLS·시드 | Phase 1: 라우트 골격, 타입(8장 모델과 동일), 더미 데이터, `lib/data/` **인터페이스**(더미 구현) |
| 2순위 | 단계 0-b: `lib/data/` + 캐시, 홈 DB 연동 | Phase 2: 관리자를 제외한 **모든 공개 화면 UI 완성** (더미 데이터) |
| 3순위 | 단계 1: 화면 + 문의 처리 + SEO | Phase 3: Supabase 도입, `lib/data/` 내부를 Supabase + 캐시로 교체, 문의 Server Action, 이메일, 스팸 방지, SEO, 배포 |
| 4순위 | 단계 2: 관리자 | Phase 4: 관리자 (F011~F014) — **PRD와 동일하게 가장 마지막** |
| 5순위 | 단계 3: 선택 기능 | Phase 5: 선택 기능 (백로그) |

### 핵심 차이

- **데이터 계층 도입 시점**: Supabase 연동과 캐시(`fetch`의 `tags`/`revalidate`) 적용이 UI 완성 이후(Phase 3)로 이동합니다. 단, **`lib/data/` 함수 이름과 반환 타입은 Phase 1에서 먼저 고정**하고 더미 데이터를 반환하도록 구현합니다. 화면은 처음부터 이 함수만 호출합니다.
- **이메일 서비스 확정 시점**: PRD는 "단계 1 초반"에 확정을 요구합니다. UI 작업과 의존성이 없으므로 Task 011(이메일 검증)은 Phase 2와 **병렬로 진행 가능**하며, 늦어도 Phase 3 시작 시 완료합니다.
- **문의 폼**: 마크업과 클라이언트 검증(React Hook Form + Zod)은 Phase 2에서 완성하고, 제출은 더미 처리(지연 후 성공/실패 토스트)로 둡니다. 서버 재검증·DB 저장·이메일·쿠키 리디렉션은 Phase 3에서 연결합니다.

### 주의점 (DB 교체 시 화면 코드 변경 최소화)

1. **더미 데이터 타입 = PRD 8장 데이터 모델**: `SiteContent`, `Category`, `Work`, `ProcessStep`, `Faq`, `Inquiry` 필드명·enum(`audience`, `customerType`, `purpose`, `inquiryType`, `emailStatus`, `status`)을 8장과 정확히 일치시킵니다. Phase 3에서 `supabase gen types` 결과와 비교하여 차이가 있으면 **매핑 함수(`lib/data/` 내부)에서 흡수**하고 화면 타입은 바꾸지 않습니다.
2. **필드 표기 규칙 사전 결정**: DB 컬럼은 snake_case(`category_id`, `is_published`)가 일반적이므로, 앱 도메인 타입은 camelCase(8장 표기)로 두고 DB 행 → 도메인 타입 변환을 `lib/data/` 안에서 수행하는 것으로 Phase 1에서 확정합니다.
3. **모든 데이터 함수는 `async`**: 더미 구현이라도 `Promise`를 반환하게 하여, Supabase 전환 시 `await` 추가나 컴포넌트 구조 변경이 생기지 않게 합니다.
4. **노출 규칙도 더미 계층에서 재현**: `isPublished = false` 작품/카테고리 제외, 비공개 카테고리 소속 작품 제외, `(categoryId, slug)` 조합 불일치 시 `null` 반환 → 화면에서 `notFound()`. 화면에 필터 로직을 두지 않습니다.
5. **문구는 `SiteContent` 키로 접근**: 하드코딩 문구 대신 `home.hero.title` 같은 키로 `getSiteContent(page)`에서 읽습니다. 더미 데이터의 키 목록이 그대로 Phase 3 시드 데이터가 됩니다.
6. **이미지는 Storage 상대 경로 규칙**: 더미 `Work.images`, `Category.imageUrl`도 상대 경로(또는 빈 값)로 두고, 공개 URL 변환은 헬퍼 함수 한 곳에서 처리합니다. 값이 없으면 `ImagePanel` + SVG 일러스트로 폴백합니다.
7. **캐시 정책(Q8)이 페이지 구조에 영향**: `cacheComponents` 사용 시 동적 구간에 Suspense가 필요할 수 있으므로, Phase 1에서 더미 함수로 간단한 빌드 확인을 해 두고 Phase 2 페이지에 필요한 `loading.tsx`/Suspense 경계를 미리 반영합니다.
8. **정적 폴백 상수 유지**: 푸터 연락처 등 F016 폴백 문구는 DB 전환 후에도 코드 상수(`lib/constants.ts`)로 유지합니다.

---

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - `/tasks` 디렉토리에 새 작업 파일 생성 (현재 디렉토리 없음, Task 001 시작 시 `tasks/000-sample.md` 템플릿과 함께 생성)
   - 명명 형식: `XXX-description.md` (예: `001-route-skeleton.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
   - 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조 (예: 현재 작업이 `012`라면 `011`, `010` 참조)
   - 완료된 작업 문서는 체크된 박스와 변경 사항 요약을 포함하지만, 새 작업 문서는 빈 박스만 두고 변경 사항 요약을 두지 않음. 초기 상태 샘플은 `000-sample.md` 참조

3. **작업 구현**
   - 작업 파일의 명세서를 따름
   - 기능과 기능성 구현
   - **API 연동 및 비즈니스 로직 구현 시 Playwright MCP로 테스트 수행 필수**
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 구현 완료 후 Playwright MCP를 사용한 E2E 테스트 실행 (`npm run dev` → `localhost:3000`)
   - `npm run lint`, `npx tsc --noEmit`, `npm run build` 통과 확인
   - 테스트 통과 확인 후 다음 단계로 진행
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 ✅로 표시
   - 스택/구조가 바뀌면 `CLAUDE.md`, `docs/guides/`도 함께 갱신

---

## 진행 현황

| Phase | 내용 | Task | 상태 |
| --- | --- | --- | --- |
| Phase 1 | 애플리케이션 골격 구축 | 001 ~ 002 | 완료 |
| Phase 2 | 공개 화면 UI 일괄 완성 (더미 데이터) | 003 ~ 008 (003-1, 003-2 포함) | 완료 |
| Phase 3 | 핵심 기능 구현 (DB, 문의 처리, SEO, 배포) | 009 ~ 014 | 대기 (Task 011은 Phase 2와 병렬 가능) |
| Phase 4 | 관리자 페이지 | 015 ~ 019 | 대기 |
| Phase 5 | 선택 기능 (백로그) | 020 | 대기 |

### 기능 ID ↔ Task 매핑

| 기능 | UI (Phase 2) | 기능 구현 (Phase 3~4) |
| --- | --- | --- |
| F001 메인 랜딩 | Task 004 | Task 010 |
| F002 회사소개 | Task 004 | Task 010 |
| F003 카테고리/상품 그리드 | Task 005 | Task 010 |
| F004 작품 상세 | Task 005 | Task 010 |
| F005 제작과정 | Task 006 | Task 010 |
| F006 제작 문의 폼 | Task 007 | Task 012 |
| F007 문의 접수 처리 | Task 007 (완료 화면) | Task 011, 012 |
| F008 공통 내비게이션/푸터 | Task 001, 003 | Task 010 (푸터 문구) |
| F009 DB 콘텐츠 로드 | Task 002 (인터페이스) | Task 009, 010 |
| F010 SEO 메타데이터 | Task 001 (기본 metadata) | Task 013 |
| F011~F014 관리자 | - | Task 015 ~ 019 |
| F015 개인정보처리방침 | Task 006 | Task 010 (문구 로드) |
| F016 오류·장애 폴백 | Task 008 | Task 010 |

### 개발 초기 확인 항목 (PRD 13장) 반영 시점

| 항목 | 내용 | 반영 Task |
| --- | --- | --- |
| Q8 | `cacheComponents` 사용 여부, Suspense 요구 | Task 002(사전 빌드 확인) → Task 010(확정) |
| Q9 | Server Action 응답 후 `after()` 보장 범위 | Task 011(검증) → Task 012(적용, 기본안 `await`) |
| Q10 | 이메일 서비스 무료 플랜 제한, 도메인 인증 | Task 011 |
| Q11 | Supabase 무료 플랜 비활동 일시중지 정책 | Task 009(확인) → Task 014(대응 적용) |
| Q4, Q5 | B2B 노출 수준, 첨부/예산 필수 여부 | Task 007(UI 반영), 자료 제공 시 갱신 |
| Q6, Q7 | 도메인/로고, 개인정보·보관기간 | Task 006, 013 (임시 값으로 진행) |

---

## 개발 단계

### Phase 1: 애플리케이션 골격 구축

- ✅ **Task 001: 공개 라우트 골격 및 내비게이션 개편** - 완료 (`tasks/001-route-skeleton.md`)
  - **목표**: 관리자를 제외한 모든 공개 페이지의 빈 껍데기와 새 메뉴 구조를 만들어 전체 사이트 이동을 먼저 체험할 수 있게 한다.
  - **관련 기능**: F008, F010(기본 metadata)
  - **의존성**: 없음
  - **세부 작업**
    - `app/about/page.tsx`, `app/works/page.tsx`, `app/works/[category]/page.tsx`, `app/works/[category]/[slug]/page.tsx`, `app/process/page.tsx`, `app/contact/complete/page.tsx`, `app/privacy/page.tsx` 빈 페이지 생성 (서버 컴포넌트, 제목 자리표시)
    - 동적 라우트는 Next.js 16 규칙대로 `params`를 `Promise`로 받아 `await` 처리
    - `app/not-found.tsx`, `app/error.tsx`(`"use client"`) 자리표시 생성
    - `lib/constants.ts`의 `NAV_ITEMS`를 페이지 링크(회사소개 `/about`, 상품소개 `/works`, 제작과정 `/process`, 제작 문의 `/contact`)로 교체하고, 헤더의 "제작 문의" 강조 버튼 구분 필드(예: `highlight?: boolean`) 추가
    - 홈 섹션 앵커(`#studio`, `#portfolio`, `#custom`)는 홈 내부 스크롤 용도로만 유지
    - 각 페이지에 기본 `metadata`(title/description) 자리 지정
    - `CLAUDE.md`의 `NAV_ITEMS` 설명과 라우트 구조 갱신
    - `tasks/000-sample.md` 작업 문서 템플릿 생성
  - **완료 기준**: 헤더/모바일 메뉴/푸터에서 모든 공개 페이지로 이동 가능, 없는 경로는 `not-found`로 표시, `npm run build` 통과

- ✅ **Task 002: 도메인 타입, 더미 데이터, 데이터 접근 인터페이스 설계** - 완료 (`tasks/002-domain-data.md`)
  - **목표**: PRD 8장 데이터 모델과 동일한 타입과 더미 데이터를 만들고, 화면이 사용할 `lib/data/` 함수의 시그니처를 고정한다(내부는 더미 구현).
  - **관련 기능**: F009(인터페이스), F003, F004, F006
  - **의존성**: 없음 (Task 001과 병렬 가능)
  - **세부 작업**
    - `types/`에 `SiteContent`, `Category`, `Work`, `ProcessStep`, `Faq`, `Inquiry` 도메인 타입 정의 (camelCase, 8장 필드·enum 그대로, `createdAt`/`updatedAt` 포함)
    - enum 상수 정의: `audience`(`b2c`/`b2b`/`both`), `customerType`, `purpose`, `inquiryType`, `emailStatus`, `status` 및 한국어 라벨 매핑
    - `lib/mock/`에 더미 데이터 작성: 카테고리 4종(초기 시드 `bear`/`rabbit`/`star`/`flag`, `STUDIO_CATEGORIES` 기반), 카테고리당 작품 3~6개(비공개 샘플 1개 포함), 제작단계 5개, FAQ 5~8개, `SiteContent` 키 목록(`home.*`, `about.*`, `works.*`, `process.*`, `faq.*`, `contact.*`, `footer.*`, `privacy.*`)
    - `lib/data/`에 `async` 함수 구현(더미 반환): `getSiteContent(page)`, `getCategories()`, `getCategoryBySlug()`, `getWorksByCategory()`, `getFeaturedWorks()`, `getWork(categorySlug, workSlug)`, `getWorkBySlug()`, `getRelatedWorks()`, `getProcessSteps()`, `getFaqs()`
    - 노출 규칙(`isPublished`, 비공개 카테고리 제외, `(categoryId, slug)` 일치)을 더미 구현 안에서 처리
    - 이미지 상대 경로 → 표시용 URL 변환 헬퍼(`lib/data/image.ts` 등) 골격, 값이 없으면 `null` 반환
    - DB 스키마 초안 문서화(구현 제외): 테이블/컬럼(snake_case) 매핑, `(category_id, slug)` unique, `inquiry.work_id ON DELETE SET NULL`, `client_token` unique
    - (Q8 사전 확인) 더미 함수에 `'use cache'`를 붙인 상태로 `cacheComponents` on/off 빌드를 시도해 Suspense 요구 사항을 기록
  - **완료 기준**: 모든 데이터 함수가 타입 오류 없이 더미 데이터를 반환, 8장 필드와 1:1 대응표 작성, `npx tsc --noEmit` 통과

### Phase 2: 공개 화면 UI 일괄 완성 (더미 데이터 활용)

> 이 Phase의 모든 화면은 `lib/data/` 함수만 호출하고 하드코딩 데이터를 직접 import하지 않습니다. Task 004~007은 Task 003 이후 서로 병렬 진행이 가능합니다(단, Task 007은 Task 003-2도 필요). Task 003-1은 Task 003과 병렬로 진행할 수 있습니다.

- ✅ **Task 003: 공통 UI 컴포넌트 구성** - 완료 (`tasks/003-common-ui.md`)
  - **목표**: 여러 페이지에서 반복되는 UI 조각을 한 번만 만든다.
  - **관련 기능**: F008, F003, F004
  - **의존성**: Task 001, Task 002
  - **세부 작업**
    - `components/common/`: `PageHeader`(페이지 제목/설명), `SectionHeading`, `CtaBanner`(하단 제작 문의 CTA, `?type=` 지원), `EmptyState`(빈 상태 안내), `BackLink`(상품소개 복귀/전체 카테고리)
    - `CategoryCard`(카드 전체가 링크, 키보드 접근), `WorkCard` 재설계(기존 `components/sections/work-card.tsx`를 `Work` 타입 기반으로 일반화, 링크 `/works/[category]/[slug]`)
    - `ImagePanel` 확장: 이미지 경로가 있으면 이미지 자리, 없으면 SVG 일러스트 폴백 (실사진 확보 시 내부만 `next/image`로 교체 가능한 구조 유지)
    - `AudienceBadge`(개인/기업/공통), 헤더 "제작 문의" 강조 버튼, 푸터 개인정보처리방침 링크
    - 필요한 shadcn 컴포넌트 추가 설치(예: `radio-group`, `select`, `checkbox`, `form` 관련, `breadcrumb`) — shadcn MCP로 확인 후 설치
    - 새 색상이 필요하면 `app/globals.css`에 `atelier-*` 토큰으로 추가
  - **완료 기준**: 컴포넌트가 다크모드/360px 모바일에서 깨지지 않음, 순환 참조 없음, 이후 페이지 Task에서 재사용 가능

- ✅ **Task 003-1: 에러 및 확인 공통 팝업 구현** - 완료 (`tasks/003-1-common-dialog.md`)
  - **목표**: 오류 안내와 실행 전 확인에 쓰는 팝업을 공통 컴포넌트로 한 번만 만든다. 완료·안내 메시지는 팝업을 만들지 않고 `sonner` 토스트로 표시한다.
  - **관련 기능**: 공통 UI (첫 사용처는 F013, F014의 삭제 확인)
  - **의존성**: 없음
  - **세부 작업**
    - shadcn `alert-dialog` 설치. 응답이 필요한 팝업이므로 기존 `components/ui/dialog.tsx` 대신 `AlertDialog` 사용
    - `components/common/confirm-dialog.tsx`: `ConfirmDialog` — 제목, 설명, 확인/취소 버튼 문구, 삭제 등 위험 동작용 강조 스타일, 비동기 처리 중 버튼 비활성화와 닫힘 방지
    - `components/common/error-dialog.tsx`: `ErrorDialog` — 제목, 오류 메시지, "확인" 버튼 하나, 선택적 "다시 시도" 버튼
    - 열림 상태는 `open`/`onOpenChange` props로 제어 (전역 상태 없음, Zustand 도입하지 않음)
    - 완료·안내 토스트: 설치된 `sonner`와 `app/layout.tsx`의 `Toaster`를 재사용(`toast.success`, `toast.info`), 별도 완료 팝업 컴포넌트는 만들지 않음
    - 알림 표시 기준을 `docs/guides/component-patterns.md`에 정리: 완료·안내는 `sonner` 토스트, 입력 오류는 필드 메시지, 문의 폼 제출 실패는 `sonner` 토스트(PRD 7장), 사용자가 확인해야 진행되는 오류는 `ErrorDialog`, 페이지 렌더링 오류는 `error.tsx`
  - **완료 기준**: 두 팝업이 360px 모바일과 다크모드에서 깨지지 않음, 키보드로 조작 가능하고 닫으면 원래 버튼으로 포커스 복귀, 처리 중 중복 실행 없음
  - **테스트 체크리스트** (임시 확인 페이지에서 Playwright MCP로 검증 후 페이지 제거)
    - 확인 클릭 시 콜백 1회 실행, 취소와 Esc는 콜백 없이 닫힘
    - 비동기 처리 중 연속 클릭해도 1회만 실행되고, 실패하면 팝업이 유지됨
    - `ErrorDialog`의 메시지 표시와 "다시 시도" 동작
    - 완료·안내 토스트가 360px 모바일과 다크모드에서 깨지지 않고 표시됨

- ✅ **Task 003-2: 로딩 스피너 및 스켈레톤 UI 구현** - 완료 (`tasks/003-2-loading-ui.md`)
  - **목표**: 버튼 처리 중 표시와 페이지 로딩 화면에 쓸 공통 로딩 UI를 만든다.
  - **관련 기능**: F003, F004, F006
  - **의존성**: Task 003 (`CategoryCard`, `WorkCard` 레이아웃 기준)
  - **세부 작업**
    - shadcn `spinner` 설치, 스크린리더용 문구를 한국어로 지정
    - `components/common/loading-button.tsx`: `LoadingButton` — 기존 `Button` + `Spinner`, 처리 중 비활성화와 버튼 너비 유지
    - 기존 `components/ui/skeleton.tsx`를 재사용해 `CategoryCardSkeleton`, `WorkCardSkeleton`, 카드 그리드 스켈레톤, 작품 상세 스켈레톤 작성 (`components/common/`)
    - 스켈레톤은 실제 카드와 같은 비율·간격·그리드 열 수를 사용해 레이아웃 이동 방지, 색은 `atelier-*` 배경 위 대비를 확인하고 필요하면 토큰 추가
    - `prefers-reduced-motion` 설정 시 애니메이션 중지, 스켈레톤 조각은 `aria-hidden` 처리하고 로딩 안내 문구는 한 번만 제공
    - 사용 기준: 버튼 등 짧은 동작은 스피너, 페이지·목록 로딩은 스켈레톤. 라우트의 `loading.tsx`/Suspense 배치는 Task 008에서 진행
  - **완료 기준**: 스켈레톤이 실제 카드로 바뀔 때 레이아웃이 밀리지 않음, 360px/768px/1280px와 다크모드에서 확인, 서버 컴포넌트에서 스켈레톤 사용 가능

- ✅ **Task 004: 홈 개편 및 회사소개 페이지 UI 완성** - 완료 (`tasks/004-home-about.md`)
  - **목표**: 홈 섹션과 회사소개 페이지를 `lib/data/` 더미 데이터로 완성한다.
  - **관련 기능**: F001, F002, F008
  - **의존성**: Task 003
  - **세부 작업**
    - 홈 `StudioSection`: `getCategories()`로 4종 표시, 카드 링크 `/works/[category]`
    - 홈 `WorksSection`: `getFeaturedWorks()` 기반 대표 작품 카드(링크 `/works/[category]/[slug]`) + "더보기" → `/works`
    - 홈 `StudioStorySection`: 공방 이야기 요약 + 회사소개/제작과정 링크
    - 홈 `OrderCtaSection`: 개인/기업 카드 → `/contact?type=personal|business`
    - 섹션 문구를 `getSiteContent('home')` 키로 교체, 첫 화면 `md:h-[calc(100dvh-5rem)]` 구성 유지
    - `/about`: 공방 스토리/제작 철학, 강점 3~4개(소재, 품질관리, 소량~대량 대응), 연락처/위치/영업시간, 하단 CTA (납품 경험·고객사 로고 영역 없음)
  - **완료 기준**: 홈/회사소개의 모든 문구·카드가 `lib/data/`에서 공급, 모든 링크가 새 경로로 이동, 모바일·데스크톱 레이아웃 확인

- ✅ **Task 005: 상품소개 3단 화면 UI 완성 (카테고리 → 상품 그리드 → 작품 상세)** - 완료 (`tasks/005-works-pages.md`)
  - **목표**: 계층형 포트폴리오 탐색 흐름을 완성한다.
  - **관련 기능**: F003, F004
  - **의존성**: Task 003
  - **세부 작업**
    - `/works`: 카테고리 카드 그리드(모바일 1~2열, 데스크톱 3~4열), 노출 카테고리 없을 때 `EmptyState`
    - `/works/[category]`: 카테고리명 헤더, 작품 카드 그리드, "전체 카테고리" 버튼, 없는/비공개 카테고리 `notFound()`, 작품 없음 `EmptyState`
    - `/works/[category]/[slug]`: 이미지 갤러리(자리표시), 설명, 소재/크기/제작기간, `AudienceBadge`, "이 작품으로 제작 문의" 버튼(`/contact?work=<slug>`), 같은 카테고리 관련 작품, "상품소개 복귀" → `/works/[category]`, 카테고리-작품 불일치 시 `notFound()`
    - 두 동적 라우트에 `generateStaticParams` 작성(더미 데이터 기준, Phase 3에서 그대로 DB로 전환)
  - **완료 기준**: 3단 이동과 복귀가 모두 동작, 비공개 작품은 목록·관련 작품에 나타나지 않음, 잘못된 경로는 404

- ✅ **Task 006: 제작과정 및 개인정보처리방침 페이지 UI 완성** - 완료 (`tasks/006-process-privacy.md`)
  - **목표**: 신뢰 확보용 안내 페이지를 완성한다.
  - **관련 기능**: F005, F015
  - **의존성**: Task 003
  - **세부 작업**
    - `/process`: 5단계 세로 카드(상담→디자인과 견적→샘플 제작→본제작→검수와 전달, `getProcessSteps()`), 단계별 준비하실 것과 예상 기간, 모바일은 사진 위·`md`부터 사진 왼쪽
    - 개인/기업 구분 안내(최소 수량, 납기, 시안 횟수)
    - `/faq` 별도 페이지: FAQ 아코디언(기존 shadcn `accordion` 재사용, `getFaqs()`), 하단 CTA
    - `/privacy`: 수집 항목(이름, 연락처, 이메일, 문의 내용, IP 해시), 이용 목적, 보관기간(문의 12개월, IP 해시 30일 초기안), 파기, 문의처 — 임시 문구로 작성(Q7)
  - **완료 기준**: 모든 문구가 `lib/data/`에서 공급, 아코디언 키보드 조작 가능, 문서형 페이지 가독성 확보

- ✅ **Task 007: 제작 문의 폼 및 접수 완료 페이지 UI 완성** - 완료 (`tasks/007-contact-form.md`, 항목 구성은 사용자 목업 기준)
  - **목표**: 문의 폼의 화면과 클라이언트 측 상호작용을 완성한다(서버 처리 제외).
  - **관련 기능**: F006, F007(완료 화면), F015
  - **의존성**: Task 002, Task 003, Task 003-2
  - **세부 작업**
    - `react-hook-form`, `@hookform/resolvers` 설치(context7로 Zod 3 호환 확인), `CLAUDE.md` 기술 스택 표 갱신
    - `lib/validators.ts`에 문의 스키마 작성: 공통 필드 + 기업 전용 필드를 `customerType` 기준 discriminated union으로 구성, 기존 `emailSchema`/`phoneSchema` 재사용, 서버에서도 그대로 재사용할 수 있는 순수 스키마로 작성
    - 폼 컴포넌트(`"use client"`): 고객 유형 토글(개인/기업·단체), 공통 항목(이름, 연락처, 이메일, `inquiryType`, 제작 설명, 희망 납기, 참고 작품, 개인정보 동의 + `/privacy` 링크), 기업 추가 항목(회사/단체명, 부서·직함, 예상 수량, `purpose`, 예산 범위 선택)
    - `?type=` 쿼리로 고객 유형 사전 선택, `?work=<slug>`는 서버 페이지에서 `getWorkBySlug()`로 조회해 참고 작품 사전 입력
    - 숨김 honeypot 필드, `clientToken` hidden 필드 자리(값 발급은 Phase 3) 마크업 포함
    - 모바일 입력 편의: `inputMode`, `autocomplete`, 라벨 연결, 오류 메시지 `aria-describedby`
    - 제출은 더미 처리: 제출 중 버튼 비활성화(Task 003-2 `LoadingButton`) → 지연 후 성공 시 `/contact/complete` 이동, 실패 시 `sonner` 토스트 (`{ ok, fieldErrors, message }` 계약 형태로 더미 응답 구성)
    - `/contact/complete`: 접수 완료 메시지, 영업일 기준 회신 안내, 홈/상품소개 버튼 (쿠키 검사는 Phase 3)
    - 첨부 이미지는 MVP 제외(링크 입력 또는 이메일 회신 안내 문구), 예산은 선택(Q5)
  - **완료 기준**: 클라이언트 검증 오류가 필드별로 표시, 고객 유형 전환 시 기업 항목 표시/숨김, 쿼리 사전 입력 동작, 더미 제출 흐름 완료

- ✅ **Task 008: 오류 페이지 완성 및 UI 전체 점검** - 완료 (`tasks/008-error-ui-review.md`)
  - **목표**: 오류 폴백 화면을 완성하고, 기능 개발 전 공개 화면 전체를 한 번에 검수한다.
  - **관련 기능**: F016, F008, 전 화면
  - **의존성**: Task 003-1, Task 003-2, Task 004 ~ 007
  - **세부 작업**
    - `not-found.tsx`: 404 안내 + 홈/상품소개 이동 버튼
    - `error.tsx`: 재시도 버튼(`unstable_retry`, `reset`은 서버 오류를 복구하지 못함), 정적 연락처(이메일/전화) 폴백 — `lib/constants.ts` 상수 사용
    - Task 003-2의 스켈레톤으로 상품 라우트에 `loading.tsx` 또는 Suspense 경계 배치 (Q8 사전 확인 결과 반영, `tasks/002-domain-data.md` 참고)
    - `loading.tsx`로 스트리밍이 시작된 뒤 `notFound()`가 호출되면 404 화면은 나오지만 HTTP 상태는 200이 되므로, 실제 404가 필요한 라우트는 존재 확인을 Suspense 경계보다 먼저 수행하고 응답 상태를 확인
    - 360px / 768px / 1280px 반응형 점검, 다크모드 대비, 키보드 탐색, 이미지 `alt` 점검
    - Playwright MCP로 사용자 여정(홈 → 상품소개 → 카테고리 → 상세 → 문의 → 완료, 회사소개·제작과정·개인정보처리방침, 404) 클릭 테스트와 화면 캡처
    - `code-reviewer`로 UI 코드 리뷰, `npm run lint`/`npm run build` 통과
  - **완료 기준**: 더미 데이터로 전체 사용자 여정이 끊김 없이 동작, 반응형·접근성 이슈 해소, UI 동결(이후 Phase는 데이터/로직만 교체)

### Phase 3: 핵심 기능 구현

- ✅ **Task 009: Supabase 프로젝트, 스키마, RLS, 시드 구축** - 완료 (`tasks/009-supabase-schema.md`, DB는 `TOYGARDEN` 하나를 사용하며 개발/운영을 분리하지 않음. Vercel Preview 환경은 사용하지 않음)
  - **목표**: Phase 1의 타입/스키마 초안을 실제 Supabase 스키마로 만들고 더미 데이터를 시드로 옮긴다.
  - **관련 기능**: F009, F007(데이터 저장소)
  - **의존성**: Task 002 (UI와 독립, Phase 2와 병렬 착수 가능)
  - **세부 작업**
    - Supabase 프로젝트 생성(개발/운영 분리 없음), Supabase CLI로 `supabase/migrations/` 초기화
    - 테이블 생성: `site_content`(`key` unique, `page` CHECK), `category`, `work`(`(category_id, slug)` unique), `process_step`, `faq`, `inquiry`(`client_token` unique, `work_id ON DELETE SET NULL`, `email_status`/`status` CHECK), 모든 테이블 `created_at`/`updated_at` + 갱신 트리거
    - RLS 활성화 및 정책(7-2): 공개 문구 anon SELECT, `category`/`work`는 `is_published = true`만 anon SELECT, `inquiry`는 anon 정책 없음
    - `lib/mock/` 더미 데이터를 시드 SQL로 변환(`supabase/seed.sql`), Storage 공개 버킷 생성(이미지 상대 경로 규칙)
    - `supabase gen types`로 `types/database.ts` 생성, Phase 1 도메인 타입과 비교표 작성
    - 환경변수 설정: `.env.local` + Vercel Preview/Production (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, `IP_HASH_SALT`), `.env.example` 작성
    - (Q11) 무료 플랜 비활동 일시중지 정책을 공식 문서로 확인하고 대응 방식 결정
    - `@supabase/supabase-js`, `server-only` 설치 (context7로 최신 API 확인), `CLAUDE.md` 기술 스택 표 갱신
  - **완료 기준**: 마이그레이션 재실행 가능, anon 키로 비공개 작품/문의 조회 불가 확인, 시드 데이터가 더미 데이터와 동일
  - **테스트 체크리스트**
    - anon 클라이언트로 `inquiry` SELECT/INSERT 시 거부되는지 확인
    - anon 클라이언트로 `is_published = false` 작품이 조회되지 않는지 확인
    - 시드 후 카테고리 6종/작품 수/문구 키 수가 더미 데이터와 일치하는지 확인

- ✅ **Task 010: 데이터 접근 계층 Supabase 전환 및 캐시 적용** - 완료 (`tasks/010-data-supabase.md`)
  - **목표**: `lib/data/` 내부만 Supabase 조회로 교체하여 화면 코드 변경 없이 DB 데이터를 표시한다.
  - **관련 기능**: F009, F001~F005, F015, F016
  - **의존성**: Task 008, Task 009
  - **세부 작업**
    - 공개 읽기용 클라이언트: 쿠키를 쓰지 않는 단순 `supabase-js` 클라이언트(publishable 키), service role 클라이언트는 `server-only` 모듈 한 곳에만 생성(`NEXT_PUBLIC_` 금지)
    - 각 함수에 Supabase 쿼리 + DB 행 → 도메인 타입 매핑 적용, 함수 시그니처 유지
    - (Q8 확정) `cacheComponents`는 사용하지 않음. `fetch`의 `next: { tags, revalidate }`로 캐시: 태그 `site-content`, `categories`, `works`, `process`, `faq`, 문구/제작과정/FAQ 1시간, 카테고리/작품 10분
    - `generateStaticParams` + 재검증으로 상품 경로 정적 생성 확인
    - Supabase 오류/미응답 시 `error.tsx` 폴백(정적 연락처) 동작, 데이터 함수 오류 처리 규칙 정리
    - Storage 공개 URL 변환 헬퍼 실제 구현
    - `lib/mock/`은 시드 원본/테스트용으로만 남기고 화면 경로에서 제거
  - **완료 기준**: 화면 컴포넌트 diff 없이(또는 최소) DB 데이터 표시, Supabase 대시보드에서 문구 수정 시 `revalidate` 만료 후 반영, `npm run build` 통과
  - **테스트 체크리스트**
    - Playwright MCP: 홈/회사소개/상품소개/카테고리/상세/제작과정/개인정보처리방침이 DB 시드 내용을 표시하는지 확인
    - DB에서 작품을 `is_published = false`로 변경 후(캐시 만료 뒤) 목록·대표 작품·관련 작품에서 사라지고 상세는 404인지 확인
    - 잘못된 `[category]`, 카테고리-작품 불일치 URL이 404인지 확인
    - Supabase URL을 잘못된 값으로 바꾸어 오류 폴백(연락처 안내)이 표시되는지 확인

- ✅ **Task 011: 이메일 발송 서비스 확정 및 검증** - 완료 (`tasks/011-email.md`)
  - **목표**: 문의 알림 이메일 서비스(예: Resend)를 확정하고 발송을 미리 검증한다.
  - **관련 기능**: F007
  - **의존성**: 없음
  - **세부 작업**
    - (Q10) 후보 서비스의 무료 플랜 발신/수신 제한, 도메인 인증 요건 확인 후 서비스 확정
    - 도메인 미확정 시 서비스 기본 테스트 발신 주소로 `INQUIRY_TO_EMAIL`(기본 `tampler48@gmail.com`) 수신 확인
    - `server-only` 이메일 모듈(`lib/email/`)과 문의 알림 템플릿(고객 유형별 항목, 참고 작품 스냅샷) 작성
    - (Q9) Server Action에서 `after()`의 응답 후 실행 보장 범위를 context7/공식 문서로 확인, 기본안 `await` 유지 여부 결정
    - 이메일 API 키, `INQUIRY_TO_EMAIL` 환경변수 등록(로컬 + Vercel)
  - **완료 기준**: 테스트 발송이 수신함에 도착, 실패 시 오류 사유를 반환하는 함수 인터페이스 확정
  - **테스트 체크리스트**
    - 정상 키로 발송 성공 및 수신 확인
    - 잘못된 키/수신 주소로 실패 사유가 반환되는지 확인

- ✅ **Task 012: 문의 접수 Server Action 및 스팸·중복 방지 구현** - 완료 (`tasks/012-inquiry-action.md`)
  - **목표**: 더미 제출을 실제 서버 처리로 교체한다.
  - **관련 기능**: F006, F007
  - **의존성**: Task 007, Task 009, Task 011
  - **세부 작업**
    - Server Action 계약: `{ ok: true } | { ok: false, fieldErrors?, message? }`, 클라이언트는 `fieldErrors`를 폼 필드에 매핑, `message`는 `sonner` 토스트
    - 처리 순서(7-4): `lib/validators.ts` 동일 스키마로 재검증 → honeypot 확인(채워지면 저장 없이 성공) → `ipHash`(솔트 해시) 기반 rate limit(10분 내 3건 초과 거부) → `Inquiry` INSERT(`email_status = 'pending'`, `privacy_consent_at`, `work_title_snapshot`) → 이메일 발송 `await` → `sent`/`failed` + `email_error` UPDATE → 성공
    - `clientToken`: 폼 로드 시 UUID 발급, unique 충돌 시 이미 처리된 요청으로 보고 성공 응답
    - 이메일 실패 시에도 DB 저장 성공이면 사용자에게 성공 응답
    - 발송은 `lib/email/`의 `sendInquiryNotification` 사용 (throw하지 않고 `{ ok, id | error }` 반환)
    - 문의 정보가 Resend(국외)로 전달되므로 `/privacy` 문구에 처리 위탁·국외 이전 안내가 필요한지 검토
    - 성공 시 단기 HttpOnly 쿠키 설정 후 `redirect('/contact/complete')`, 완료 페이지는 쿠키가 없으면 `/contact`로 리디렉션
    - service role 클라이언트로만 INSERT/UPDATE, 서버 전용 값 클라이언트 노출 여부 점검
  - **완료 기준**: 정상 제출 시 DB 행 생성 + 이메일 수신 + 완료 페이지 이동, 실패 시 입력값 유지와 오류 표시
  - **테스트 체크리스트**
    - Playwright MCP: 개인 문의 정상 제출 → 완료 페이지, DB `email_status = 'sent'` 확인
    - 기업 문의 정상 제출(기업 전용 필드 저장 확인), `?work=<slug>` 진입 시 `work_id`/스냅샷 저장 확인
    - 필수값 누락/형식 오류 시 필드별 오류 표시, 서버 재검증 오류도 같은 필드에 표시
    - 제출 버튼 연속 클릭 시 1건만 저장(`clientToken`)
    - honeypot 값이 채워진 제출은 성공 화면이지만 DB에 저장되지 않음
    - 같은 IP로 10분 내 4번째 제출 시 거부 메시지 토스트
    - 이메일 키를 잘못 설정해도 사용자에게는 성공, DB는 `failed` + `email_error` 기록
    - `/contact/complete` 직접 접근 시 `/contact`로 리디렉션

- ✅ **Task 013: SEO 메타데이터 및 sitemap 구현** - 완료 (`tasks/013-seo.md`)
  - **목표**: 페이지별 검색 노출과 공유 미리보기를 갖춘다.
  - **관련 기능**: F010
  - **의존성**: Task 010
  - **세부 작업**
    - 정적 페이지 `metadata`, 동적 라우트 `generateMetadata`(카테고리명/작품명/설명)
    - OG 이미지(기본 이미지 + 작품 상세는 대표 이미지 또는 `opengraph-image` 생성)
    - `app/sitemap.ts`: 정적 페이지 + 공개 카테고리 `/works/[category]` + 공개 작품 `/works/[category]/[slug]`
    - `app/robots.ts`: 공개 페이지 허용, `/admin` 차단(Phase 4 대비)
    - `SITE_CONFIG.url`은 도메인 확정 시 교체(Q6), 작품 상세 구조화 데이터는 선택
  - **완료 기준**: `/sitemap.xml`에 공개 URL만 포함, 각 페이지 title/description/OG 태그 확인
  - **테스트 체크리스트**
    - Playwright MCP로 각 페이지 `<title>`, `og:*` 메타 태그 확인
    - 비공개 작품 URL이 sitemap에 없는지 확인

- **Task 014: 핵심 기능 통합 테스트 및 MVP 배포**
  - **목표**: 관리자를 제외한 MVP 전체를 운영 환경에 배포하고 운영 절차를 갖춘다.
  - **관련 기능**: F001~F010, F015, F016
  - **의존성**: Task 010 ~ 013
  - **세부 작업**
    - Playwright MCP로 전체 사용자 여정 E2E(탐색 → 상세 → 문의 → 완료), 오류·엣지 케이스(404, DB 장애 폴백, 스팸/중복) 재실행
    - 출시 전 개발 데이터(시험 문의 등)를 삭제한 뒤 Production 배포 — `docs/guides/vercel-deploy.md` 참고
    - (Q11 대응) Vercel Cron 헬스 쿼리(가벼운 SELECT) 또는 유료 플랜 적용
    - `failed` 이메일 건 확인 절차 문서화(Supabase Table Editor에서 `email_status = 'failed'` 필터 → 수동 회신)
    - 보관기간 경과 `ip_hash`/문의 파기 방법 정리(수동 SQL 또는 예약 작업)
    - Lighthouse 등으로 성능·접근성 점검, 필요 시 이미지/폰트 최적화
  - **완료 기준**: 운영 URL에서 문의가 DB 저장 + 이메일 수신, 운영 절차 문서가 `docs/`에 존재
  - **테스트 체크리스트**
    - 운영 환경 개인/기업 문의 각 1건 접수 및 수신 확인
    - 모바일 뷰포트(360px)에서 전체 여정 통과
    - 서버 전용 환경변수가 클라이언트 번들에 노출되지 않는지 확인

### Phase 4: 관리자 페이지 (PRD 단계 2)

> 관리자 페이지를 제외한 모든 화면이 완성·배포된 뒤 착수합니다. 공개 메뉴에는 노출하지 않습니다.

- **Task 015: 관리자 인증 및 접근 제어 구축**
  - **목표**: 단일 관리자 로그인과 서버 측 권한 검증을 갖춘 `app/admin/` 골격을 만든다.
  - **관련 기능**: F011
  - **의존성**: Task 014
  - **세부 작업**
    - Supabase Auth 공개 회원가입 비활성화, 관리자 계정 대시보드 수동 생성, `app_metadata.role = 'admin'` 설정(`user_metadata` 사용 금지)
    - `@supabase/ssr` 설치 및 쿠키 기반 서버 클라이언트(관리자 영역 전용, 공개 읽기 클라이언트와 분리)
    - `proxy.ts`: 로그인 쿠키 유무만 보는 낙관적 검사, 미인증 시 로그인 페이지로 리디렉션
    - 데이터 접근 계층에서 `getUser()` + 관리자 판별로 실제 권한 검증
    - 관리자 판별 RLS 정책 추가(`inquiry` 조회/수정, 콘텐츠 테이블 쓰기)
    - `app/admin/` 레이아웃(사이드 메뉴: 문의/상품/문구, 로그아웃), 로그인 폼(React Hook Form + Zod)
  - **완료 기준**: 미인증·비관리자 계정은 관리자 데이터 접근 불가, 로그인/로그아웃 동작
  - **테스트 체크리스트**
    - Playwright MCP: 정상 로그인 → 관리자 홈, 잘못된 비밀번호 오류 표시, 로그아웃 후 `/admin` 접근 시 로그인으로 리디렉션
    - 쿠키만 조작한 요청이 서버 검증에서 거부되는지 확인

- **Task 016: 문의 관리 구현**
  - **목표**: 저장된 문의를 조회·처리하고 실패한 이메일을 재발송한다.
  - **관련 기능**: F012
  - **의존성**: Task 015
  - **세부 작업**
    - 문의 목록(상태/고객 유형/이메일 상태 필터, 최신순, 페이지네이션)
    - 문의 상세(전체 항목, 참고 작품 스냅샷), 상태 변경(`new`/`in_progress`/`done`), 관리자 메모
    - `failed` 건 이메일 재발송 Server Action(결과로 `email_status` 갱신)
  - **완료 기준**: 대시보드 수동 확인 절차를 관리자 화면으로 대체 가능
  - **테스트 체크리스트**
    - 필터 조합별 목록 결과 확인, 상태 변경·메모 저장 후 새로고침 시 유지
    - `failed` 건 재발송 성공 시 `sent`로 변경, 실패 시 오류 표시

- **Task 017: 카테고리·작품 관리 및 이미지 업로드 구현**
  - **목표**: 코드 수정 없이 포트폴리오를 등록·수정한다.
  - **관련 기능**: F013
  - **의존성**: Task 015
  - **세부 작업**
    - 카테고리 목록/편집(이름, 설명, slug, 대표 이미지, 노출, 정렬)
    - 작품 목록/편집(카테고리, slug(카테고리 내 유일 검증), 제목, 설명, 소재/크기, 대상, 대표 작품, 노출, 정렬), 삭제 확인 팝업(Task 003-1 `ConfirmDialog`)
    - Supabase Storage 업로드(상대 경로 저장 규칙 준수), 이미지 순서 변경
    - 저장 Server Action에서 `updateTag`/`revalidateTag`(`categories`, `works`) 호출로 즉시 반영
    - 작품 카테고리 변경 시 이전 URL → 새 URL 리다이렉트 필요 여부 판단 및 적용
  - **완료 기준**: 관리자에서 등록한 작품이 공개 화면과 sitemap에 즉시 반영
  - **테스트 체크리스트**
    - 작품 등록 → 공개 상세 페이지 표시, 노출 해제 → 목록/관련 작품에서 제외 및 상세 404
    - 같은 카테고리 내 중복 slug 저장 거부
    - 이미지 업로드 후 상세 페이지에 표시

- **Task 018: 사이트 문구 관리 구현**
  - **목표**: 페이지별 문구(`SiteContent`)를 관리자 화면에서 편집한다.
  - **관련 기능**: F014
  - **의존성**: Task 015
  - **세부 작업**
    - 페이지별(`home`/`about`/`works`/`process`/`faq`/`contact`/`footer`/`privacy`) 문구 편집 화면
    - 제작단계(`ProcessStep`), FAQ 편집(추가/정렬/삭제, 삭제 시 Task 003-1 `ConfirmDialog`)
    - 저장 시 `site-content`, `process`, `faq` 태그 갱신
  - **완료 기준**: 문구 저장 후 해당 공개 페이지에 즉시 반영
  - **테스트 체크리스트**
    - 홈 히어로 문구 수정 → 홈 즉시 반영, FAQ 추가 → FAQ 페이지 반영

- **Task 019: 관리자 기능 통합 테스트 및 배포**
  - **목표**: 관리자 기능 전체를 검증하고 운영에 반영한다.
  - **관련 기능**: F011~F014
  - **의존성**: Task 016 ~ 018
  - **세부 작업**
    - Playwright MCP로 관리자 전체 흐름 E2E(로그인 → 작품 등록 → 문구 수정 → 문의 처리 → 로그아웃)
    - 권한 우회 시도(비관리자 계정, 직접 Server Action 호출) 차단 확인
    - `code-reviewer` 보안 관점 리뷰, `CLAUDE.md`/`docs/guides/` 관리자 구조 갱신
  - **완료 기준**: 운영 환경에서 관리자만 콘텐츠·문의를 관리 가능

### Phase 5: 선택 기능 (PRD 단계 3, 백로그)

- **Task 020: 선택 기능 검토 및 도입**
  - **목표**: MVP 운영 피드백에 따라 부가 기능을 선별 도입한다.
  - **관련 기능**: 단계 3 항목
  - **의존성**: Task 019
  - **세부 작업**
    - 견적 요청 템플릿
    - 문의 참고 이미지 첨부(Q5 자료 제공 시, Storage 비공개 버킷)
    - Upstash Ratelimit 또는 캡차(Turnstile 등)로 스팸 방지 강화
    - 다국어 지원 검토
    - B2B 전용 안내/견적 공개 여부(Q4) 판단
  - **완료 기준**: 항목별로 별도 Task로 분리하여 진행
