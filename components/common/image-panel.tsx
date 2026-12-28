import type { ReactNode } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ImagePanelProps {
  label: string
  // 실제 사진 경로. 없으면 children(SVG 일러스트)을 표시한다
  src?: string | null
  // next/image의 sizes. 패널이 놓이는 그리드 폭에 맞춰 지정한다
  sizes?: string
  children?: ReactNode
  className?: string
}

// 사진이 들어갈 흰색 패널 (사진이 없으면 임시 일러스트로 채움)
export function ImagePanel({
  label,
  src,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  children,
  className,
}: ImagePanelProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-3xl bg-atelier-panel",
        className
      )}
    >
      {src ? (
        // 대체 텍스트는 바깥의 aria-label이 담당한다
        <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
      ) : (
        children
      )}
    </div>
  )
}
