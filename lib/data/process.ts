import { MOCK_FAQS, MOCK_PROCESS_STEPS } from "@/lib/mock/process"
import type { Faq, ProcessStep } from "@/types"

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return [...MOCK_PROCESS_STEPS].sort((a, b) => a.sortOrder - b.sortOrder)
}

export async function getFaqs(): Promise<Faq[]> {
  return [...MOCK_FAQS].sort((a, b) => a.sortOrder - b.sortOrder)
}
