import { cn } from "@/lib/utils"

// 문의 폼 입력 요소의 공통 모양
export const CONTROL_CLASS =
  "h-11 w-full rounded-xl border border-atelier-ink/25 bg-atelier-panel px-3 text-base text-atelier-ink placeholder:text-atelier-soft md:text-sm dark:bg-atelier-panel"

interface ControlProps {
  id: string
  "aria-invalid": boolean
  "aria-describedby": string | undefined
}

interface FormFieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  className?: string
  // 라벨, 안내, 오류와 연결할 속성을 입력 요소에 전달한다
  children: (props: ControlProps) => React.ReactNode
}

export function FormField({
  id,
  label,
  required,
  error,
  hint,
  className,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined

  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-bold text-atelier-ink">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby":
          [errorId, hintId].filter(Boolean).join(" ") || undefined,
      })}
      {hint && (
        <p id={hintId} className="text-xs break-keep text-atelier-soft">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null

  return (
    <p id={id} className="text-xs break-keep text-destructive">
      {message}
    </p>
  )
}
