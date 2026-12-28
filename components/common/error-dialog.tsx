"use client"

import { useRef, type MouseEvent } from "react"

import { useReturnFocus } from "@/components/common/use-return-focus"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface ErrorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  message: string
  confirmLabel?: string
  retryLabel?: string
  // 지정하면 "다시 시도" 버튼 표시
  onRetry?: () => void
}

// 사용자가 확인해야 진행되는 오류 안내 팝업
export function ErrorDialog({
  open,
  onOpenChange,
  title = "오류가 발생했습니다",
  message,
  confirmLabel = "확인",
  retryLabel = "다시 시도",
  onRetry,
}: ErrorDialogProps) {
  // 닫힌 뒤 한 번 실행할 재시도 콜백
  const retryRef = useRef<(() => void) | null>(null)
  const { onOpenAutoFocus, onCloseAutoFocus } = useReturnFocus()

  function handleRetry(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    if (!onRetry || retryRef.current) return
    retryRef.current = onRetry
    onOpenChange(false)
  }

  // 팝업이 완전히 닫히고 포커스가 돌아간 뒤 재시도한다.
  // 그래야 곧바로 다시 실패해 팝업이 열려도 정상 동작한다.
  function handleCloseAutoFocus(event: Event) {
    onCloseAutoFocus(event)
    const retry = retryRef.current
    retryRef.current = null
    retry?.()
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        onOpenAutoFocus={onOpenAutoFocus}
        onCloseAutoFocus={handleCloseAutoFocus}
        className="max-h-[calc(100dvh-2rem)] grid-rows-[minmax(0,1fr)_auto]"
      >
        <AlertDialogHeader className="min-h-0 overflow-y-auto break-keep wrap-anywhere">
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription className="whitespace-pre-line">
            {message}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          {/* Radix는 Cancel 버튼에 첫 포커스를 두므로 "확인"은 Cancel을 사용 */}
          <AlertDialogCancel variant={onRetry ? "outline" : "default"}>
            {confirmLabel}
          </AlertDialogCancel>
          {onRetry && (
            <AlertDialogAction onClick={handleRetry}>
              {retryLabel}
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
