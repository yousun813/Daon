import type { Metadata } from "next"
import { PageHeader } from "@/components/common/page-header"
import { getSiteContent } from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "개인정보처리방침",
  description: "토이가든의 개인정보 수집과 이용에 관한 안내입니다.",
  path: "/privacy",
})

export default async function PrivacyPage() {
  const content = await getSiteContent("privacy")
  const email = content["privacy.contact"] ?? ""

  const sections = [
    {
      id: "items",
      title: content["privacy.items.title"] ?? "",
      body: content["privacy.items"] ?? "",
      note: content["privacy.items.note"],
    },
    {
      id: "purpose",
      title: content["privacy.purpose.title"] ?? "",
      body: content["privacy.purpose"] ?? "",
    },
    {
      id: "transfer",
      title: content["privacy.transfer.title"] ?? "",
      body: content["privacy.transfer"] ?? "",
    },
    {
      id: "retention",
      title: content["privacy.retention.title"] ?? "",
      body: content["privacy.retention"] ?? "",
    },
    {
      id: "destruction",
      title: content["privacy.destruction.title"] ?? "",
      body: content["privacy.destruction"] ?? "",
    },
  ]

  return (
    <div className="flex-1 bg-atelier-paper px-6 py-12 md:py-16">
      <article className="mx-auto w-full max-w-2xl break-keep">
        <PageHeader
          title={content["privacy.title"] ?? ""}
          description={content["privacy.description"]}
        />
        <p className="mt-6 rounded-2xl bg-atelier-butter px-4 py-3 text-sm text-atelier-ink">
          {content["privacy.notice"] ?? ""}
        </p>

        <div className="mt-10 space-y-10 leading-relaxed text-atelier-ink">
          {sections.map(({ id, title, body, note }) => (
            <section key={id} aria-labelledby={`privacy-${id}`}>
              <h2 id={`privacy-${id}`} className="text-xl">
                {title}
              </h2>
              <p className="mt-3 whitespace-pre-line">{body}</p>
              {note && <p className="mt-2 text-sm text-atelier-soft">{note}</p>}
            </section>
          ))}

          <section aria-labelledby="privacy-contact">
            <h2 id="privacy-contact" className="text-xl">
              {content["privacy.contact.title"] ?? ""}
            </h2>
            <p className="mt-3">
              {content["privacy.contact.description"] ?? ""}
            </p>
            <p className="mt-2">
              <a
                href={`mailto:${email}`}
                className="rounded-xs break-all underline underline-offset-4 outline-hidden hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring"
              >
                {email}
              </a>
            </p>
          </section>
        </div>
      </article>
    </div>
  )
}
