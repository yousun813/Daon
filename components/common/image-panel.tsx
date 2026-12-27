import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ImagePanelProps {
  label: string
  children?: ReactNode
  className?: string
}

// 사진이 들어갈 흰색 패널 (현재는 임시 일러스트로 채움, 나중에 <Image>로 교체)
export function ImagePanel({ label, children, className }: ImagePanelProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-3xl bg-atelier-panel",
        className
      )}
    >
      {children}
    </div>
  )
}
