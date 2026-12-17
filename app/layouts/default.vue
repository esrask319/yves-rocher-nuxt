<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useMagazaStore } from '../stores/magaza'
import type { Urun } from '../types/urun'
import { adventCalendarUrun } from '../data/advent-calendar.js'
import hamHediyeSetleri from '../data/hediye-setleri.js'
import {
  balliArmutUrunleri,
  sheaKestaneUrunleri,
  yabanMersiniUrunleri,
} from '../data/yilbasi-koleksiyonu.js'
import {
  urunBirimFiyati,
  yuzTemizlemeUrunleri,
} from '../data/yuz-temizleme-urunleri.js'

const route = useRoute()
const magazaStore = useMagazaStore()

const urunler = yuzTemizlemeUrunleri as unknown as Urun[]
const hediyeSetleri = (Array.isArray(hamHediyeSetleri) ? hamHediyeSetleri : []).map((set: any) => ({
  ...set,
  hacim: set.fiyatEtiketi ?? 'Hediye Seti',
  seri: set.seri ?? set.kategori,
  cilt: 'Tüm cilt tipleri',
  ciltTipleri: [],
  gorseller: [set.gorsel],
  aciklama: `${set.ad} (${set.kategori})`,
  icerik: set.ad,
  kullanim: 'Set içerisindeki ürünlerin kullanım talimatlarına uyun.',
  stok: set.stokta ? 99 : 0,
})) as Urun[]

const onerilenUrunler = [
  {
    id: 'onerilen-komur-kil-maske-75ml',
    dosya: '01-komur-kil-maske-75ml.png',
    ad: 'Siyah Nokta Karşıtı Kömür Maske / Kil Maske-Süksinik Asit',
    hacim: '75 ml',
    puan: 4.7,
    puanSayisi: 4567,
    fiyat: 799.9,
    kampanyaliFiyat: 639.92,
  },
  {
    id: 19468,
    dosya: '02-prebiyotik-yikama-jeli-390ml.png',
    ad: 'Prebiyotik Yüz Yıkama Jeli',
    hacim: '390 ml',
    puan: 4.8,
    puanSayisi: 2621,
    fiyat: 1099.9,
    kampanyaliFiyat: 879.92,
  },
  {
    id: 19140,
    dosya: '03-prebiyotik-yikama-jeli-125ml.png',
    ad: 'Prebiyotik Yüz Yıkama Jeli',
    hacim: '125 ml',
    puan: 4.9,
    puanSayisi: 74,
    fiyat: 699.9,
    kampanyaliFiyat: 559.92,
  },
  {
    id: 'onerilen-gozenek-tonigi-150ml',
    dosya: '04-gozenek-sikilastirici-tonik-150ml.png',
    ad: 'Gözenek Sıkılaştırıcı Tonik-Süksinik Asit&Çinko',
    hacim: '150 ml',
    puan: 4.7,
    puanSayisi: 664,
    fiyat: 699.9,
    kampanyaliFiyat: 559.92,
  },
  {
    id: 19178,
    dosya: '05-antioksidan-yikama-jeli-125ml.png',
    ad: 'Canlandırıcı Antioksidan Prebiyotik Yüz Yıkama Jeli',
    hacim: '125 ml',
    puan: 4.7,
    puanSayisi: 408,
    fiyat: 699.9,
    kampanyaliFiyat: 559.92,
  },
  {
    id: 19045,
    dosya: '06-antioksidan-yikama-jeli-390ml.png',
    ad: 'Canlandırıcı Antioksidan Prebiyotik Yüz Yıkama Jeli',
    hacim: '390 ml',
    puan: 4.8,
    puanSayisi: 1289,
    fiyat: 1099.9,
    kampanyaliFiyat: 879.92,
  },
  {
    id: 'onerilen-cift-hyaluron-krem-75ml',
    dosya: '07-cift-hyaluron-krem-75ml.png',
    ad: 'Çift Hyaluron Yoğun Nem Kalkanı Krem - 2X Hyaluronik Asit',
    hacim: '75 ml',
    puan: 4.7,
    puanSayisi: 571,
    fiyat: 1599.9,
    kampanyaliFiyat: 1279.92,
  },
  {
    id: 'onerilen-bb-krem-orta-acik-40ml',
    dosya: '08-bb-krem-orta-acik-40ml.png',
    ad: 'Ton Eşitleyici 50 SPF BB Krem (Renkli Nemlendirici Güneş Kremi) - Orta Açık - Kaolin (Beyaz Kil), E Vitamini',
    hacim: '40 ml',
    puan: 4.6,
    puanSayisi: 156,
    fiyat: 1279.9,
    kampanyaliFiyat: 1023.92,
  },
  {
    id: 'onerilen-bb-krem-acik-40ml',
    dosya: '09-bb-krem-acik-40ml.png',
    ad: 'Ton Eşitleyici 50 SPF BB Krem (Renkli Nemlendirici Güneş Kremi) - Açık - Kaolin (Beyaz Kil), E Vitamini',
    hacim: '40 ml',
    puan: 4.6,
    puanSayisi: 156,
    fiyat: 1279.9,
    kampanyaliFiyat: 1023.92,
  },
  {
    id: 'onerilen-hyaluronik-asit-jel-krem-50ml',
    dosya: '10-hyaluronik-asit-jel-krem-50ml.png',
    ad: 'Jel Krem - Hyaluronik Asit',
    hacim: '50 ml',
    puan: 4.7,
    puanSayisi: 977,
    fiyat: 1139.9,
    kampanyaliFiyat: 911.92,
  },
].map((bilgi) => {
  const katalogUrunu: any = urunler.find((urun: any) => urun.id === bilgi.id)
  const gorsel = `/images/urun-onerileri/${bilgi.dosya}`

  return {
    ...katalogUrunu,
    ...bilgi,
    urunKodu: String(bilgi.id),
    kategori: katalogUrunu?.kategori ?? 'Cilt Bakımı',
    altKategori: katalogUrunu?.altKategori ?? 'Yüz Bakımı',
    tur: katalogUrunu?.tur ?? 'Cilt Bakım Ürünü',
    seri: katalogUrunu?.seri ?? 'Cilt Bakımı',
    cilt: katalogUrunu?.cilt ?? 'Tüm cilt tipleri',
    ciltTipleri: katalogUrunu?.ciltTipleri ?? [],
    ihtiyac: katalogUrunu?.ihtiyac ?? 'Cilt bakımı',
    doku: katalogUrunu?.doku ?? 'Bakım ürünü',
    ambalaj: katalogUrunu?.ambalaj ?? 'Ürün ambalajı',
    kampanyaAdedi: 2,
    stok: katalogUrunu?.stok ?? 99,
    gorsel,
    gorseller: [gorsel],
    aciklama: katalogUrunu?.aciklama ?? bilgi.ad,
    icerik: katalogUrunu?.icerik ?? 'Ürün içeriği ambalajında belirtilmiştir.',
    kullanim: katalogUrunu?.kullanim ?? 'Ürün ambalajındaki kullanım talimatlarına uyun.',
  }
}) as unknown as Urun[]

