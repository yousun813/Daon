"use client"

import { useState } from "react"
import { CONTROL_CLASS, FormField } from "@/components/contact/form-field"
import { cn } from "@/lib/utils"

const MAX_PHOTO_SIZE_MB = 10

interface PhotoFieldProps {
  label: string
  notice: string
}

// 참고 사진 선택. 아직 전송·저장하지 않으므로 폼 값에 포함하지 않는다
export function PhotoField({ label, notice }: PhotoFieldProps) {
  const [error, setError] = useState<string>()

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    let message: string | undefined

    if (file && !file.type.startsWith("image/")) {
      message = "이미지 파일만 선택할 수 있습니다"
    } else if (file && file.size > MAX_PHOTO_SIZE_MB * 1024 * 1024) {
      message = `${MAX_PHOTO_SIZE_MB}MB 이하의 사진을 선택해주세요`
    }

    if (message) input.value = ""
    setError(message)
  }

  return (
    <FormField id="inquiry-photo" label={label} error={error} hint={notice}>
      {(props) => (
        <input
          {...props}
          type="file"
          accept="image/*"
          onChange={handleChange}
          className={cn(
            CONTROL_CLASS,
            "py-2 text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-atelier-butter file:px-3 file:py-1 file:text-sm file:text-atelier-ink",
          )}
        />
      )}
    </FormField>
  )
}
