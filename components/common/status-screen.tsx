import type { LucideIcon } from "lucide-react"

// 상태 화면의 알약 버튼 모양
export const PRIMARY_ACTION_CLASS =
  "h-11 rounded-full bg-atelier-accent px-6 text-atelier-accent-fg hover:bg-atelier-accent/90"
export const SECONDARY_ACTION_CLASS =
  "h-11 rounded-full border-atelier-ink/40 bg-atelier-panel px-6"

interface StatusScreenProps {
  icon: LucideIcon
  title: string
  description: string
  // 버튼 묶음
  actions: React.ReactNode
  children?: React.ReactNode
}

// 404·오류·접수 완료처럼 안내와 이동 버튼만 있는 화면
export function StatusScreen({
  icon: Icon,
  title,
  description,
  actions,
  children,
}: StatusScreenProps) {
  return (
    <div className="flex flex-1 items-center bg-atelier-paper px-4 py-16 md:py-24">
      <section className="mx-auto w-full max-w-xl rounded-[2rem] bg-atelier-sky px-6 py-12 text-center break-keep">
        <Icon
          className="mx-auto size-12 text-atelier-accent"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-2xl text-atelier-ink sm:text-3xl">{title}</h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {description}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {actions}
        </div>
        {children}
      </section>
    </div>
  )
}
