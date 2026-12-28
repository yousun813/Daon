import { getCategories } from "@/lib/data/categories"
import { MOCK_WORKS } from "@/lib/mock/works"
import type { Category, Work } from "@/types"

// 화면에서 `/works/[category]/[slug]` 링크를 만들 수 있도록 소속 카테고리 정보를 함께 반환한다
export type WorkWithCategory = Work & {
  category: Pick<Category, "slug" | "name">
}

// 노출 규칙: 비공개 작품과 비공개 카테고리 소속 작품은 제외. 카테고리 순서 → 작품 순서로 정렬한다
async function getVisibleWorks(): Promise<WorkWithCategory[]> {
  const categories = await getCategories()

  return categories.flatMap(({ id, slug, name }) =>
    MOCK_WORKS.filter((work) => work.categoryId === id && work.isPublished)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((work) => ({ ...work, category: { slug, name } })),
  )
}

export async function getWorksByCategory(
  categorySlug: string,
): Promise<WorkWithCategory[]> {
  const works = await getVisibleWorks()
  return works.filter((work) => work.category.slug === categorySlug)
}

export async function getFeaturedWorks(
  limit?: number,
): Promise<WorkWithCategory[]> {
  const works = await getVisibleWorks()
  return works.filter((work) => work.isFeatured).slice(0, limit)
}

// 카테고리와 작품 slug 조합이 맞지 않으면 null
export async function getWork(
  categorySlug: string,
  workSlug: string,
): Promise<WorkWithCategory | null> {
  const works = await getWorksByCategory(categorySlug)
  return works.find((work) => work.slug === workSlug) ?? null
}

// 문의 폼의 `?work=<slug>` 연동용. slug가 여러 카테고리에 겹치면 정렬상 첫 작품을 반환한다
export async function getWorkBySlug(
  slug: string,
): Promise<WorkWithCategory | null> {
  const works = await getVisibleWorks()
  return works.find((work) => work.slug === slug) ?? null
}

// 같은 카테고리의 다른 작품
export async function getRelatedWorks(
  workId: string,
  limit = 3,
): Promise<WorkWithCategory[]> {
  const works = await getVisibleWorks()
  const target = works.find((work) => work.id === workId)
  if (!target) return []

  return works
    .filter(
      (work) => work.categoryId === target.categoryId && work.id !== workId,
    )
    .slice(0, limit)
}
