# Next.js 16 개발 지침

이 문서는 Claude Code에서 Next.js 16 프로젝트를 개발할 때 따라야 할 핵심 규칙과 가이드라인을 제공합니다.

## 📌 프로젝트 기준 버전

| 항목 | 버전 | 비고 |
| --- | --- | --- |
| Next.js | 16.2.6 | App Router, Turbopack이 `dev`/`build` 기본 번들러 |
| React | 19.2.4 | View Transitions, `useEffectEvent`, `<Activity>` 사용 가능 |
| TypeScript | ^5 | `tsconfig.json` 경로 별칭 `@/*` |
| Tailwind CSS | ^4 | `@tailwindcss/postcss`, 설정은 `app/globals.css` |
| ESLint | ^9 | flat config (`eslint.config.mjs`), `next lint` 명령은 제거됨 |

> 15.x에서 올라온 주요 변경점: `middleware.ts` → `proxy.ts`, `params`/`searchParams` 동기 접근 완전 제거, `revalidateTag` 두 번째 인자 필요, `experimental.turbo` → 최상위 `turbopack`, `experimental.typedRoutes` → 최상위 `typedRoutes`.

## 🚀 필수 규칙 (엄격 준수)

### App Router 아키텍처

```typescript
// ✅ 올바른 방법: App Router 사용
app/
├── layout.tsx          // 루트 레이아웃
├── page.tsx           // 메인 페이지
├── loading.tsx        // 로딩 UI
├── error.tsx          // 에러 UI
├── not-found.tsx      // 404 페이지
└── dashboard/
    ├── layout.tsx     // 대시보드 레이아웃
    └── page.tsx       // 대시보드 페이지

// ❌ 금지: Pages Router 사용
pages/
├── index.tsx
└── dashboard.tsx
```

### Server Components 우선 설계

```typescript
// 🚀 필수: 기본적으로 모든 컴포넌트는 Server Components
export default async function UserDashboard() {
  // 서버에서 데이터 가져오기
  const user = await getUser()

  return (
    <div>
      <h1>{user.name}님의 대시보드</h1>
      {/* 클라이언트 컴포넌트가 필요한 경우에만 분리 */}
      <InteractiveChart data={user.analytics} />
    </div>
  )
}

// ✅ 클라이언트 컴포넌트는 최소한으로 사용
'use client'

import { useState } from 'react'

export function InteractiveChart({ data }: { data: Analytics[] }) {
  const [selectedRange, setSelectedRange] = useState('week')
  // 상호작용 로직만 클라이언트에서 처리
  return <Chart data={data} range={selectedRange} />
}
```

### 🔄 async request APIs 처리 (16에서 동기 접근 제거)

```typescript
// 🚀 Next.js 16: 모든 request API는 비동기
import { cookies, headers } from 'next/headers'

export default async function Page({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  // 🚀 필수: async request APIs 올바른 처리
  const { id } = await params
  const query = await searchParams
  const cookieStore = await cookies()
  const headersList = await headers()

  const user = await getUser(id)

  return <UserProfile user={user} />
}

// 💡 타입 헬퍼: `npx next typegen` 실행 후 전역 PageProps/LayoutProps 사용 가능
// export default async function Page(props: PageProps<'/blog/[slug]'>) {
//   const { slug } = await props.params
// }

// ❌ 금지: 동기식 접근 (15.x에서 deprecated였고 16에서 완전히 제거됨)
export default function Page({ params }: { params: { id: string } }) {
  const user = getUser(params.id) // 에러 발생
  return <UserProfile user={user} />
}
```

### Typed Routes 활용

```typescript
// 🚀 필수: Typed Routes로 타입 안전성 보장
import Link from 'next/link'

// next.config.ts의 최상위 옵션 typedRoutes: true 설정 필요 (16에서 experimental 해제)
export function Navigation() {
  return (
    <nav>
      {/* ✅ 타입 안전한 링크 */}
      <Link href="/dashboard/users/123">사용자 상세</Link>
      <Link href={{
        pathname: '/products/[id]',
        params: { id: 'abc' }
      }}>제품 상세</Link>

      {/* ❌ 컴파일 에러: 존재하지 않는 경로 */}
      <Link href="/nonexistent-route">잘못된 링크</Link>
    </nav>
  )
}
```

## ✅ 권장 사항 (성능 최적화)

### Streaming과 Suspense 활용

```typescript
import { Suspense } from 'react'

export default function DashboardPage() {
  return (
    <div>
      <h1>대시보드</h1>

      {/* ✅ 빠른 컨텐츠는 즉시 렌더링 */}
      <QuickStats />

      {/* ✅ 느린 컨텐츠는 Suspense로 감싸기 */}
      <Suspense fallback={<SkeletonChart />}>
        <SlowChart />
      </Suspense>

      <Suspense fallback={<SkeletonTable />}>
        <SlowDataTable />
      </Suspense>
    </div>
  )
}

async function SlowChart() {
  // 무거운 데이터 처리
  await new Promise(resolve => setTimeout(resolve, 2000))
  const data = await getComplexAnalytics()

  return <Chart data={data} />
}
```

