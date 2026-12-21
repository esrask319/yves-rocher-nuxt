import { onerilenBBKrem } from '../app/data/onerilen-bb-krem'
import tumCiltVerisi from '../app/data/urun-tipine-gore.json'
import yuzTemizlemeKatalogVerisi from '../app/data/yuz-temizleyiciler-katalog.json'
import adventGorselleri from '../app/data/advent-galeri.json'
import bannerVerisi from '../app/data/bannerlar.json'
import hediyeVerisi from '../app/data/hediye-setleri.json'
import kampanyaVerisi from '../app/data/kampanyalar.json'
import kategoriVerisi from '../app/data/kategoriler.json'
import markaVerisi from '../app/data/markalar.json'
import ornekUrunVerisi from '../app/data/ornek-katalog-urunleri.json'
import { yuzTemizlemeUrunleri } from '../app/data/yuz-temizleme-urunleri'
import { yeniUrunler } from '../app/data/products'
import yilbasiVerisi from '../app/data/yilbasi-koleksiyonu.json'
import type { BannerYaniti, KampanyaOzeti, KatalogGrubu, KatalogGrubuBaglantisi, KatalogGrubuOzeti, KatalogKarti, KatalogUrunu } from '../app/types/katalog'

const ozelPuanlar: Record<string, { puan: number, yorumAdedi: number }> = {
  '18722': { puan: 1.5, yorumAdedi: 2 },
  '05523': { puan: 1, yorumAdedi: 1 },
  '20710': { puan: 5, yorumAdedi: 1 },
  '42678': { puan: 5, yorumAdedi: 1 },
  '41728': { puan: 5, yorumAdedi: 1 },
  '35672': { puan: 5, yorumAdedi: 1 },
  '45979': { puan: 3, yorumAdedi: 2 },
  '31088': { puan: 4.1, yorumAdedi: 10 },
  '33344': { puan: 5, yorumAdedi: 18 },
}
const yilbasiSerisiUrunKodlari = new Set([
  '18722', '05523', '04456', '61592', '61652',
  '37508', '51614', '21816', '20710', '42678',
  '41728', '35672', '49727', '35114', '49080',
  '02155', '30226', '45979', '01943', '29131',
  '44436', '30692', '46576', '58559', '00797',
  '31088', '33344', '9917231', '9917235', '9917233',
])
const gizliSeriUrunKodlari = new Set([
  '9917217', '9917234', '9917223', '9917224', '9917225',
  '9917221', '9917227', '9917229', '9917228', '9917230',
  '9917237', '9917239', '9917222', '9917220', '9917219',
  '9917236', '9917238', '9917218', '9999741', '9917232',
  '9917150',
])
const seriAdlari = new Map([
  ['02577', 'COMME UNE EVIDENCE'],
  ['02765', 'COMME UNE EVIDENCE'],
  ['9916915', 'COMME UNE EVIDENCE'],
  ['02538', 'PLEINES NATURES'],
  ['30855', 'PLEINES NATURES'],
  ['9916865', 'BOIS DE SAUGE'],
  ['9917125', 'COULEURS NATURE'],
  ['9999295', 'COULEURS NATURE'],
  ['9917031', 'BAIN DE NATURE'],
])
const ciltTipleri = new Map([
  ['21816', 'Tüm Cilt Tipleri'],
  ['20710', 'Tüm Cilt Tipleri'],
  ['42678', 'Tüm Cilt Tipleri'],
  ['41728', 'Tüm Cilt Tipleri'],
  ['35672', 'Tüm Cilt Tipleri'],
  ['49727', 'Tüm Cilt Tipleri'],
  ['30226', 'Tüm Cilt Tipleri'],
  ['45979', 'Tüm Cilt Tipleri'],
  ['29131', 'Tüm Cilt Tipleri'],
  ['44436', 'Tüm Cilt Tipleri'],
  ['30692', 'Tüm Cilt Tipleri'],
  ['46576', 'Tüm Cilt Tipleri'],
  ['35114', 'Tüm Cilt/Saç Tipleri'],
  ['49080', 'Tüm Cilt/Saç Tipleri'],
])
export const yilbasiKoleksiyonu: KatalogUrunu[] = yilbasiVerisi.map((urun) => {
  const seri = gizliSeriUrunKodlari.has(urun.id)
    ? null
    : seriAdlari.get(urun.id) ??
      (yilbasiSerisiUrunKodlari.has(urun.id)
        ? 'YILBAŞI ÖZEL KOLEKSİYONU'
        : urun.seri)
  return {
    ...urun,
    gorsel: '/images/katalog/' + urun.id + '.jpg',
    yedekGorsel: urun.gorsel,
    ...(urun.id === '18722' ? { galeri: adventGorselleri } : {}),
    seri: seri ?? null,
    ciltTipi: ciltTipleri.get(urun.id) ?? null,
    puan: ozelPuanlar[urun.id]?.puan ?? null,
    yorumAdedi: ozelPuanlar[urun.id]?.yorumAdedi ?? null,
  }
})

