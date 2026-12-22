import type { KargoKodu, SiparisKalemi } from '~/types/siparis'
import type { SepetKalemi } from '~/types/urun'
import { sepetBirimFiyati } from '~/utils/sepet'

export const kargoSecenekleri: ReadonlyArray<{ kod: KargoKodu, ad: string, sure: string }> = [
  { kod: 'standart', ad: 'HepsiJet', sure: '3–5 iş günü' },
]

export function kurusuGoster(kurus: number): string {
  return (kurus / 100).toFixed(2) + ' TL'
}

export const ucretsizKargoSiniriKurus = 150000

/** 1.500 TL ve üzeri siparişlerde kargo ücretsizdir. Tutarlar `firestore.rules` ile aynı olmalı. */
export function kargoKurus(araToplamKurus: number): number {
  return araToplamKurus >= ucretsizKargoSiniriKurus ? 0 : 6990
}

export function siparisKalemleri(kalemler: SepetKalemi[]): SiparisKalemi[] {
  return kalemler.map(kalem => ({
    urunId: kalem.urun.id,
    ad: kalem.urun.ad,
    adet: kalem.adet,
    birimKurus: Math.round(sepetBirimFiyati(kalem) * 100),
    ...(kalem.urun.fiyatKarsilastirmasi
      ? { oncekiBirimKurus: Math.round(kalem.urun.fiyatKarsilastirmasi.oncekiFiyat * 100) } : {}),
    ...(kalem.urun.miktar ? { miktar: kalem.urun.miktar } : {}),
    ...(kalem.urun.gorsel ? { gorsel: kalem.urun.gorsel } : {}),
  }))
}

export function siparisAraToplamKurus(kalemler: SiparisKalemi[]): number {
  return kalemler.reduce((toplam, kalem) => toplam + kalem.birimKurus * kalem.adet, 0)
}

/** Kampanya indirimleri düşülmeden önceki toplam */
export function indirimsizToplamKurus(kalemler: SiparisKalemi[]): number {
  return kalemler.reduce((toplam, kalem) => toplam + Math.max(kalem.oncekiBirimKurus ?? 0, kalem.birimKurus) * kalem.adet, 0)
}
