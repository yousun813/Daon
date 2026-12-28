// 도메인 enum 값과 한국어 라벨 (PRD 8장). 순환 참조를 막기 위해 아무것도 import하지 않는다.

export const AUDIENCES = ["b2c", "b2b", "both"] as const
export const CUSTOMER_TYPES = ["personal", "business"] as const
export const PURPOSES = ["promo", "exhibition", "goods", "etc"] as const
export const INQUIRY_TYPES = ["custom_order", "quote", "consult", "etc"] as const
export const EMAIL_STATUSES = ["pending", "sent", "failed"] as const
export const INQUIRY_STATUSES = ["new", "in_progress", "done"] as const
export const CONTENT_PAGES = [
  "home",
  "about",
  "works",
  "process",
  "faq",
  "contact",
  "footer",
  "privacy",
] as const

export type Audience = (typeof AUDIENCES)[number]
export type CustomerType = (typeof CUSTOMER_TYPES)[number]
export type Purpose = (typeof PURPOSES)[number]
export type InquiryType = (typeof INQUIRY_TYPES)[number]
export type EmailStatus = (typeof EMAIL_STATUSES)[number]
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number]
export type ContentPage = (typeof CONTENT_PAGES)[number]

export const AUDIENCE_LABELS: Record<Audience, string> = {
  b2c: "개인",
  b2b: "기업",
  both: "개인·기업",
}

export const CUSTOMER_TYPE_LABELS: Record<CustomerType, string> = {
  personal: "개인",
  business: "기업·단체",
}

export const PURPOSE_LABELS: Record<Purpose, string> = {
  promo: "홍보",
  exhibition: "전시",
  goods: "굿즈",
  etc: "기타",
}

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  custom_order: "맞춤 제작",
  quote: "견적",
  consult: "상담",
  etc: "기타",
}

export const EMAIL_STATUS_LABELS: Record<EmailStatus, string> = {
  pending: "발송 대기",
  sent: "발송 완료",
  failed: "발송 실패",
}

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "신규",
  in_progress: "상담중",
  done: "완료",
}
