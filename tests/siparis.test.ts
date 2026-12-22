import { describe, expect, it } from 'vitest'
import { kargoKurus, siparisAraToplamKurus } from '~/utils/siparis'

describe('sipariş tutarı', () => {
  it('1.500 TL altında kargo ücreti ekler', () => {
    expect(kargoKurus(149999)).toBe(6990)
  })

  it('1.500 TL ve üzerinde kargoyu ücretsiz yapar', () => {
    expect(kargoKurus(150000)).toBe(0)
  })

  it('ara toplamı adetlerle birlikte hesaplar', () => {
    expect(siparisAraToplamKurus([
      { urunId: '1', ad: 'Ruj', adet: 2, birimKurus: 23994 },
      { urunId: '2', ad: 'Krem', adet: 1, birimKurus: 50000 },
    ])).toBe(97988)
  })
})