export const hediyeSetleri: KatalogUrunu[] = hediyeVerisi

export { yeniUrunler }

const eskiYuzTemizlemeKayitlari = new Map(yuzTemizlemeUrunleri.map(urun => [String(urun.id), urun]))
const ciltTemizlemeKatalogu: KatalogUrunu[] = yuzTemizlemeKatalogVerisi.map(urun => {
  const eskiKayit = eskiYuzTemizlemeKayitlari.get(urun.id)
  return {
    ...urun,
    kategori: 'Cilt BakÄ±mÄ±',
    galeri: eskiKayit?.gorseller?.map(src => ({ src, alt: urun.ad })),
  }
})

interface KaynakKategori extends KatalogGrubu {
  etiketler: string[]
  urunKodlari?: string[]
}

interface GrupKatalogu {
  bilgi: KatalogGrubuOzeti
  urunler: KatalogKarti[]
}

const kategoriler: KaynakKategori[] = kategoriVerisi
const markalar: KatalogGrubu[] = markaVerisi
const markaBaglantilari = new Map(markalar.map(({ slug, ad }) => [slug, { slug, ad }]))
const kategoriEslesmeleri = kategoriler.map((kategori) => ({
  kategori,
  etiketler: new Set(kategori.etiketler.map(etiket => etiket.toLocaleLowerCase('tr-TR'))),
}))

export function urunKategoriEtiketleri(urun: KatalogKarti): string[] {
  return [...(urun.kategori ? [urun.kategori] : []), ...(urun.kategoriler ?? [])]
}

const kategorilerBySlug = new Map(kategoriler.map(kategori => [kategori.slug, kategori]))

function kategoriBaglantilari(uyelikler: KaynakKategori[]): KatalogGrubuBaglantisi[] {
  const sluglar = new Set<string>()
  for (const uyelik of uyelikler) {
    let kategori: KaynakKategori | undefined = uyelik
    while (kategori && !sluglar.has(kategori.slug)) {
      sluglar.add(kategori.slug)
      kategori = kategori.ustSlug ? kategorilerBySlug.get(kategori.ustSlug) : undefined
    }
  }
  return kategoriler
    .filter(({ slug }) => sluglar.has(slug))
    .map(({ slug, ad }) => ({ slug, ad }))
}

function eskiUrunKategorileri(urun: KatalogKarti): KatalogGrubuBaglantisi[] {
  const kaynakEtiketler = urunKategoriEtiketleri(urun).map(etiket => etiket.toLocaleLowerCase('tr-TR'))
  const uyelikler = kategoriEslesmeleri
    .filter(({ kategori, etiketler }) => kategori.urunKodlari?.includes(urun.id) ||
      kaynakEtiketler.some(etiket => etiketler.has(etiket)))
    .map(({ kategori }) => kategori)
  return kategoriBaglantilari(uyelikler)
}

const ornekUrunler: KatalogKarti[] = ornekUrunVerisi.map((urun) => {
  const katalogKategorileri = kategoriBaglantilari(kategoriler.filter(kategori =>
    urun.kategoriSluglari.includes(kategori.slug) || kategori.urunKodlari?.includes(urun.id),
  ))

  return {
    id: urun.id,
    ad: urun.ad,
    miktar: urun.miktar,
    fiyat: urun.fiyat,
    gorsel: '',
    stokta: true,
    yeni: false,
    kategori: katalogKategorileri[0]?.ad,
    kategoriler: katalogKategorileri.map(kategori => kategori.ad),
    katalogKategorileri,
    marka: markaBaglantilari.get(urun.markaSlug),
  }
})

const urunlerById = new Map<string, KatalogKarti>()
for (const urun of [...yilbasiKoleksiyonu, ...hediyeSetleri, ...yeniUrunler, ...ciltTemizlemeKatalogu]) {
  if (urunlerById.has(urun.id)) continue
  urunlerById.set(urun.id, {
    ...urun,
    katalogKategorileri: eskiUrunKategorileri(urun),
    marka: markaBaglantilari.get('yves-rocher'),
  })
}
for (const urun of ornekUrunler) urunlerById.set(urun.id, urun)

