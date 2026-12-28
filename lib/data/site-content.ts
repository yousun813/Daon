import type { ContentPage } from "@/lib/enums"
import { createPublicClient } from "@/lib/supabase/public"
import type { SiteContent } from "@/types"

export type SiteContentMap = Partial<Record<SiteContent["key"], string>>

const CACHE = { tags: ["site-content"], revalidate: 3600 }

// 페이지의 문구를 `key → value` 객체로 반환한다
export async function getSiteContent(page: ContentPage): Promise<SiteContentMap> {
  const { data, error } = await createPublicClient(CACHE)
    .from("site_content")
    .select("key, value")
    .eq("page", page)
  if (error) {
    throw new Error(`문구(${page})를 읽지 못했습니다`, { cause: error })
  }

  return Object.fromEntries(data.map(({ key, value }) => [key, value]))
}
