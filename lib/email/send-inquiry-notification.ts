import "server-only"

import { Resend } from "resend"
import {
  buildInquiryEmail,
  type InquiryNotificationInput,
} from "@/lib/email/inquiry-template"

export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; error: string }

const DEFAULT_TO_EMAIL = "tampler48@gmail.com"
// 도메인 인증 전에 쓰는 Resend 테스트 발신 주소
const DEFAULT_FROM_EMAIL = "토이가든 <onboarding@resend.dev>"
const SEND_TIMEOUT_MS = 10_000

// 발송 결과를 DB에 남길 수 있도록 throw하지 않고 실패 사유를 반환한다
export async function sendInquiryNotification(
  input: InquiryNotificationInput,
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY가 없습니다" }

  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    const { subject, text } = buildInquiryEmail(input)
    const request = new Resend(apiKey).emails.send(
      {
        // 빈 문자열로 둔 환경변수도 기본값을 쓰도록 ||를 사용한다
        from: process.env.INQUIRY_FROM_EMAIL || DEFAULT_FROM_EMAIL,
        to: process.env.INQUIRY_TO_EMAIL || DEFAULT_TO_EMAIL,
        replyTo: input.email ?? undefined,
        subject,
        text,
      },
      // 같은 문의를 다시 보내도 중복 발송되지 않는다
      { idempotencyKey: `inquiry/${input.inquiryId}` },
    )
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error("이메일 발송 시간이 초과되었습니다")),
        SEND_TIMEOUT_MS,
      )
    })

    const { data, error } = await Promise.race([request, timeout])
    if (error) return { ok: false, error: `${error.name}: ${error.message}` }
    return { ok: true, id: data.id }
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : String(error),
    }
  } finally {
    clearTimeout(timer)
  }
}
