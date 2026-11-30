/**
 * Dizine açık semt sayfaları (2026-11-30).
 *
 * 151 semt sayfası aynı gün yayına girdi ve birbirine benziyor; genç bir sitede
 * Google bunların çoğunu "tarandı, dizine eklenmedi" diye bekletiyor ve ilçe,
 * rota ve hizmet sayfalarının da önünü tıkıyor. Bu yüzden semtler şimdilik
 * noindex ve sitemap dışında. Sayfalar silinmedi, ilçe sayfalarından link
 * almaya devam ediyor (follow).
 *
 * Bir semte özgün, elle yazılmış içerik eklendikçe adresini buraya
 * "ilce-path/semt-slug" biçiminde ekle (ör. 'cankaya-evden-eve-nakliyat/ayranci').
 * Eklenen semt otomatik olarak index olur ve sitemap'e girer. 10'ar 10'ar aç.
 */
export const indexedNeighborhoods: ReadonlySet<string> = new Set<string>([])

export function isNeighborhoodIndexed(districtPath: string, semtSlug: string): boolean {
  return indexedNeighborhoods.has(`${districtPath}/${semtSlug}`)
}
