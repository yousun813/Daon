"use client"

import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"

interface SkeletonToggleProps {
  title: string
  testId: string
  skeleton: ReactNode
  children: ReactNode
}

// 스켈레톤과 실제 카드를 번갈아 표시한다 (처음에는 스켈레톤)
export function SkeletonToggle({
  title,
  testId,
  skeleton,
  children,
}: SkeletonToggleProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl">{title}</h2>
        <Button variant="outline" size="lg" onClick={() => setLoaded(!loaded)}>
          {loaded ? "스켈레톤 보기" : "실제 카드 보기"}
        </Button>
      </div>
      <div data-testid={testId}>{loaded ? children : skeleton}</div>
    </section>
  )
}
