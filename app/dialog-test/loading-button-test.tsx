"use client"

import { useState } from "react"

import { LoadingButton } from "@/components/common/loading-button"

// 누르면 2초 동안 처리 중 상태가 된다
export function LoadingButtonTest() {
  const [loading, setLoading] = useState(false)

  function handleClick() {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <LoadingButton size="lg" loading={loading} onClick={handleClick}>
      제작 문의 보내기
    </LoadingButton>
  )
}
