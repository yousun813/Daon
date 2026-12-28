import { StudioCategoryItem } from "@/components/sections/studio-category-item"
import { getCategories, getSiteContent } from "@/lib/data"

export async function StudioSection() {
  const [content, categories] = await Promise.all([
    getSiteContent("home"),
    getCategories(),
  ])

  return (
    <section id="studio" className="relative -mt-10 md:-mt-12">
      {/* 물결 경계 */}
      <svg
        viewBox="0 0 1200 90"
        preserveAspectRatio="none"
        className="block h-10 w-full text-atelier-wave md:h-12"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0 50C120 10 240 8 380 34s260 50 400 24 280-52 420-14v46H0z"
        />
      </svg>

      <div className="bg-atelier-wave px-6 pb-10 md:px-16 md:pb-8">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="break-keep">
            <h2 className="font-display text-3xl font-bold text-atelier-ink md:text-4xl">
              {content["home.studio.title"] ?? ""}
            </h2>
            <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-atelier-soft md:text-base">
              {content["home.studio.description"] ?? ""}
            </p>
          </div>

          <ul className="grid grid-cols-3 gap-4 md:gap-2 lg:grid-cols-6">
            {categories.map((category) => (
              <StudioCategoryItem key={category.id} category={category} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
