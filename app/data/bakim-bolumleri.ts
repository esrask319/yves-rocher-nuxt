import { ciltFiltreSirasi, ciltKesifBaglantilari, ciltTanitimMetinleri, menuDisiCiltSayfalari, seriBaglantilari } from './cilt-bakimi-sayfalari'
import { ciltBakimiGruplari, ciltBakimiYolu } from './cilt-bakimi-menu'
import { sacGruplari, sacYolu } from './bakim-menu'
import { bolumBannerlari, type BolumBanneri } from './bolum-bannerlari'
import {
  makyajFiltreSecenekleri, makyajFiltreSirasi, makyajGruplari, makyajKesifBaglantilari, makyajTanitimMetinleri, makyajYolu,
  menuDisiMakyajSayfalari,
} from './makyaj-sayfalari'
import {
  menuDisiParfumSayfalari, parfumFiltreSecenekleri, parfumFiltreSirasi, parfumGruplari, parfumKesifBaglantilari, parfumTanitimi, parfumYolu,
} from './parfum-sayfalari'
import {
  erkekGruplari, erkekYolu, gunesGruplari, gunesYolu, menuDisiErkekSayfalari, menuDisiSetSayfalari, menuDisiVucutSayfalari, menuFiltreleri,
  menuFiltreSirasi, menuKesifBaglantilari, menuTanitimi, setGruplari, setKesifBaglantilari, setlerYolu, vucutGruplari, vucutYolu,
} from './menu-bolumleri'
import { menuDisiSacSayfalari, sacFiltreSirasi, sacKesifBaglantilari, sacTanitimMetinleri } from './sac-sayfalari'
import type { MenuPaneliGrubu } from '~/types/menu-paneli'
import uzunTanitimlar from './uzun-tanitimlar.json'
import { ciltFiltreAdlari, sacFiltreAdlari } from './filtre-adlari'
import type { FiltreSecenegi } from '~/types/katalog'
import type { KesifBaglantisi } from '~/types/urun'

interface BakimBolumu {
  ad: string
  yol: string
  gruplar: MenuPaneliGrubu[]
  filtreler: Record<string, { ad: string, adeteGore?: boolean, secenekler: (slug: string) => FiltreSecenegi[] }>
  filtreSirasi: (slug: string) => string[]
  kesifBaglantilari: (slug: string) => KesifBaglantisi[]
  tanitim: (slug: string, baslik: string) => { baslik: string, metin?: string } | undefined
  menuDisiSayfalar: Readonly<Record<string, string>>
  banner?: BolumBanneri
}

/**
 * Filtre seçeneklerini menüdeki bir grubun bağlantılarından üretir.
 * `adlar` menüden farklı yazılan seçenekleri verir, boş ad seçeneği gizler.
 */
function menuFiltresi(ad: string, grup: MenuPaneliGrubu | undefined, adlar: Readonly<Record<string, string>>, ekSecenekler: FiltreSecenegi[] = []) {
  const secenekler = (grup?.baglantilar ?? []).flatMap((baglanti) => {
    const kategori = baglanti.yol?.replace('/kategori/', '') ?? baglanti.ad
    const secenekAdi = adlar[kategori] ?? baglanti.ad
    return secenekAdi ? [{ ad: secenekAdi, kategori }] : []
  })
  return { ad, secenekler: () => [...secenekler, ...ekSecenekler] }
}

/** Bölüm ana sayfalarının altında, bulunulan bölüm dışındakiler gösterilir. */
const bolumBaglantilari: KesifBaglantisi[] = [
  { ad: 'VÜCUT & BANYO', yol: vucutYolu },
  { ad: 'SAÇ', yol: sacYolu },
  { ad: 'MAKYAJ', yol: makyajYolu },
  { ad: 'CİLT BAKIMI', yol: ciltBakimiYolu },
  { ad: 'SİZE ÖZEL HEDİYE ÖNERİLERİ', yol: '/kategori/size-ozel-hediye-onerileri' },
  { ad: 'PARFÜM', yol: parfumYolu },
  { ad: 'ERKEK', yol: erkekYolu },
  { ad: 'GREEN IMPACT INDEX ÜRÜNLERİ', yol: '/kategori/green-impact-index' },
  { ad: 'GÜNEŞ & MONOI', yol: gunesYolu },
]

