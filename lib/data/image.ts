// Storage 상대 경로를 표시용 URL로 바꾸는 유일한 지점.
// Phase 3(Task 010)에서 Supabase 공개 버킷 URL로 교체한다.
const IMAGE_BASE_PATH = "/images"

// 값이 없으면 null을 반환하고, 화면은 ImagePanel + SVG 일러스트로 대체한다
export function getImageUrl(path: string | null | undefined): string | null {
  if (!path) return null
  return `${IMAGE_BASE_PATH}/${path.replace(/^\/+/, "")}`
}
