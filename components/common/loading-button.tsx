import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

// 내용을 겹쳐 그리기 위해 감싸므로 asChild는 지원하지 않는다
type LoadingButtonProps = Omit<ComponentProps<typeof Button>, "asChild"> & {
  loading?: boolean
}

// 처리 중 표시가 있는 버튼 (너비가 변하지 않도록 내용은 투명하게 남긴다)
export function LoadingButton({
  loading = false,
  disabled,
  className,
  children,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      {...props}
      disabled={loading || disabled}
      aria-busy={loading}
      className={cn("relative", className)}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center gap-[inherit]",
          loading && "opacity-0"
        )}
      >
        {children}
      </span>
      {loading && <Spinner className="absolute inset-0 m-auto" />}
    </Button>
  )
}
