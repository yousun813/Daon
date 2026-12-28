// Storage 상대 경로를 표시용 URL로 바꾸는 유일한 지점 (공개 버킷 images)
const PUBLIC_BUCKET_PATH = "/storage/v1/object/public/images"

// 값이 없으면 null을 반환하고, 화면은 ImagePanel + SVG 일러스트로 대체한다
export function getImageUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}${PUBLIC_BUCKET_PATH}/${path.replace(/^\/+/, "")}`
}