const yilbasiTumUrunler = [
  ...(yabanMersiniUrunleri as unknown as Urun[]),
  ...(balliArmutUrunleri as unknown as Urun[]),
  ...(sheaKestaneUrunleri as unknown as Urun[]),
]

magazaStore.koleksiyonlariAyarla(hediyeSetleri, yilbasiTumUrunler, [
  ...urunler,
  ...onerilenUrunler,
  ...yilbasiTumUrunler,
  adventCalendarUrun as unknown as Urun,
])

const modalGorselleri = [
  { src: '/images/slider/banyo-vucut.jpeg', alt: 'Banyo ve vücut ürünleri' },
  { src: '/images/slider/parfum-makyaj.jpeg', alt: 'Parfüm ve makyaj ürünleri' },
  { src: '/images/slider/yilbasi-koleksiyonu.jpeg', alt: 'Yılbaşı koleksiyonu' },
]

const urunAramaMetni = ref('')
const hediyeAsistaniAcik = ref(false)
const hediyeModalAcik = ref(false)
const hediyeAdimlari = ref<string[]>(['kisi'])
const hediyeCevaplari = ref({
  kisi: '',
  kategori: '',
  altKategori: '',
  rutin: '',
  ilgi: '',
})
const alisverisYardimPaneliAcik = ref(false)
const rehberAdimi = ref<string>('demo')
const rehberDemoKabul = ref(false)
const rehberYasAraligi = ref('')
const rehberCiltTipi = ref('')
const rehberOneriKaynagi = ref('')
const menuAcik = ref(false)
const menuDugmesi = ref<HTMLElement | null>(null)
const menuKapatDugmesi = ref<HTMLElement | null>(null)
const menuPanelGovde = ref<HTMLElement | null>(null)
let menuOncekiBodyOverflow = ''

const menuKategorileri = [
  { ad: 'Yılbaşı Özel Koleksiyonu', hedef: '/yilbasi-ozel-koleksiyonu', altMenu: true },
  { ad: 'Cilt Bakımı', altMenu: true },
  { ad: 'Saç', altMenu: true },
  { ad: 'Makyaj', altMenu: true },
  { ad: 'Parfüm', altMenu: true },
  { ad: 'Vücut & Banyo', altMenu: true },
  { ad: 'Güneş & Monoi', altMenu: true },
  { ad: 'Erkek', altMenu: true },
  { ad: 'Setler', altMenu: true },
  { ad: 'Kampanyalar', hedef: '#kampanyalar-basligi' },
  {
    ad: 'Green Impact Index',
    hedef: 'https://www.yves-rocher.com.tr/green-impact-index',
  },
  { ad: 'Markamız', hedef: '#markamiz-basligi', altMenu: true },
]

const altFooterUlkeMenusuAcik = ref(false)
const altFooterSeciliUlke = ref('')
const altFooterUlkeSecici = ref<HTMLElement | null>(null)
const altFooterUlkeleri = [
  'Morocco / المغرب',
  'Canada',
  'Mexico / México',
  'U.S.A',
  'Hong Kong / 香港',
  'Israel / ישראל',
  'Kazakhstan / Қазақстан',
  'Thailand / ประเทศไทย',
  'Turkey / Türkiye',
  'Austria / Österreich',
  'Belarus / Беларусь',
  'Belgium / België',
  'Croatia / Hrvatska',
  'Czech Republic / česká republika',
  'Deutschland / Germany',
  'France',
  'Greece / Ελλάδα',
  'Hongria / Magyarország',
  'Italy / Italia',
  'Jordan / الأردن',
  'Luxembourg',
  'Macedonia / Македонија',
  'Nederland',
  'Polska',
  'Portugal',
  'Romania / România',
  'Russia / Россия',
  'Schweiz / Svizzera',
  'Slovakia / Slovaška',
  'Slovenia / Slovenija',
  'Spain / España',
  'Srbija / Serbia',
  'Sweden / Sverige',
  'Ukraine / Україна',
  'Saudi Arabia / المملكة العربية السعودية',
]

const hazirlaniyorMesaji = ref(false)
const okunmamisBildirimSayisi = ref(4)
const sepetGorunuyor = ref(false)
const secilenUrun = ref<any>(null)
const secilenGorselIndexi = ref(0)

const sepet = computed(() => magazaStore.sepet)
const sepetAdetToplami = computed(() => magazaStore.sepetAdetToplami)
const sepetAraToplami = computed(() =>
  sepet.value.reduce((toplam, kalem) => {
    const urunVerisi = urunBul(kalem.urun.id) ?? kalem.urun
    return toplam + urunBirimFiyati(urunVerisi, kalem.adet) * kalem.adet
  }, 0),
)

const aktifHediyeAdimi = computed<string>(
  () => hediyeAdimlari.value[hediyeAdimlari.value.length - 1] ?? 'kisi',
)
const hediyeSorusu = computed(() => {
  const sorular: Record<string, string> = {
    kisi: 'Kim için?',
    kategori: 'Kategori?',
    altKategori: 'Kişisel bakım kategorisi?',
    rutin: 'Cilt bakım rutini nasıl?',
    ilgi: 'Bakım ilgisi?',
    sonuc: 'Hediye önerileri',
  }
  return sorular[aktifHediyeAdimi.value] ?? 'Kim için?'
})
const hediyeSecenekleri = computed(() => {
  const secenekler: Record<string, string[]> = {
    kisi: ['Kadın', 'Erkek'],
    kategori: ['Kararsızım', 'Parfüm', 'Makyaj', 'Kişisel bakım', 'Saç bakımı'],
    altKategori: ['Cilt bakımı', 'Vücut bakımı / Hijyen'],
    rutin: ['Düzenli', 'Bazen', 'Hayır'],
    ilgi: [
      'Akne ve sivilce',
      'Yağlanma',
      'Kuruluk',
      'Hassasiyet',
      'Yaşlanma belirtileri',
      'Güneş hassasiyeti',
      'Yorgun görünüm',
    ],
  }
  return secenekler[aktifHediyeAdimi.value] ?? []
})
const hediyeIlerleme = computed(() =>
  aktifHediyeAdimi.value === 'sonuc'
    ? 100
    : Math.min(Math.round((hediyeAdimlari.value.length / 5) * 100), 100),
)
const hediyeOneriUrunleri = computed(() => {
  const stoktaOlanlar = urunler.filter((urun: any) => urun.stok > 0)
  const { kategori, altKategori, ilgi } = hediyeCevaplari.value

  if (kategori === 'Kararsızım') {
    return stoktaOlanlar
  }

  if (kategori !== 'Kişisel bakım' || altKategori !== 'Cilt bakımı' || !ilgi) {
    return []
  }

  const ilgiyleEslesir: Record<string, (u: any) => boolean> = {
    'Akne ve sivilce': (urun) => (urun.ciltTipleri ?? []).includes('Akneye eğilimli'),
    Yağlanma: (urun) => (urun.ciltTipleri ?? []).includes('Yağlı'),
    Kuruluk: (urun) => (urun.ciltTipleri ?? []).includes('Kuru'),
    Hassasiyet: (urun) => (urun.ciltTipleri ?? []).includes('Hassas'),
    'Yaşlanma belirtileri': (urun) =>
      urun.ad.toLocaleLowerCase('tr-TR').includes('antioksidan'),
    'Güneş hassasiyeti': (urun) => (urun.ciltTipleri ?? []).includes('Hassas'),
    'Yorgun görünüm': (urun) =>
      urun.ad.toLocaleLowerCase('tr-TR').includes('canlandırıcı'),
  }

  const kosul = ilgiyleEslesir[ilgi]
  return kosul ? stoktaOlanlar.filter(kosul) : []
})
const rehberCiltTipleri = computed(() => [
  ...new Set(urunler.flatMap((urun: any) => urun.ciltTipleri ?? [])),
])
const rehberOneriUrunleri = computed(() =>
  urunler.filter(
    (urun: any) =>
      urun.stok > 0 && (urun.ciltTipleri ?? []).includes(rehberCiltTipi.value),
  ),
)

