import { Badge } from "@/components/ui/badge"
import { AUDIENCE_LABELS, type Audience } from "@/lib/enums"
import { cn } from "@/lib/utils"

interface AudienceBadgeProps {
  audience: Audience
  className?: string
}

// 작품의 주문 대상(개인/기업/개인·기업) 표시
export function AudienceBadge({ audience, className }: AudienceBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-atelier-ink/20 bg-atelier-panel text-atelier-ink",
        className
      )}
    >
      {AUDIENCE_LABELS[audience]}
    </Badge>
  )
}
