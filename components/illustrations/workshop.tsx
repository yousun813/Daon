import type { SVGProps } from "react"

// 작업 과정 임시 일러스트: 천, 가위, 실패, 바늘
export function WorkshopIllustration(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 360 260" fill="none" aria-hidden="true" {...props}>
      {/* 작업대 */}
      <rect x="10" y="196" width="340" height="14" rx="7" fill="#e6d3c3" />
      {/* 천 조각 */}
      <path d="M40 190l18-86 150-12 32 98z" fill="#f6c9cf" />
      <path d="M52 176l14-62 128-10" stroke="#e79fab" strokeWidth="2.5" strokeDasharray="7 6" strokeLinecap="round" />
      {/* 만들던 곰 머리 */}
      <circle cx="224" cy="108" r="14" fill="#b98863" />
      <circle cx="276" cy="108" r="14" fill="#b98863" />
      <ellipse cx="250" cy="146" rx="46" ry="42" fill="#c99a74" />
      <ellipse cx="250" cy="160" rx="20" ry="15" fill="#f0d0b8" />
      <circle cx="234" cy="140" r="4" fill="#4a2e24" />
      <circle cx="266" cy="140" r="4" fill="#4a2e24" />
      <ellipse cx="250" cy="154" rx="6" ry="4" fill="#4a2e24" />
      {/* 실패 */}
      <rect x="116" y="150" width="40" height="40" rx="6" fill="#f3e2c4" />
      <rect x="116" y="150" width="40" height="8" rx="4" fill="#d9b98a" />
      <rect x="116" y="182" width="40" height="8" rx="4" fill="#d9b98a" />
      <rect x="120" y="158" width="32" height="24" fill="#8fb4d9" />
      <path d="M120 166h32M120 174h32" stroke="#6e97c2" strokeWidth="2" />
      <path d="M156 170q40 6 56 24" stroke="#8fb4d9" strokeWidth="2.5" strokeLinecap="round" />
      {/* 가위 */}
      <g stroke="#9a8479" strokeWidth="5" strokeLinecap="round">
        <path d="M300 170l44-60M300 170l50-44" />
      </g>
      <circle cx="292" cy="186" r="11" stroke="#d98f8a" strokeWidth="5" />
      <circle cx="310" cy="190" r="11" stroke="#d98f8a" strokeWidth="5" />
      {/* 바늘 */}
      <path d="M70 60l60 30" stroke="#b9b2ad" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="70" cy="60" rx="4" ry="2" transform="rotate(26 70 60)" stroke="#b9b2ad" strokeWidth="1.5" />
      {/* 반짝임 */}
      <g fill="#f4c76a">
        <path d="M180 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <path d="M320 60l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      </g>
    </svg>
  )
}
