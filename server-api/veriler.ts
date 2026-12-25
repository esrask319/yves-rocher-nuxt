import anaSayfaVerisi from '../app/data/ana-sayfa-urunleri.json'
import onerilenBBKrem from '../app/data/onerilen-bb-krem.json'
import ciltMiniVerisi from '../app/data/cilt-bakimi-mini-urunler.json'
import ciltSiraVerisi from '../app/data/cilt-bakimi-siralari.json'
import makyajFiltreVerisi from '../app/data/makyaj-filtreleri.json'
import makyajSiraVerisi from '../app/data/makyaj-siralari.json'
import makyajVerisi from '../app/data/makyaj-urunleri.json'
import oneCikanCesitVerisi from '../app/data/one-cikan-cesitler.json'
import menuFiltreVerisi from '../app/data/menu-bolumleri-filtreleri.json'
import menuSiraVerisi from '../app/data/menu-bolumleri-siralari.json'
import menuVerisi from '../app/data/menu-bolumleri-urunleri.json'
import parfumFiltreVerisi from '../app/data/parfum-filtreleri.json'
import parfumSiraVerisi from '../app/data/parfum-siralari.json'
import parfumVerisi from '../app/data/parfum-urunleri.json'
import renkVerisi from '../app/data/renk-secenekleri.json'
import sacSiraVerisi from '../app/data/sac-siralari.json'
import sacVerisi from '../app/data/sac-urunleri.json'
import tumCiltVerisi from '../app/data/urun-tipine-gore.json'
import yuzTemizlemeKatalogVerisi from '../app/data/yuz-temizleyiciler-katalog.json'
import adventGorselleri from '../app/data/advent-galeri.json'
import bannerVerisi from '../app/data/bannerlar.json'
import hediyeVerisi from '../app/data/hediye-setleri.json'
import kampanyaVerisi from '../app/data/kampanyalar.json'
import kategoriVerisi from '../app/data/kategoriler.json'
import markaVerisi from '../app/data/markalar.json'
import ornekUrunVerisi from '../app/data/ornek-katalog-urunleri.json'
import yuzTemizlemeUrunleri from '../app/data/yuz-temizleme-urunleri.json'
import { yeniUrunler } from '../app/data/products'
import yilbasiVerisi from '../app/data/yilbasi-koleksiyonu.json'
import type { AnaSayfaUrunleri, BannerYaniti, KampanyaOzeti, KatalogGrubu, KatalogGrubuBaglantisi, KatalogGrubuOzeti, KatalogKarti, KatalogUrunu, RenkSecenegi } from '../app/types/katalog'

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
    kategori: 'Cilt Bakımı',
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

interface BakimBolumu {
  ad: string
  slug: string
  siralar: Map<string, string[]>
  urunler: (KatalogKarti & { urunKodu: string })[]
}

const bakimBolumleri: BakimBolumu[] = [
  { ad: 'Cilt Bakımı', slug: 'cilt-bakimi', siralar: new Map(Object.entries(ciltSiraVerisi)), urunler: [...tumCiltVerisi, ...ciltMiniVerisi] },
  { ad: 'Saç', slug: 'sac', siralar: new Map(Object.entries(sacSiraVerisi)), urunler: sacVerisi },
  { ad: 'Makyaj', slug: 'makyaj', siralar: new Map(Object.entries(makyajSiraVerisi)), urunler: makyajVerisi },
  { ad: 'Parfüm', slug: 'parfum', siralar: new Map(Object.entries(parfumSiraVerisi)), urunler: parfumVerisi },
  { ad: 'Vücut & Banyo', slug: 'vucut-banyo', siralar: new Map(Object.entries(menuSiraVerisi)), urunler: menuVerisi },
]
for (const urun of urunlerById.values()) {
  urun.katalogKategorileri = urun.katalogKategorileri?.filter(({ slug }) => !bakimBolumleri.some(({ siralar }) => siralar.has(slug)))
}

