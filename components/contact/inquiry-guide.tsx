import { getSiteContent } from "@/lib/data"

// 문의 이후 진행 안내 카드
export async function InquiryGuide() {
  const [content, footer] = await Promise.all([
    getSiteContent("contact"),
    getSiteContent("footer"),
  ])
  const email = footer["footer.contact.email"] ?? ""
  const instagram = footer["footer.contact.instagram"] ?? ""
  const instagramLabel = content["contact.guide.instagramLabel"] ?? ""

  const steps = [
    content["contact.guide.step1"],
    content["contact.guide.step2"],
    content["contact.guide.step3"],
  ]

  return (
    <aside
      aria-labelledby="inquiry-guide"
      className="space-y-4 rounded-3xl bg-atelier-butter p-6 text-sm break-keep text-atelier-ink"
    >
      <h2 id="inquiry-guide" className="font-display text-2xl">
        {content["contact.guide.title"]}
      </h2>
      <ol className="space-y-1">
        {steps.map((step, index) => (
          <li key={index} className="flex gap-2">
            <span aria-hidden="true">{["①", "②", "③"][index]}</span>
            {step}
          </li>
        ))}
      </ol>
      <p>
        {content["contact.guide.replyLabel"]}: {content["contact.guide.reply"]}
      </p>
      <div className="space-y-1">
        <p>
          {content["contact.guide.emailLabel"]}:{" "}
          <a
            href={`mailto:${email}`}
            className="rounded-xs break-all underline underline-offset-4 outline-hidden hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring"
          >
            {email}
          </a>
        </p>
        {/* 임시 값에 이미 "인스타그램"이 들어 있으면 라벨을 반복하지 않는다 */}
        <p>
          {instagram.startsWith(instagramLabel)
            ? instagram
            : `${instagramLabel}: ${instagram}`}
        </p>
      </div>
    </aside>
  )
}
