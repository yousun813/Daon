// DB 행(snake_case)을 도메인 타입(camelCase)으로 바꾼다
import { AUDIENCES, type Audience } from "@/lib/enums"
import type { Category, Faq, ProcessStep, Work } from "@/types"
import type { Tables } from "@/types/database"

interface TimestampRow {
  id: string
  created_at: string
  updated_at: string
}

function toBase(row: TimestampRow) {
  return { id: row.id, createdAt: row.created_at, updatedAt: row.updated_at }
}

// DB의 check 제약과 같은 값인지 확인해 타입을 좁힌다
function toAudience(value: string): Audience {
  const audience = AUDIENCES.find((item) => item === value)
  if (!audience) throw new Error(`알 수 없는 audience 값입니다: ${value}`)
  return audience
}

export function toCategory(row: Tables<"category">): Category {
  return {
    ...toBase(row),
    slug: row.slug,
    name: row.name,
    description: row.description,
    size: row.size,
    material: row.material,
    minQuantity: row.min_quantity,
    imageUrl: row.image_url,
    isPublished: row.is_published,
    sortOrder: row.sort_order,
  }
}

export function toWork(row: Tables<"work">): Work {
  return {
    ...toBase(row),
    slug: row.slug,
    categoryId: row.category_id,
    title: row.title,
    description: row.description,
    images: row.images,
    material: row.material,
    size: row.size,
    productionPeriod: row.production_period,
    audience: toAudience(row.audience),
    isFeatured: row.is_featured,
    isPublished: row.is_published,
    sortOrder: row.sort_order,
  }
}

export function toProcessStep(row: Tables<"process_step">): ProcessStep {
  return {
    ...toBase(row),
    sortOrder: row.sort_order,
    title: row.title,
    description: row.description,
    preparation: row.preparation,
    duration: row.duration,
  }
}

export function toFaq(row: Tables<"faq">): Faq {
  return {
    ...toBase(row),
    sortOrder: row.sort_order,
    question: row.question,
    answer: row.answer,
  }
}