### after() API 활용 (안정화)

```typescript
import { after } from 'next/server'

export async function POST(request: Request) {
  const body = await request.json()

  // 즉시 응답 반환
  const result = await processUserData(body)

  // 🔄 비블로킹 작업은 after()로 처리
  after(async () => {
    await sendAnalytics(result)
    await updateCache(result.id)
    await sendNotification(result.userId)
  })

  return Response.json({ success: true, id: result.id })
}
```

### 캐싱 전략 (16 기준)

```typescript
// ✅ fetch 단위 캐시 제어 (태그 기반 무효화)
export async function getProductData(id: string) {
  const data = await fetch(`/api/products/${id}`, {
    next: {
      revalidate: 3600, // 1시간 캐시
      tags: [`product-${id}`, 'products'],
    },
  })

  return data.json()
}
```

```typescript
// 캐시 무효화 (Server Action / Route Handler)
'use server'

import { revalidateTag, updateTag } from 'next/cache'

export async function updateProduct(id: string, data: ProductData) {
  await updateDatabase(id, data)

  // 🔄 16: revalidateTag는 cacheLife 프로필을 두 번째 인자로 받음 (단일 인자 형태는 deprecated)
  revalidateTag('products', 'max')

  // 🔄 16: Server Action 안에서 즉시 반영이 필요하면 updateTag 사용 (read-your-writes)
  updateTag(`product-${id}`)
}
```

> 💡 **Cache Components**: `next.config.ts`에 `cacheComponents: true`를 켜면 `"use cache"` 지시어 기반의 명시적 캐싱 모델로 전환됩니다. 켜면 Suspense 밖의 비캐시 데이터 접근이 빌드 에러가 될 수 있으므로, 이 프로젝트처럼 정적 마케팅 페이지 위주라면 필요할 때만 도입하세요.
>
> 이 프로젝트는 켜지 않습니다. Supabase 조회는 `lib/supabase/public.ts`에서 `fetch`의 `next: { tags, revalidate }`를 지정해 캐시합니다.

### Turbopack 및 빌드 설정

Next.js 16에서는 `next dev`와 `next build`가 기본적으로 Turbopack을 사용합니다. **`--turbopack` 플래그를 붙이지 마세요.**

```typescript
// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // ✅ Turbopack 설정은 최상위 옵션 (experimental.turbo 아님)
  turbopack: {},

  // ✅ 타입 안전 라우팅
  typedRoutes: true,

  // 선택: React Compiler (Babel 기반이라 빌드 시간이 늘어남)
  // reactCompiler: true,

  // 선택: 패키지 import 최적화 (lucide-react, date-fns 등은 기본 최적화 대상)
  experimental: {
    optimizePackageImports: ['radix-ui'],
  },
}

export default nextConfig
```

## ⚠️ Breaking Changes 대응

### React 19 호환성

```typescript
// ⚠️ React 19에서 변경된 사항들

// ✅ 새로운 방식: useFormStatus 훅
'use client'

import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending}>
      {pending ? '제출 중...' : '제출'}
    </button>
  )
}

// ✅ Server Actions와 form 통합
export async function createUser(formData: FormData) {
  'use server'

  const name = formData.get('name') as string
  const email = formData.get('email') as string

  await saveUser({ name, email })
  redirect('/users')
}

export default function UserForm() {
  return (
    <form action={createUser}>
      <input name="name" required />
      <input name="email" type="email" required />
      <SubmitButton />
    </form>
  )
}
```

### middleware.ts → proxy.ts

Next.js 16에서 `middleware.ts`는 `proxy.ts`로 이름이 바뀌었고 함수명도 `proxy`입니다. `proxy`는 **Node.js 런타임으로 고정**되며 `runtime` 설정 옵션을 지정하면 에러가 발생합니다.

```bash
# 기존 middleware 파일이 있다면 이름 변경
mv middleware.ts proxy.ts
```

```typescript
// proxy.ts (프로젝트 루트, app/과 같은 레벨)
import { NextRequest, NextResponse } from 'next/server'

// ⚠️ config.runtime 지정 금지 (Node.js 고정)
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}

export function proxy(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}
```

> 현재 프로젝트에는 인증 로직이 없으므로 `proxy.ts`는 필요할 때만 추가합니다. Proxy는 낙관적 검사(리다이렉트, 헤더 처리) 용도로 쓰고, 실제 권한 검증은 데이터 접근 계층에서 수행하세요.

### 🔄 unauthorized / forbidden API (실험적)

