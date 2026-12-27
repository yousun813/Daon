import type { SVGProps } from "react"

// 분홍 리본을 맨 토끼 인형 (임시 일러스트)
export function BunnyIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 260 400" fill="none" role="img" aria-label="리본을 맨 토끼 인형" {...props}>
      <defs>
        <filter id="bunny-fuzzy" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" />
        </filter>
        <radialGradient id="bunny-fur" cx="45%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f5e9e4" />
        </radialGradient>
      </defs>

      <g filter="url(#bunny-fuzzy)">
        {/* 귀 */}
        <g transform="rotate(-8 88 90)">
          <ellipse cx="88" cy="78" rx="30" ry="72" fill="url(#bunny-fur)" />
          <ellipse cx="88" cy="84" rx="15" ry="50" fill="#f9c9cc" />
        </g>
        <g transform="rotate(8 172 90)">
          <ellipse cx="172" cy="78" rx="30" ry="72" fill="url(#bunny-fur)" />
          <ellipse cx="172" cy="84" rx="15" ry="50" fill="#f9c9cc" />
        </g>
        {/* 몸 */}
        <ellipse cx="130" cy="296" rx="96" ry="92" fill="url(#bunny-fur)" />
        <ellipse cx="62" cy="290" rx="24" ry="44" fill="url(#bunny-fur)" transform="rotate(10 62 290)" />
        <ellipse cx="198" cy="290" rx="24" ry="44" fill="url(#bunny-fur)" transform="rotate(-10 198 290)" />
        {/* 발 */}
        <ellipse cx="88" cy="378" rx="36" ry="20" fill="url(#bunny-fur)" />
        <ellipse cx="172" cy="378" rx="36" ry="20" fill="url(#bunny-fur)" />
        <ellipse cx="88" cy="380" rx="16" ry="10" fill="#f9d6d6" opacity=".7" />
        <ellipse cx="172" cy="380" rx="16" ry="10" fill="#f9d6d6" opacity=".7" />
        {/* 머리 */}
        <ellipse cx="130" cy="188" rx="98" ry="86" fill="url(#bunny-fur)" />
        {/* 얼굴 */}
        <ellipse cx="96" cy="190" rx="9" ry="12" fill="#4a2e24" />
        <ellipse cx="164" cy="190" rx="9" ry="12" fill="#4a2e24" />
        <circle cx="99" cy="185" r="3.5" fill="#fff" />
        <circle cx="167" cy="185" r="3.5" fill="#fff" />
        <ellipse cx="72" cy="214" rx="15" ry="10" fill="#f9b8bd" opacity=".75" />
        <ellipse cx="188" cy="214" rx="15" ry="10" fill="#f9b8bd" opacity=".75" />
        <ellipse cx="130" cy="206" rx="7" ry="5" fill="#e8a0a4" />
        <path d="M130 211v8M130 219q-8 8-16 2M130 219q8 8 16 2" stroke="#b3705f" strokeWidth="2.5" strokeLinecap="round" />
        {/* 리본 */}
        <g>
          <path d="M130 258q-34-26-52-8-8 22 8 34 22 6 44-26z" fill="#f4b2c0" />
          <path d="M130 258q34-26 52-8 8 22-8 34-22 6-44-26z" fill="#f4b2c0" />
          <path d="M92 258q14 6 26 10M168 258q-14 6-26 10" stroke="#e48fa4" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="130" cy="262" r="13" fill="#eea0b3" />
        </g>
      </g>
    </svg>
  )
}
