import { MOCK_TIMESTAMPS } from "@/lib/mock/timestamps"
import type { Work } from "@/types"

type WorkSeed = Pick<
  Work,
  | "slug"
  | "title"
  | "description"
  | "material"
  | "size"
  | "productionPeriod"
  | "audience"
> &
  Partial<Pick<Work, "isFeatured" | "isPublished">>

// slug는 카테고리 안에서만 유일하면 되지만, `?work=<slug>` 조회가 모호해지지 않도록 전체에서 겹치지 않게 둔다
function toWorks(categorySlug: string, seeds: WorkSeed[]): Work[] {
  return seeds.map((seed, index) => ({
    id: `work-${seed.slug}`,
    categoryId: `category-${categorySlug}`,
    images: [],
    isFeatured: false,
    isPublished: true,
    sortOrder: index + 1,
    ...MOCK_TIMESTAMPS,
    ...seed,
  }))
}

export const MOCK_WORKS: Work[] = [
  ...toWorks("bear", [
    {
      slug: "classic-cotton-doll",
      title: "클래식 솜인형",
      description: "부드러운 촉감의 기본형 솜인형입니다.",
      material: "면, PP 솜",
      size: "높이 30cm",
      productionPeriod: "약 4주",
      audience: "both",
      isFeatured: true,
    },
    {
      slug: "unreleased-sample-doll",
      title: "비공개 샘플 인형",
      description: "노출 규칙 확인용 비공개 작품입니다.",
      material: "면",
      size: "높이 15cm",
      productionPeriod: "약 2주",
      audience: "both",
      isFeatured: true,
      isPublished: false,
    },
  ]),
  ...toWorks("plush", [
    {
      slug: "companion-pet-doll",
      title: "반려 캐릭터 인형",
      description: "사진을 바탕으로 반려동물의 특징을 살려 제작합니다.",
      material: "극세사, PP 솜",
      size: "높이 25cm",
      productionPeriod: "약 5주",
      audience: "b2c",
    },
    {
      slug: "gift-bunny",
      title: "선물용 토끼 인형",
      description: "이름 자수를 넣을 수 있는 선물용 인형입니다.",
      material: "극세사, PP 솜",
      size: "높이 28cm",
      productionPeriod: "약 4주",
      audience: "b2c",
    },
  ]),
  ...toWorks("rabbit", [
    {
      slug: "brand-mascot-plush",
      title: "브랜드 마스코트 인형",
      description: "기업 캐릭터를 봉제인형으로 옮긴 작업입니다.",
      material: "벨보아, PP 솜",
      size: "높이 20cm",
      productionPeriod: "약 6주",
      audience: "b2b",
    },
    {
      slug: "webtoon-character-doll",
      title: "웹툰 캐릭터 인형",
      description: "원화의 비율과 표정을 살린 캐릭터 인형입니다.",
      material: "벨보아, 자수",
      size: "높이 35cm",
      productionPeriod: "약 6주",
      audience: "b2b",
      isFeatured: true,
    },
    {
      slug: "goods-keyring-doll",
      title: "굿즈 키링 인형",
      description: "행사 굿즈로 활용하기 좋은 소형 인형입니다.",
      material: "벨보아",
      size: "높이 10cm",
      productionPeriod: "약 3주",
      audience: "both",
    },
  ]),
  ...toWorks("star", [
    {
      slug: "exhibition-giant-bear",
      title: "전시용 대형 조형인형",
      description: "전시장 포토존을 위한 대형 조형인형입니다.",
      material: "스펀지, 원단 마감",
      size: "높이 200cm",
      productionPeriod: "약 10주",
      audience: "b2b",
      isFeatured: true,
    },
    {
      slug: "festival-mascot-statue",
      title: "축제 마스코트 조형물",
      description: "지역 축제 마스코트를 입체로 구현했습니다.",
      material: "스펀지, 내부 골조",
      size: "높이 180cm",
      productionPeriod: "약 8주",
      audience: "b2b",
    },
    {
      slug: "store-display-figure",
      title: "매장 연출 조형물",
      description: "매장 입구 연출용 중형 조형물입니다.",
      material: "스펀지",
      size: "높이 120cm",
      productionPeriod: "약 7주",
      audience: "b2b",
    },
  ]),
  ...toWorks("flag", [
    {
      slug: "rod-puppet",
      title: "공연용 막대 인형",
      description: "막대로 조작하는 공연용 인형입니다.",
      material: "펠트, 목재 막대",
      size: "높이 50cm",
      productionPeriod: "약 5주",
      audience: "both",
      isFeatured: true,
    },
    {
      slug: "education-hand-puppet",
      title: "교육용 손인형",
      description: "유아 교육 프로그램에 사용하는 손인형입니다.",
      material: "면, 펠트",
      size: "높이 30cm",
      productionPeriod: "약 4주",
      audience: "both",
    },
  ]),
  ...toWorks("special", [
    {
      slug: "parade-special-puppet",
      title: "퍼레이드 특수 인형",
      description: "행진용으로 가볍게 설계한 특수 인형입니다.",
      material: "스펀지, 알루미늄 막대",
      size: "높이 150cm",
      productionPeriod: "약 8주",
      audience: "b2b",
    },
  ]),
]
