import { cn } from "@/lib/utils"

interface PageHeaderProps {
  title: string
  description?: string
  className?: string
}

// 페이지 상단의 제목(h1)과 설명
export function PageHeader({ title, description, className }: PageHeaderProps) {
  return (
    <header className={cn("space-y-3", className)}>
      <h1 className="font-display text-3xl font-bold break-keep text-atelier-ink md:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="text-sm break-keep text-atelier-soft md:text-base">
          {description}
        </p>
      )}
    </header>
  )
}
