// 문의 알림 메일의 제목과 본문을 만드는 순수 함수.
// 입력값이 HTML로 해석되지 않도록 텍스트 본문만 만든다.
import {
  CUSTOMER_TYPE_LABELS,
  INQUIRY_TYPE_LABELS,
  PURPOSE_LABELS,
} from "@/lib/enums"
import type { InquirySubmission } from "@/lib/validators"

export type InquiryNotificationInput = Pick<
  InquirySubmission,
  | "customerType"
  | "name"
  | "phone"
  | "email"
  | "companyName"
  | "department"
  | "purpose"
  | "inquiryType"
  | "message"
  | "desiredDate"
  | "desiredSize"
  | "quantity"
  | "budget"
> & {
  inquiryId: string
  // 제작 분야 이름. "아직 모르겠어요"는 null
  categoryName: string | null
  // 문의 시점의 참고 작품 제목
  workTitleSnapshot: string | null
}

export interface InquiryEmail {
  subject: string
  text: string
}

// 값이 없는 항목은 본문에서 뺀다
function lines(rows: [label: string, value: string | null | undefined][]) {
  return rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n")
}

export function buildInquiryEmail(
  input: InquiryNotificationInput,
): InquiryEmail {
  const customerType = CUSTOMER_TYPE_LABELS[input.customerType]
  const inquiryType = INQUIRY_TYPE_LABELS[input.inquiryType]
  const sender =
    input.customerType === "business" && input.companyName
      ? `${input.companyName} ${input.name}`
      : input.name

  const contact = lines([
    ["고객 유형", customerType],
    ["이름", input.name],
    // 기업 전용 항목. 개인 문의는 null이라 빠진다
    ["회사/단체명", input.companyName],
    ["부서·직함", input.department],
    ["휴대전화", input.phone],
    ["이메일", input.email],
  ])

  const request = lines([
    ["문의 유형", inquiryType],
    ["용도", input.purpose ? PURPOSE_LABELS[input.purpose] : null],
    ["제작 분야", input.categoryName ?? "아직 모르겠어요"],
    ["참고 작품", input.workTitleSnapshot],
    ["수량", input.quantity],
    ["크기", input.desiredSize],
    ["희망 납기", input.desiredDate],
    ["예산", input.budget],
  ])

  return {
    // 제목에는 줄바꿈이 들어갈 수 없다
    subject: `[토이가든] ${customerType} ${inquiryType} 문의 - ${sender}`.replace(
      /\s+/g,
      " ",
    ),
    text: [
      contact,
      request,
      `문의 내용\n${input.message}`,
      `문의 번호: ${input.inquiryId}`,
    ].join("\n\n"),
  }
}
