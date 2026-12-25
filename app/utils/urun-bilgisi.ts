import type { KatalogKarti } from '~/types/katalog'

const degerAl = (urun: KatalogKarti, ad: string) =>
  urun.ozellikler?.find(ozellik => ozellik.startsWith(ad + ': '))?.slice(ad.length + 2) ?? null

const turler = ['Kuru Şampuan', 'Şampuan', 'Saç Kremi', 'Losyon', 'Serum', 'Maskara', 'Ruj', 'Balsam']

/** Ürün tipi kayıtlı değilse ürün adında geçen tür kullanılır. */
const urunTipi = (urun: KatalogKarti) => degerAl(urun, 'Ürün Tipi') ?? turler.find(tur => urun.ad.includes(tur))

/** Renk adları katalogda numarayla başlar, örneğin "35. Gelincik Kırmızısı". */
const renkAdi = (urun: KatalogKarti) => /^\d/.test(urun.kartAciklamasi ?? '') ? urun.kartAciklamasi : null

const urunBilgileri: { ad: string, deger: (urun: KatalogKarti) => string | null | undefined }[] = [
  { ad: 'Ürün Tipi', deger: urunTipi },
  { ad: 'Renk', deger: renkAdi },
  { ad: 'Etki', deger: urun => degerAl(urun, 'Etki') },
  { ad: 'Saç Tipi', deger: urun => urun.kategori === 'Saç' ? urun.ciltTipi : null },
  { ad: 'Miktar', deger: urun => urun.miktar },
  { ad: 'Seri', deger: urun => urun.seri },
  { ad: 'Puan', deger: urun => urun.puan ? `${urun.puan} / 5` : null },
]

/** Danışman pencerelerinde gösterilen, katalogda kayıtlı ürün bilgileri. */
export const urunBilgisiListesi = (urun: KatalogKarti) =>
  urunBilgileri.flatMap(({ ad, deger }) => deger(urun) ? [{ ad, deger: deger(urun)! }] : [])

/** Seçilen ürünlerin en az birinde bulunan bilgileri satır satır verir. */
export const urunBilgisiSatirlari = (urunler: KatalogKarti[]) => urunBilgileri
  .map(({ ad, deger }) => ({ ad, degerler: urunler.map(urun => deger(urun) || '-') }))
  .filter(({ degerler }) => degerler.some(deger => deger !== '-'))

export const yuvarlakFiyat = (tutar?: number | null) => tutar == null ? '' : Math.round(tutar).toLocaleString('tr-TR') + ' TL'
