"use client"

import { useRef } from "react"

// AlertDialogTrigger 없이 open props로만 여는 팝업은 Radix가 돌아갈 버튼을 알 수 없다.
// 열릴 때의 포커스 대상을 기억해 두었다가 닫힐 때 되돌린다.
export function useReturnFocus() {
  const returnRef = useRef<HTMLElement | null>(null)

  // 이 시점에는 아직 팝업 안으로 포커스가 이동하기 전이다.
  function onOpenAutoFocus() {
    returnRef.current = document.activeElement as HTMLElement | null
  }

  // 개발 모드(StrictMode)에서는 열린 직후에도 호출될 수 있으므로 ref를 비우지 않는다.
  function onCloseAutoFocus(event: Event) {
    // 원래 요소가 사라졌으면 기본 동작에 맡긴다.
    if (!returnRef.current?.isConnected) return
    event.preventDefault()
    returnRef.current.focus()
  }

  return { onOpenAutoFocus, onCloseAutoFocus }
}
