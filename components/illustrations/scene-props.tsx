import type { SVGProps } from "react"

// 화병과 꽃 (배경 소품, 임시 일러스트)
export function VaseIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 380" fill="none" aria-hidden="true" {...props}>
      <g stroke="#a6b08a" strokeWidth="4" strokeLinecap="round">
        <path d="M100 250Q96 160 70 70" />
        <path d="M100 250Q108 150 130 54" />
        <path d="M100 250Q110 190 160 120" />
        <path d="M100 250Q86 190 40 140" />
      </g>
      <g fill="#fffaf6" stroke="#efd9d3" strokeWidth="1.5">
        <circle cx="70" cy="66" r="9" /><circle cx="130" cy="50" r="10" />
        <circle cx="160" cy="116" r="8" /><circle cx="40" cy="136" r="8" />
        <circle cx="84" cy="110" r="6" /><circle cx="122" cy="98" r="6" />
      </g>
      <g fill="#f5c4c6">
        <circle cx="70" cy="66" r="3.5" /><circle cx="130" cy="50" r="4" />
        <circle cx="160" cy="116" r="3" /><circle cx="40" cy="136" r="3" />
      </g>
      {/* 화병 */}
      <path d="M62 240h76q22 20 22 62 0 58-60 58T40 302q0-42 22-62z" fill="#dfe3d9" fillOpacity=".75" stroke="#cfd5c8" strokeWidth="2" />
      <path d="M58 300q42 20 84 0v20q-42 20-84 0z" fill="#c4ccbb" fillOpacity=".5" />
      <path d="M60 262q-8 22-4 50" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
    </svg>
  )
}

// 작은 분홍 화분
export function PotIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 200" fill="none" aria-hidden="true" {...props}>
      <g fill="#fbd5d8">
        <circle cx="60" cy="40" r="26" /><circle cx="34" cy="62" r="22" />
        <circle cx="86" cy="62" r="22" /><circle cx="60" cy="76" r="20" />
      </g>
      <g fill="#fde9ea">
        <circle cx="52" cy="38" r="10" /><circle cx="76" cy="58" r="8" /><circle cx="38" cy="64" r="8" />
      </g>
      <path d="M60 90v40" stroke="#a6b08a" strokeWidth="4" strokeLinecap="round" />
      <path d="M32 130h56l-6 62q-22 8-44 0z" fill="#efc0bd" />
      <rect x="28" y="124" width="64" height="14" rx="7" fill="#f5cfcc" />
    </svg>
  )
}

// 쌓아 둔 책
export function BooksIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 300 110" fill="none" aria-hidden="true" {...props}>
      <rect x="10" y="62" width="280" height="42" rx="8" fill="#e9d8cc" />
      <rect x="10" y="62" width="280" height="12" rx="6" fill="#f6ebe2" />
      <rect x="34" y="20" width="236" height="44" rx="8" fill="#f1e4da" />
      <rect x="34" y="20" width="236" height="12" rx="6" fill="#fbf3ec" />
      <path d="M250 68v30M240 68v30" stroke="#d9c4b6" strokeWidth="2" opacity=".7" />
    </svg>
  )
}
