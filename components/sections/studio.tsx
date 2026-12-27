import { STUDIO_CATEGORIES } from "@/lib/constants"
import { StudioCategoryItem } from "@/components/sections/studio-category-item"

export function StudioSection() {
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
          <div>
            <h2 className="font-display text-3xl font-bold text-atelier-ink md:text-4xl">
              Our Studio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-atelier-soft md:text-base">
              다양한 형태의 인형을 제작하는
              <br />
              리틀아틀리에입니다.
            </p>
          </div>

          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STUDIO_CATEGORIES.map((category) => (
              <StudioCategoryItem
                key={category.key}
                iconKey={category.key}
                label={category.label}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
