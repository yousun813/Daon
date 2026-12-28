import { MOCK_TIMESTAMPS } from "@/lib/mock/timestamps"
import type { ContentPage } from "@/lib/enums"
import type { SiteContent } from "@/types"

// 페이지별 문구. 이 키 목록이 Phase 3 시드 데이터가 된다. 연락처 등은 임시 값이다.
const CONTENT: Record<ContentPage, Record<string, string>> = {
  home: {
    "hero.title": "인형이 만드는\n행복한 이야기",
    "hero.description": "작은 손끝에서 시작되는\n특별한 인형을 만나보세요.",
    "hero.button": "포트폴리오 보기",
    "studio.title": "Our Studio",
    "studio.description": "다양한 형태의 인형을 제작하는\n토이가든입니다.",
    "works.title": "무엇을 만드나요",
    "works.more": "더보기",
    "works.empty": "대표 작품을 준비하고 있습니다.",
    "story.title": "공방 이야기",
    "story.description":
      "작은 손끝에서 시작해 하나뿐인 인형이 되기까지.\n공방의 시작, 만드는 사람, 품질을 지키는 방법을 소개합니다.",
    "story.process": "상담 → 디자인 → 샘플 → 제작 → 전달, 과정을 함께 확인합니다.",
    "story.imageLabel": "작업 과정 사진",
    "story.aboutLink": "회사소개 보기",
    "story.processLink": "제작과정 보기",
    "order.personal.title": "개인 주문",
    "order.personal.description": "선물, 반려 캐릭터, 나만의 인형",
    "order.personal.button": "개인 문의하기",
    "order.business.title": "기업·브랜드 주문",
    "order.business.description": "캐릭터 인형, 전시 조형, 홍보용 제작",
    "order.business.button": "기업 문의하기",
  },
  about: {
    "title": "인형에 마음을 담는 공방",
    "description": "봉제인형을 중심으로 다양한 커스텀 인형을 만드는 아트 스튜디오입니다.",
    "story.title": "공방의 시작",
    "story.body": "토이가든은 손바느질에서 시작한 맞춤 인형 공방입니다.",
    "story.imageLabel": "작업실 사진",
    "philosophy.body": "하나를 만들어도 오래 곁에 둘 수 있게 만듭니다.",
    "strength.title": "우리가 지키는 것",
    "strength.check.title": "손으로 확인합니다",
    "strength.check.body": "표정과 촉감, 바느질을 하나씩 살핍니다.",
    "strength.together.title": "함께 정합니다",
    "strength.together.body": "샘플을 보며 원하는 모습에 가깝게 맞춥니다.",
    "strength.purpose.title": "목적에 맞게 만듭니다",
    "strength.purpose.body": "선물, 전시, 홍보 등 쓰임에 맞춰 소재와 구조를 고릅니다.",
    "contact.title": "연락처 · 오시는 길",
    "contact.addressLabel": "위치",
    "contact.hoursLabel": "영업시간",
    "contact.phoneLabel": "전화",
    "contact.emailLabel": "이메일",
    "cta.title": "함께 만들 이야기가 있나요?",
    "cta.button": "제작 문의하기",
    "contact.address": "주소 준비 중",
    "contact.hours": "평일 10:00~18:00",
    "contact.phone": "010-0000-0000",
    "contact.email": "hello@example.com",
  },
  works: {
    "title": "상품소개",
    "description": "토이가든이 만드는 작품을 카테고리별로 살펴보세요.",
    "empty": "준비 중인 작품입니다.",
  },
  process: {
    "title": "제작과정",
    "description": "상담부터 전달까지 다섯 단계로 진행합니다.",
    "guide.personal": "개인 주문: 1개부터, 시안 2회, 납기 4~6주",
    "guide.business": "기업 주문: 수량 협의, 시안 2회, 납기 6~8주",
  },
  contact: {
    "title": "제작 문의",
    "description": "만들고 싶은 인형을 알려주세요.",
    "attachment.notice": "참고 이미지는 링크로 적거나 이메일 회신 때 보내주세요.",
    "complete.title": "문의가 접수되었습니다",
    "complete.description": "영업일 기준 2일 안에 회신드립니다.",
  },
  footer: {
    "contact.instagram": "인스타그램 준비 중",
    "contact.address": "공방 위치 준비 중",
    "contact.phone": "010-0000-0000",
    "contact.email": "hello@example.com",
  },
  privacy: {
    "title": "개인정보처리방침",
    "items": "이름, 연락처, 이메일, 문의 내용, IP 해시",
    "purpose": "제작 문의 상담과 회신, 스팸 방지",
    "retention": "문의 정보 12개월, IP 해시 30일",
    "destruction": "보관기간이 지나면 지체 없이 파기합니다.",
    "contact": "hello@example.com",
  },
}

export const MOCK_SITE_CONTENTS: SiteContent[] = Object.entries(CONTENT).flatMap(
  ([page, entries]) =>
    Object.entries(entries).map(([name, value]) => ({
      id: `content-${page}.${name}`,
      key: `${page}.${name}` as SiteContent["key"],
      page: page as ContentPage,
      value,
      ...MOCK_TIMESTAMPS,
    })),
)
