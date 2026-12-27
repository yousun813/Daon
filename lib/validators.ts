import { z } from "zod"

export const emailSchema = z.string().email("올바른 이메일을 입력해주세요")

export const phoneSchema = z
  .string()
  .regex(/^010-\d{4}-\d{4}$/, "올바른 전화번호 형식입니다 (010-0000-0000)")