const bolumBaglantilariBul = (slug: string) => bolumBaglantilari.filter(baglanti => baglanti.yol !== '/kategori/' + slug)

const bolumler: BakimBolumu[] = [
  {
    ad: 'Cilt Bakımı',
    yol: ciltBakimiYolu,
    gruplar: ciltBakimiGruplari,
    filtreler: {
      tip: menuFiltresi('Ürün Tipi', ciltBakimiGruplari[0], ciltFiltreAdlari, [
        { ad: 'Dudak Bakımı', kategori: 'Ürün Tipi: Dudak Bakımı' }, { ad: 'El Bakımı', kategori: 'Ürün Tipi: El Bakımı' },
      ]),
      ihtiyac: menuFiltresi('İhtiyaç', ciltBakimiGruplari[1], ciltFiltreAdlari),
      cilt: menuFiltresi('Cilt Tipi', ciltBakimiGruplari[2], ciltFiltreAdlari),
      seri: menuFiltresi('Seri', ciltBakimiGruplari[3], ciltFiltreAdlari),
    },
    filtreSirasi: ciltFiltreSirasi,
    kesifBaglantilari: ciltKesifBaglantilari,
    tanitim: slug => ciltTanitimMetinleri[slug],
    menuDisiSayfalar: menuDisiCiltSayfalari,
    banner: bolumBannerlari.cilt,
  },
  {
    ad: 'Saç',
    yol: sacYolu,
    gruplar: sacGruplari,
    filtreler: {
      tip: { ...menuFiltresi('Ürün Tipi', sacGruplari[0], sacFiltreAdlari), adeteGore: true },
      ihtiyac: { ...menuFiltresi('İhtiyaç', sacGruplari[1], sacFiltreAdlari), adeteGore: true },
      sac: { ...menuFiltresi('Saç Tipi', sacGruplari[2], sacFiltreAdlari), adeteGore: true },
    },
    filtreSirasi: sacFiltreSirasi,
    kesifBaglantilari: sacKesifBaglantilari,
    tanitim: (slug, baslik) => ({ baslik, metin: sacTanitimMetinleri[slug] }),
    menuDisiSayfalar: menuDisiSacSayfalari,
    banner: bolumBannerlari.sac,
  },
  {
    ad: 'Makyaj',
    yol: makyajYolu,
    gruplar: makyajGruplari,
    filtreler: {
      'Ürün Tipi': { ad: 'Ürün Tipi', secenekler: slug => makyajFiltreSecenekleri('Ürün Tipi', slug) },
      Bölge: { ad: 'Bölge', secenekler: slug => makyajFiltreSecenekleri('Bölge', slug) },
      Renk: { ad: 'Renk', secenekler: slug => makyajFiltreSecenekleri('Renk', slug) },
      Doku: { ad: 'Doku', secenekler: slug => makyajFiltreSecenekleri('Doku', slug) },
      Etki: { ad: 'Etki', secenekler: slug => makyajFiltreSecenekleri('Etki', slug) },
    },
    filtreSirasi: makyajFiltreSirasi,
    kesifBaglantilari: makyajKesifBaglantilari,
    tanitim: (slug, baslik) => ({ baslik, metin: makyajTanitimMetinleri[slug] }),
    menuDisiSayfalar: menuDisiMakyajSayfalari,
    banner: bolumBannerlari.makyaj,
  },
  {
    ad: 'Parfüm',
    yol: parfumYolu,
    gruplar: parfumGruplari,
    filtreler: {
      'Ürün Tipi': { ad: 'Ürün Tipi', secenekler: slug => parfumFiltreSecenekleri('Ürün Tipi', slug) },
      Nota: { ad: 'Nota', secenekler: slug => parfumFiltreSecenekleri('Nota', slug) },
      Seri: { ad: 'Seri', secenekler: slug => parfumFiltreSecenekleri('Seri', slug) },
      Cinsiyet: { ad: 'Cinsiyet', secenekler: slug => parfumFiltreSecenekleri('Cinsiyet', slug) },
    },
    filtreSirasi: parfumFiltreSirasi,
    kesifBaglantilari: slug => parfumKesifBaglantilari(slug, seriBaglantilari),
    tanitim: parfumTanitimi,
    menuDisiSayfalar: menuDisiParfumSayfalari,
    banner: bolumBannerlari.parfum,
  },
  {
    ad: 'Vücut & Banyo',
    yol: vucutYolu,
    gruplar: vucutGruplari,
    filtreler: menuFiltreleri,
    filtreSirasi: menuFiltreSirasi,
    kesifBaglantilari: menuKesifBaglantilari,
    tanitim: menuTanitimi,
    menuDisiSayfalar: menuDisiVucutSayfalari,
    banner: bolumBannerlari.vucut,
  },
  {
    ad: 'GÜNEŞ & MONOI',
    yol: gunesYolu,
    gruplar: gunesGruplari,
    filtreler: menuFiltreleri,
    filtreSirasi: menuFiltreSirasi,
    kesifBaglantilari: menuKesifBaglantilari,
    tanitim: menuTanitimi,
    menuDisiSayfalar: {},
    banner: bolumBannerlari.gunes,
  },
  {
    ad: 'Erkek',
    yol: erkekYolu,
    gruplar: erkekGruplari,
    filtreler: menuFiltreleri,
    filtreSirasi: menuFiltreSirasi,
    kesifBaglantilari: menuKesifBaglantilari,
    tanitim: menuTanitimi,
    menuDisiSayfalar: menuDisiErkekSayfalari,
    banner: bolumBannerlari.erkek,
  },
  {
    ad: 'Setler',
    yol: setlerYolu,
    gruplar: setGruplari,
    filtreler: menuFiltreleri,
    filtreSirasi: menuFiltreSirasi,
    kesifBaglantilari: slug => slug === 'size-ozel-hediye-onerileri' ? bolumBaglantilariBul(slug) : menuKesifBaglantilari(slug),
    tanitim: menuTanitimi,
    menuDisiSayfalar: menuDisiSetSayfalari,
    banner: bolumBannerlari.setler,
  },
  {
    ad: 'GREEN IMPACT INDEX ÜRÜNLERİ',
    yol: '/kategori/green-impact-index',
    gruplar: [],
    filtreler: menuFiltreleri,
    filtreSirasi: menuFiltreSirasi,
    kesifBaglantilari: menuKesifBaglantilari,
    tanitim: menuTanitimi,
    menuDisiSayfalar: {},
  },
]