function urunBul(urunId: string | number): any {
  return (
    urunler.find((urun: any) => urun.id === urunId) ??
    onerilenUrunler.find((urun: any) => urun.id === urunId) ??
    ((adventCalendarUrun as any).id === urunId ? adventCalendarUrun : undefined) ??
    (yabanMersiniUrunleri as any[]).find((urun) => urun.id === urunId) ??
    (balliArmutUrunleri as any[]).find((urun) => urun.id === urunId) ??
    (sheaKestaneUrunleri as any[]).find((urun) => urun.id === urunId) ??
    hediyeSetleri.find((urun: any) => urun.id === urunId)
  )
}

function fiyatGoster(fiyat: number) {
  return fiyat.toFixed(2)
}

function stokBul(urunId: string | number): number {
  const urun = urunBul(urunId)
  return urun?.stok ?? (urun?.stokta ? Number.POSITIVE_INFINITY : 0)
}

function sepeteEkle(urun: any, adet = 1) {
  const sepetUrunu = sepet.value.find((item) => item.urun.id === urun.id)
  if ((sepetUrunu ? sepetUrunu.adet : 0) + adet > stokBul(urun.id)) {
    return
  }
  magazaStore.sepeteEkle(urun as Urun, adet)
}

function sepettenKaldir(urunId: string | number) {
  magazaStore.sepettenKaldir(urunId)
}

function sepetAdetArtir(urunId: string | number) {
  const sepetUrunu = sepet.value.find((item) => item.urun.id === urunId)
  if (sepetUrunu && sepetUrunu.adet < stokBul(urunId)) {
    magazaStore.sepetAdetDegistir(urunId, 1)
  }
}

function sepetAdetAzalt(urunId: string | number) {
  magazaStore.sepetAdetDegistir(urunId, -1)
}

function urunIncele(urun: any) {
  secilenUrun.value = urun
  secilenGorselIndexi.value = 0
  sepetGorunuyor.value = false
}

function oncekiGorsel() {
  const gorseller = secilenUrun.value?.gorseller ?? []
  if (!gorseller.length) return
  secilenGorselIndexi.value =
    (secilenGorselIndexi.value - 1 + gorseller.length) % gorseller.length
}

function sonrakiGorsel() {
  const gorseller = secilenUrun.value?.gorseller ?? []
  if (!gorseller.length) return
  secilenGorselIndexi.value =
    (secilenGorselIndexi.value + 1) % gorseller.length
}

function urunlereDon() {
  secilenUrun.value = null
}

function sepetiGoster() {
  secilenUrun.value = null
  sepetGorunuyor.value = true
  hazirlaniyorMesaji.value = false
}

async function kategoriGoster() {
  secilenUrun.value = null
  sepetGorunuyor.value = false
  menuKapat()
  hazirlaniyorMesaji.value = false
  if (route.path !== '/') {
    await navigateTo('/')
  }
}

function hediyeSetiniSepeteEkle(urun: any) {
  sepeteEkle(urun, 1)
}

function bolumHazirlaniyor() {
  hazirlaniyorMesaji.value = true
}

async function menuAc() {
  if (menuAcik.value) {
    menuKapat()
    return
  }

  menuOncekiBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  menuAcik.value = true
  await nextTick()
  if (menuPanelGovde.value) {
    menuPanelGovde.value.scrollTop = 0
  }
  menuKapatDugmesi.value?.focus()
}

function menuKapat() {
  if (!menuAcik.value) {
    return
  }

  menuAcik.value = false
  document.body.style.overflow = menuOncekiBodyOverflow
  nextTick(() => menuDugmesi.value?.focus())
}

function menuKlavyeKisayolu(event: KeyboardEvent) {
  if (event.key === 'Escape' && secilenUrun.value) {
    event.preventDefault()
    urunlereDon()
    return
  }

  if (menuAcik.value && event.key === 'Escape') {
    event.preventDefault()
    menuKapat()
  }
}

function menuKisayoluSec() {
  menuKapat()
  bolumHazirlaniyor()
}

async function menuKategorisiSec(kategori: any) {
  menuKapat()

  if (kategori.ad === 'Yılbaşı Özel Koleksiyonu') {
    sepetGorunuyor.value = false
    await navigateTo('/yilbasi-ozel-koleksiyonu')
    return
  }

  if (kategori.hedef?.startsWith('#')) {
    document.querySelector(kategori.hedef)?.scrollIntoView({ behavior: 'smooth' })
    return
  }

  bolumHazirlaniyor()
}

function hediyeCevaplariniSifirla() {
  hediyeCevaplari.value = {
    kisi: '',
    kategori: '',
    altKategori: '',
    rutin: '',
    ilgi: '',
  }
  hediyeAdimlari.value = ['kisi']
}

function hediyeAdiminaGit(adim: string) {
  hediyeAdimlari.value = [...hediyeAdimlari.value, adim]
}

function hediyeSecenekSec(secim: string) {
  const adim = aktifHediyeAdimi.value

  if (adim === 'kisi') {
    hediyeCevaplari.value.kisi = secim
    hediyeAdiminaGit('kategori')
    return
  }

  if (adim === 'kategori') {
    hediyeCevaplari.value.kategori = secim
    hediyeCevaplari.value.altKategori = ''
    hediyeCevaplari.value.rutin = ''
    hediyeCevaplari.value.ilgi = ''
    hediyeAdiminaGit(secim === 'Kişisel bakım' ? 'altKategori' : 'sonuc')
    return
  }

  if (adim === 'altKategori') {
    hediyeCevaplari.value.altKategori = secim
    hediyeCevaplari.value.rutin = ''
    hediyeCevaplari.value.ilgi = ''
    hediyeAdiminaGit(secim === 'Cilt bakımı' ? 'rutin' : 'sonuc')
    return
  }

  if (adim === 'rutin') {
    hediyeCevaplari.value.rutin = secim
    hediyeAdiminaGit('ilgi')
    return
  }

  if (adim === 'ilgi') {
    hediyeCevaplari.value.ilgi = secim
    hediyeAdiminaGit('sonuc')
  }
}