/** Menü gruplarının "Tümünü gör" sayfaları referans sitedeki gibi büyük harfli başlık kullanır. */
const buyukBaslikliGruplar = new Set([
  'cilt-bakimi-urun-tipine-gore', 'cilt-bakimi-ihtiyaca-gore', 'cilt-bakimi-cilt-tipine-gore', 'cilt-bakimi-seriye-gore',
  'sac-urune-gore', 'sac-ihtiyaca-gore', 'sac-sac-tipine-gore', 'sac-erkek-sac-bakimi',
  'ten-makyaji', 'dudak-makyaji', 'goz-makyaji', 'tirnak-makyaji',
  'parfum-serisine-gore', 'koku-ailesine-gore', 'erkek-parfumleri',
  'vucut-bakimi', 'selulit-karsiti-ve-sikilastirici-bakim', 'banyo', 'doga-icin', 'gunes-ihtiyaca-gore', 'erkek-urune-gore',
])
const bakimUrunleriByKod = new Map<string, KatalogKarti>()
for (const bolum of bakimBolumleri) {
  for (const urun of bolum.urunler) {
    const eski = urunlerById.get(urun.id) ?? urunlerById.get('product_' + urun.urunKodu)
    const kart: KatalogKarti = {
      ...eski,
      ...urun,
      id: eski?.id ?? urun.id,
      kategori: urun.kategori ?? bolum.ad,
      marka: markaBaglantilari.get('yves-rocher'),
    }
    urunlerById.set(kart.id, kart)
    bakimUrunleriByKod.set(urun.urunKodu, kart)
  }
}
// Yılbaşı ürünleri ve setleri kendi kayıtlarını kullanır. Bir ürün birden çok bölümde bulunabilir.
const siradakiUrun = (kod: string) => bakimUrunleriByKod.get(kod) ?? urunlerById.get(kod)
for (const { siralar } of bakimBolumleri) {
  for (const [slug, kodlar] of siralar) {
    const kategori = kategorilerBySlug.get(slug)
    if (!kategori) continue
    for (const kod of kodlar) {
      const urun = siradakiUrun(kod)
      if (!urun) continue
      const gruplar = [...(urun.katalogKategorileri ?? []), ...kategoriBaglantilari([kategori])]
      urun.katalogKategorileri = [...new Map(gruplar.map(grup => [grup.slug, grup])).values()]
    }
  }
}
for (const [filtre, degerler] of [...Object.entries(makyajFiltreVerisi), ...Object.entries(parfumFiltreVerisi), ...Object.entries(menuFiltreVerisi)]) {
  for (const [ad, kodlar] of Object.entries(degerler)) {
    for (const kod of kodlar) {
      const urun = siradakiUrun(kod)
      if (urun) urun.ozellikler = [...(urun.ozellikler ?? []), filtre + ': ' + ad]
    }
  }
}

// Öne Çıkanlar şeridindeki renk çeşitlerinin kategori listesinde yeri yoktur, yalnızca detay sayfaları açılır.
for (const urun of oneCikanCesitVerisi) {
  if (urunlerById.has(urun.id)) continue
  urunlerById.set(urun.id, { ...urun, kategori: 'Makyaj', marka: markaBaglantilari.get('yves-rocher') })
}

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
for (const bolum of bakimBolumleri) {
  for (const [slug, kodlar] of bolum.siralar) {
    const katalog = kategoriKataloglari.get(slug)
    if (!katalog) continue
    katalog.urunler = kodlar.flatMap(kod => siradakiUrun(kod) ?? [])
    katalog.bilgi.urunAdedi = katalog.urunler.length
    if (buyukBaslikliGruplar.has(slug)) {
      katalog.bilgi.ad = katalog.bilgi.ad.toLocaleUpperCase('tr-TR')
    }
  }
}
export const markaKataloglari = grupKataloglariniOlustur(markalar, (urun, slug) => urun.marka?.slug === slug)

const hediyeSetiKodlari = new Set(hediyeSetleri.map(urun => urun.id))
const kampanyaUrunKaynaklari = {
  'adet-indirimi': katalogUrunleri.filter(urun => urun.koleksiyonKampanyasi?.birimFiyat != null),
  'hediye-setleri': katalogUrunleri.filter(urun => hediyeSetiKodlari.has(urun.id)),
  indirimli: katalogUrunleri.filter(urun => urun.fiyatKarsilastirmasi != null && urun.stokta),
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
export const anaSayfaUrunleri: AnaSayfaUrunleri = anaSayfaVerisi

const renkGruplari = Object.entries<RenkSecenegi[]>(renkVerisi)

export function renkSecenekleriBul(kod: string): RenkSecenegi[] {
  return renkGruplari.find(([, renkler]) => renkler.some(({ id }) => id === kod))?.[1] ?? []
}

/** Listelerde yer almayan renk çeşitleri ana ürünün bilgileriyle açılır. */
function renkCesidiBul(id: string): KatalogKarti | undefined {
  const [anaKod, renkler] = renkGruplari.find(([, grup]) => grup.some(renk => renk.id === id)) ?? []
  const ana = anaKod ? bakimUrunleriByKod.get(anaKod) : undefined
  const renk = renkler?.find(secenek => secenek.id === id)
  if (!ana || !renk) return
  return {
    ...ana,
    id,
    urunKodu: id,
    ad: ana.ad + ' - ' + renk.ad,
    kartAdi: ana.ad,
    kartAciklamasi: renk.ad,
    renkEtiketi: undefined,
    gorsel: 'https://www.yvesrocher.com.tr/image/product/' + id + '.jpg',
    urunAdresi: 'https://www.yvesrocher.com.tr/p/' + id,
  }
}

export function katalogUrunuBul(id: string) {
  if (id === onerilenBBKrem.id) return onerilenBBKrem as KatalogKarti
  return urunlerById.get(id) ?? katalogUrunleri.find(urun => urun.urunKodu === id) ?? renkCesidiBul(id)
}

/** Arama panelinde yazmadan önce gösterilen ürünler */
export const populerUrunler = ['19252', '56315', '19468', '63005', '96007', '91373']
  .flatMap(kod => katalogUrunuBul(kod) ?? [])
