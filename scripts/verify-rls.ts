// 접근 권한(GRANT·RLS)과 시드 일치 여부를 확인한다.
// 실행: npm run db:verify (.env.local의 프로젝트를 대상으로 한다)
import { createClient } from "@supabase/supabase-js"
import { MOCK_CATEGORIES } from "@/lib/mock/categories"
import { MOCK_FAQS, MOCK_PROCESS_STEPS } from "@/lib/mock/process"
import { MOCK_SITE_CONTENTS } from "@/lib/mock/site-content"
import { MOCK_WORKS } from "@/lib/mock/works"

function env(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`환경변수 ${name}가 없습니다`)
  return value
}

const url = env("NEXT_PUBLIC_SUPABASE_URL")
const options = { auth: { persistSession: false } }
const publicClient = createClient(url, env("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"), options)
const secretClient = createClient(url, env("SUPABASE_SECRET_KEY"), options)

// 권한 거부 오류 코드 (PostgreSQL insufficient_privilege)
const DENIED = "42501"

let failures = 0

function check(label: string, passed: boolean, detail?: unknown) {
  if (!passed) failures += 1
  console.log(`${passed ? "통과" : "실패"} ${label}`)
  if (!passed && detail !== undefined) console.log(detail)
}

// 순서와 무관하게 두 행 목록이 같은지 비교한다
function sameRows(actual: unknown[] | null, expected: unknown[]): boolean {
  const normalize = (rows: unknown[]) => rows.map((row) => JSON.stringify(row)).sort()
  return JSON.stringify(normalize(actual ?? [])) === JSON.stringify(normalize(expected))
}

async function verifyPublicAccess() {
  const inquirySelect = await publicClient.from("inquiry").select("id")
  check("공개 키: inquiry 조회 거부", inquirySelect.error?.code === DENIED, inquirySelect)

  const inquiryInsert = await publicClient.from("inquiry").insert({
    customer_type: "personal",
    name: "권한 확인",
    email: "verify@example.com",
    inquiry_type: "etc",
    message: "권한 확인",
    privacy_consent_at: new Date().toISOString(),
    client_token: crypto.randomUUID(),
  })
  check("공개 키: inquiry 등록 거부", inquiryInsert.error?.code === DENIED, inquiryInsert)

  const contentUpdate = await publicClient
    .from("site_content")
    .update({ value: "변경 시도" })
    .eq("key", "home.hero.title")
  check("공개 키: 문구 수정 거부", contentUpdate.error?.code === DENIED, contentUpdate)

  const works = await publicClient.from("work").select("slug")
  const publicSlugs = MOCK_WORKS.filter((work) => work.isPublished).map((work) => ({ slug: work.slug }))
  check("공개 키: 공개 작품만 조회", sameRows(works.data, publicSlugs), works.error ?? works.data)
}

async function verifySeed() {
  const contents = await secretClient.from("site_content").select("key, page, value")
  check(
    "시드: site_content 일치",
    sameRows(contents.data, MOCK_SITE_CONTENTS.map(({ key, page, value }) => ({ key, page, value }))),
    contents.error,
  )

  const categories = await secretClient
    .from("category")
    .select("slug, name, description, size, material, min_quantity, image_url, is_published, sort_order")
  check(
    "시드: category 일치",
    sameRows(
      categories.data,
      MOCK_CATEGORIES.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description,
        size: c.size,
        material: c.material,
        min_quantity: c.minQuantity,
        image_url: c.imageUrl,
        is_published: c.isPublished,
        sort_order: c.sortOrder,
      })),
    ),
    categories.error,
  )

  const works = await secretClient
    .from("work")
    .select(
      "slug, title, description, images, material, size, production_period, audience, is_featured, is_published, sort_order, category(slug)",
    )
  check(
    "시드: work 일치",
    sameRows(
      works.data,
      MOCK_WORKS.map((w) => ({
        slug: w.slug,
        title: w.title,
        description: w.description,
        images: w.images,
        material: w.material,
        size: w.size,
        production_period: w.productionPeriod,
        audience: w.audience,
        is_featured: w.isFeatured,
        is_published: w.isPublished,
        sort_order: w.sortOrder,
        category: { slug: MOCK_CATEGORIES.find((c) => c.id === w.categoryId)?.slug },
      })),
    ),
    works.error,
  )

  const steps = await secretClient
    .from("process_step")
    .select("sort_order, title, description, preparation, duration")
  check(
    "시드: process_step 일치",
    sameRows(
      steps.data,
      MOCK_PROCESS_STEPS.map((s) => ({
        sort_order: s.sortOrder,
        title: s.title,
        description: s.description,
        preparation: s.preparation,
        duration: s.duration,
      })),
    ),
    steps.error,
  )

  const faqs = await secretClient.from("faq").select("sort_order, question, answer")
  check(
    "시드: faq 일치",
    sameRows(
      faqs.data,
      MOCK_FAQS.map((f) => ({ sort_order: f.sortOrder, question: f.question, answer: f.answer })),
    ),
    faqs.error,
  )
}

async function main() {
  console.log(`대상: ${url}`)
  await verifyPublicAccess()
  await verifySeed()
  console.log(failures === 0 ? "모두 통과" : `${failures}건 실패`)
  process.exitCode = failures === 0 ? 0 : 1
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