const tipSlug = 'cilt-bakimi-urun-tipine-gore'
const tipGruplari = kategoriBaglantilari(kategoriler.filter(kategori => kategori.slug === tipSlug))
const tumCilt = tumCiltVerisi.map(urun => {
  const eski = urunlerById.get(urun.id) ?? urunlerById.get('product_' + urun.urunKodu)
  const gruplar = [...(eski?.katalogKategorileri ?? []), ...tipGruplari]
  const kart: KatalogKarti = {
    ...eski,
    ...urun,
    id: eski?.id ?? urun.id,
    kategori: 'Cilt Bakımı',
    katalogKategorileri: [...new Map(gruplar.map(kategori => [kategori.slug, kategori])).values()],
    marka: markaBaglantilari.get('yves-rocher'),
  }
  urunlerById.set(kart.id, kart)
  return kart
})

export const katalogUrunleri = [...urunlerById.values()]

function grupKataloglariniOlustur(
  gruplar: KatalogGrubu[],
  uyeMi: (urun: KatalogKarti, slug: string) => boolean,
): Map<string, GrupKatalogu> {
  return new Map(gruplar.map(({ slug, ad, aciklama, ornek, ustSlug }) => {
    const urunler = katalogUrunleri.filter(urun => uyeMi(urun, slug))
    return [slug, { bilgi: { slug, ad, aciklama, ornek, ustSlug, urunAdedi: urunler.length }, urunler }]
  }))
}

export const kategoriKataloglari = grupKataloglariniOlustur(kategoriler, (urun, slug) =>
  urun.katalogKategorileri?.some(kategori => kategori.slug === slug) ?? false,
)
const tipKatalogu = kategoriKataloglari.get(tipSlug)
if (tipKatalogu) {
  tipKatalogu.urunler = tumCilt
  tipKatalogu.bilgi.urunAdedi = tumCilt.length
  tipKatalogu.bilgi.ad = 'ÜRÜN TİPİNE GÖRE'
}
const yuzTemizleyiciler = kategoriKataloglari.get('yuz-temizleyiciler')
if (yuzTemizleyiciler) {
  const sira = new Map(yuzTemizlemeKatalogVerisi.map((urun, index) => [urun.id, index]))
  yuzTemizleyiciler.urunler.sort((a, b) => (sira.get(a.id) ?? Infinity) - (sira.get(b.id) ?? Infinity))
}
export const markaKataloglari = grupKataloglariniOlustur(markalar, (urun, slug) => urun.marka?.slug === slug)

const hediyeSetiKodlari = new Set(hediyeSetleri.map(urun => urun.id))
const kampanyaUrunKaynaklari = {
  'adet-indirimi': katalogUrunleri.filter(urun => urun.koleksiyonKampanyasi?.birimFiyat != null),
  'hediye-setleri': katalogUrunleri.filter(urun => hediyeSetiKodlari.has(urun.id)),
  secki: katalogUrunleri,
}

type KampanyaKaynagi = keyof typeof kampanyaUrunKaynaklari

interface KaynakKampanya extends Omit<KampanyaOzeti, 'urunAdedi'> {
  kaynak: KampanyaKaynagi
  kategoriSluglari?: string[]
  urunKodlari?: string[]
}

const kampanyalar = kampanyaVerisi as KaynakKampanya[]

export const kampanyaKataloglari = new Map(kampanyalar.map(({ kaynak, kategoriSluglari, urunKodlari, ...kampanya }) => {
  const urunler = kampanyaUrunKaynaklari[kaynak].filter(urun =>
    (!urunKodlari || urunKodlari.includes(urun.id)) &&
    (!kategoriSluglari || urun.katalogKategorileri?.some(kategori => kategoriSluglari.includes(kategori.slug))),
  )
  const bilgi: KampanyaOzeti = { ...kampanya, urunAdedi: urunler.length }
  return [kampanya.slug, { bilgi, urunler }]
}))

export const bannerlar: BannerYaniti = bannerVerisi

export function katalogUrunuBul(id: string) {
  if (id === onerilenBBKrem.id) return onerilenBBKrem as KatalogKarti
  return urunlerById.get(id) ?? katalogUrunleri.find(urun => urun.urunKodu === id)
}
