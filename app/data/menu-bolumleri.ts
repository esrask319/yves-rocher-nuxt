import filtreVerisi from './menu-bolumleri-filtreleri.json'
import siraVerisi from './menu-bolumleri-siralari.json'
import tanitimVerisi from './menu-bolumleri-tanitimlari.json'
import type { MenuPaneliBaglantisi, MenuPaneliGrubu } from '~/types/menu-paneli'
import type { FiltreSecenegi } from '~/types/katalog'
import type { KesifBaglantisi } from '~/types/urun'

/** Vücut & Banyo, Güneş & Monoi, Erkek ve Setler bölümlerinin menüleri ve sayfa ayarları. */
export const vucutYolu = '/kategori/vucut-banyo'
export const gunesYolu = '/kategori/gunes-monoi'
export const erkekYolu = '/kategori/erkek'
export const setlerYolu = '/kategori/setler'

const baglanti = (ad: string, slug: string) => ({ ad, yol: '/kategori/' + slug })
const grup = (ad: string, slug: string, baglantilar: MenuPaneliBaglantisi[] = []): MenuPaneliGrubu => ({
  ad, yol: '/kategori/' + slug, tumu: '/kategori/' + slug, baglantilar,
})

export const vucutGruplari = [
  grup('Vücut bakımı', 'vucut-bakimi', [
    baglanti('Vücut Sütleri ve Losyonları', 'vucut-nemlendiricileri'),
    baglanti('Parfümlü Vücut ve Saç Spreyleri', 'vucut-sac-spreyleri'),
    baglanti('Vücut Peelingleri ve Yağları', 'vucut-peelingleri'),
    baglanti('Nemlendirici El Kremleri', 'el-bakimi'),
    baglanti('Ayak Bakım Kremi', 'ayak-bakim-kremi'),
  ]),
  grup('Selülit karşıtı ve sıkılaştırıcı bakım', 'selulit-karsiti-ve-sikilastirici-bakim', [
    baglanti('Selülit Karşıtı ve İnceltici', 'selulit-karsiti-ve-inceltici'),
  ]),
  grup('Banyo', 'banyo', [
    baglanti('Duş Jelleri', 'dus-jelleri'),
    baglanti('Duş Yağları ve Kremleri', 'dus-yaglari-ve-kremleri'),
    baglanti('Sıvı ve Katı Sabun', 'sivi-ve-kati-sabun'),
    baglanti('Roll-on & Deodorantlar', 'roll-on-ve-deodorantlar'),
    baglanti('Vücut Peeling & Yağları', 'banyo-peeling-ve-yaglari'),
    baglanti('Konsantre Duş Jelleri', 'konsantre-dus-jelleri'),
    baglanti('Katı Duş Jelleri', 'kati-dus-jelleri'),
  ]),
  grup('Doğa için', 'doga-icin', [baglanti('Doğa İçin Ürünlerimiz', 'doga-icin')]),
]

export const gunesGruplari = [
  grup('Ürüne göre', 'gunes-monoi', [
    baglanti('Güneş Koruyucu Krem', 'gunes-koruyucu-krem'),
    baglanti('Güneş Sonrası Krem', 'gunes-sonrasi'),
    baglanti('Güneş Setleri', 'gunes-setleri'),
    baglanti('Bronzlaştırıcılar', 'bronzlastiricilar'),
  ]),
  grup('İhtiyaca göre', 'gunes-ihtiyaca-gore', [
    baglanti('Yüz Güneş Kremi', 'yuz-gunes-kremi'),
    baglanti('Vücut Güneş Kremi', 'vucut-gunes-kremi'),
  ]),
  grup('MONOI', 'monoi-bakimi', [baglanti('Monoi Serisi', 'monoi-bakimi')]),
]

export const erkekGruplari = [
  grup('Erkek cilt bakımı', 'erkek-cilt-bakimi'),
  grup('Erkek saç bakımı', 'sac-erkek-sac-bakimi'),
  grup('Erkek parfüm', 'erkek-parfumleri'),
  grup('Erkek vücut bakımı', 'erkek-vucut-bakimi'),
  grup('Erkek banyo & duş bakımı', 'erkek-banyo-ve-dus-bakimi'),
  grup('Erkek güneş bakımı', 'erkek-gunes-bakimi'),
  grup('Erkek setleri', 'erkek-setleri'),
]

const setGrubu = (ad: string, baslik: string, slug: string): MenuPaneliGrubu => ({
  ...grup(ad, slug, [baglanti(baslik, slug)]),
})
export const setGruplari = [
  setGrubu('Cilt', 'Cilt Bakım Setleri', 'cilt-bakim-setleri'),
  setGrubu('Saç', 'Saç Bakım Setleri', 'sac-bakim-setleri'),
  setGrubu('Parfüm', 'Parfüm Setleri', 'parfum-setleri'),
  setGrubu('Makyaj', 'Makyaj Setleri', 'makyaj-setleri'),
  setGrubu('Vücut & banyo', 'Vücut & Banyo Setleri', 'vucut-bakim-setleri'),
  setGrubu('Güneş', 'Güneş Bakım Setleri', 'gunes-setleri'),
  setGrubu('Seyahat boyu tanışma seti', 'Seyahat Boyu Tanışma Seti', 'seyahat-boyu-tanisma-seti'),
]

