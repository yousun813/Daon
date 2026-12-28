import { MOCK_CATEGORIES } from "@/lib/mock/categories"
import type { Category } from "@/types"

// 공개 카테고리를 정렬 순서대로 반환한다
export async function getCategories(): Promise<Category[]> {
  return MOCK_CATEGORIES.filter((category) => category.isPublished).sort(
    (a, b) => a.sortOrder - b.sortOrder,
  )
}

// 없거나 비공개면 null
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories()
  return categories.find((category) => category.slug === slug) ?? null
}
