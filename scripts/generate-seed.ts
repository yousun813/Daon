// lib/mock의 더미 데이터를 supabase/seed.sql로 변환한다. 실행: npm run db:seed:generate
import { createHash } from "node:crypto"
import { writeFileSync } from "node:fs"
import { MOCK_CATEGORIES } from "@/lib/mock/categories"
import { MOCK_FAQS, MOCK_PROCESS_STEPS } from "@/lib/mock/process"
import { MOCK_SITE_CONTENTS } from "@/lib/mock/site-content"
import { MOCK_WORKS } from "@/lib/mock/works"

type SqlValue = string | number | boolean | string[] | null

// 더미 id 문자열에서 항상 같은 UUID를 만든다 (다시 실행해도 같은 행을 가리킨다)
function toUuid(mockId: string): string {
  const hex = createHash("sha1").update(`toygarden:${mockId}`).digest("hex")
  const variant = ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16)
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-${variant}${hex.slice(17, 20)}-${hex.slice(20, 32)}`
}

// 줄바꿈은 E'' 문자열의 \n으로 써서 파일의 줄 끝 설정(CRLF)에 영향받지 않게 한다
function quote(text: string): string {
  const escaped = text.replace(/'/g, "''")
  if (!/[\n\\]/.test(escaped)) return `'${escaped}'`
  return `E'${escaped.replace(/\\/g, "\\\\").replace(/\n/g, "\\n")}'`
}

function toSql(value: SqlValue): string {
  if (value === null) return "null"
  if (typeof value === "string") return quote(value)
  if (Array.isArray(value)) {
    return value.length === 0 ? "'{}'" : `array[${value.map(quote).join(", ")}]`
  }
  return String(value)
}

// 이미 있는 행은 건너뛰어 대시보드에서 고친 값을 덮어쓰지 않는다
function insert(table: string, rows: Record<string, SqlValue>[]): string {
  const columns = Object.keys(rows[0])
  const values = rows
    .map((row) => `  (${columns.map((column) => toSql(row[column])).join(", ")})`)
    .join(",\n")
  return `insert into public.${table} (${columns.join(", ")}) values\n${values}\non conflict do nothing;\n`
}

const statements = [
  insert(
    "site_content",
    MOCK_SITE_CONTENTS.map((content) => ({
      id: toUuid(content.id),
      key: content.key,
      page: content.page,
      value: content.value,
    })),
  ),
  insert(
    "category",
    MOCK_CATEGORIES.map((category) => ({
      id: toUuid(category.id),
      slug: category.slug,
      name: category.name,
      description: category.description,
      size: category.size,
      material: category.material,
      min_quantity: category.minQuantity,
      image_url: category.imageUrl,
      is_published: category.isPublished,
      sort_order: category.sortOrder,
    })),
  ),
  insert(
    "work",
    MOCK_WORKS.map((work) => ({
      id: toUuid(work.id),
      slug: work.slug,
      category_id: toUuid(work.categoryId),
      title: work.title,
      description: work.description,
      images: work.images,
      material: work.material,
      size: work.size,
      production_period: work.productionPeriod,
      audience: work.audience,
      is_featured: work.isFeatured,
      is_published: work.isPublished,
      sort_order: work.sortOrder,
    })),
  ),
  insert(
    "process_step",
    MOCK_PROCESS_STEPS.map((step) => ({
      id: toUuid(step.id),
      sort_order: step.sortOrder,
      title: step.title,
      description: step.description,
      preparation: step.preparation,
      duration: step.duration,
    })),
  ),
  insert(
    "faq",
    MOCK_FAQS.map((faq) => ({
      id: toUuid(faq.id),
      sort_order: faq.sortOrder,
      question: faq.question,
      answer: faq.answer,
    })),
  ),
]

const header =
  "-- scripts/generate-seed.ts가 생성한 파일입니다. 직접 고치지 마세요.\n"
writeFileSync("supabase/seed.sql", `${header}\n${statements.join("\n")}`, "utf8")
console.log("supabase/seed.sql 생성 완료")
