import "server-only"

import { z } from "zod"
import { sendInquiryNotification } from "@/lib/email/send-inquiry-notification"
import { getClientIpHash } from "@/lib/inquiry/ip-hash"
import type {
  InquiryFieldErrors,
  SubmitInquiryResult,
} from "@/lib/inquiry/types"
import { createAdminClient } from "@/lib/supabase/admin"
import {
  inquirySchema,
  type InquiryFormValues,
  type InquirySubmission,
} from "@/lib/validators"

const RATE_LIMIT_COUNT = 3
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
// PostgreSQL unique_violation
const DUPLICATE = "23505"

const uuidSchema = z.string().uuid()

const FAILED: SubmitInquiryResult = {
  ok: false,
  message: "문의를 보내지 못했습니다. 잠시 후 다시 시도해주세요.",
}

type AdminClient = ReturnType<typeof createAdminClient>

// 입력값(개인정보)이 로그에 남지 않도록 오류 코드와 메시지만 기록한다
function logError(step: string, error: unknown) {
  const { code, message } = (error ?? {}) as { code?: string; message?: string }
  console.error(`[inquiry] ${step} 실패`, code ?? "", message ?? "")
}

function toFieldErrors(error: z.ZodError): InquiryFieldErrors {
  const fieldErrors: InquiryFieldErrors = {}
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof InquiryFormValues
    fieldErrors[field] ??= issue.message
  }
  return fieldErrors
}

// 제작 분야와 참고 작품은 클라이언트 값을 믿지 않고 공개 항목인지 다시 조회한다
async function findReferences(
  client: AdminClient,
  data: InquirySubmission,
) {
  const categoryId = uuidSchema.safeParse(data.categoryId)
  const workId = uuidSchema.safeParse(data.workId)

  const [category, work] = await Promise.all([
    categoryId.success
      ? client
          .from("category")
          .select("id, name")
          .eq("id", categoryId.data)
          .eq("is_published", true)
          .maybeSingle()
      : null,
    workId.success
      ? client
          .from("work")
          .select("id, title, category!inner(is_published)")
          .eq("id", workId.data)
          .eq("is_published", true)
          .eq("category.is_published", true)
          .maybeSingle()
      : null,
  ])
  if (category?.error) throw category.error
  if (work?.error) throw work.error

  return { category: category?.data ?? null, work: work?.data ?? null }
}

async function recordEmailResult(
  client: AdminClient,
  inquiryId: string,
  data: InquirySubmission,
  names: { categoryName: string | null; workTitleSnapshot: string | null },
) {
  const result = await sendInquiryNotification({ ...data, ...names, inquiryId })
  if (!result.ok) logError("알림 메일 발송", { message: result.error })

  const { error } = await client
    .from("inquiry")
    .update(
      result.ok
        ? { email_status: "sent" }
        : { email_status: "failed", email_error: result.error },
    )
    .eq("id", inquiryId)
  if (error) logError("메일 상태 기록", error)
}

// 저장까지 성공하면 메일 발송에 실패해도 ok를 반환한다
export async function saveInquiry(
  values: unknown,
): Promise<SubmitInquiryResult> {
  const parsed = inquirySchema.safeParse(values)
  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: toFieldErrors(parsed.error),
      message: "입력한 내용을 확인해주세요.",
    }
  }
  const data = parsed.data

  // 스팸으로 판단해도 알리지 않고 성공처럼 응답한다
  if (data.website) return { ok: true }

  const clientToken = uuidSchema.safeParse(data.clientToken)
  if (!clientToken.success) return FAILED

  try {
    const client = createAdminClient()

    // 이미 접수된 요청의 재전송은 횟수 제한보다 먼저 성공 처리한다
    const existing = await client
      .from("inquiry")
      .select("id")
      .eq("client_token", clientToken.data)
      .maybeSingle()
    if (existing.error) throw existing.error
    if (existing.data) return { ok: true }

    const ipHash = await getClientIpHash()
    const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString()
    const recent = await client
      .from("inquiry")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since)
    if (recent.error) throw recent.error
    if ((recent.count ?? 0) >= RATE_LIMIT_COUNT) {
      return {
        ok: false,
        message: "문의가 짧은 시간에 많이 접수되었습니다. 10분 뒤에 다시 시도해주세요.",
      }
    }

    const { category, work } = await findReferences(client, data)
    const inserted = await client
      .from("inquiry")
      .insert({
        customer_type: data.customerType,
        name: data.name,
        phone: data.phone,
        email: data.email,
        company_name: data.companyName,
        department: data.department,
        purpose: data.purpose,
        category_id: category?.id ?? null,
        desired_size: data.desiredSize,
        quantity: data.quantity,
        budget: data.budget,
        inquiry_type: data.inquiryType,
        message: data.message,
        desired_date: data.desiredDate,
        work_id: work?.id ?? null,
        work_title_snapshot: work?.title ?? null,
        privacy_consent_at: new Date().toISOString(),
        ip_hash: ipHash,
        client_token: clientToken.data,
        email_status: "pending",
      })
      .select("id")
      .single()
    if (inserted.error) {
      // 동시에 들어온 같은 요청은 먼저 저장된 쪽이 처리한다
      if (inserted.error.code === DUPLICATE) return { ok: true }
      throw inserted.error
    }

    await recordEmailResult(client, inserted.data.id, data, {
      categoryName: category?.name ?? null,
      workTitleSnapshot: work?.title ?? null,
    })
    return { ok: true }
  } catch (error) {
    logError("접수", error)
    return FAILED
  }
}
