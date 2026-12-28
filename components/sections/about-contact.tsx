import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { SectionHeading } from "@/components/common/section-heading"
import { getSiteContent } from "@/lib/data"

// 회사소개: 연락처, 위치, 영업시간
export async function AboutContactSection() {
  const content = await getSiteContent("about")
  const phone = content["about.contact.phone"] ?? ""
  const email = content["about.contact.email"] ?? ""

  const items = [
    {
      icon: MapPin,
      label: content["about.contact.addressLabel"] ?? "",
      value: content["about.contact.address"] ?? "",
    },
    {
      icon: Clock,
      label: content["about.contact.hoursLabel"] ?? "",
      value: content["about.contact.hours"] ?? "",
    },
    {
      icon: Phone,
      label: content["about.contact.phoneLabel"] ?? "",
      value: phone,
      href: `tel:${phone}`,
    },
    {
      icon: Mail,
      label: content["about.contact.emailLabel"] ?? "",
      value: email,
      href: `mailto:${email}`,
    },
  ]

  return (
    <section aria-labelledby="about-contact">
      <SectionHeading
        id="about-contact"
        title={content["about.contact.title"] ?? ""}
      />
      <dl className="mt-4 grid gap-6 rounded-[2rem] border border-atelier-ink/10 bg-atelier-panel p-6 sm:grid-cols-2 md:p-8">
        {items.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="min-w-0">
            <dt className="flex items-center gap-2 text-sm text-atelier-soft">
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-2 break-words whitespace-pre-line text-atelier-ink">
              {href ? (
                <a
                  href={href}
                  className="rounded-xs underline underline-offset-4 outline-hidden hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
