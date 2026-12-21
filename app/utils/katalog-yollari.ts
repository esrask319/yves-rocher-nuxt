import type { KatalogFiltreleri, KatalogGrubu, KatalogSiralama } from '~/types/katalog'
import kategoriVerisi from '~/data/kategoriler.json'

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
    .filter(kategori => kategori.ustSlug === ustSlug)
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
  const deger = degerler.siralama
  const siralama: KatalogSiralama = deger === 'artan' || deger === 'azalan' ? deger : ''
  return {
    ara: aramaMetniniAl(degerler.ara),
    kategori: aramaMetniniAl(degerler.kategori) || undefined,
    minFiyat: katalogFiyatiniAl(degerler.minFiyat),
    maxFiyat: katalogFiyatiniAl(degerler.maxFiyat),
    siralama,
  }
}

export function katalogSorguParametreleri(filtreler: KatalogFiltreleri) {
  return {
    ara: filtreler.ara || undefined,
    kategori: filtreler.kategori || undefined,
    minFiyat: filtreler.minFiyat || undefined,
    maxFiyat: filtreler.maxFiyat || undefined,
    siralama: filtreler.siralama || undefined,
  }
}
