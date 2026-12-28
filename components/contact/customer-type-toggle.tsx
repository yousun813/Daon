import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CUSTOMER_TYPES, type CustomerType } from "@/lib/enums"

interface CustomerTypeToggleProps {
  label: string
  optionLabels: Record<CustomerType, string>
  value: CustomerType
  onChange: (value: CustomerType) => void
}

// 개인/기업 알약 모양 2분할 토글 (라디오 그룹: 방향키로 이동)
export function CustomerTypeToggle({
  label,
  optionLabels,
  value,
  onChange,
}: CustomerTypeToggleProps) {
  return (
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => onChange(next as CustomerType)}
      className="grid-cols-2"
    >
      {CUSTOMER_TYPES.map((type) => (
        <div key={type} className="relative">
          <RadioGroupItem
            id={`inquiry-type-${type}`}
            value={type}
            className="peer sr-only"
          />
          <label
            htmlFor={`inquiry-type-${type}`}
            className="flex h-full min-h-11 cursor-pointer items-center justify-center rounded-full border border-atelier-ink/40 px-2 py-2 text-center text-sm font-bold break-keep text-atelier-ink transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring peer-data-[state=checked]:border-atelier-accent peer-data-[state=checked]:bg-atelier-accent peer-data-[state=checked]:text-atelier-accent-fg"
          >
            {optionLabels[type]}
          </label>
        </div>
      ))}
    </RadioGroup>
  )
}
