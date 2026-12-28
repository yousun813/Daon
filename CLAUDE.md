# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

**토이가든** — 인형 제작 사업의 포트폴리오 사이트입니다. Next.js 16 App Router 기반이며 Vercel에 배포합니다.

사이트의 목적과 필요 기능:

- **주요 사업 소개**: 소형 인형, 봉제인형, 브랜드 캐릭터 인형, 대형 조형인형, 막대 인형, 특수 인형 6개 제작 분야 (`STUDIO_CATEGORIES`)
- **상품(작품) 소개**: 포트폴리오 형태의 작품 목록/상세
- **제작 문의**: 맞춤 제작 문의 폼 (`/contact`, React Hook Form + Zod)
- **관리자 페이지**: 필요해질 경우에만 도입 (작품 등록/수정, 문의 확인). 도입 시 `app/admin/` 라우트 그룹 + `proxy.ts` 낙관적 검사 + 데이터 접근 계층에서 실제 권한 검증

> 현재는 홈페이지 중심의 정적 마케팅 사이트입니다. 화면의 문구·카드·작품은 `lib/data/` 함수가 Supabase에서 읽어 옵니다(`lib/mock/`은 시드 원본). 서버 처리는 문의 접수 Server Action 하나이며 인증과 API 라우트는 없습니다. DB는 개발/운영을 분리하지 않고 하나를 쓰며, 개발이 끝나면 개발 데이터를 지웁니다.

## 주요 명령어

```bash
npm run dev       # 개발 서버 (localhost:3000, Turbopack 기본)
npm run build     # 프로덕션 빌드 (타입 오류도 함께 검증)
npm run start     # 빌드 결과 실행
npm run lint      # ESLint 9 flat config (`next lint` 아님)
npx tsc --noEmit  # 타입 체크
npx supabase start        # 로컬 DB (Docker 필요, 포트 553xx)
npx supabase db reset     # 마이그레이션 + 시드 재적용
npm run db:seed:generate  # lib/mock → supabase/seed.sql
npm run db:verify         # 권한·시드 검증 (.env.local 대상)
npm run email:test        # 문의 알림 메일 발송 확인 (실제 메일 2통 발송)
```

테스트 러너는 설치되어 있지 않습니다. `--turbopack` 플래그는 붙이지 않습니다.

## 기술 스택 (package.json 기준)

| 구분 | 사용 버전/도구 | 비고 |
| --- | --- | --- |
| 프레임워크 | Next.js 16.2 (App Router) | `params`/`searchParams`/`cookies()`/`headers()` 비동기, `middleware.ts` 대신 `proxy.ts` |
| UI 런타임 | React 19.2 | |
| 언어 | TypeScript 5 | 경로 별칭 `@/*` = 프로젝트 루트 |
| 스타일 | Tailwind CSS v4 | `tailwind.config` 없음, `app/globals.css`에서 설정 (oklch 변수) |
| 컴포넌트 | shadcn/ui (`radix-nova`) + `radix-ui` 통합 패키지 | `components.json` 참고 |
| 폼/검증 | React Hook Form 7 + Zod 3 | `@hookform/resolvers` 5, 문의 스키마는 `lib/validators.ts` |
| 기타 | next-themes, sonner, lucide-react, date-fns | |
| 이메일 | Resend (`resend`) | 발송 모듈 `lib/email/` (server-only) |
| DB | Supabase (`@supabase/supabase-js`, `server-only`, CLI `supabase`) | publishable/secret 키 사용, 환경변수는 `.env.example`, 생성 타입 `types/database.ts` |
| 미설치(필요 시 도입) | Zustand | 도입 시 이 표 갱신 |

스택/버전이 바뀌면 `docs/guides/`와 `.claude/agents/` 문서도 함께 갱신합니다.

## 아키텍처

### 홈페이지 = 섹션 조합

`app/page.tsx`는 `components/sections/`의 섹션을 순서대로 조합할 뿐입니다.

- 첫 화면(`HeroSection` + `StudioSection`)은 `md:h-[calc(100dvh-5rem)]` 래퍼로 감싸 데스크톱에서 스크롤 없이 꽉 차게 구성합니다. 5rem은 헤더 높이이므로 **헤더 높이를 바꾸면 이 값도 함께 수정**합니다.
- 그 아래(`WorksSection` → `StudioStorySection` → `OrderCtaSection`)는 `bg-atelier-paper` 래퍼 안에 이어집니다.
- 섹션 id(`#studio`, `#portfolio`, `#custom` 등)는 홈 내부 스크롤 용도입니다(예: 히어로의 `#portfolio` 버튼). 헤더/푸터 메뉴는 앵커가 아닌 페이지 경로를 사용합니다.