`next.config.ts`에서 `experimental.authInterrupts: true`를 켜야 사용할 수 있고, import 경로는 `next/navigation`입니다.

```typescript
// next.config.ts: experimental: { authInterrupts: true }

// app/admin/page.tsx
import { forbidden, unauthorized } from 'next/navigation'

export default async function AdminPage() {
  const session = await getSession()

  if (!session) unauthorized() // app/unauthorized.tsx 렌더링
  if (!session.user.isAdmin) forbidden() // app/forbidden.tsx 렌더링

  return <AdminDashboard />
}
```

## 🔄 주요 라우팅 기능 활용

### Route Groups 고급 패턴

```typescript
// ✅ Route Groups로 레이아웃 분리
app/
├── (marketing)/
│   ├── layout.tsx     // 마케팅 레이아웃
│   ├── page.tsx       // 홈페이지
│   └── about/
│       └── page.tsx   // 소개 페이지
├── (dashboard)/
│   ├── layout.tsx     // 대시보드 레이아웃
│   └── analytics/
│       └── page.tsx   // 분석 페이지
└── (auth)/
    ├── login/
    │   └── page.tsx
    └── register/
        └── page.tsx

// (marketing)/layout.tsx
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="marketing-layout">
      <MarketingHeader />
      {children}
      <MarketingFooter />
    </div>
  )
}
```

### Parallel Routes 활용

```typescript
// ✅ Parallel Routes로 동시 렌더링
app/
├── dashboard/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── @analytics/
│   │   └── page.tsx
│   └── @notifications/
│       └── page.tsx

// dashboard/layout.tsx
export default function DashboardLayout({
  children,
  analytics,
  notifications,
}: {
  children: React.ReactNode
  analytics: React.ReactNode
  notifications: React.ReactNode
}) {
  return (
    <div className="dashboard-grid">
      <main>{children}</main>
      <aside className="analytics-panel">
        <Suspense fallback={<AnalyticsSkeleton />}>
          {analytics}
        </Suspense>
      </aside>
      <div className="notifications-panel">
        <Suspense fallback={<NotificationsSkeleton />}>
          {notifications}
        </Suspense>
      </div>
    </div>
  )
}
```

### Intercepting Routes

```typescript
// ✅ Intercepting Routes로 모달 구현
app/
├── gallery/
│   ├── page.tsx
│   └── [id]/
│       └── page.tsx    // 전체 페이지 보기
└── @modal/
    └── (.)gallery/
        └── [id]/
            └── page.tsx // 모달 보기

// @modal/(.)gallery/[id]/page.tsx
import { Modal } from '@/components/modal'

export default async function PhotoModal({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const photo = await getPhoto(id)

  return (
    <Modal>
      <img src={photo.url} alt={photo.title} />
    </Modal>
  )
}
```

## ❌ 금지 사항

### Pages Router 사용 금지

```typescript
// ❌ 절대 금지: Pages Router 패턴
pages/
├── _app.tsx
├── _document.tsx
├── index.tsx
└── api/
    └── users.ts

// ❌ 금지: getServerSideProps, getStaticProps 사용
export async function getServerSideProps() {
  // 이 방식은 사용하지 마세요
}
```

### 안티패턴 방지

```typescript
// ❌ 금지: 불필요한 'use client' 사용
'use client'

export default function SimpleComponent({ title }: { title: string }) {
  // 상태나 이벤트 핸들러가 없는데 'use client' 사용
  return <h1>{title}</h1>
}

// ✅ 올바른 방법: Server Component로 유지
export default function SimpleComponent({ title }: { title: string }) {
  return <h1>{title}</h1>
}

// ❌ 금지: 클라이언트에서 서버 함수 직접 호출
'use client'

import { getUser } from '@/lib/database' // 서버 전용 함수

export function UserProfile() {
  const user = getUser() // 에러 발생
  return <div>{user.name}</div>
}

// ✅ 올바른 방법: 서버에서 데이터 전달
export default async function UserPage() {
  const user = await getUser()
  return <UserProfile user={user} />
}

function UserProfile({ user }: { user: User }) {
  return <div>{user.name}</div>
}
```

## 코드 품질 체크리스트

개발 완료 후 다음 명령어들을 실행하세요. (이 프로젝트의 `package.json` 스크립트는 `dev`, `build`, `start`, `lint`뿐입니다.)

```bash
# 🚀 필수: 린트 검사 (ESLint 직접 실행, next lint는 16에서 제거됨)
npm run lint

# 🚀 필수: 타입 체크 (별도 스크립트 없음)
npx tsc --noEmit

# 🚀 필수: 빌드 테스트 (Turbopack 기본, 타입 오류도 함께 검증)
npm run build
```

이 지침을 따라 Next.js 16의 기능을 최대한 활용하여 현대적이고 성능 최적화된 애플리케이션을 개발하세요.