/** Menüde yer almayan ama Keşfedin alanından açılan sayfaların bağlı olduğu grup. */
export const menuDisiVucutSayfalari = {
  'vucut-bakim-setleri': vucutYolu,
  'vucut-temizleme-aksesuarlari': '/kategori/vucut-bakimi',
  'banyo-aksesuarlari': '/kategori/banyo',
}
export const menuDisiErkekSayfalari = { 'erkek-urune-gore': erkekYolu }
export const menuDisiSetSayfalari = { 'size-ozel-hediye-onerileri': setlerYolu }

const kesifListeleri: KesifBaglantisi[][] = [
  [
    baglanti('VÜCUT & BANYO', 'vucut-banyo'),
    baglanti('SELÜLİT KARŞITI VE SIKILAŞTIRICI BAKIM', 'selulit-karsiti-ve-sikilastirici-bakim'),
    baglanti('BANYO', 'banyo'),
    baglanti('VÜCUT BAKIMI', 'vucut-bakimi'),
    baglanti('Vücut Bakım Setleri', 'vucut-bakim-setleri'),
    baglanti('DOĞA İÇİN', 'doga-icin'),
  ],
  [
    baglanti('VÜCUT BAKIMI', 'vucut-bakimi'),
    baglanti('Parfümlü Vücut ve Saç Spreyleri', 'vucut-sac-spreyleri'),
    baglanti('Ayak Bakım Kremi', 'ayak-bakim-kremi'),
    baglanti('Vücut Temizleme Aksesuarları', 'vucut-temizleme-aksesuarlari'),
    baglanti('Nemlendirici El Kremleri', 'el-bakimi'),
    baglanti('Vücut Peelingleri ve Yağları', 'vucut-peelingleri'),
    baglanti('Vücut Sütleri ve Losyonları', 'vucut-nemlendiricileri'),
  ],
  [
    baglanti('SELÜLİT KARŞITI VE SIKILAŞTIRICI BAKIM', 'selulit-karsiti-ve-sikilastirici-bakim'),
    baglanti('Selülit Karşıtı ve İnceltici', 'selulit-karsiti-ve-inceltici'),
  ],
  [
    baglanti('BANYO', 'banyo'),
    baglanti('Roll-on & Deodorantlar', 'roll-on-ve-deodorantlar'),
    baglanti('Konsantre Duş Jelleri', 'konsantre-dus-jelleri'),
    baglanti('Duş Yağları ve Kremleri', 'dus-yaglari-ve-kremleri'),
    baglanti('Banyo Aksesuarları', 'banyo-aksesuarlari'),
    baglanti('Duş Jelleri', 'dus-jelleri'),
    baglanti('Sıvı ve Katı Sabun', 'sivi-ve-kati-sabun'),
    baglanti('Vücut Peeling & Yağları', 'banyo-peeling-ve-yaglari'),
    baglanti('Katı Duş Jelleri', 'kati-dus-jelleri'),
  ],
  [
    baglanti('GÜNEŞ & MONOI', 'gunes-monoi'),
    baglanti('Güneş Koruyucu Krem', 'gunes-koruyucu-krem'),
    baglanti('Bronzlaştırıcılar', 'bronzlastiricilar'),
    baglanti('Güneş Sonrası Krem', 'gunes-sonrasi'),
    baglanti('Güneş Setleri', 'gunes-setleri'),
    baglanti('Monoi', 'monoi-bakimi'),
    baglanti('İHTİYACA GÖRE', 'gunes-ihtiyaca-gore'),
  ],
  [
    baglanti('İHTİYACA GÖRE', 'gunes-ihtiyaca-gore'),
    baglanti('Vücut Güneş Kremi', 'vucut-gunes-kremi'),
    baglanti('Yüz Güneş Kremi', 'yuz-gunes-kremi'),
  ],
  [
    baglanti('ERKEK', 'erkek'),
    baglanti('ÜRÜNE GÖRE', 'erkek-urune-gore'),
    baglanti('SETLER', 'erkek-setleri'),
    baglanti('Erkek Cilt Bakımı', 'erkek-cilt-bakimi'),
    baglanti('Erkek Vücut Bakımı', 'erkek-vucut-bakimi'),
    baglanti('Erkek Banyo & Duş Bakımı', 'erkek-banyo-ve-dus-bakimi'),
    baglanti('Erkek Güneş Bakımı', 'erkek-gunes-bakimi'),
  ],
  [baglanti('SETLER', 'setler'), baglanti('Seyahat Boyu Tanışma Seti', 'seyahat-boyu-tanisma-seti')],
]

