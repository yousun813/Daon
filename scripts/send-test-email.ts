// 문의 알림 메일 발송을 확인한다. 실제 메일이 2통 발송된다.
// 실행: npm run email:test (.env.local 사용)
// server-only 모듈을 불러오려면 --conditions=react-server가 필요하다.
import { randomUUID } from "node:crypto"
import type { InquiryNotificationInput } from "@/lib/email/inquiry-template"
import {
  sendInquiryNotification,
  type SendEmailResult,
} from "@/lib/email/send-inquiry-notification"

let failures = 0

function check(label: string, expected: boolean, result: SendEmailResult) {
  const passed = result.ok === expected
  if (!passed) failures += 1
  const detail = result.ok ? `id=${result.id}` : result.error
  console.log(`${passed ? "통과" : "실패"} ${label} (${detail})`)
}

function sample(
  overrides: Partial<InquiryNotificationInput> = {},
): InquiryNotificationInput {
  return {
    inquiryId: randomUUID(),
    customerType: "personal",
    name: "발송 시험",
    phone: "010-0000-0000",
    email: null,
    companyName: null,
    department: null,
    purpose: null,
    inquiryType: "custom_order",
    message: "발송 시험용 문의입니다.\n<b>태그는 글자 그대로 보여야 합니다.</b>",
    desiredDate: null,
    desiredSize: "30cm",
    quantity: "1개",
    budget: null,
    categoryName: null,
    workTitleSnapshot: null,
    ...overrides,
  }
}

async function main() {
  check("개인 문의 발송", true, await sendInquiryNotification(sample()))
  check(
    "기업 문의 발송",
    true,
    await sendInquiryNotification(
      sample({
        customerType: "business",
        phone: null,
        email: "delivered@resend.dev",
        companyName: "시험 회사",
        department: "마케팅팀",
        purpose: "promo",
        inquiryType: "quote",
        desiredDate: "2027-03-01",
        budget: "300만원",
        categoryName: "봉제인형",
        workTitleSnapshot: "시험 작품",
      }),
    ),
  )

  const { RESEND_API_KEY, INQUIRY_TO_EMAIL } = process.env

  process.env.INQUIRY_TO_EMAIL = "not-an-email"
  check("잘못된 수신 주소 거부", false, await sendInquiryNotification(sample()))
  process.env.INQUIRY_TO_EMAIL = INQUIRY_TO_EMAIL

  process.env.RESEND_API_KEY = "re_invalid"
  check("잘못된 API 키 거부", false, await sendInquiryNotification(sample()))

  delete process.env.RESEND_API_KEY
  check("API 키 없음", false, await sendInquiryNotification(sample()))
  process.env.RESEND_API_KEY = RESEND_API_KEY

  if (failures > 0) {
    console.error(`${failures}건 실패`)
    process.exit(1)
  }
}

main()
