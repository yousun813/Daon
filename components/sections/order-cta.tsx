import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getSiteContent } from "@/lib/data"
import { cn } from "@/lib/utils"

interface OrderCardProps {
  title: string
  description: string
  buttonLabel: string
  href: string
  className?: string
}

function OrderCard({
  title,
  description,
  buttonLabel,
  href,
  className,
}: OrderCardProps) {
  return (
    <article className={cn("rounded-[2rem] p-6 break-keep md:p-8", className)}>
      <h3 className="text-lg font-bold text-atelier-ink">{title}</h3>
      <p className="mt-3 text-xs text-atelier-ink md:text-sm">{description}</p>
      <Button
        asChild
        className="mt-4 h-9 rounded-full bg-atelier-accent px-5 text-xs text-atelier-accent-fg hover:bg-atelier-accent/90"
      >
        <Link href={href}>{buttonLabel}</Link>
      </Button>
    </article>
  )
}

// 개인 / 기업 주문 안내 섹션
export async function OrderCtaSection() {
  const content = await getSiteContent("home")

  return (
    <section id="custom" className="px-6 py-16 md:px-16 md:py-24">
      <div className="grid gap-4 md:grid-cols-2">
        <OrderCard
          className="bg-atelier-wave"
          title={content["home.order.personal.title"] ?? ""}
          description={content["home.order.personal.description"] ?? ""}
          buttonLabel={content["home.order.personal.button"] ?? ""}
          href="/contact?type=personal"
        />
        <OrderCard
          className="bg-atelier-sky"
          title={content["home.order.business.title"] ?? ""}
          description={content["home.order.business.description"] ?? ""}
          buttonLabel={content["home.order.business.button"] ?? ""}
          href="/contact?type=business"
        />
      </div>
    </section>
  )
}
