import { STUDIO_CATEGORIES } from "@/lib/constants"
import { MOCK_TIMESTAMPS } from "@/lib/mock/timestamps"
import type { Category } from "@/types"

type CategorySlug = (typeof STUDIO_CATEGORIES)[number]["key"]

// 크기·소재·최소 수량은 임시 값이다
const DETAILS: Record<
  CategorySlug,
  Pick<Category, "description" | "size" | "material" | "minQuantity">
> = {
  bear: {
    description: "표정, 머리, 옷을 원하는 대로 만드는 사람 형태 인형",
    size: "10~20cm",
    material: "면, PP 솜",
    minQuantity: "1개부터",
  },
  plush: {
    description: "그림이나 사진을 바탕으로 만드는 선물용 인형",
    size: "20~35cm",
    material: "극세사, PP 솜",
    minQuantity: "1개부터",
  },
  rabbit: {
    description: "캐릭터의 비율과 색을 살린 기업 맞춤 제작",
    size: "10~40cm",
    material: "벨보아, 자수",
    minQuantity: "100개부터",
  },
  star: {
    description: "스펀지 소재로 만드는 전시, 포토존용 인형",
    size: "100~200cm",
    material: "스펀지",
    minQuantity: "1개부터",
  },
  flag: {
    description: "공연과 영상 콘텐츠에 쓰는 조작형 인형",
    size: "30~60cm",
    material: "펠트, 목재",
    minQuantity: "1개부터",
  },
  special: {
    description: "목적에 맞춰 구조부터 설계하는 인형",
    size: "협의",
    material: "협의",
    minQuantity: "협의",
  },
}

// slug와 이름은 STUDIO_CATEGORIES를 원본으로 사용한다
export const MOCK_CATEGORIES: Category[] = STUDIO_CATEGORIES.map(
  ({ key, label }, index) => ({
    id: `category-${key}`,
    slug: key,
    name: label,
    ...DETAILS[key],
    imageUrl: null,
    isPublished: true,
    sortOrder: index + 1,
    ...MOCK_TIMESTAMPS,
  }),
)
