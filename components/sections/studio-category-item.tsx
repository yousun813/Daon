import type { ComponentType, SVGProps } from "react"
import {
  BearIcon,
  FlagIcon,
  RabbitIcon,
  StarIcon,
} from "@/components/illustrations/category-icons"
import type { STUDIO_CATEGORIES } from "@/lib/constants"

type CategoryKey = (typeof STUDIO_CATEGORIES)[number]["key"]

const ICONS: Record<CategoryKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  bear: BearIcon,
  rabbit: RabbitIcon,
  star: StarIcon,
  flag: FlagIcon,
}

interface StudioCategoryItemProps {
  iconKey: CategoryKey
  label: string
}

export function StudioCategoryItem({ iconKey, label }: StudioCategoryItemProps) {
  const Icon = ICONS[iconKey]

  return (
    <li className="flex flex-col items-center gap-3 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-atelier-circle md:size-24">
        <Icon className="size-10 md:size-12" />
      </span>
      <span className="text-sm font-medium text-atelier-ink">{label}</span>
    </li>
  )
}
