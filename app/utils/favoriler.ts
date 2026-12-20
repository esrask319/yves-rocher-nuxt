import type { FavoriUrun } from '~/types/hesap-verileri'

export function favorileriOku(veri: unknown): FavoriUrun[] {
  if (!Array.isArray(veri)) return []
  const kayitlar = new Map<string, FavoriUrun>()
  for (const item of veri as unknown[]) {
    if (typeof item !== 'object' || item === null) continue
    const { id, ad, yol, gorsel } = item as Partial<FavoriUrun>
    if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(id) ||
        typeof ad !== 'string' || !ad || typeof yol !== 'string' ||
        !/^\/(?:urun\/[A-Za-z0-9_-]{1,64}|AdventCalendar|yilbasi-ozel-koleksiyonu)$/.test(yol)) continue
    const urun: FavoriUrun = { id, ad, yol }
    if (typeof gorsel === 'string' && /^(?:\/images\/|https:\/\/)/.test(gorsel)) urun.gorsel = gorsel
    kayitlar.set(id, urun)
  }
  return [...kayitlar.values()]
}
