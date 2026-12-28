import { PagePlaceholder } from "@/components/common/page-placeholder"

export default function NotFound() {
  return (
    <PagePlaceholder
      title="페이지를 찾을 수 없습니다"
      description="주소가 잘못되었거나 삭제된 페이지입니다."
      links={[
        { label: "홈", href: "/" },
        { label: "상품소개", href: "/works" },
      ]}
    />
  )
}
