import type { MagazaKaydi } from '~/types/magaza'

/** Mağaza bilgileri referans sitedeki arama sonucundan elle yazılmıştır. */
export const magazalar: MagazaKaydi[] = [
  { slug: 'yves-rocher-magnesia', ad: 'Yves Rocher Magnesia', il: 'Manisa', ilce: 'Merkez', postaKodu: '45030', adres: ['2. Bölge Yenimahalle, Magnesia AVM', 'Zemin Kat, Mağaza No:Z21'], telefon: '0236 302 22 03', manisaUzakligi: 10.23, hizmet: 'Enstitü hizmeti olmayan mağazalar', saatler: Array.from({ length: 7 }, () => '10:00 - 22:00') },
  { slug: 'yves-rocher-forum-bornova', ad: 'Yves Rocher Forum Bornova', il: 'İzmir', ilce: 'Bornova', postaKodu: '35100', adres: ['Kazım Dirik Mahallesi, 372. Sokak, No:10', 'Forum Bornova AVM, D Blok, Mağaza:10 C'], telefon: '0232 373 45 64', manisaUzakligi: 34.29 },
  { slug: 'yves-rocher-westpark', ad: 'Yves Rocher Westpark', il: 'İzmir', ilce: 'Bayraklı', postaKodu: '35540', adres: ['Refik Şevket İnce Mahallesi, 2148/9 Sokak, No:1, Mağaza No:109'], telefon: '0232 502 75 25', manisaUzakligi: 34.31 },
  { slug: 'yves-rocher-point-bornova', ad: 'Yves Rocher Point Bornova', il: 'İzmir', ilce: 'Bornova', postaKodu: '35080', adres: ['Yeşilova Mahallesi, 4174 Sokak, No:4, Point Bornova AVM, Mağaza No:Z-/09'], telefon: '0232 502 22 60', manisaUzakligi: 35.66 },
  { slug: 'yves-rocher-ege-perla', ad: 'Yves Rocher Ege Perla', il: 'İzmir', ilce: 'Konak', postaKodu: '35530', adres: ['Çınarlı Mahallesi, Ozan Abay Caddesi', 'Ege Perla AVM, No:8/Z03'], telefon: '0232 290 56 70', manisaUzakligi: 36.93 },
  { slug: 'yves-rocher-kibris-sehitleri', ad: 'Yves Rocher Kıbrıs Şehitleri', il: 'İzmir', ilce: 'Konak', postaKodu: '35220', adres: ['Kıbrıs Şehitleri Caddesi, 1443 Sokak, No:5/A', 'Alsancak'], telefon: '0232 422 11 61', manisaUzakligi: 39.94 },
]
