import type { MagazaKaydi } from '~/types/magaza'

export function sadelestir(metin: string) {
  return metin.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i')
}

/** Manisa ve ilçelerinden arayana yakındaki mağazalar uzaklığına göre listelenir. */
export function manisaAramasiMi(arama: string) {
  return /\b45\d{3}\b|manisa|sehzadeler|yunusemre/.test(sadelestir(arama))
}

export function magazaAra(magazalar: MagazaKaydi[], arama: string) {
  if (manisaAramasiMi(arama)) {
    return magazalar.filter(magaza => magaza.manisaUzakligi).sort((a, b) => (a.manisaUzakligi ?? 0) - (b.manisaUzakligi ?? 0))
  }
  const kelimeler = sadelestir(arama).split(/[^a-z0-9]+/).filter(Boolean)
  return magazalar.filter((magaza) => {
    const metin = sadelestir([magaza.ad, magaza.il, magaza.ilce, magaza.postaKodu, ...magaza.adres].join(' '))
    return kelimeler.length > 0 && kelimeler.every(kelime => metin.includes(kelime))
  })
}

function haritaSorgusu(magaza: MagazaKaydi) {
  return encodeURIComponent(`Yves Rocher, ${magaza.adres.join(' ')}, ${magaza.postaKodu} ${magaza.ilce}/${magaza.il}`)
}

export function yolTarifiAdresi(magaza: MagazaKaydi) {
  return 'https://www.google.com/maps/search/?api=1&query=' + haritaSorgusu(magaza)
}

export function haritaAdresi(magaza: MagazaKaydi) {
  return 'https://www.google.com/maps?hl=tr&z=15&output=embed&q=' + haritaSorgusu(magaza)
}
