import type { KargoKodu, SiparisKalemi } from '~/types/siparis'
import type { SepetKalemi } from '~/types/urun'
import { sepetBirimFiyati } from '~/utils/sepet'

export const kargoSecenekleri: ReadonlyArray<{ kod: KargoKodu, ad: string, sure: string }> = [
  { kod: 'standart', ad: 'Standart kargo', sure: '3–5 iş günü' },
  { kod: 'hizli', ad: 'Hızlı kargo', sure: '1–2 iş günü' },
]

const tl = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })

export function kurusuGoster(kurus: number): string {
  return tl.format(kurus / 100)
}

export function kargoKurus(kod: KargoKodu, araToplamKurus: number): number {
  if (kod === 'hizli') return 9900
  return araToplamKurus >= 150000 ? 0 : 5900
}

export function siparisKalemleri(kalemler: SepetKalemi[]): SiparisKalemi[] {
  return kalemler.map(kalem => ({
    urunId: kalem.urun.id,
    ad: kalem.urun.ad,
    adet: kalem.adet,
    birimKurus: Math.round(sepetBirimFiyati(kalem) * 100),
  }))
}

export function siparisAraToplamKurus(kalemler: SiparisKalemi[]): number {
  return kalemler.reduce((toplam, kalem) => toplam + kalem.birimKurus * kalem.adet, 0)
}
