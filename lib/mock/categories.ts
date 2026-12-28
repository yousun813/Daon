import { STUDIO_CATEGORIES } from "@/lib/constants"
import { MOCK_TIMESTAMPS } from "@/lib/mock/timestamps"
import type { Category } from "@/types"

type CategorySlug = (typeof STUDIO_CATEGORIES)[number]["key"]

const DESCRIPTIONS: Record<CategorySlug, string> = {
  bear: "사람 형태의 솜인형부터 브랜드·기업 캐릭터 인형까지",
  rabbit: "원화와 콘셉트를 살린 맞춤 캐릭터 인형",
  star: "전시·행사용 스펀지 소재 대형 조형물",
  flag: "목적에 맞춰 구조를 설계하는 막대·특수 인형",
}

// slug와 이름은 STUDIO_CATEGORIES를 원본으로 사용한다
export const MOCK_CATEGORIES: Category[] = STUDIO_CATEGORIES.map(
  ({ key, label }, index) => ({
    id: `category-${key}`,
    slug: key,
    name: label,
    description: DESCRIPTIONS[key],
    imageUrl: null,
    isPublished: true,
    sortOrder: index + 1,
    ...MOCK_TIMESTAMPS,
  }),
)
