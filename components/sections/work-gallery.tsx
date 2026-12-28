import { CategoryIllustration } from "@/components/common/category-illustration"
import { ImagePanel } from "@/components/common/image-panel"
import { getImageUrl } from "@/lib/data"

const THUMBNAIL_COUNT = 4

interface WorkGalleryProps {
  title: string
  // Storage 상대 경로 (비어 있으면 일러스트로 대체)
  images: string[]
  categorySlug: string
}

// 작품 상세의 대표 이미지와 썸네일 (상태 없는 정적 표시)
export function WorkGallery({ title, images, categorySlug }: WorkGalleryProps) {
  return (
    <div className="flex flex-col gap-3">
      <ImagePanel
        label={`${title} 대표 사진`}
        src={getImageUrl(images[0])}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="aspect-square w-full bg-atelier-mint"
      >
        <CategoryIllustration
          slug={categorySlug}
          className="size-1/2 md:size-1/2"
        />
      </ImagePanel>

      <ul className="grid grid-cols-4 gap-3">
        {Array.from({ length: THUMBNAIL_COUNT }, (_, index) => {
          const src = getImageUrl(images[index])

          return (
            // 사진이 없는 자리는 장식이므로 스크린리더에서 숨긴다
            <li key={index} aria-hidden={src ? undefined : true}>
              <ImagePanel
                label={`${title} 사진 ${index + 1}`}
                src={src}
                sizes="(min-width: 1024px) 12vw, 25vw"
                className="aspect-square w-full rounded-2xl bg-atelier-mint"
              >
                <CategoryIllustration
                  slug={categorySlug}
                  className="size-3/5 md:size-3/5"
                />
              </ImagePanel>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
