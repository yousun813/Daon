import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface ReferenceWork {
  id: string
  title: string
  categoryId: string
  categoryName: string
}

interface ReferenceWorkNoticeProps {
  work: ReferenceWork
  label: string
  removeLabel: string
  onRemove: () => void
}

// 작품 상세에서 넘어온 참고 작품 표시
export function ReferenceWorkNotice({
  work,
  label,
  removeLabel,
  onRemove,
}: ReferenceWorkNoticeProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-atelier-mint px-4 py-3">
      <p className="min-w-0 text-sm break-keep text-atelier-ink">
        <span className="font-bold">{label}</span>
        <span className="block">
          {work.title} ({work.categoryName})
        </span>
      </p>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={removeLabel}
        onClick={onRemove}
      >
        <X aria-hidden="true" />
      </Button>
    </div>
  )
}