function hediyeGeri() {
  if (hediyeAdimlari.value.length > 1) {
    hediyeAdimlari.value = hediyeAdimlari.value.slice(0, -1)
  }
}

function hediyeAsistaniHoverAc() {
  if (window.matchMedia('(hover: hover)').matches) {
    hediyeAsistaniAcik.value = true
  }
}

function hediyeAsistaniHoverKapat() {
  if (window.matchMedia('(hover: hover)').matches) {
    hediyeAsistaniAcik.value = false
  }
}

function hediyeSekmesineBas() {
  if (window.matchMedia('(hover: none)').matches) {
    hediyeAsistaniAcik.value = !hediyeAsistaniAcik.value
  }
}

function hediyeModaliniAc() {
  hediyeAsistaniAcik.value = false
  hediyeCevaplariniSifirla()
  hediyeModalAcik.value = true
}

function hediyeModaliniKapat() {
  hediyeModalAcik.value = false
}

function ciltBakimRehberiniAc() {
  if (alisverisYardimPaneliAcik.value) {
    alisverisYardimPaneliAcik.value = false
    return
  }

  rehberDemoKabul.value = false
  rehberYasAraligi.value = ''
  rehberCiltTipi.value = ''
  rehberOneriKaynagi.value = ''
  rehberAdimi.value = 'demo'
  alisverisYardimPaneliAcik.value = true
}

function ciltBakimRehberiniKapat() {
  alisverisYardimPaneliAcik.value = false
}

function rehberOnayla() {
  if (rehberDemoKabul.value) {
    rehberAdimi.value = 'menu'
  }
}

function rehberSecenekSec(secim: string) {
  if (rehberAdimi.value === 'menu') {
    if (secim === 'Ürün önerisi') {
      rehberOneriKaynagi.value = 'yas'
      rehberAdimi.value = 'yas'
    } else if (secim === 'Cilt tipi') {
      rehberOneriKaynagi.value = 'cilt'
      rehberAdimi.value = 'cilt'
    } else if (secim === 'Bakım rutini') {
      rehberAdimi.value = 'rutin'
    } else if (secim === 'Örnek analiz') {
      rehberAdimi.value = 'analiz'
    }
    return
  }

  if (rehberAdimi.value === 'yas') {
    rehberYasAraligi.value = secim
    rehberAdimi.value = 'onerilen-cilt'
    return
  }

  if (
    rehberAdimi.value === 'cilt' ||
    rehberAdimi.value === 'onerilen-cilt'
  ) {
    rehberCiltTipi.value = secim
    rehberAdimi.value = 'sonuc'
  }
}

function rehberGeri() {
  const harita: Record<string, string> = {
    menu: 'demo',
    yas: 'menu',
    cilt: 'menu',
    'onerilen-cilt': 'yas',
    sonuc: rehberOneriKaynagi.value === 'yas' ? 'onerilen-cilt' : 'cilt',
    rutin: 'menu',
    analiz: 'menu',
  }
  const oncekiAdim = harita[rehberAdimi.value]
  if (oncekiAdim) {
    rehberAdimi.value = oncekiAdim
  }
}

function onerilenUrunuIncele(urun: any) {
  hediyeModalAcik.value = false
  alisverisYardimPaneliAcik.value = false
  urunIncele(urun)
}

function onerilenUrunuSepeteEkle(urun: any) {
  sepeteEkle(urun, 1)
  hediyeModalAcik.value = false
  alisverisYardimPaneliAcik.value = false
  sepetiGoster()
}

function onerilenUrunSepetteStoktaMi(urun: any) {
  const sepetUrunu = sepet.value.find((item) => item.urun.id === urun.id)
  return (sepetUrunu ? sepetUrunu.adet : 0) >= urun.stok
}

function altFooterUlkeDisinaTiklandi(event: PointerEvent) {
  if (!altFooterUlkeSecici.value?.contains(event.target as Node)) {
    altFooterUlkeMenusuAcik.value = false
  }
}

function altFooterUlkeKlavyeKisayolu(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    altFooterUlkeMenusuAcik.value = false
  }
}

watch(
  () => route.fullPath,
  () => {
    sepetGorunuyor.value = false
    secilenUrun.value = null
    hazirlaniyorMesaji.value = false
  },
)

onMounted(() => {
  window.addEventListener('pointerdown', altFooterUlkeDisinaTiklandi)
  window.addEventListener('keydown', altFooterUlkeKlavyeKisayolu)
  window.addEventListener('keydown', menuKlavyeKisayolu)
})

onUnmounted(() => {
  if (menuAcik.value) {
    document.body.style.overflow = menuOncekiBodyOverflow
  }
  window.removeEventListener('pointerdown', altFooterUlkeDisinaTiklandi)
  window.removeEventListener('keydown', altFooterUlkeKlavyeKisayolu)
  window.removeEventListener('keydown', menuKlavyeKisayolu)
})
</script>

