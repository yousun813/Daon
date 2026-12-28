import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  title: string
  description?: string
  id?: string
  className?: string
}

// 페이지 안 섹션의 제목(h2)과 설명
export function SectionHeading({
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h2
        id={id}
        className="text-2xl break-keep text-atelier-ink md:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="text-sm break-keep text-atelier-soft">{description}</p>
      )}
    </div>
  )
}
