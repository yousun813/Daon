// 문의 제출 결과 계약. 서버(Server Action)와 폼이 함께 쓴다.
import type { InquiryFormValues } from "@/lib/validators"

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormValues, string>>

export type SubmitInquiryResult =
  | { ok: true }
  | { ok: false; fieldErrors?: InquiryFieldErrors; message?: string }

// 접수 직후에만 완료 페이지를 열 수 있게 하는 쿠키
export const INQUIRY_COOKIE_NAME = "inquiry_submitted"