### 데이터 계층

화면은 `@/lib/data`의 `async` 함수만 호출하고 `lib/mock/`을 직접 import하지 않습니다. 노출 규칙(`isPublished`, 비공개 카테고리 제외)은 데이터 함수 안에서 처리합니다. 조회는 `lib/supabase/public.ts`의 `createPublicClient({ tags, revalidate })`를 쓰고(문구·제작과정·FAQ 1시간, 카테고리·작품 10분), `cacheComponents`와 `'use cache'`는 사용하지 않습니다. 행 변환은 `lib/data/mappers.ts`, 조회 실패는 `throw`해 `error.tsx`로 보냅니다. 빌드는 DB에 접속할 수 있어야 합니다. 도메인 타입은 `types/domain.ts`, enum과 라벨은 `lib/enums.ts`, DB 매핑 초안은 `docs/db-schema.md`에 있습니다.

### 라우트 구조

`/`, `/about`, `/works`, `/works/[category]`, `/works/[category]/[slug]`, `/process`, `/faq`, `/contact`, `/contact/complete`, `/privacy`와 `app/not-found.tsx`, `app/error.tsx`로 구성합니다. 상품소개 3단 화면(`/works` 이하)은 `lib/data/` 기반으로 구현되어 있으며 상품 동적 라우트는 `generateStaticParams`로 정적 생성합니다. 제작과정(`/process`), FAQ(`/faq`), 개인정보처리방침(`/privacy`)도 `lib/data/` 문구로 구현되어 있습니다. 문의(`/contact`, `/contact/complete`)는 `components/contact/`의 폼과 Server Action(`app/contact/actions.ts`)으로 구현되어 있습니다. `/contact`는 `?type=`, `?work=` 쿼리를 읽는 동적 라우트입니다. `<main>`은 `app/layout.tsx`에만 두고, 페이지 `metadata.title`은 루트의 `%s | 토이가든` 템플릿을 따릅니다. 404·오류 화면은 `components/common/status-screen.tsx`를 쓰며, 오류 화면과 푸터의 연락처 폴백은 `lib/constants.ts`의 `CONTACT_FALLBACK`입니다. 상품 라우트에는 `loading.tsx`를 두지 않고 존재 확인(`notFound()`) 뒤에 `Suspense`를 배치합니다(404 상태 코드 유지). 진행 순서는 `docs/ROADMAP.md`, 작업 문서는 `tasks/`를 참고합니다.

### SEO

- 페이지 메타데이터는 `lib/metadata.ts`의 `createPageMetadata({ title, description, path, image })`로 만듭니다. `openGraph`는 하위 페이지가 통째로 덮어쓰므로 직접 작성하지 않습니다. 새 페이지에도 적용합니다.
- 동적 라우트는 `generateMetadata`를 쓰고, 데이터가 없으면 `{}`를 반환해 404는 페이지의 `notFound()`에 맡깁니다.
- 기본 공유 이미지는 `public/og-default.png`(1200×630)이며 작품·카테고리 사진이 있으면 그 사진을 씁니다.
- `app/sitemap.ts`의 `STATIC_PATHS`에 새 정적 공개 페이지를 추가합니다. 상품 URL은 `lib/data/`에서 읽습니다. `app/robots.ts`는 `/admin`을 차단합니다.
- 기준 주소 `SITE_CONFIG.url`은 `NEXT_PUBLIC_SITE_URL` → Vercel 운영 도메인 → `localhost:3000` 순입니다.

### 일러스트와 이미지 자리

실제 사진이 없는 상태라 `components/illustrations/`의 SVG 컴포넌트(doll, bunny, category-icons 등)를 `components/common/image-panel.tsx`(`ImagePanel`, 1:1 비율 자리표시) 안에 넣어 사용합니다. 실제 작품 사진이 준비되면 `ImagePanel` 내부만 `next/image`로 교체하는 방향으로 설계합니다.

### 레이아웃과 테마

