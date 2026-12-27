import type { SVGProps } from "react"

// 베레모를 쓴 땋은 머리 인형 (임시 일러스트)
export function DollIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 380" fill="none" role="img" aria-label="베레모를 쓴 인형" {...props}>
      <defs>
        <filter id="doll-fuzzy" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" />
        </filter>
        <radialGradient id="doll-skin" cx="50%" cy="40%" r="65%">
          <stop offset="0" stopColor="#fdeadb" />
          <stop offset="1" stopColor="#f6d3bd" />
        </radialGradient>
        <radialGradient id="doll-beret" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#f0d3a6" />
          <stop offset="1" stopColor="#dcb47f" />
        </radialGradient>
      </defs>

      <g filter="url(#doll-fuzzy)">
        {/* 다리 */}
        <rect x="70" y="318" width="92" height="46" rx="23" fill="#f6dcc8" />
        <rect x="160" y="322" width="92" height="46" rx="23" fill="#f6dcc8" />
        {/* 땋은 머리 */}
        <g fill="#7a4a35">
          <ellipse cx="62" cy="215" rx="30" ry="44" transform="rotate(14 62 215)" />
          <ellipse cx="50" cy="268" rx="26" ry="34" transform="rotate(10 50 268)" />
          <ellipse cx="258" cy="215" rx="30" ry="44" transform="rotate(-14 258 215)" />
          <ellipse cx="270" cy="268" rx="26" ry="34" transform="rotate(-10 270 268)" />
        </g>
        <g stroke="#5e3626" strokeWidth="3" strokeLinecap="round" opacity=".5">
          <path d="M44 195q20 12 36 6M42 222q22 12 40 6M34 255q18 10 32 4M40 280q16 8 28 2" />
          <path d="M276 195q-20 12-36 6M278 222q-22 12-40 6M286 255q-18 10-32 4M280 280q-16 8-28 2" />
        </g>
        <circle cx="46" cy="302" r="8" fill="#f3b9bd" />
        <circle cx="274" cy="302" r="8" fill="#f3b9bd" />
        {/* 몸통 */}
        <path d="M92 244q68-26 136 0l12 82H80z" fill="#fff4ea" />
        <path d="M80 326h160v14q-80 12-160 0z" fill="#dcb88c" />
        <path d="M80 308h160l6 30q-86 14-172 0z" fill="#e6c79c" />
        {/* 블라우스 칼라 */}
        <path d="M118 242q42 36 84 0l-10-12q-32 18-64 0z" fill="#fffaf4" stroke="#efdccb" strokeWidth="2" />
        {/* 팔 */}
        <ellipse cx="84" cy="288" rx="26" ry="36" fill="#fff4ea" transform="rotate(8 84 288)" />
        <ellipse cx="236" cy="288" rx="26" ry="36" fill="#fff4ea" transform="rotate(-8 236 288)" />
        <circle cx="90" cy="318" r="15" fill="#f6dcc8" />
        <circle cx="230" cy="318" r="15" fill="#f6dcc8" />
        {/* 머리카락(뒤) */}
        <ellipse cx="160" cy="140" rx="104" ry="96" fill="#7a4a35" />
        {/* 얼굴 */}
        <ellipse cx="160" cy="160" rx="86" ry="76" fill="url(#doll-skin)" />
        {/* 앞머리 */}
        <path d="M74 128q10-52 86-58 76 6 86 58-34-30-86-30T74 128z" fill="#7a4a35" />
        <path d="M74 120q4 40 14 62-18-10-24-40zM246 120q-4 40-14 62 18-10 24-40z" fill="#7a4a35" />
        {/* 베레모 */}
        <ellipse cx="160" cy="84" rx="108" ry="46" fill="url(#doll-beret)" />
        <ellipse cx="160" cy="98" rx="96" ry="24" fill="#e2bb86" opacity=".7" />
        <circle cx="160" cy="40" r="9" fill="#d3a56d" />
        <g stroke="#caa069" strokeWidth="2.5" strokeLinecap="round" opacity=".6">
          <path d="M80 70q10 8 24 8M120 50q4 10 14 14M200 50q-4 10-14 14M240 70q-10 8-24 8" />
        </g>
        {/* 눈 */}
        <ellipse cx="128" cy="166" rx="11" ry="14" fill="#4a2e24" />
        <ellipse cx="192" cy="166" rx="11" ry="14" fill="#4a2e24" />
        <circle cx="132" cy="160" r="4" fill="#fff" />
        <circle cx="196" cy="160" r="4" fill="#fff" />
        <circle cx="125" cy="171" r="2" fill="#fff" opacity=".8" />
        <circle cx="189" cy="171" r="2" fill="#fff" opacity=".8" />
        {/* 볼터치 & 입 */}
        <ellipse cx="102" cy="188" rx="15" ry="10" fill="#f6a9ac" opacity=".7" />
        <ellipse cx="218" cy="188" rx="15" ry="10" fill="#f6a9ac" opacity=".7" />
        <path d="M150 192q10 9 20 0" stroke="#b3705f" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="160" cy="182" rx="4" ry="3" fill="#e8a68f" />
      </g>
    </svg>
  )
}
