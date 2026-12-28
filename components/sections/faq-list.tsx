import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { getFaqs } from "@/lib/data"

// 자주 묻는 질문 아코디언 목록
export async function FaqListSection() {
  const faqs = await getFaqs()

  return (
    <Accordion
      type="single"
      collapsible
      className="rounded-[2rem] border border-atelier-ink/10 bg-atelier-panel px-5 py-2 md:px-8"
    >
      {faqs.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id}
          className="not-last:border-atelier-ink/10"
        >
          <AccordionTrigger className="gap-3 py-4 break-keep text-atelier-ink md:text-base **:data-[slot=accordion-trigger-icon]:text-atelier-soft">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-4 break-keep text-atelier-ink">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