- `app/layout.tsx`가 `ThemeProvider`(next-themes, `attribute="class"`) → `Header` + `main` + `Footer` + `Toaster` 구조를 한 번만 정의합니다. 페이지에서 Header/Footer를 다시 넣지 않습니다.
- 사이트 전체 배경은 `from-atelier-from to-atelier-to` 그라데이션, 글자색은 `text-atelier-ink`입니다.
- 폰트: 본문 `font-body`(Gowun Dodum), 제목/강조 `font-display`(Gaegu), 그 외 Geist. 모두 `next/font/google`로 로드하며 CSS 변수는 `app/globals.css`의 `@theme inline`에서 매핑합니다.
- 브랜드 색은 `atelier-*` 토큰(`atelier-ink`, `atelier-paper`, `atelier-wave`, `atelier-mint`, `atelier-sky` 등)이며 `app/globals.css`에 정의되어 있습니다. 새 색을 하드코딩하지 말고 토큰을 추가해서 사용합니다.
- 다크모드 variant는 `@custom-variant dark (&:is(.dark *))` 방식입니다.

### 사이트 설정과 내비게이션

`lib/constants.ts`가 `SITE_CONFIG`, `NAV_ITEMS`, `FOOTER_ITEMS`, `STUDIO_CATEGORIES`를 보관하고 타입은 `types/index.ts`에 있습니다. 헤더/푸터/모바일 메뉴가 여기서 읽으므로 링크는 이 파일만 수정합니다. `highlight: true` 항목은 헤더에서 강조 버튼으로 표시되고, 푸터는 연락처(`footer.*` 문구)와 `FOOTER_ITEMS`(개인정보처리방침)만 표시합니다.

### 문의 페이지

- 폼 검증 스키마(`inquirySchema`)는 `lib/validators.ts`에 있는 순수 스키마입니다. 서버 처리(Task 012)에서도 같은 스키마로 변환 전 입력값을 다시 검증합니다.
- 제출은 `app/contact/actions.ts`의 `submitInquiry`가 처리합니다. 로직은 `lib/inquiry/save-inquiry.ts`(재검증 → honeypot → `clientToken` 중복 → IP 해시 10분 3건 제한 → 저장 → 알림 메일)에 있고, 실패는 `{ ok: false, fieldErrors?, message? }`로 반환하며 성공하면 쿠키를 설정하고 `/contact/complete`로 리디렉션합니다(쿠키가 없으면 `/contact`로 이동). `IP_HASH_SALT`가 없으면 접수가 실패합니다.
- 참고 사진은 선택 UI만 있고 전송·저장하지 않습니다.
- 문의 알림 메일은 `lib/email/`의 `sendInquiryNotification`으로 보냅니다. throw하지 않고 실패 사유를 반환하며, 발송에 실패해도 접수는 성공하고 `inquiry.email_status`가 `failed`로 남습니다.
- shadcn이 새로 생성하는 컴포넌트의 `data-checked:` 같은 variant는 이 프로젝트 CSS에서 Radix의 `data-state`와 맞지 않으므로 `data-[state=checked]:`로 바꿔 씁니다.

## 개발 가이드라인

- 새 컴포넌트: shadcn/ui 재사용 우선. `components/ui`(shadcn), `components/layout`, `components/sections`, `components/common`(재사용 조각), `components/illustrations`(SVG) 중 알맞은 곳에 둡니다. 클라이언트 전용 기능이 있을 때만 `"use client"`.
- 새 페이지: `app/<name>/page.tsx`, 서버 컴포넌트가 기본값.
- 스타일: Tailwind 유틸리티 + `cn()`(`lib/utils.ts`). 동적 variant는 CVA. 별도 CSS 파일은 만들지 않고 `globals.css`만 사용.
- Tailwind v4 이름 변경 주의: `shadow-sm`→`shadow-xs`, `outline-none`→`outline-hidden`, `ring`→`ring-3`, `rounded-sm`→`rounded-xs` 등(기존 shadcn 컴포넌트에는 v3 표기가 남아 있을 수 있음).
- 반응형 필수(모바일 우선), 순환 참조 금지.
- 모든 문서/주석/커밋 메시지는 한국어, 식별자는 영어.

## 가이드 문서 및 서브에이전트

- 가이드: `docs/guides/` — `nextjs-16.md`, `project-structure.md`, `component-patterns.md`, `styling-guide.md`, `forms-react-hook-form.md`, `vercel-deploy.md`
- 서브에이전트: `.claude/agents/` — `nextjs-app-developer`, `ui-markup-specialist`, `code-reviewer`, `auto-test-runner`, `prd-generator`, `prd-validator`, `development-planner`, `starter-cleaner`
- MCP(`.mcp.json`): context7(최신 라이브러리 문서), shadcn(컴포넌트 설치), playwright, sequential-thinking, shrimp-task-manager. 라이브러리 API를 쓰기 전에는 context7로 확인합니다.
