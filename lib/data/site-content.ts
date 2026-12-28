import type { ContentPage } from "@/lib/enums"
import { MOCK_SITE_CONTENTS } from "@/lib/mock/site-content"
import type { SiteContent } from "@/types"

export type SiteContentMap = Partial<Record<SiteContent["key"], string>>

// 페이지의 문구를 `key → value` 객체로 반환한다
export async function getSiteContent(page: ContentPage): Promise<SiteContentMap> {
  return Object.fromEntries(
    MOCK_SITE_CONTENTS.filter((content) => content.page === page).map(
      (content) => [content.key, content.value],
    ),
  )
}