/** Setler ana sayfası, diğer ana sayfalardan farklı bağlantılar gösterir. */
export const setKesifBaglantilari: KesifBaglantisi[] = [
  baglanti('CİLT BAKIMI', 'cilt-bakimi'),
  baglanti('MAKYAJ', 'makyaj'),
  baglanti('Kadın Parfüm', 'kadin-parfum'),
  baglanti('ERKEK PARFÜM', 'erkek-parfumleri'),
  baglanti('SAÇ', 'sac'),
  baglanti('VÜCUT BAKIMI', 'vucut-bakimi'),
  baglanti('BANYO', 'banyo'),
  baglanti('GÜNEŞ & MONOI', 'gunes-monoi'),
]

/** Sayfanın altındaki "Daha Fazlasını Keşfedin!" bağlantıları. En fazla sekiz kutu gösterilir. */
export function menuKesifBaglantilari(slug: string): KesifBaglantisi[] {
  const yol = '/kategori/' + slug
  const liste = kesifListeleri.find(baglantilar => baglantilar.some(aday => aday.yol === yol)) ?? []
  return liste.filter(aday => aday.yol !== yol).slice(0, 8)
}

type MenuFiltresi = keyof typeof filtreVerisi

const tipSayfalari = [
  'roll-on-ve-deodorantlar', 'gunes-monoi', 'gunes-koruyucu-krem', 'monoi-bakimi', 'gunes-ihtiyaca-gore', 'yuz-gunes-kremi', 'vucut-gunes-kremi',
  'erkek', 'erkek-urune-gore', 'erkek-cilt-bakimi', 'erkek-vucut-bakimi', 'erkek-banyo-ve-dus-bakimi', 'erkek-gunes-bakimi',
]
const filtreSiralari: Readonly<Record<string, MenuFiltresi[]>> = {
  ...Object.fromEntries(tipSayfalari.map(slug => [slug, ['Ürün Tipi']])),
  'vucut-banyo': ['Doku', 'Bölge', 'İhtiyaç', 'Ambalaj Türü', 'Koku', 'Ürün Tipi'],
  'vucut-bakimi': ['Doku', 'İhtiyaç', 'Koku', 'Bölge', 'Ürün Tipi'],
  'vucut-sac-spreyleri': ['Koku'],
  'vucut-nemlendiricileri': ['Koku', 'Bölge', 'Ürün Tipi'],
  'vucut-peelingleri': ['Doku', 'İhtiyaç', 'Koku', 'Bölge', 'Ürün Tipi'],
  'el-bakimi': ['Doku', 'Koku', 'Bölge', 'Ürün Tipi'],
  'ayak-bakim-kremi': ['Doku', 'İhtiyaç', 'Ürün Tipi'],
  'selulit-karsiti-ve-sikilastirici-bakim': ['Doku', 'Bölge', 'İhtiyaç', 'Ürün Tipi'],
  'selulit-karsiti-ve-inceltici': ['Doku', 'Bölge', 'İhtiyaç', 'Ürün Tipi'],
  banyo: ['Doku', 'Bölge', 'İhtiyaç', 'Ambalaj Türü', 'Koku', 'Ürün Tipi'],
  'dus-jelleri': ['Koku', 'Ürün Tipi'],
  'dus-yaglari-ve-kremleri': ['Doku', 'Ürün Tipi'],
  'sivi-ve-kati-sabun': ['Koku', 'Ürün Tipi'],
  'banyo-peeling-ve-yaglari': ['Doku', 'Koku', 'Ürün Tipi'],
  'konsantre-dus-jelleri': ['Ambalaj Türü', 'Koku', 'Ürün Tipi'],
  'kati-dus-jelleri': ['Koku', 'Ürün Tipi'],
  'doga-icin': ['Doku', 'Ambalaj Türü', 'Koku', 'Ürün Tipi'],
}

/** Fiyat dışındaki filtre düğmeleri, referans sitedeki sırayla. */
export const menuFiltreSirasi = (slug: string): string[] => filtreSiralari[slug] ?? []

/** Yalnızca sayfadaki ürünlerden en az birini gösteren seçenekleri verir. */
function filtreSecenekleri(filtre: MenuFiltresi, slug: string): FiltreSecenegi[] {
  const sayfadakiler = new Set((siraVerisi as Record<string, string[]>)[slug])
  return Object.entries(filtreVerisi[filtre] as Record<string, string[]>)
    .filter(([, kodlar]) => kodlar.some(kod => sayfadakiler.has(kod)))
    .map(([ad]) => ({ ad, kategori: filtre + ': ' + ad }))
}

export const menuFiltreleri = Object.fromEntries((Object.keys(filtreVerisi) as MenuFiltresi[]).map(filtre =>
  // Parfüm sayfalarındaki Nota filtresi farklı ürünleri kapsadığı için burada ayrı bir anahtar kullanılır.
  [filtre, { ad: filtre === 'Koku' ? 'Nota' : filtre, secenekler: (slug: string) => filtreSecenekleri(filtre, slug) }]))

/** Setler ana sayfasında referans sitedeki gibi tanıtım alanı bulunmaz. Metinler bu proje için yazıldı. */
export function menuTanitimi(slug: string, baslik: string) {
  return slug === 'setler' ? undefined : { baslik, metin: (tanitimVerisi as Record<string, string>)[slug] }
}
