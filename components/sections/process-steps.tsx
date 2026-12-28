import { ImagePanel } from "@/components/common/image-panel"
import { getProcessSteps, getSiteContent } from "@/lib/data"
import { cn } from "@/lib/utils"

// 카드 배경색은 단계 순서대로 순환한다
const STEP_COLORS = [
  "bg-atelier-wave",
  "bg-atelier-butter",
  "bg-atelier-sky",
  "bg-atelier-lavender",
  "bg-atelier-mint",
] as const

// 제작과정: 단계별 카드 목록
export async function ProcessStepsSection() {
  const [content, steps] = await Promise.all([
    getSiteContent("process"),
    getProcessSteps(),
  ])
  const imageSuffix = content["process.steps.imageSuffix"] ?? ""

  return (
    <section aria-labelledby="process-steps">
      <h2 id="process-steps" className="sr-only">
        {content["process.steps.title"] ?? ""}
      </h2>
      <ol className="space-y-4">
        {steps.map((step, index) => {
          const imageLabel = `${step.title} ${imageSuffix}`
          const details = [
            {
              label: content["process.steps.preparationLabel"] ?? "",
              value: step.preparation,
            },
            {
              label: content["process.steps.durationLabel"] ?? "",
              value: step.duration,
            },
          ]

          return (
            <li
              key={step.id}
              className={cn(
                "flex flex-col gap-5 rounded-[2rem] p-4 md:flex-row md:items-center md:gap-6",
                STEP_COLORS[index % STEP_COLORS.length]
              )}
            >
              {/* 사진 자리: 모바일은 위, md부터 왼쪽 */}
              <ImagePanel
                label={imageLabel}
                className="aspect-4/3 w-full shrink-0 md:w-64 lg:w-80"
              >
                <span className="text-sm text-atelier-soft">{imageLabel}</span>
              </ImagePanel>
              <div className="min-w-0 px-2 pb-2 break-keep md:p-0">
                <p className="text-xs text-atelier-ink">
                  {content["process.steps.stepLabel"] ?? ""} {step.sortOrder}
                </p>
                <h3 className="mt-2 text-xl text-atelier-ink md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm text-atelier-ink">
                  {step.description}
                </p>
                <dl className="mt-3 space-y-1 text-sm text-atelier-ink">
                  {details.map(({ label, value }) => (
                    <div key={label} className="flex flex-wrap gap-x-1.5">
                      <dt className="font-bold">{label}</dt>
                      <dd>
                        <span aria-hidden="true">· </span>
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
