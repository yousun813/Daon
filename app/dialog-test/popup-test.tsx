"use client"

// 임시 팝업 테스트 — 확인이 끝나면 app/dialog-test 폴더를 삭제합니다.
import { useState } from "react"
import { toast } from "sonner"

import { ConfirmDialog } from "@/components/common/confirm-dialog"
import { ErrorDialog } from "@/components/common/error-dialog"
import { Button } from "@/components/ui/button"

const CASES = {
  basic: "기본 확인",
  destructive: "삭제 확인",
  success: "처리 중 → 성공",
  fail: "처리 중 → 실패",
  long: "긴 설명",
  error: "오류 (확인만)",
  retry: "오류 (다시 시도)",
} as const

type CaseKey = keyof typeof CASES

const wait = () => new Promise((resolve) => setTimeout(resolve, 2000))

export function PopupTest() {
  const [active, setActive] = useState<CaseKey | null>(null)
  // 닫히는 동안 문구가 바뀌지 않도록 마지막으로 연 항목을 따로 보관
  const [current, setCurrent] = useState<CaseKey>("basic")
  const [logs, setLogs] = useState<string[]>([])

  const isError = current === "error" || current === "retry"
  const addLog = (message: string) =>
    setLogs((prev) => [`${new Date().toLocaleTimeString("ko-KR")} ${message}`, ...prev])

  function openCase(key: CaseKey) {
    setCurrent(key)
    setActive(key)
  }

  function handleOpenChange(open: boolean) {
    if (!open) setActive(null)
  }

  async function handleConfirm() {
    addLog(`${CASES[current]}: 확인 실행`)
    if (current === "success" || current === "fail") await wait()
    if (current === "fail") throw new Error("테스트 실패")
    toast.success("처리했습니다")
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="font-display text-3xl">팝업 테스트</h1>

      <section className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {(Object.keys(CASES) as CaseKey[]).map((key) => (
          <Button key={key} variant="outline" size="lg" onClick={() => openCase(key)}>
            {CASES[key]}
          </Button>
        ))}
        <Button variant="outline" size="lg" onClick={() => toast.success("저장했습니다")}>
          완료 토스트
        </Button>
        <Button variant="outline" size="lg" onClick={() => toast.info("안내 메시지입니다")}>
          안내 토스트
        </Button>
      </section>

      <section className="rounded-xl bg-atelier-paper p-4 text-sm">
        <h2 className="mb-2 font-medium">실행 기록</h2>
        {logs.length === 0 ? (
          <p>아직 실행한 동작이 없습니다.</p>
        ) : (
          <ul className="max-h-48 space-y-1 overflow-y-auto">
            {logs.map((log, index) => (
              <li key={logs.length - index}>{log}</li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={active !== null && !isError}
        onOpenChange={handleOpenChange}
        title={current === "destructive" ? "작품을 삭제할까요?" : "계속 진행할까요?"}
        description={
          current === "long"
            ? "긴 설명 문장입니다. ".repeat(80)
            : current === "destructive"
              ? "삭제하면 되돌릴 수 없습니다."
              : undefined
        }
        destructive={current === "destructive"}
        confirmLabel={current === "destructive" ? "삭제" : "확인"}
        onConfirm={handleConfirm}
        onError={() => {
          addLog(`${CASES[current]}: 실패, 팝업 유지`)
          toast.error("처리하지 못했습니다")
        }}
      />

      <ErrorDialog
        open={active !== null && isError}
        onOpenChange={handleOpenChange}
        message="작품 정보를 불러오지 못했습니다."
        onRetry={current === "retry" ? () => addLog("다시 시도 실행") : undefined}
      />
    </div>
  )
}
