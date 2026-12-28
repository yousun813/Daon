// 문의 더미 제출. Task 012에서 Server Action으로 교체하며 반환 계약은 그대로 유지한다.
import { inquirySchema, type InquiryFormValues } from "@/lib/validators"

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormValues, string>>

export type SubmitInquiryResult =
  | { ok: true }
  | { ok: false; fieldErrors?: InquiryFieldErrors; message?: string }

const DUMMY_DELAY_MS = 1000
// 실패 흐름을 확인하기 위한 테스트 값
const DUMMY_FAIL_EMAIL = "fail@example.com"

export async function submitInquiry(
  values: InquiryFormValues,
): Promise<SubmitInquiryResult> {
  await new Promise((resolve) => setTimeout(resolve, DUMMY_DELAY_MS))

  // 서버 재검증을 흉내 낸다
  const parsed = inquirySchema.safeParse(values)
  if (!parsed.success) {
    const fieldErrors: InquiryFieldErrors = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof InquiryFormValues
      fieldErrors[field] ??= issue.message
    }
    return { ok: false, fieldErrors, message: "입력한 내용을 확인해주세요." }
  }

  if (parsed.data.email === DUMMY_FAIL_EMAIL) {
    return {
      ok: false,
      fieldErrors: { contact: "이 연락처로는 접수할 수 없습니다" },
      message: "문의를 보내지 못했습니다. 잠시 후 다시 시도해주세요.",
    }
  }

  return { ok: true }
}
