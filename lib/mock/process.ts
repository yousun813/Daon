import { MOCK_TIMESTAMPS } from "@/lib/mock/timestamps"
import type { Faq, ProcessStep } from "@/types"

// 제작 단계 5개: [단계명, 설명, 준비하실 것, 예상 기간] (기간은 임시 값)
const STEPS = [
  [
    "상담",
    "만들고 싶은 인형, 용도, 수량, 일정을 이야기합니다.",
    "참고 그림이나 사진",
    "1~3일",
  ],
  [
    "디자인과 견적",
    "크기와 소재를 정하고 비용과 일정을 안내합니다.",
    "디자인 방향, 견적 확인",
    "3~7일",
  ],
  [
    "샘플 제작",
    "샘플을 만들어 표정, 비율, 촉감을 확인합니다.",
    "수정 요청 정리",
    "1~2주",
  ],
  ["본제작", "확정한 샘플을 기준으로 제작합니다.", "최종 수량 확정", "2~6주"],
  [
    "검수와 전달",
    "하나씩 살핀 뒤 포장해 보내드립니다.",
    "받을 주소와 날짜",
    "2~5일",
  ],
] as const

const FAQS = [
  [
    "1개만 주문할 수 있나요?",
    "개인 주문은 1개부터 가능합니다.",
  ],
  [
    "기업 주문의 최소 수량이 있나요?",
    "품목에 따라 다르며 상담 시 안내합니다.",
  ],
  [
    "제작 기간은 얼마나 걸리나요?",
    "일반적으로 4~8주가 걸리며 수량과 난이도에 따라 달라집니다.",
  ],
  [
    "시안은 몇 번 수정할 수 있나요?",
    "기본 2회 수정이 가능합니다.",
  ],
  [
    "그림만 있어도 제작할 수 있나요?",
    "네, 그림이나 사진을 바탕으로 디자인을 함께 정리합니다.",
  ],
  [
    "비용은 어떻게 정해지나요?",
    "크기, 소재, 수량을 확인한 뒤 견적을 드립니다.",
  ],
] as const

export const MOCK_PROCESS_STEPS: ProcessStep[] = STEPS.map(
  ([title, description, preparation, duration], index) => ({
    id: `process-step-${index + 1}`,
    sortOrder: index + 1,
    title,
    description,
    preparation,
    duration,
    ...MOCK_TIMESTAMPS,
  }),
)

export const MOCK_FAQS: Faq[] = FAQS.map(([question, answer], index) => ({
  id: `faq-${index + 1}`,
  sortOrder: index + 1,
  question,
  answer,
  ...MOCK_TIMESTAMPS,
}))
