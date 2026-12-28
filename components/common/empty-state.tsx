import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface EmptyStateProps {
  title: string
  description?: string
  // 이동 버튼 등 다음 행동
  children?: ReactNode
  className?: string
}

// 보여줄 항목이 없을 때의 안내
export function EmptyState({
  title,
  description,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 rounded-[2rem] bg-atelier-panel px-6 py-12 text-center break-keep",
        className
      )}
    >
      <p className="text-lg text-atelier-ink">{title}</p>
      {description && (
        <p className="text-sm text-atelier-soft">{description}</p>
      )}
      {children}
    </div>
  )
}
