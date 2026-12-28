import "server-only"

import { createHmac } from "node:crypto"
import { headers } from "next/headers"

// 스팸 횟수 제한용. IP 원문은 저장하거나 반환하지 않고 솔트 해시만 돌려준다
export async function getClientIpHash(): Promise<string> {
  const salt = process.env.IP_HASH_SALT
  if (!salt) throw new Error("IP_HASH_SALT가 없습니다")

  const requestHeaders = await headers()
  // Vercel은 x-forwarded-for를 실제 접속 IP로 덮어쓴다
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"

  return createHmac("sha256", salt).update(ip).digest("hex")
}