<template>
  <div>
    <header class="ust-bolum">
      <div class="duyuru-seridi">
        1.500 TL VE ÜZERİ ALIŞVERİŞLERDE <strong>ÜCRETSİZ KARGO!</strong>
      </div>
      <div class="ust-icerik">
        <a class="magaza-adi" href="#" @click.prevent="kategoriGoster">
          <span>YVES ROCHER</span>
          <span class="marka-france">FRANCE</span>
        </a>
        <label class="urun-arama">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.3" />
            <path d="m15.5 15.5 4.2 4.2" />
          </svg>
          <span class="sr-only">Ara</span>
          <input v-model="urunAramaMetni" type="search" placeholder="Ara" />
        </label>
        <nav class="hizli-baglantilar" aria-label="Hesap ve mağaza bağlantıları">
          <button
            type="button"
            class="bildirim-dugmesi"
            aria-label="Bildirimler"
            @click="bolumHazirlaniyor"
          >
            <span class="simge-ile-rozet">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
              </svg>
              <span v-if="okunmamisBildirimSayisi" class="bildirim-rozeti wbell-304492-badge">
                {{ okunmamisBildirimSayisi }}
              </span>
            </span>
          </button>
          <button
            type="button"
            class="aciklamali-simge"
            aria-label="Favoriler"
            @click="bolumHazirlaniyor"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
            </svg>
            <span class="navbar-tooltip" aria-hidden="true">My wishlist</span>
          </button>
          <button
            type="button"
            class="aciklamali-simge"
            aria-label="Mağazalar"
            @click="bolumHazirlaniyor"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 22s8-7.3 8-13a8 8 0 1 0-16 0c0 5.7 8 13 8 13Z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            <span class="navbar-tooltip" aria-hidden="true">Mağazalar</span>
          </button>
          <button
            type="button"
            class="aciklamali-simge"
            aria-label="Hesabım"
            @click="bolumHazirlaniyor"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <span class="navbar-tooltip" aria-hidden="true">GİRİŞ YAP / ÜYE OL</span>
          </button>
          <button
            type="button"
            class="sepet-sayaci aciklamali-simge"
            :aria-label="`Sepet, ${sepetAdetToplami} ürün`"
            @click="sepetiGoster"
          >
            <span class="simge-ile-rozet">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
              <span v-if="sepetAdetToplami > 0" class="sepet-adet">{{ sepetAdetToplami }}</span>
            </span>
            <span class="navbar-tooltip" aria-hidden="true">Sepetim</span>
          </button>
        </nav>
      </div>
      <nav class="alt-navigasyon" aria-label="Öne çıkan koleksiyonlar">
        <div class="alt-navigasyon-icerik">
          <div class="menu-alani">
            <button
              ref="menuDugmesi"
              type="button"
              class="menu-dugmesi"
              :aria-expanded="menuAcik"
              aria-haspopup="dialog"
              aria-controls="menu-paneli"
              @click="menuAc"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>Menü</span>
            </button>
          </div>
          <NuxtLink class="hediye-link" to="/HediyeOnerileri">
            HEDİYE ÖNERİLERİ
          </NuxtLink>
          <NuxtLink class="advent-link" to="/AdventCalendar">
            Advent Calendar
          </NuxtLink>
          <NuxtLink to="/yilbasi-ozel-koleksiyonu">
            Yılbaşı Özel Koleksiyonu
          </NuxtLink>
          <NuxtLink class="yeni-urunler-link" to="/yeni-urunler">
            Yeni Ürünler
          </NuxtLink>
          <button
            type="button"
            class="yr-club-link"
            @click="bolumHazirlaniyor"
          >
            YR Club
          </button>
          <button type="button" class="kampanyalar-link" @click="bolumHazirlaniyor">
            Kampanyalar
          </button>
        </div>
      </nav>
    </header>

    <Transition name="menu-panel">
      <div
        v-if="menuAcik"
        class="menu-panel-kaplama"
        @click.self="menuKapat"
      >
        <aside
          id="menu-paneli"
          class="menu-panel-icerik"
          role="dialog"
          aria-modal="true"
          aria-label="Menü"
          tabindex="-1"
        >
          <div class="menu-panel-ust">
            <button
              ref="menuKapatDugmesi"
              type="button"
              class="menu-panel-kapat"
              aria-label="Menüyü kapat"
              @click="menuKapat"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <div ref="menuPanelGovde" class="menu-panel-govde">
            <nav aria-label="Ürün kategorileri">
              <ul class="menu-kategori-listesi">
                <li
                  v-for="(kategori, index) in menuKategorileri"
                  :key="kategori.ad"
                  :class="{
                    'menu-kategori-vurgulu': index === 0,
                    'menu-kategori-guclu':
                      kategori.ad === 'Kampanyalar' ||
                      kategori.ad === 'Green Impact Index',
                  }"
                >
                  <a
                    v-if="kategori.ad === 'Kampanyalar' || kategori.ad === 'Green Impact Index'"
                    :href="kategori.hedef"
                    class="menu-kategori-satiri"
                    :target="kategori.ad === 'Green Impact Index' ? '_blank' : undefined"
                    :rel="kategori.ad === 'Green Impact Index' ? 'noopener noreferrer' : undefined"
                    @click="menuKapat"
                  >
                    <span>{{ kategori.ad }}</span>
                    <svg
                      v-if="kategori.altMenu"
                      class="menu-satir-oku"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m9 5 7 7-7 7" />
                    </svg>
                  </a>
                  <button
                    v-else
                    type="button"
                    class="menu-kategori-satiri"
                    @click="menuKategorisiSec(kategori)"
                  >
                    <span>{{ kategori.ad }}</span>
                    <svg
                      v-if="kategori.altMenu"
                      class="menu-satir-oku"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m9 5 7 7-7 7" />
                    </svg>
                  </button>
                </li>
              </ul>
            </nav>

            <section class="menu-kisayollar" aria-labelledby="menu-kisayollar-basligi">
              <h2 id="menu-kisayollar-basligi">Kısayollarım</h2>
              <div class="menu-kisayol-hesap">
                <span class="menu-kisayol-profil">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                  </svg>
                </span>
                <div>
                  <p>Daha iyi bir alışveriş deneyimi için</p>
                  <button type="button" @click="menuKisayoluSec">
                    Giriş Yap / Üye Ol
                  </button>
                </div>
              </div>
              <ul class="menu-kisayol-listesi">
                <li>
                  <button type="button" @click="menuKisayoluSec">
                    <svg
                      class="menu-bildirim-zili"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                      <path d="M10 21h4" />
                    </svg>
                    <span>Bildirimlerim</span>
                    <span
                      v-if="okunmamisBildirimSayisi"
                      class="bildirim-rozeti menu-bildirim-rozeti"
                    >
                      {{ okunmamisBildirimSayisi }}
                    </span>
                    <svg
                      class="menu-bildirim-chevron"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </li>
                <li>
                  <button type="button" @click="menuKisayoluSec">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
                    </svg>
                    <span>Favorilerim</span>
                  </button>
                </li>
                <li>
                  <button type="button" @click="menuKisayoluSec">
                    <svg class="menu-kamyon-simgesi" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2.5 6.5h11v10h-11z" />
                      <path d="M13.5 10h4l4 4v2.5h-8z" />
                      <circle cx="7" cy="18.5" r="1.8" />
                      <circle cx="18" cy="18.5" r="1.8" />
                    </svg>
                    <span>Sipariş Takibi</span>
                  </button>
                </li>
                <li>
                  <button type="button" @click="menuKisayoluSec">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 22s8-7.3 8-13a8 8 0 1 0-16 0c0 5.7 8 13 8 13Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span>Tüm mağazalar</span>
                  </button>
                </li>
              </ul>
            </section>
          </div>
        </aside>
      </div>
    </Transition>

    <p v-if="hazirlaniyorMesaji" class="bolum-mesaji" role="status">
      Bu bölüm hazırlanıyor
    </p>

    <NuxtPage
      v-if="!sepetGorunuyor"
      @sepete-ekle="hediyeSetiniSepeteEkle"
    />

    <footer v-if="!sepetGorunuyor" class="site-footer">
      <div class="site-footer-ana">
        <div class="site-footer-icerik">
          <nav class="site-footer-menuler" aria-label="Alt menü">
            <div class="site-footer-menu-sutunu">
              <section class="site-footer-menu-grubu">
                <h2>SERVİSLER</h2>
                <ul>
                  <li><span>Mağazalarımız</span></li>
                </ul>
              </section>
              <section class="site-footer-menu-grubu">
                <h2>YVES ROCHER HAKKINDA</h2>
                <ul>
                  <li><span>Biz Kimiz?</span></li>
                  <li><span>Yves Rocher Vakfı</span></li>
                  <li><span>Yves Rocher İnsan Kaynakları</span></li>
                </ul>
              </section>
            </div>
            <section class="site-footer-menu-grubu">
              <h2>YARDIM &amp; İLETİŞİM</h2>
              <ul>
                <li><span>Sıkça Sorulan Sorular</span></li>
                <li><span>Bize Ulaşın</span></li>
                <li><span>Firma Bilgileri</span></li>
                <li><span>İşlem Rehberi</span></li>
              </ul>
            </section>
          </nav>

          <div class="site-footer-paneller">
            <section class="site-footer-panel site-footer-bulten">
              <h2>E-Bülten ve Üyelik</h2>
              <div class="site-footer-bulten-formu">
                <input
                  type="email"
                  aria-label="E-Posta Adresiniz"
                  placeholder="E-Posta Adresiniz"
                />
                <button type="button" aria-label="E-bültene kaydol">
                  <span aria-hidden="true">&gt;</span>
                </button>
              </div>
            </section>

            <section class="site-footer-panel site-footer-iletisim">
              <div class="site-footer-iletisim-basligi">
                <h2>Müşteri İletişim Merkezi</h2>
                <p class="site-footer-telefon">0850 755 19 59</p>
                <p class="site-footer-saatler">
                  Her gün 09.00–19.00 saatleri arasında bize ulaşabilirsiniz
                </p>
              </div>

              <div class="site-footer-rozet-sirasi">
                <img
                  class="site-footer-is-yeri"
                  src="/images/footer/is-yeri-rozetleri.png"
                  alt="Güvenli iş yeri rozetleri"
                />
                <img
                  class="site-footer-trustbuy"
                  src="/images/footer/trustbuy-95.png"
                  alt="Trustbuy güven rozeti"
                />
                <img
                  class="site-footer-qr"
                  src="/images/footer/etbis-qr.png"
                  alt="ETBİS kayıt QR kodu"
                />
              </div>

              <div class="site-footer-logo-satiri">
                <div class="site-footer-odeme">
                  <h3>Ödeme Yöntemleri</h3>
                  <div class="site-footer-odeme-logolari">
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/iyzico.png" alt="iyzico" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/mastercard.png" alt="Mastercard" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/maestro.png" alt="Maestro" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/visa.png" alt="Visa" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/visa-electron.png" alt="Visa Electron" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/american-express.png" alt="American Express" />
                    </span>
                    <span class="site-footer-odeme-karti">
                      <img src="/images/footer/troy.png" alt="TROY" />
                    </span>
                  </div>
                </div>
                <div class="site-footer-uygulamalar">
                  <h3>Uygulamamıza Buradan Ulaşabilirsiniz</h3>
                  <div class="site-footer-uygulama-logolari">
                    <img src="/images/footer/app-store.png" alt="App Store'dan indirin" />
                    <img src="/images/footer/google-play.png" alt="Google Play'den indirin" />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <div class="site-footer-sosyal-ulke">
        <div class="site-footer-sosyal-ulke-icerik">
          <div class="site-footer-sosyal">
            <span>TAKİPTE KALIN</span>
            <div class="site-footer-sosyal-ikonlar">
              <img src="/images/footer/facebook.png" alt="Facebook" />
              <img src="/images/footer/instagram.png" alt="Instagram" />
              <img src="/images/footer/tiktok.png" alt="TikTok" />
              <img src="/images/footer/youtube.png" alt="YouTube" />
              <img src="/images/footer/linkedin.png" alt="LinkedIn" />
            </div>
          </div>
          <div ref="altFooterUlkeSecici" class="site-footer-ulke">
            <span class="site-footer-ulke-aciklamasi">
              Diğer Yves Rocher ülkelerinin web sitelerini ziyaret edin
            </span>
            <div class="site-footer-ulke-secim-alani">
              <button
                type="button"
                class="site-footer-ulke-dugmesi"
                aria-haspopup="listbox"
                aria-controls="site-footer-country-options"
                :aria-expanded="altFooterUlkeMenusuAcik"
                :aria-label="altFooterSeciliUlke || 'Ülke Seçin'"
                @click="altFooterUlkeMenusuAcik = !altFooterUlkeMenusuAcik"
              >
                <span>{{ altFooterSeciliUlke || 'Ülke Seçin' }}</span>
                <span class="site-footer-ulke-ok" aria-hidden="true"></span>
              </button>
              <ul
                v-if="altFooterUlkeMenusuAcik"
                id="site-footer-country-options"
                class="site-footer-ulke-listesi"
                role="listbox"
                aria-label="Ülke seçin"
              >
                <li v-for="ulke in altFooterUlkeleri" :key="ulke" role="presentation">
                  <button
                    type="button"
                    role="option"
                    :aria-selected="altFooterSeciliUlke === ulke"
                    @click="
                      altFooterSeciliUlke = ulke;
                      altFooterUlkeMenusuAcik = false
                    "
                  >
                    {{ ulke }}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="site-footer-alt">
        <div class="site-footer-alt-icerik">
          <div class="site-footer-yasal-metinler">
            <span>Yasal Metinler</span>
            <span>Şirket Bilgileri</span>
            <span>ÇEREZ AYARLARINI YAPILANDIR</span>
          </div>
        </div>
        <div class="site-footer-alt-ayirici" aria-hidden="true"></div>
        <div class="site-footer-alt-icerik">
          <div class="site-footer-marka-metni">
            BİTKİSEL KOZMETİK LABORATUVARLARI ®
          </div>
        </div>
      </div>
    </footer>

    <main v-if="secilenUrun || sepetGorunuyor" class="icerik">
      <div
        v-if="secilenUrun"
        class="urun-inceleme-arkaplan"
        @click.self="urunlereDon"
      >
        <section
          class="urun-inceleme-modali"
          role="dialog"
          aria-modal="true"
          aria-labelledby="urun-inceleme-basligi"
        >
          <button
            type="button"
            class="urun-inceleme-kapat"
            aria-label="Ürün inceleme penceresini kapat"
            @click="urunlereDon"
          >
            <span aria-hidden="true">×</span>
          </button>
          <h1 id="urun-inceleme-basligi">Ürünü İncele</h1>
          <article class="urun-karti">
            <img
              class="urun-detay-gorseli"
              :src="secilenUrun.gorseller?.[secilenGorselIndexi] ?? secilenUrun.gorsel"
              :alt="secilenUrun.ad"
            />
            <div class="gorsel-gecisleri">
              <button type="button" @click="oncekiGorsel">Önceki</button>
              <button type="button" @click="sonrakiGorsel">Sonraki</button>
            </div>
            <h2>{{ secilenUrun.ad }}</h2>
            <p>Seri: {{ secilenUrun.seri }}</p>
            <p>Hacim: {{ secilenUrun.hacim }}</p>
            <p>Cilt tipi: {{ secilenUrun.cilt }}</p>
            <p class="urun-fiyati">Birim fiyat: {{ fiyatGoster(secilenUrun.fiyat) }} TL</p>
            <p v-if="stokBul(secilenUrun.id) > 0">Stokta</p>
            <p v-else>Tükendi</p>
            <p>Açıklama: {{ secilenUrun.aciklama }}</p>
            <p>İçerik: {{ secilenUrun.icerik }}</p>
            <p>Kullanım: {{ secilenUrun.kullanim }}</p>
          </article>
        </section>
      </div>

      <section v-else-if="sepetGorunuyor">
        <h1>Sepetim</h1>

        <p v-if="sepet.length === 0">Sepetiniz boş</p>
        <template v-else>
          <div class="sepet-listesi">
            <article v-for="kalem in sepet" :key="kalem.urun.id" class="sepet-satiri">
              <h2>{{ kalem.urun.ad }}</h2>
              <div
                class="sepet-adet-secici"
                :aria-label="`${kalem.urun.ad} sepet adedi`"
              >
                <span>Adet:</span>
                <button
                  type="button"
                  :aria-label="`${kalem.urun.ad} adedini azalt`"
                  :disabled="kalem.adet === 1"
                  @click="sepetAdetAzalt(kalem.urun.id)"
                >
                  −
                </button>
                <span>{{ kalem.adet }}</span>
                <button
                  type="button"
                  :aria-label="`${kalem.urun.ad} adedini artır`"
                  :disabled="kalem.adet >= stokBul(kalem.urun.id)"
                  @click="sepetAdetArtir(kalem.urun.id)"
                >
                  +
                </button>
              </div>
              <p>Birim fiyat: {{ fiyatGoster(urunBirimFiyati(kalem.urun, kalem.adet)) }} TL</p>
              <p>Satır tutarı: {{ fiyatGoster(urunBirimFiyati(kalem.urun, kalem.adet) * kalem.adet) }} TL</p>
              <button
                type="button"
                class="sepete-ekle"
                @click="sepettenKaldir(kalem.urun.id)"
              >
                Kaldır
              </button>
            </article>
          </div>
          <p class="sepet-ara-toplam">Ara toplam: {{ fiyatGoster(sepetAraToplami) }} TL</p>
        </template>

        <button
          type="button"
          class="sepete-ekle"
          @click="sepetGorunuyor = false"
        >
          Alışverişe Devam Et
        </button>
      </section>
    </main>

    <aside
      class="hediye-asistani-sabit"
      :class="{ 'is-open': hediyeAsistaniAcik }"
      @mouseenter="hediyeAsistaniHoverAc"
      @mouseleave="hediyeAsistaniHoverKapat"
    >
      <button
        type="button"
        class="hediye-asistani-sekmesi"
        :aria-expanded="hediyeAsistaniAcik"
        aria-controls="hediye-asistani-karti"
        @click="hediyeSekmesineBas"
      >
        Yılbaşı Hediye Asistanı
      </button>
      <section
        id="hediye-asistani-karti"
        class="hediye-asistani-karti"
        :aria-hidden="!hediyeAsistaniAcik"
      >
        <img
          src="/images/slider/yilbasi-koleksiyonu.jpeg"
          alt="Yılbaşı koleksiyonu"
        />
        <div class="hediye-asistani-karti-icerik">
          <h2>Yılbaşı Hediye Asistanı</h2>
          <button type="button" @click="hediyeModaliniAc">
            Hemen Başla
          </button>
        </div>
      </section>
    </aside>

    <div
      v-if="hediyeModalAcik"
      class="hediye-modal-arkaplan"
      @click.self="hediyeModaliniKapat"
    >
      <section
        class="hediye-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="hediye-modal-baslik"
      >
        <div class="hediye-gorsel-seridi" aria-hidden="true">
          <img
            v-for="slayt in modalGorselleri"
            :key="slayt.src"
            :src="slayt.src"
            :alt="slayt.alt"
          />
        </div>
        <header class="hediye-modal-ust">
          <div>
            <p>Yılbaşı Hediye Asistanı</p>
            <h2 id="hediye-modal-baslik">{{ hediyeSorusu }}</h2>
          </div>
          <div class="hediye-modal-aksiyonlari">
            <button
              v-if="hediyeAdimlari.length > 1"
              type="button"
              class="modal-geri"
              @click="hediyeGeri"
            >
              Geri
            </button>
            <button
              type="button"
              class="modal-kapat"
              aria-label="Hediye asistanını kapat"
              @click="hediyeModaliniKapat"
            >
              ×
            </button>
          </div>
        </header>
        <div
          class="hediye-ilerleme"
          role="progressbar"
          aria-label="Hediye asistanı ilerlemesi"
          :aria-valuenow="hediyeIlerleme"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <span :style="{ width: `${hediyeIlerleme}%` }"></span>
        </div>

        <div class="hediye-modal-icerik">
          <div
            v-if="aktifHediyeAdimi !== 'sonuc'"
            class="hediye-secenekleri"
          >
            <button
              v-for="secenek in hediyeSecenekleri"
              :key="secenek"
              type="button"
              @click="hediyeSecenekSec(secenek)"
            >
              {{ secenek }}
            </button>
          </div>

          <div
            v-else-if="hediyeOneriUrunleri.length"
            class="asistan-urunleri"
          >
            <article
              v-for="urun in hediyeOneriUrunleri"
              :key="urun.id"
              class="asistan-urun-karti"
            >
              <img :src="urun.gorsel" :alt="urun.ad" />
              <div class="asistan-urun-bilgisi">
                <h3>{{ urun.ad }}</h3>
                <p>{{ urun.hacim }}</p>
                <p>{{ fiyatGoster(urunBirimFiyati(urun, 1)) }} TL</p>
                <div class="asistan-urun-aksiyonlari">
                  <button type="button" @click="onerilenUrunuIncele(urun)">
                    Ürünü İncele
                  </button>
                  <button
                    type="button"
                    :disabled="onerilenUrunSepetteStoktaMi(urun)"
                    @click="onerilenUrunuSepeteEkle(urun)"
                  >
                    Sepete Ekle
                  </button>
                </div>
              </div>
            </article>
            <button
              type="button"
              class="asistan-basa-don"
              @click="hediyeCevaplariniSifirla"
            >
              Başa Dön
            </button>
          </div>

          <div v-else class="asistan-eslesme-yok">
            <p>
              Bu seçimle eşleşen, stokta bulunan bir ürün bulamadık. Başka bir
              kategori veya bakım ilgisi seçebilirsin.
            </p>
            <button type="button" @click="hediyeGeri">Geri</button>
            <button
              type="button"
              class="asistan-basa-don"
              @click="hediyeCevaplariniSifirla"
            >
              Başa Dön
            </button>
          </div>
        </div>
      </section>
    </div>

    <div class="alisveris-yardimcisi">
      <section
        v-if="alisverisYardimPaneliAcik"
        class="alisveris-yardim-paneli"
        aria-label="Cilt Bakım Rehberi"
      >
        <header class="rehber-paneli-ust">
          <h2>Cilt Bakım Rehberi</h2>
          <button
            type="button"
            class="yardim-paneli-kapat"
            aria-label="Rehberi kapat"
            @click="ciltBakimRehberiniKapat"
          >
            ×
          </button>
        </header>

        <div class="rehber-paneli-icerik">
          <template v-if="rehberAdimi === 'demo'">
            <h3>Demo</h3>
            <label class="rehber-onay-kutusu">
              <input v-model="rehberDemoKabul" type="checkbox" />
              <span>Örnek akışa devam etmek istiyorum</span>
            </label>
            <button
              type="button"
              class="rehber-kabul-dugmesi"
              :class="{ 'is-enabled': rehberDemoKabul }"
              :disabled="!rehberDemoKabul"
              @click="rehberOnayla"
            >
              Kabul Ediyorum
            </button>
          </template>

          <template v-else-if="rehberAdimi === 'menu'">
            <h3>Nasıl yardımcı olalım?</h3>
            <div class="rehber-secenekleri">
              <button
                v-for="secenek in [
                  'Ürün önerisi',
                  'Cilt tipi',
                  'Bakım rutini',
                  'Örnek analiz',
                ]"
                :key="secenek"
                type="button"
                @click="rehberSecenekSec(secenek)"
              >
                {{ secenek }}
              </button>
            </div>
          </template>

          <template v-else-if="rehberAdimi === 'yas'">
            <h3>Yaş aralığını seç</h3>
            <div class="rehber-secenekleri">
              <button
                v-for="yas in ['18-24', '25-34', '35-44', '45+']"
                :key="yas"
                type="button"
                @click="rehberSecenekSec(yas)"
              >
                {{ yas }}
              </button>
            </div>
          </template>

          <template
            v-else-if="
              rehberAdimi === 'cilt' || rehberAdimi === 'onerilen-cilt'
            "
          >
            <h3>Cilt tipini seç</h3>
            <p v-if="rehberAdimi === 'onerilen-cilt'">
              Yaş aralığı: {{ rehberYasAraligi }}
            </p>
            <div class="rehber-secenekleri">
              <button
                v-for="ciltTipi in rehberCiltTipleri"
                :key="ciltTipi"
                type="button"
                @click="rehberSecenekSec(ciltTipi)"
              >
                {{ ciltTipi }}
              </button>
            </div>
          </template>

          <template v-else-if="rehberAdimi === 'sonuc'">
            <h3>{{ rehberCiltTipi }} cilt tipi için ürün önerileri</h3>
            <div v-if="rehberOneriUrunleri.length" class="asistan-urunleri">
              <article
                v-for="urun in rehberOneriUrunleri"
                :key="urun.id"
                class="asistan-urun-karti"
              >
                <img :src="urun.gorsel" :alt="urun.ad" />
                <div class="asistan-urun-bilgisi">
                  <h3>{{ urun.ad }}</h3>
                  <p>{{ urun.hacim }}</p>
                  <p>{{ fiyatGoster(urunBirimFiyati(urun, 1)) }} TL</p>
                  <div class="asistan-urun-aksiyonlari">
                    <button type="button" @click="onerilenUrunuIncele(urun)">
                      Ürünü İncele
                    </button>
                    <button
                      type="button"
                      :disabled="onerilenUrunSepetteStoktaMi(urun)"
                      @click="onerilenUrunuSepeteEkle(urun)"
                    >
                      Sepete Ekle
                    </button>
                  </div>
                </div>
              </article>
            </div>
            <p v-else>Bu cilt tipi için şu anda stokta ürün bulunmuyor.</p>
          </template>

          <template v-else-if="rehberAdimi === 'rutin'">
            <h3>Basit bakım rutini</h3>
            <ol class="rehber-rutini">
              <li>Sabah ve akşam cildi nazikçe temizle.</li>
              <li>Cilt tipine uygun nemlendirici kullan.</li>
              <li>Gündüz rutinine güneş koruyucu ekle.</li>
            </ol>
          </template>

          <template v-else-if="rehberAdimi === 'analiz'">
            <article class="rehber-demo-karti">
              <span>ÖRNEK ANALİZ</span>
              <h3>Karma cilt için demo</h3>
              <p>Örnek ihtiyaç: T bölgesinde yağlanma ve nazik arındırma.</p>
              <p>Örnek rutin: Temizle, nemlendir ve gündüz güneş koruyucu kullan.</p>
            </article>
          </template>

          <button
            v-if="rehberAdimi !== 'demo' && rehberAdimi !== 'menu'"
            type="button"
            class="rehber-geri-dugmesi"
            @click="rehberGeri"
          >
            Geri
          </button>
        </div>
      </section>

      <div class="rehber-whatsapp-dugmeleri">
        <button
          type="button"
          class="yuvarlak-rehber-dugmesi"
          aria-label="Cilt Bakım Rehberi"
          title="Cilt Bakım Rehberi"
          :aria-expanded="alisverisYardimPaneliAcik"
          @click="ciltBakimRehberiniAc"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 1 0 5.2 16.3L21 20l-.9-3.8A9 9 0 0 0 12 3Z" />
            <path d="M8.5 9.2c.4 2.8 2.2 4.7 5 5.5l1-1.3 2 1c-.2 1.4-1.2 2.1-2.5 2-3.8-.4-7.3-3.9-7.6-7.5-.1-1.2.6-2.2 1.9-2.5l1.1 2-1 1.1" />
          </svg>
        </button>
        <a
          class="yuvarlak-whatsapp-dugmesi"
          href="https://wa.me/908507551959"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile iletişim kur"
          title="WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
            <path d="M9 8.2c.3-.5.6-.5.9-.5.2 0 .4 0 .6.5l.8 1.8c.1.3.1.5-.1.7l-.6.7c.5 1 1.3 1.8 2.3 2.3l.7-.6c.2-.2.5-.2.7-.1l1.8.8c.4.2.5.3.5.6 0 .3-.1.8-.5 1.1-.4.4-1 .6-1.6.5-1.1-.2-2.7-.9-4.1-2.3-1.4-1.4-2.1-3-2.3-4.1-.1-.6.1-1.1.5-1.4Z" />
          </svg>
        </a>
      </div>
    </div>
  </div>
</template>