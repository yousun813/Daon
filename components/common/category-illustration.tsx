import {
  BearIcon,
  FlagIcon,
  HeartIcon,
  RabbitIcon,
  SparkleIcon,
  StarIcon,
} from "@/components/illustrations/category-icons"
import { cn } from "@/lib/utils"

const ICONS: Record<string, typeof BearIcon> = {
  bear: BearIcon,
  rabbit: RabbitIcon,
  star: StarIcon,
  flag: FlagIcon,
  plush: HeartIcon,
  special: SparkleIcon,
}

interface CategoryIllustrationProps {
  slug: string
  className?: string
}

// 사진이 없는 카테고리·작품에 쓰는 대체 일러스트 (알 수 없는 slug는 곰)
export function CategoryIllustration({
  slug,
  className,
}: CategoryIllustrationProps) {
  const Icon = ICONS[slug] ?? BearIcon
  return <Icon className={cn("size-20 md:size-24", className)} />
}
