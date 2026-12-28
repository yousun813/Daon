// PRD 8장 데이터 모델과 동일한 도메인 타입.
// 시각/날짜는 ISO 8601 문자열, 선택 필드는 null을 사용한다. DB(snake_case) 변환은 lib/data/에서 담당한다.
import type {
  Audience,
  ContentPage,
  CustomerType,
  EmailStatus,
  InquiryStatus,
  InquiryType,
  Purpose,
} from "@/lib/enums"

interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
}

export interface SiteContent extends BaseEntity {
  // 예: home.hero.title (접두사가 page와 일치해야 한다)
  key: `${ContentPage}.${string}`
  page: ContentPage
  value: string
}

export interface Category extends BaseEntity {
  slug: string
  name: string
  description: string
  // 카드에 보여주는 대표 사양
  size: string
  material: string
  minQuantity: string
  // Storage 공개 버킷 내 상대 경로
  imageUrl: string | null
  isPublished: boolean
  sortOrder: number
}

export interface Work extends BaseEntity {
  // 카테고리 안에서 유일
  slug: string
  categoryId: string
  title: string
  description: string
  // Storage 공개 버킷 내 상대 경로
  images: string[]
  material: string
  size: string
  productionPeriod: string
  audience: Audience
  isFeatured: boolean
  isPublished: boolean
  sortOrder: number
}

export interface ProcessStep extends BaseEntity {
  sortOrder: number
  title: string
  description: string
  // 고객이 해당 단계에서 준비하실 것
  preparation: string
  duration: string
}

export interface Faq extends BaseEntity {
  sortOrder: number
  question: string
  answer: string
}

export interface Inquiry extends BaseEntity {
  customerType: CustomerType
  name: string
  // 문의 폼은 한 칸으로 받으므로 둘 중 하나만 채워진다
  phone: string | null
  email: string | null
  // 기업 전용
  companyName: string | null
  department: string | null
  // 제작 분야. "아직 모르겠어요"는 null
  categoryId: string | null
  // 아래 세 항목은 자유 입력
  desiredSize: string | null
  quantity: string | null
  budget: string | null
  purpose: Purpose | null
  inquiryType: InquiryType
  message: string
  // YYYY-MM-DD
  desiredDate: string | null
  workId: string | null
  workTitleSnapshot: string | null
  privacyConsentAt: string
  // 보관기간 경과 후 삭제되므로 null 가능
  ipHash: string | null
  clientToken: string
  emailStatus: EmailStatus
  emailError: string | null
  status: InquiryStatus
  adminMemo: string | null
}
