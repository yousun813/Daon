"use client"

import { useEffect, useRef, useState, type MouseEvent } from "react"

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
import { cn } from "@/lib/utils"

interface ConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  // 처리 중일 때 확인 버튼에 표시할 문구
  pendingLabel?: string
  // 삭제 등 되돌리기 어려운 동작 강조
  destructive?: boolean
  onConfirm: () => void | Promise<void>
  onError?: (error: unknown) => void
}

// 실행 전 확인 팝업
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "확인",
  cancelLabel = "취소",
  pendingLabel = "처리 중...",
  destructive = false,
  onConfirm,
  onError,
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false)
  const [wasOpen, setWasOpen] = useState(open)
  // state 갱신 전의 연속 클릭까지 막는 잠금
  const lockRef = useRef(false)
  const returnFocus = useReturnFocus()

  // 다시 열릴 때 처리 상태 초기화 (닫히는 동안에는 유지)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) setPending(false)
  }

  useEffect(() => {
    if (open) lockRef.current = false
  }, [open])

  function handleOpenChange(nextOpen: boolean) {
    // 처리 중에는 Esc 등으로 닫히지 않는다.
    if (!nextOpen && lockRef.current) return
    onOpenChange(nextOpen)
  }

  async function handleConfirm(event: MouseEvent<HTMLButtonElement>) {
    // 클릭 즉시 닫히는 기본 동작 차단
    event.preventDefault()
    if (lockRef.current) return
    lockRef.current = true
    // 버튼이 비활성화되면 포커스를 잃으므로 팝업 본체로 옮겨 둔다.
    event.currentTarget.closest<HTMLElement>('[role="alertdialog"]')?.focus()
    setPending(true)

    try {
      await onConfirm()
      onOpenChange(false)
    } catch (error) {
      lockRef.current = false
      setPending(false)
      if (onError) onError(error)
      else console.error(error)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent
        {...returnFocus}
        aria-busy={pending}
        className="max-h-[calc(100dvh-2rem)] grid-rows-[minmax(0,1fr)_auto]"
      >
        <AlertDialogHeader className="min-h-0 overflow-y-auto break-keep wrap-anywhere">
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {/* 설명이 없어도 Radix 접근성 요구를 채우도록 제목을 화면에서 숨겨 제공 */}
          <AlertDialogDescription
            className={cn("whitespace-pre-line", !description && "sr-only")}
          >
            {description ?? title}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            variant={destructive ? "destructive" : "default"}
            disabled={pending}
            onClick={handleConfirm}
          >
            {pending ? pendingLabel : confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
