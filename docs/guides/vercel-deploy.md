# Vercel 배포 가이드

wishdoll(Next.js 16 마케팅/랜딩 페이지)을 Vercel에 배포하기 위한 절차와 체크리스트입니다.

## 1. `vercel.json` 필요 여부

Next.js App Router 프로젝트는 Vercel이 자동으로 감지해 빌드/라우팅을 구성하므로 **`vercel.json`을 별도로 만들지 않습니다.** `next.config.ts`의 설정은 배포 시 그대로 적용됩니다.

## 2. Vercel 프로젝트 생성/연결

1. [Vercel 대시보드](https://vercel.com/new)에서 "Add New… → Project"로 이 저장소를 Import
2. Framework Preset은 Next.js가 자동 선택됨 (Output은 자동 감지)
3. Build Command는 기본값(`next build`)을 사용합니다. Next.js 16은 Turbopack이 기본 번들러이므로 **`--turbopack` 플래그를 붙이지 않습니다.**
4. Node.js 버전은 Next.js 16 요구사항(Node.js 20.9 이상)을 만족해야 합니다. Vercel 프로젝트 설정(Settings → General → Node.js Version)에서 20.x 이상으로 지정하세요.

## 3. 환경변수

Supabase용 변수 4개와 이메일용 변수를 사용합니다(이름은 `.env.example`). Supabase 프로젝트는 `TOYGARDEN` 하나이며 개발/운영을 분리하지 않습니다. Production에 값을 등록했고, Preview 환경은 사용하지 않아 등록하지 않았습니다. `NEXT_PUBLIC_` 두 값은 Config, 나머지는 Secret 타입으로 등록합니다. 빌드할 때 DB를 읽으므로 변수가 없는 환경에서는 빌드가 실패합니다.

| 변수 | 노출 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` (선택) | 공개. 도메인 확정 후 등록 |
| `NEXT_PUBLIC_SUPABASE_URL` | 공개 |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | 공개 |
| `SUPABASE_SECRET_KEY` | 서버 전용 (Sensitive) |
| `IP_HASH_SALT` | 서버 전용 (Sensitive) |
| `RESEND_API_KEY` | 서버 전용 (Sensitive) |
| `INQUIRY_TO_EMAIL` | 서버 전용 |
| `INQUIRY_FROM_EMAIL` (선택) | 서버 전용. 도메인 인증 후 등록 |

`RESEND_API_KEY`와 `INQUIRY_TO_EMAIL`은 Production에 등록했습니다(Task 011).

`NEXT_PUBLIC_SITE_URL`은 canonical, OG 태그, sitemap, robots의 기준 주소입니다. 비우면 Vercel 운영 도메인(`VERCEL_PROJECT_PRODUCTION_URL`)을 씁니다. 도메인이 확정되면 `https://도메인` 형식으로 등록하고 다시 배포합니다.

환경변수를 추가할 때는 다음 규칙을 따릅니다.

- 서버 전용 값은 접두사 없이, 브라우저에 노출해도 되는 값만 `NEXT_PUBLIC_` 접두사 사용
- Vercel 대시보드(Settings → Environment Variables)에서 Production / Preview / Development 환경별로 등록
- 비밀 값은 "Sensitive" 옵션 사용
- 로컬 개발용 값은 `.env.local`에 두고 커밋하지 않기
- 필요한 변수 목록은 `.env.example`로 문서화

## 4. 빌드 전 로컬 검증

```bash
npm run lint          # ESLint (flat config)
npx tsc --noEmit      # 타입 체크
npm run build         # 프로덕션 빌드 (Turbopack)
npm run start         # 빌드 결과 로컬 실행 확인
```

## 5. 배포 후 확인 절차

1. `/`(홈) 정상 렌더링 확인 (Hero, Studio, Works, 주문 CTA 섹션)
2. `/about`, `/blog`, `/contact`, `/docs` 페이지 접근 확인
3. 다크모드 토글 및 시스템 테마 반영 확인
4. 모바일 / 태블릿 / 데스크톱 반응형 레이아웃 확인
5. 존재하지 않는 경로 접근 시 404 페이지 노출 확인
