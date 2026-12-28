import "server-only"

import { createClient } from "@supabase/supabase-js"
import type { Database } from "@/types/database"

interface CacheOptions {
  tags: string[]
  // 초 단위 재검증 주기
  revalidate: number
}

// 쿠키를 읽지 않는 공개 읽기 클라이언트. RLS가 적용되고 응답은 Next.js 데이터 캐시에 저장된다
export function createPublicClient({ tags, revalidate }: CacheOptions) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL 또는 NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY가 없습니다",
    )
  }

  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, next: { tags, revalidate } }),
    },
  })
}
