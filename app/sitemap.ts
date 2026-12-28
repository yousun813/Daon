import type { MetadataRoute } from "next"
import { SITE_CONFIG } from "@/lib/constants"
import { getCategories, getWorksByCategory } from "@/lib/data"

export const revalidate = 600

// 접수 완료 화면(/contact/complete)은 검색 대상이 아니다
const STATIC_PATHS = [
  "/",
  "/about",
  "/works",
  "/process",
  "/faq",
  "/contact",
  "/privacy",
]

function toUrl(path: string) {
  return new URL(path, SITE_CONFIG.url).toString()
}

// 노출 규칙(비공개 제외)은 lib/data 함수가 처리한다
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await getCategories()
  const works = (
    await Promise.all(
      categories.map((category) => getWorksByCategory(category.slug)),
    )
  ).flat()

  return [
    ...STATIC_PATHS.map((path) => ({ url: toUrl(path) })),
    ...categories.map((category) => ({
      url: toUrl(`/works/${category.slug}`),
      lastModified: category.updatedAt,
    })),
    ...works.map((work) => ({
      url: toUrl(`/works/${work.category.slug}/${work.slug}`),
      lastModified: work.updatedAt,
    })),
  ]
}
