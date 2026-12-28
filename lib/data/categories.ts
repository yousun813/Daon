import { toCategory } from "@/lib/data/mappers"
import { createPublicClient } from "@/lib/supabase/public"
import type { Category } from "@/types"

const CACHE = { tags: ["categories"], revalidate: 600 }

// 공개 카테고리를 정렬 순서대로 반환한다
export async function getCategories(): Promise<Category[]> {
  const { data, error } = await createPublicClient(CACHE)
    .from("category")
    .select("*")
    .eq("is_published", true)
    .order("sort_order")
    .order("slug")
  if (error) {
    throw new Error("카테고리를 읽지 못했습니다", { cause: error })
  }

  return data.map(toCategory)
}

// 없거나 비공개면 null
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories()
  return categories.find((category) => category.slug === slug) ?? null
}
