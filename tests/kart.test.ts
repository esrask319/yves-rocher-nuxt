import { describe, expect, it } from 'vitest'
import { denemeKartNumarasi, kartHatalari, kartNumarasiniBicimle, sonKullanmayiBicimle } from '~/utils/kart'

const bugun = new Date(2026, 11, 22)
const kart = { adSoyad: 'Deneme Kullanıcı', numara: denemeKartNumarasi, sonKullanma: '12/30', cvv: '123' }

describe('deneme kartı', () => {
  it('numarayı ve tarihi yazarken biçimlendirir', () => {
    expect(kartNumarasiniBicimle('4242424242424242')).toBe('4242 4242 4242 4242')
    expect(sonKullanmayiBicimle('1230')).toBe('12/30')
  })

  it('deneme kartını kabul eder', () => {
    expect(kartHatalari(kart, bugun)).toEqual({})
  })

  it('başka kart numarasını reddeder', () => {
    expect(kartHatalari({ ...kart, numara: '1111 2222 3333 4444' }, bugun)).toHaveProperty('numara')
  })

  it('tarihi geçmiş kartı ve eksik güvenlik kodunu reddeder', () => {
    expect(Object.keys(kartHatalari({ ...kart, sonKullanma: '11/26', cvv: '12' }, bugun))).toEqual(['sonKullanma', 'cvv'])
  })
})
