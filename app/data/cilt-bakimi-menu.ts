import kategoriVerisi from './kategoriler.json'
import type { MenuPaneliGrubu } from '~/types/menu-paneli'

export const ciltBakimiYolu = '/kategori/cilt-bakimi'

export function ciltBakimiAramaYolu(arama: string) {
  return ciltBakimiYolu + '?ara=' + encodeURIComponent(arama)
}

function grup(ad: string, slug: string, baglantilar: [ad: string, hedef: string][]): MenuPaneliGrubu {
  return {
    ad,
    yol: ciltBakimiYolu + '-' + slug,
    tumu: ciltBakimiYolu + '-' + slug,
    baglantilar: baglantilar.map(([baslik, hedef]) => ({
      ad: baslik,
      yol: hedef.startsWith('/') ? hedef : ciltBakimiAramaYolu(hedef),
    })),
  }
}

const ciltUrunTipiSluglari = [
  'yuz-temizleyiciler', 'goz-makyaj-temizleyici', 'micellar-su-ve-tonik', 'yuz-maskeleri',
  'yuz-nemlendiricileri', 'nemlendirici-gece-kremi', 'goz-kremi', 'yuz-serumlari',
  'gunes-koruyucu-krem-ve-losyon', 'bb-krem',
]

export const ciltUrunTipiGrubu = grup('Ürün tipine göre', 'urun-tipine-gore',
  ciltUrunTipiSluglari.flatMap((slug): [string, string][] => {
    const kategori = kategoriVerisi.find(kayit => kayit.slug === slug)
    return kategori ? [[kategori.ad, '/kategori/' + slug]] : []
  }),
)

function altKategoriliGrup(ad: string, slug: string) {
  const ustSlug = 'cilt-bakimi-' + slug
  return grup(ad, slug, kategoriVerisi
    .filter(kategori => 'ustSlug' in kategori && kategori.ustSlug === ustSlug && !('menudeGizli' in kategori))
    .map(kategori => [kategori.ad, '/kategori/' + kategori.slug]))
}

export const ciltBakimiGruplari = [
  ciltUrunTipiGrubu,
  altKategoriliGrup('İhtiyaca göre', 'ihtiyaca-gore'),
  altKategoriliGrup('Cilt tipine göre', 'cilt-tipine-gore'),
  altKategoriliGrup('Seriye göre', 'seriye-gore'),
]
