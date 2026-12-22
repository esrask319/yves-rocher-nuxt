import { describe, expect, it } from 'vitest'
import { magazalar } from '~/data/magazalar'
import { magazaAra } from '~/utils/magaza'

const ara = (metin: string) => magazaAra(magazalar, metin)

describe('mağaza arama', () => {
  it('büyük harf ve Türkçe karakterden etkilenmez', () => {
    expect(ara('DİYARBAKIR')).toHaveLength(3)
    expect(ara('diyarbakir')).toHaveLength(3)
  })

  it('posta koduyla mağazayı bulur', () => {
    expect(ara('41400').map(magaza => magaza.ilce)).toEqual(['Gebze'])
  })

  it('Manisa aramasında en yakın mağazayı başa koyar', () => {
    expect(ara('45050 Şehzadeler')[0]?.ad).toBe('Yves Rocher Magnesia')
  })

  it('eşleşme yoksa boş liste döndürür', () => {
    expect(ara('Van')).toEqual([])
    expect(ara('  ')).toEqual([])
  })
})
