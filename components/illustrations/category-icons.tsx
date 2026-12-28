import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

// 봉제인형: 곰
export function BearIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <circle cx="16" cy="18" r="9" fill="#b98863" />
      <circle cx="48" cy="18" r="9" fill="#b98863" />
      <circle cx="16" cy="18" r="4.5" fill="#e8b9a3" />
      <circle cx="48" cy="18" r="4.5" fill="#e8b9a3" />
      <ellipse cx="32" cy="35" rx="23" ry="21" fill="#b98863" />
      <ellipse cx="32" cy="42" rx="11" ry="8.5" fill="#f0d0b8" />
      <circle cx="23" cy="32" r="2.6" fill="#4a2e24" />
      <circle cx="41" cy="32" r="2.6" fill="#4a2e24" />
      <ellipse cx="32" cy="39" rx="3.4" ry="2.4" fill="#4a2e24" />
      <path d="M32 41.5v3M32 44.5q-3 3-6 .5M32 44.5q3 3 6 .5" stroke="#4a2e24" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// 캐릭터 인형: 토끼(선화)
export function RabbitIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <g fill="#fff" stroke="#6b4636" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M22 28C16 14 17 5 22 5s9 11 8 23" />
        <path d="M42 28C48 14 47 5 42 5s-9 11-8 23" />
        <ellipse cx="32" cy="40" rx="19" ry="17" />
      </g>
      <path d="M22 24c-2-8-1-13 0-14M42 24c2-8 1-13 0-14" stroke="#f3b3b9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="25" cy="38" r="2" fill="#6b4636" />
      <circle cx="39" cy="38" r="2" fill="#6b4636" />
      <path d="M32 42l-2 2h4zM32 44v2.5M32 46.5q-2.5 2.5-5 .5M32 46.5q2.5 2.5 5 .5" stroke="#6b4636" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="20" cy="44" r="3" fill="#f9c0c4" opacity=".8" />
      <circle cx="44" cy="44" r="3" fill="#f9c0c4" opacity=".8" />
    </svg>
  )
}

// 대형 조형물: 별
export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        d="M32 7l7.4 15.2 16.6 2.3-12.1 11.8 3 16.6L32 44.8 17.1 52.9l3-16.6L8 24.5l16.6-2.3z"
        fill="#f4c76a"
        stroke="#d9a548"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <circle cx="26" cy="29" r="1.8" fill="#6b4636" />
      <circle cx="38" cy="29" r="1.8" fill="#6b4636" />
      <path d="M29 34q3 3 6 0" stroke="#6b4636" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// 막대 인형: 깃발
export function FlagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path d="M20 8v50" stroke="#d98f8a" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M22 10q10-5 18 0t16-1v26q-8 6-16 1t-18 0z"
        fill="#fbd1d1"
        stroke="#d98f8a"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// 나만의 봉제인형: 하트
export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        d="M32 54C14 43 8 33 8 23c0-7 5-12 12-12 5 0 10 3 12 8 2-5 7-8 12-8 7 0 12 5 12 12 0 10-6 20-24 31z"
        fill="#fbd1d1"
        stroke="#d98f8a"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <circle cx="25" cy="27" r="2" fill="#6b4636" />
      <circle cx="39" cy="27" r="2" fill="#6b4636" />
      <path d="M28 33q4 4 8 0" stroke="#6b4636" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// 기타 특수 인형: 반짝임
export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <g fill="#f4c76a" stroke="#d9a548" strokeWidth="2.4" strokeLinejoin="round">
        <path d="M28 10q3 19 22 22-19 3-22 22-3-19-22-22 19-3 22-22z" />
        <path d="M50 6q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8z" />
      </g>
    </svg>
  )
}
