import { describe, expect, it } from 'vitest'
import type { SepetKalemi } from '~/types/urun'
import { sepetBirimFiyati, sepetKalemleriniOku, sepetleriBirlestir, sepetSatirTutari, sepetStokSiniri } from '~/utils/sepet'

const urun = { id: '50787', ad: 'Parlak Kalem Ruj', fiyat: 100, stokta: true }
const kalem = (adet: number, ek = {}): SepetKalemi => ({ urun: { ...urun, ...ek }, adet })

describe('sepet hesapları', () => {
  it('satır tutarını kuruş olarak hesaplar', () => {
    expect(sepetSatirTutari(kalem(3, { fiyat: 239.94 }))).toBe(71982)
  })

  it('kampanya fiyatını yalnızca yeterli adette uygular', () => {
    const kampanya = { enAzAdet: 2, birimFiyat: 80 }
    expect(sepetBirimFiyati(kalem(1, { kampanya }))).toBe(100)
    expect(sepetBirimFiyati(kalem(2, { kampanya }))).toBe(80)
  })

  it('misafir ve hesap sepetini birleştirirken yüksek adedi korur', () => {
    const sonuc = sepetleriBirlestir([kalem(1)], [kalem(3), { urun: { ...urun, id: '2' }, adet: 1 }])
    expect(sonuc.map(satir => satir.adet)).toEqual([3, 1])
  })

  it('stokta olmayan ürünün eklenmesine izin vermez', () => {
    expect(sepetStokSiniri({ ...urun, stokta: false, stok: 5 })).toBe(0)
    expect(sepetStokSiniri({ ...urun, stok: 5 })).toBe(5)
  })

  it('bozuk sepet kayıtlarını atlar', () => {
    expect(sepetKalemleriniOku([{ urun, adet: 1 }, { urun, adet: 0 }, { urun: { ad: 'Kodsuz' }, adet: 1 }, null])).toHaveLength(1)
  })
})
