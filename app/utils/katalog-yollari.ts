import type { KatalogFiltreleri, KatalogGrubu, KatalogSiralama } from '~/types/katalog'
import kategoriVerisi from '~/data/kategoriler.json'

export const katalogSiralamalari: readonly { deger: KatalogSiralama, ad: string }[] = [
  { deger: '', ad: 'Önerilen sıralama' },
  { deger: 'begeni', ad: 'En beğenilenler' },
  { deger: 'ad-artan', ad: 'İsme göre (A-Z)' },
  { deger: 'ad-azalan', ad: 'İsme göre (Z-A)' },
  { deger: 'artan', ad: 'Fiyata göre - Artan' },
  { deger: 'azalan', ad: 'Fiyata göre - Azalan' },
]

export const aramaMetniSiniri = 100

export function aramaMetniniAl(deger: unknown): string {
  return typeof deger === 'string' ? deger.trim().slice(0, aramaMetniSiniri) : ''
}

export function urunDetayYolu(id: string | number): string {
  return '/urun/' + encodeURIComponent(String(id))
}

const kategoriler: readonly KatalogGrubu[] = kategoriVerisi

export function altKategoriBaglantilari(ustSlug: string) {
  return kategoriler
    .filter(kategori => kategori.ustSlug === ustSlug && !kategori.menudeGizli)
    .map(({ ad, slug }) => ({ ad, yol: '/kategori/' + slug }))
}

export function ustKategoriBaglantisi(slug: string) {
  const ustSlug = kategoriler.find(kategori => kategori.slug === slug)?.ustSlug
  const ust = kategoriler.find(kategori => kategori.slug === ustSlug)
  return ust ? { ad: ust.ad, yol: '/kategori/' + ust.slug } : undefined
}

const fiyatSorguBicimi = new Intl.NumberFormat('en-US', { useGrouping: false, maximumFractionDigits: 2 })

function katalogFiyatiniAl(deger: unknown): string {
  if (typeof deger !== 'string' || !deger.trim()) return ''
  const miktar = Number(deger.replace(',', '.'))
  return Number.isFinite(miktar) && miktar >= 0 ? fiyatSorguBicimi.format(miktar) : ''
}

export function katalogFiltreleriniAl(degerler: Readonly<Record<string, unknown>>): KatalogFiltreleri {
  const siralama = katalogSiralamalari.find(({ deger }) => deger === degerler.siralama)?.deger ?? ''
  return {
    ara: aramaMetniniAl(degerler.ara),
    kategori: [degerler.kategori].flat().filter((deger): deger is string => typeof deger === 'string' && Boolean(deger.trim())),
    minFiyat: katalogFiyatiniAl(degerler.minFiyat),
    maxFiyat: katalogFiyatiniAl(degerler.maxFiyat),
    siralama,
  }
}

export function seciliKategoriler(filtreler: KatalogFiltreleri): Set<string> {
  return new Set(filtreler.kategori.flatMap(grup => grup.split('|')))
}

/** Bir filtre grubundaki seçimi değiştirir, diğer grupların seçimlerini korur. */
export function kategoriSec(filtreler: KatalogFiltreleri, grupDegerleri: string[], secilenler: string[]): KatalogFiltreleri {
  const digerleri = filtreler.kategori.filter(grup => !grup.split('|').some(deger => grupDegerleri.includes(deger)))
  return { ...filtreler, kategori: secilenler.length ? [...digerleri, secilenler.join('|')] : digerleri }
}

export function katalogSorguParametreleri(filtreler: KatalogFiltreleri) {
  return {
    ara: filtreler.ara || undefined,
    kategori: filtreler.kategori.length ? filtreler.kategori : undefined,
    minFiyat: filtreler.minFiyat || undefined,
    maxFiyat: filtreler.maxFiyat || undefined,
    siralama: filtreler.siralama || undefined,
  }
}
