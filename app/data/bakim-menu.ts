import { ciltBakimiGruplari, ciltBakimiYolu } from './cilt-bakimi-menu'
import type { BakimMenusu, MenuPaneliGrubu } from '~/types/menu-paneli'

export const sacYolu = '/kategori/sac'

function sacGrubu(ad: string, slug: string, secenekler: [ad: string, hedef: string][]): MenuPaneliGrubu {
  const tumu = sacYolu + '-' + slug
  return {
    ad,
    yol: tumu,
    tumu,
    baglantilar: secenekler.map(([baslik, hedef]) => ({
      ad: baslik,
      yol: hedef.startsWith('/') ? hedef : tumu + '?ara=' + encodeURIComponent(hedef),
    })),
  }
}

export const sacGruplari = [
  sacGrubu('Ürüne göre', 'urune-gore', [
    ['Şampuan', '/kategori/sampuanlar'],
    ['Saç Kremi', '/kategori/sac-kremleri'],
    ['Saç Maskesi', '/kategori/sac-maskeleri'],
    ['Durulanan Saç Sirkesi', 'sirke'],
    ['Uzman Saç Bakımı', '/kategori/sac-serumlari'],
    ['Saç Problemlerine Özel', '/kategori/sac-ihtiyaca-gore'],
    ['Katı Şampuan', 'katı şampuan'],
  ]),
  sacGrubu('İhtiyaca göre', 'ihtiyaca-gore', [
    ['Besleyici Saç Bakımı', 'besleyici'],
    ['Onarıcı Saç Bakımı', 'onarıcı'],
    ['Parlaklık Veren Saç Bakımı', 'parlaklık'],
    ['Arındırıcı Saç Bakımı', 'arındırıcı'],
    ['Hacim Saç Bakımı', 'hacim'],
    ['Kepek Önleyici Saç Bakımı', 'kepek'],
    ['Saç Dökülmesine Karşı Saç Bakımı', 'dökülmesine karşı'],
    ['Yatıştırıcı/Elektriklenme Karşıtı Bakımı', 'elektriklenme'],
  ]),
  sacGrubu('Saç tipine göre', 'sac-tipine-gore', [
    ...['Normal', 'İnce Telli', 'Kuru', 'Yağlı', 'Yıpranmış', 'Boyalı', 'Cansız', 'Kıvırcık', 'Asi ve Kabarık']
      .map((tip): [string, string] => [tip + ' Saçlar için Saç Bakımı', tip.toLocaleLowerCase('tr-TR') + ' saç']),
  ]),
  sacGrubu('Erkek saç bakımı', 'erkek-sac-bakimi', [
    ['Erkek Şampuan', 'şampuan'],
    ['Erkekler İçin Uzman Saç Bakımı', 'uzman'],
  ]),
]

export const bakimMenuleri = new Map<string, BakimMenusu>([
  [ciltBakimiYolu, {
    gorselDizini: 'cilt-bakimi',
    etiket: 'Cilt bakımı seçkileri',
    gruplar: ciltBakimiGruplari,
    kartlar: [
      { ad: 'Cilt Bakım Rutininizi Keşfedin', gorsel: 'bakim-rutini', yol: '/cilt-analizi' },
      { ad: 'En Çok Satanlar', gorsel: 'en-cok-satanlar', yol: ciltBakimiYolu },
      { ad: 'Yeni Ürünler', gorsel: 'yeni-urunler', yol: '/yeni-urunler' },
    ],
  }],
  [sacYolu, {
    gorselDizini: 'sac',
    etiket: 'Saç bakımı seçkileri',
    gruplar: sacGruplari,
    kartlar: [
      { ad: 'Saç Bakım Rutininizi Keşfedin', gorsel: 'bakim-rutini', yol: sacYolu + '-sac-tipine-gore' },
      { ad: 'En Çok Satanlar', gorsel: 'en-cok-satanlar', yol: sacYolu },
      { ad: 'Yeni Ürünler', gorsel: 'yeni-urunler', yol: '/yeni-urunler' },
    ],
  }],
])