export interface TanitimBolumu {
  /** Kısa sayfalarda metin başlıksız devam eder. */
  baslik?: string
  paragraflar: string[]
  maddeler?: string[]
  /** Maddeler numaralı gösterilir. */
  sirali?: boolean
}

/** Kısa giriş yazısına varsa başlıklı uzun bölümleri ekler. */
function tanitimHazirla(bolum: BakimBolumu, slug: string, baslik: string) {
  const tanitim = bolum.tanitim(slug, baslik)
  const bolumler = (uzunTanitimlar as Record<string, TanitimBolumu[]>)[slug] ?? []
  return tanitim && { ...tanitim, bolumler }
}

/** Kategori sayfasının bağlı olduğu bakım bölümünü ve menü grubunu bulur. */
export function bakimSayfasiBul(slug: string) {
  const yol = '/kategori/' + slug
  for (const bolum of bolumler) {
    const grup = bolum.gruplar.find(({ tumu, baglantilar }) =>
      tumu === yol || tumu === bolum.menuDisiSayfalar[slug] || baglantilar.some(baglanti => baglanti.yol === yol))
    const anaSayfa = bolum.yol === yol
    if (!grup && !anaSayfa && !(slug in bolum.menuDisiSayfalar)) continue
    return {
      bolum,
      grup,
      anaSayfa,
      tanitim: (baslik: string) => tanitimHazirla(bolum, slug, baslik),
      kesifBaglantilari: anaSayfa ? (yol === setlerYolu ? setKesifBaglantilari : bolumBaglantilariBul(slug)) : bolum.kesifBaglantilari(slug),
      filtreGruplari: bolum.filtreSirasi(slug).flatMap((filtre) => {
        const tanim = bolum.filtreler[filtre]
        const secenekler = tanim?.secenekler(slug) ?? []
        return tanim && secenekler.length ? [{ id: filtre, ad: tanim.ad, secenekler, adeteGore: tanim.adeteGore }] : []
      }),
    }
  }
}
