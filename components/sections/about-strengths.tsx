import { PackageCheck, Scissors, Shapes } from "lucide-react"
import { SectionHeading } from "@/components/common/section-heading"
import { getSiteContent } from "@/lib/data"
import { cn } from "@/lib/utils"

const STRENGTHS = [
  { key: "check", icon: Scissors, className: "bg-atelier-wave" },
  { key: "together", icon: PackageCheck, className: "bg-atelier-mint" },
  { key: "purpose", icon: Shapes, className: "bg-atelier-sky" },
] as const

// 회사소개: 강점 3가지
export async function AboutStrengthsSection() {
  const content = await getSiteContent("about")

  return (
    <section aria-labelledby="about-strength">
      <SectionHeading
        id="about-strength"
        title={content["about.strength.title"] ?? ""}
      />
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {STRENGTHS.map(({ key, icon: Icon, className }) => (
          <li
            key={key}
            className={cn("rounded-[2rem] p-6 break-keep", className)}
          >
            <Icon
              className="size-8 text-atelier-ink"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <h3 className="mt-4 text-lg text-atelier-ink">
              {content[`about.strength.${key}.title`] ?? ""}
            </h3>
            <p className="mt-2 text-sm text-atelier-ink">
              {content[`about.strength.${key}.body`] ?? ""}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
