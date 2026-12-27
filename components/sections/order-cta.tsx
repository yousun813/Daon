import Link from "next/link"
import { Button } from "@/components/ui/button"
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
    <article className={cn("rounded-[2rem] p-6 md:p-8", className)}>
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
export function OrderCtaSection() {
  return (
    <section id="custom" className="px-6 py-16 md:px-16 md:py-24">
      <div className="grid gap-4 md:grid-cols-2">
        <OrderCard
          className="bg-atelier-wave"
          title="개인 주문"
          description="선물, 반려 캐릭터, 나만의 인형"
          buttonLabel="개인 문의하기"
          href="/contact"
        />
        <OrderCard
          className="bg-atelier-sky"
          title="기업·브랜드 주문"
          description="캐릭터 인형, 전시 조형, 홍보용 제작"
          buttonLabel="기업 문의하기"
          href="/contact"
        />
      </div>
    </section>
  )
}
