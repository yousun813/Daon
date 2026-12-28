import { toFaq, toProcessStep } from "@/lib/data/mappers"
import { createPublicClient } from "@/lib/supabase/public"
import type { Faq, ProcessStep } from "@/types"

export async function getProcessSteps(): Promise<ProcessStep[]> {
  const { data, error } = await createPublicClient({
    tags: ["process"],
    revalidate: 3600,
  })
    .from("process_step")
    .select("*")
    .order("sort_order")
  if (error) {
    throw new Error("제작과정을 읽지 못했습니다", { cause: error })
  }

  return data.map(toProcessStep)
}

export async function getFaqs(): Promise<Faq[]> {
  const { data, error } = await createPublicClient({
    tags: ["faq"],
    revalidate: 3600,
  })
    .from("faq")
    .select("*")
    .order("sort_order")
  if (error) {
    throw new Error("FAQ를 읽지 못했습니다", { cause: error })
  }

  return data.map(toFaq)
}
