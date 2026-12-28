import type { Metadata } from "next"
import { InquiryForm } from "@/components/contact/inquiry-form"
import { InquiryGuide } from "@/components/contact/inquiry-guide"
import { getCategories, getSiteContent, getWorkBySlug } from "@/lib/data"
import { CUSTOMER_TYPES } from "@/lib/enums"
import { getTodayDate } from "@/lib/validators"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "제작 문의",
  description: "개인과 기업의 맞춤 인형 제작을 문의하세요.",
  path: "/contact",
})

interface ContactPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type, work: workSlug } = await searchParams
  // 잘못된 쿼리 값은 무시한다
  const customerType =
    CUSTOMER_TYPES.find((value) => value === type) ?? "personal"

  const [content, categories, work] = await Promise.all([
    getSiteContent("contact"),
    getCategories(),
    typeof workSlug === "string" ? getWorkBySlug(workSlug) : null,
  ])

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <header className="mx-2 rounded-[2rem] bg-atelier-sky px-6 py-12 text-center break-keep md:py-16">
        <h1 className="text-2xl text-atelier-ink sm:text-3xl md:text-4xl">
          {content["contact.title"]}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["contact.description"]}
        </p>
      </header>

      <div className="mx-auto mt-8 grid w-full max-w-5xl items-start gap-10 px-4 sm:px-6 md:mt-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <InquiryForm
          // 쿼리가 바뀌면 폼을 새 값으로 다시 만든다
          key={`${customerType}:${work?.id ?? ""}`}
          content={content}
          categories={categories.map(({ id, name }) => ({ id, name }))}
          defaultCustomerType={customerType}
          work={
            work && {
              id: work.id,
              title: work.title,
              categoryId: work.categoryId,
              categoryName: work.category.name,
            }
          }
          minDate={getTodayDate()}
        />
        <InquiryGuide />
      </div>
    </div>
  )
}
