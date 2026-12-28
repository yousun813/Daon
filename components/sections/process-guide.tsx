import { SectionHeading } from "@/components/common/section-heading"
import { getSiteContent } from "@/lib/data"
import type { CustomerType } from "@/lib/enums"
import { cn } from "@/lib/utils"

const GUIDES: { type: CustomerType; className: string }[] = [
  { type: "personal", className: "bg-atelier-wave" },
  { type: "business", className: "bg-atelier-sky" },
]

const FIELDS = ["quantity", "period", "revision"] as const

// 제작과정: 개인/기업 주문 조건 안내
export async function ProcessGuideSection() {
  const content = await getSiteContent("process")

  return (
    <section aria-labelledby="process-guide">
      <SectionHeading
        id="process-guide"
        title={content["process.guide.title"] ?? ""}
      />
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {GUIDES.map(({ type, className }) => (
          <li
            key={type}
            className={cn("rounded-[2rem] p-6 break-keep md:p-8", className)}
          >
            <h3 className="text-lg font-bold text-atelier-ink">
              {content[`process.guide.${type}.title`] ?? ""}
            </h3>
            <dl className="mt-4 space-y-2 text-sm text-atelier-ink">
              {FIELDS.map((field) => (
                <div key={field} className="flex justify-between gap-4">
                  <dt>{content[`process.guide.${field}Label`] ?? ""}</dt>
                  <dd className="text-right font-bold">
                    {content[`process.guide.${type}.${field}`] ?? ""}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}
