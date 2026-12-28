// 클라이언트와 서버(Task 012)가 함께 쓰는 순수 스키마. 브라우저 전용 API를 사용하지 않는다.
import { z } from "zod"
import { INQUIRY_TYPES, PURPOSES } from "@/lib/enums"

export const emailSchema = z.string().email("올바른 이메일을 입력해주세요")

export const phoneSchema = z
  .string()
  .regex(/^010-\d{4}-\d{4}$/, "올바른 전화번호 형식입니다 (010-0000-0000)")

// 오늘 날짜(YYYY-MM-DD). 서버와 브라우저의 시간대가 달라도 같도록 한국 시간 기준
export function getTodayDate(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(
    new Date(),
  )
}

function requiredText(requiredMessage: string, max: number) {
  return z
    .string()
    .trim()
    .min(1, requiredMessage)
    .max(max, `${max}자 이내로 입력해주세요`)
}

// 선택 입력: 빈 문자열은 null로 바꾼다
function optionalText(max: number) {
  return z
    .string()
    .trim()
    .max(max, `${max}자 이내로 입력해주세요`)
    .transform((value) => value || null)
}

// "연락처 또는 이메일" 한 칸
const contactSchema = requiredText("연락처 또는 이메일을 입력해주세요", 100).refine(
  (value) =>
    value === "" ||
    phoneSchema.safeParse(value).success ||
    emailSchema.safeParse(value).success,
  "휴대전화(010-0000-0000) 또는 이메일 형식으로 입력해주세요",
)

const desiredDateSchema = z
  .string()
  .refine(
    (value) => value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value),
    "날짜 형식이 올바르지 않습니다",
  )
  .refine(
    (value) => value === "" || value >= getTodayDate(),
    "오늘 이후 날짜를 선택해주세요",
  )
  .transform((value) => value || null)

const commonShape = {
  name: requiredText("이름을 입력해주세요", 50),
  contact: contactSchema,
  categoryId: optionalText(100),
  quantity: optionalText(50),
  desiredSize: optionalText(50),
  desiredDate: desiredDateSchema,
  budget: optionalText(100),
  message: requiredText("원하는 인형을 설명해 주세요", 2000),
  privacyConsent: z
    .boolean()
    .refine((value) => value, "개인정보 수집·이용에 동의해주세요"),
  inquiryType: z.enum(INQUIRY_TYPES).default("custom_order"),
  workId: optionalText(100),
  // 스팸 확인용 숨김 필드. 판정은 서버에서 한다
  website: z.string(),
  // 중복 제출 방지 토큰 자리. 값 발급은 Task 012
  clientToken: z.string(),
}

export const inquirySchema = z
  .discriminatedUnion("customerType", [
    z.object({
      ...commonShape,
      customerType: z.literal("personal"),
      // 개인 문의에서는 유형 전환 전에 입력한 값이 남아 있어도 버린다
      companyName: z.string().optional(),
      department: z.string().optional(),
      purpose: z.string().optional(),
    }),
    z.object({
      ...commonShape,
      customerType: z.literal("business"),
      companyName: requiredText("회사/단체명을 입력해주세요", 100),
      department: optionalText(100),
      purpose: z
        .union([z.enum(PURPOSES), z.literal("")])
        .transform((value) => value || null),
    }),
  ])
  .transform((data) => {
    const { contact, privacyConsent, ...rest } = data
    const isPhone = phoneSchema.safeParse(contact).success
    const business =
      data.customerType === "business"
        ? {
            companyName: data.companyName,
            department: data.department,
            purpose: data.purpose,
          }
        : { companyName: null, department: null, purpose: null }

    return {
      ...rest,
      ...business,
      phone: isPhone ? contact : null,
      email: isPhone ? null : contact,
      privacyConsent,
    }
  })

// 폼 입력값(검증 전)
export type InquiryFormValues = z.input<typeof inquirySchema>
// 검증을 통과한 값
export type InquirySubmission = z.output<typeof inquirySchema>
