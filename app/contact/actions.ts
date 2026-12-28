"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { saveInquiry } from "@/lib/inquiry/save-inquiry"
import {
  INQUIRY_COOKIE_NAME,
  type SubmitInquiryResult,
} from "@/lib/inquiry/types"

// 성공하면 완료 페이지로 리디렉션하므로 실패 결과만 반환된다
export async function submitInquiry(
  values: unknown,
): Promise<SubmitInquiryResult> {
  const result = await saveInquiry(values)
  if (!result.ok) return result

  const cookieStore = await cookies()
  cookieStore.set(INQUIRY_COOKIE_NAME, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/contact",
    maxAge: 5 * 60,
  })
  redirect("/contact/complete")
}
