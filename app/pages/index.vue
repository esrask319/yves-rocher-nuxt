<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useMagazaStore } from '../stores/magaza'
import type { Urun } from '../types/urun'
import hamHediyeSetleri from '../data/hediye-setleri.js'
import {
  balliArmutKapakGorseli,
  balliArmutUrunleri,
  sheaKestaneKapakGorseli,
  sheaKestaneUrunleri,
  yabanMersiniKapakGorseli,
  yabanMersiniUrunleri,
} from '../data/yilbasi-koleksiyonu.js'
import {
  urunBirimFiyati,
  yuzTemizlemeUrunleri,
} from '../data/yuz-temizleme-urunleri.js'
import { products } from '../data/products'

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
])

const sliderGorselleri = [
  { src: '/images/slider/banyo-vucut.jpeg', alt: 'Banyo ve vücut ürünleri' },
  { src: '/images/slider/parfum-makyaj.jpeg', alt: 'Parfüm ve makyaj ürünleri' },
  { src: '/images/slider/yilbasi-koleksiyonu.jpeg', alt: 'Yılbaşı koleksiyonu' },
]

const altSliderGorselleri = Array.from({ length: 7 }, (_, index) => {
  const bannerNumarasi = String(index + 1).padStart(2, '0')
  return {
    src: `/images/alt-slider/banner-${bannerNumarasi}.jpeg`,
    alt: `Kampanya görseli ${index + 1}`,
  }
})

const yilbasiKesfetKartlari = [
  {
    gorsel: '/images/yilbasi-kesfet/yilbasi-koleksiyonu.jpeg',
    video: {
      webm: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-1.mp4?twic=v1/cover=300x439/output=vp9',
      mp4: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-1.mp4?twic=v1/cover=300x439/output=h264',
    },
    baslik: 'Yılbaşı Koleksiyonu: Sezonun en özel kokuları!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/hediye-setleri.jpeg',
    baslik: 'Hediye setleriyle sevdiklerini şımart!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/yilbasi-firsatlari.jpeg',
    video: {
      webm: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-3.mp4?twic=v1/cover=300x439/output=vp9',
      mp4: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-3.mp4?twic=v1/cover=300x439/output=h264',
    },
    baslik: 'Yılbaşına özel fırsatları kaçırma!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/advent-calendar.jpeg',
    baslik: 'Advent Calendar ile her gün yeni bir sürpriz!',
  },
]

const markamizTanitimKartlari = [
  {
    baslik: 'Biz Kimiz?',
    gorsel: '/images/markamiz/biz-kimiz.png',
    alt: 'Biz Kimiz?',
    metinOnce: '',
    metinKalin: 'Bitkisel Kozmetik®',
    metinSonra: ' anlayışının öncüsü Yves Rocher’yi keşfedin!',
  },
  {
    baslik: 'Dermo-Botanik Uzmanlığımız',
    gorsel: '/images/markamiz/dermo-botanik-uzmanligimiz.png',
    alt: 'Dermo-Botanik Uzmanlığımız',
    metinOnce: '',
    metinKalin: 'Cilt bilimi',
    metinSonra: ', bitkilerin gücüyle buluşuyor.',
  },
  {
    baslik: 'Doğayı Koruma Sözümüz',
    gorsel: '/images/markamiz/dogayi-koruma-sozumuz.png',
    alt: 'Doğayı Koruma Sözümüz',
    metinOnce: 'Kadınlar ve tüm canlılar için ',
    metinKalin: 'sorumlu güzellik',
    metinSonra: '',
  },
  {
    baslik: 'Cilt Analizi',
    gorsel: '/images/markamiz/cilt-analizi.png',
    alt: 'Cilt Analizi',
    metinOnce: 'Cildinizin ihtiyaçlarına özel ',
    metinKalin: 'kişiselleştirilmiş uzmanlık',
    metinSonra: '',
  },
]

const sosyalMedyaGorselleri = [
  {
    src: '/images/sosyal-medya/yeni-yil-modu.png',
    alt: 'Yeni yıl modu',
    baglanti: 'https://www.instagram.com/p/Dg45AlMxbVN/',
  },
  {
    src: '/images/sosyal-medya/yeni-yilin-imza-kokulari.png',
    alt: 'Yeni yılın imza kokuları',
    baglanti: 'https://www.instagram.com/p/Dg2owQcEcxw/',
  },
  {
    src: '/images/sosyal-medya/hediye-atolyesi-koku-tuyosu.png',
    alt: 'Hediye atölyesi koku tüyosu',
    baglanti: 'https://www.instagram.com/p/Dg14tAARTfV/',
  },
  {
    src: '/images/sosyal-medya/yeni-yil-havasini-eve-tasi.png',
    alt: 'Yeni yıl havasını eve taşı',
    baglanti: 'https://www.instagram.com/p/Dg0Mfl2kaYp/',
  },
]

const avantajOgeleri = [
  { gorsel: '/images/avantajlar/guvenli-odeme.png', metin: 'Güvenli Ödeme' },
  { gorsel: '/images/avantajlar/ucretsiz-kargo.png', metin: '1500 TL Üzeri Ücretsiz Kargo' },
  { gorsel: '/images/avantajlar/hediyeler-ve-avantajlar.png', metin: 'Hediyeler ve Avantajlar' },
  { gorsel: '/images/avantajlar/memnuniyet-garantisi.png', metin: 'Memnuniyet Garantisi' },
  { gorsel: '/images/avantajlar/yr-club-logo.png', metin: 'YR Club & Kart Avantajları' },
]

const koleksiyonGorseli = '/images/koleksiyon/koleksiyon-kaynak.png'
const koleksiyonKartlari = [
  { ad: 'Yılbaşı Koleksiyonu', satirlar: ['Yılbaşı', 'Koleksiyonu'], konum: '-29px -14px' },
  { ad: 'Advent Calendar', satirlar: ['Advent', 'Calendar'], konum: '-228px -14px' },
  { ad: 'Ballı Armut', satirlar: ['Ballı', 'Armut'], konum: '-426px -14px' },
  { ad: 'Yaban Mersini Ormanı', satirlar: ['Yaban Mersini', 'Ormanı'], konum: '-627px -14px' },
  { ad: 'Shea & Kestane', satirlar: ['Shea &', 'Kestane'], konum: '-828px -14px' },
]
const koleksiyonSerileri = ['Yaban Mersini Ormanı', 'Ballı Armut', 'Shea & Kestane']

const aktifSlaytIndeksi = ref(0)
const sonTiklananOk = ref<'sol' | 'sag' | null>(null)
const sliderGecisYonu = ref('slider-ileri')
let sliderZamanlayicisi: number | undefined

const aktifAltSlaytIndeksi = ref(0)
const altSliderGecisYonu = ref('slider-ileri')
const sonTiklananAltOk = ref<'sol' | 'sag' | null>(null)
let altSliderZamanlayicisi: number | undefined

const seciliKoleksiyonKarti = ref('')
const kesfetSecildi = ref(false)
const seciliKoleksiyonSerisi = computed(() => magazaStore.seciliKoleksiyonSerisi)

const seciliKoleksiyonUrunleri = computed<any[]>(() => {
  const harita: Record<string, any[]> = {
    'Yaban Mersini Ormanı': yabanMersiniUrunleri as any[],
    'Ballı Armut': balliArmutUrunleri as any[],
    'Shea & Kestane': sheaKestaneUrunleri as any[],
  }
  return harita[seciliKoleksiyonSerisi.value] ?? []
})

const seciliKoleksiyonKapagi = computed(() => {
  const harita: Record<string, string> = {
    'Yaban Mersini Ormanı': yabanMersiniKapakGorseli,
    'Ballı Armut': balliArmutKapakGorseli,
    'Shea & Kestane': sheaKestaneKapakGorseli,
  }
  return harita[seciliKoleksiyonSerisi.value] ?? ''
})

const koleksiyonSeriBolumu = ref<HTMLElement | null>(null)
const koleksiyonFavorileri = computed(() => magazaStore.favoriler)
const yabanCarouselViewport = ref<HTMLElement | null>(null)
const yabanCarouselTrack = ref<HTMLElement | null>(null)
const yabanCarouselAtStart = ref(true)
const yabanCarouselAtEnd = ref(false)
const koleksiyonCarouselTasiyor = ref(false)

const onerilenKaydirmaAlani = ref<HTMLElement | null>(null)
const onerilenKaydirmaAdimi = ref(0)
const onerilenSonAdim = ref(6)
const onerilenSonTiklananOk = ref<'sol' | 'sag' | null>(null)

const sepet = computed(() =>
  magazaStore.sepet.map((kalem) => ({
    id: kalem.urun.id,
    adet: kalem.adet,
  }))
)

const urunAdetleri = computed<Record<string | number, number>>(() => {
  const varsayilan: Record<string | number, number> = {}
  for (const urun of [
    ...urunler,
    ...yilbasiTumUrunler,
    ...onerilenUrunler,
    ...hediyeSetleri,
  ] as any[]) {
    varsayilan[urun.id] = magazaStore.urunAdetleri[urun.id] ?? 1
  }
  return varsayilan
})

function urunBul(urunId: string | number): any {
  return (
    urunler.find((urun: any) => urun.id === urunId) ??
    onerilenUrunler.find((urun: any) => urun.id === urunId) ??
    (yabanMersiniUrunleri as any[]).find((urun) => urun.id === urunId) ??
    (balliArmutUrunleri as any[]).find((urun) => urun.id === urunId) ??
    (sheaKestaneUrunleri as any[]).find((urun) => urun.id === urunId) ??
    hediyeSetleri.find((urun: any) => urun.id === urunId)
  )
}

function koleksiyonUrununuFavorile(urun: any) {
  magazaStore.favoriDegistir(urun.id)
}

function yabanCarouselKaydir(yon: number) {
  const gorunum = yabanCarouselViewport.value
  const kartlar = yabanCarouselTrack.value?.children
  if (!gorunum || !kartlar || kartlar.length < 2) return
  const adim =
    (kartlar[1] as HTMLElement).getBoundingClientRect().left -
    (kartlar[0] as HTMLElement).getBoundingClientRect().left
  gorunum.scrollBy({ left: yon * adim, behavior: 'smooth' })
}

function yabanCarouselDurumunuGuncelle() {
  const gorunum = yabanCarouselViewport.value
  if (!gorunum) return
  const tasiyor = gorunum.scrollWidth > gorunum.clientWidth + 1
  const enSag = Math.max(0, gorunum.scrollWidth - gorunum.clientWidth)
  koleksiyonCarouselTasiyor.value = tasiyor
  yabanCarouselAtStart.value = !tasiyor || gorunum.scrollLeft <= 1
  yabanCarouselAtEnd.value = !tasiyor || gorunum.scrollLeft >= enSag - 1
}

function koleksiyonSerisiSec(seri: string) {
  magazaStore.koleksiyonSerisiDegistir(seri)
  if (seri === 'Yaban Mersini Ormanı' || seri === 'Ballı Armut' || seri === 'Shea & Kestane') {
    yabanCarouselAtStart.value = true
    yabanCarouselAtEnd.value = false
    nextTick(() => {
      if (!yabanCarouselViewport.value) return
      yabanCarouselViewport.value.scrollLeft = 0
      yabanCarouselDurumunuGuncelle()
    })
  }
}

function fiyatGoster(fiyat: number) {
  return fiyat.toFixed(2)
}

function fiyatGosterYerel(fiyat: number) {
  return new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(fiyat)
}

function stokBul(urunId: string | number): number {
  const urun = urunBul(urunId)
  return urun?.stok ?? (urun?.stokta ? Number.POSITIVE_INFINITY : 0)
}

function sepeteEklemeDevreDisi(urun: any): boolean {
  const sepetUrunu = sepet.value.find((item) => item.id === urun.id)
  const sepettekiAdet = sepetUrunu ? sepetUrunu.adet : 0
  return sepettekiAdet + (urunAdetleri.value[urun.id] ?? 1) > stokBul(urun.id)
}

function sepeteEkle(urun: any, adet = 1) {
  const sepetUrunu = sepet.value.find((item) => item.id === urun.id)
  if ((sepetUrunu ? sepetUrunu.adet : 0) + adet > stokBul(urun.id)) return
  magazaStore.sepeteEkle(urun as Urun, adet)
}

function oncekiSlayt() {
  sliderGecisYonu.value = 'slider-geri'
  aktifSlaytIndeksi.value =
    (aktifSlaytIndeksi.value - 1 + sliderGorselleri.length) % sliderGorselleri.length
  sonTiklananOk.value = 'sol'
  sliderZamanlayicisiniYenile()
}

function sonrakiSlayt() {
  sliderGecisYonu.value = 'slider-ileri'
  aktifSlaytIndeksi.value = (aktifSlaytIndeksi.value + 1) % sliderGorselleri.length
  sonTiklananOk.value = 'sag'
  sliderZamanlayicisiniYenile()
}

function otomatikSonrakiSlayt() {
  sliderGecisYonu.value = 'slider-ileri'
  aktifSlaytIndeksi.value = (aktifSlaytIndeksi.value + 1) % sliderGorselleri.length
}

function slaytSec(index: number) {
  const ileriAdimSayisi =
    (index - aktifSlaytIndeksi.value + sliderGorselleri.length) % sliderGorselleri.length
  const geriAdimSayisi =
    (aktifSlaytIndeksi.value - index + sliderGorselleri.length) % sliderGorselleri.length
  sliderGecisYonu.value = ileriAdimSayisi <= geriAdimSayisi ? 'slider-ileri' : 'slider-geri'
  aktifSlaytIndeksi.value = index
  sliderZamanlayicisiniYenile()
}

function sliderZamanlayicisiniYenile() {
  window.clearInterval(sliderZamanlayicisi)
  sliderZamanlayicisi = window.setInterval(otomatikSonrakiSlayt, 5000)
}

function altSlaytGecisYap(index: number, yon: string) {
  altSliderGecisYonu.value = yon
  aktifAltSlaytIndeksi.value =
    (index + altSliderGorselleri.length) % altSliderGorselleri.length
}

function oncekiAltSlayt() {
  altSlaytGecisYap(aktifAltSlaytIndeksi.value - 1, 'slider-geri')
  sonTiklananAltOk.value = 'sol'
  altSliderZamanlayicisiniYenile()
}

function sonrakiAltSlayt() {
  altSlaytGecisYap(aktifAltSlaytIndeksi.value + 1, 'slider-ileri')
  sonTiklananAltOk.value = 'sag'
  altSliderZamanlayicisiniYenile()
}

function otomatikSonrakiAltSlayt() {
  altSlaytGecisYap(aktifAltSlaytIndeksi.value + 1, 'slider-ileri')
}

function altSlaytSec(index: number) {
  const ileriAdimSayisi =
    (index - aktifAltSlaytIndeksi.value + altSliderGorselleri.length) %
    altSliderGorselleri.length
  const geriAdimSayisi =
    (aktifAltSlaytIndeksi.value - index + altSliderGorselleri.length) %
    altSliderGorselleri.length
  altSliderGecisYonu.value =
    ileriAdimSayisi <= geriAdimSayisi ? 'slider-ileri' : 'slider-geri'
  altSlaytGecisYap(index, altSliderGecisYonu.value)
  altSliderZamanlayicisiniYenile()
}

function altSliderZamanlayicisiniYenile() {
  window.clearInterval(altSliderZamanlayicisi)
  altSliderZamanlayicisi = window.setInterval(otomatikSonrakiAltSlayt, 5000)
}

function koleksiyonKesfet() {
  kesfetSecildi.value = true
  koleksiyonSeriBolumu.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
  })
}

function onerilenSeridiKaydir(yon: number) {
  const gorunum = onerilenKaydirmaAlani.value
  const kart = gorunum?.querySelector('.urun-oneri-karti') as HTMLElement | null
  if (!gorunum || !kart) return
  onerilenSeridiAdimlariniGuncelle()
  const kartSirasi = gorunum.querySelector('.urun-oneri-kart-sirasi') as HTMLElement | null
  const kartAraligi = kartSirasi
    ? Number.parseFloat(window.getComputedStyle(kartSirasi).columnGap) || 0
    : 0
  const yeniAdim = Math.max(
    0,
    Math.min(onerilenSonAdim.value, onerilenKaydirmaAdimi.value + yon)
  )
  onerilenKaydirmaAdimi.value = yeniAdim
  onerilenSonTiklananOk.value = yon < 0 ? 'sol' : 'sag'
  gorunum.scrollTo({
    left: yeniAdim * (kart.getBoundingClientRect().width + kartAraligi),
    behavior: 'smooth',
  })
}

function onerilenSeridiAdimlariniGuncelle() {
  const gorunum = onerilenKaydirmaAlani.value
  const kart = gorunum?.querySelector('.urun-oneri-karti') as HTMLElement | null
  const kartSirasi = gorunum?.querySelector('.urun-oneri-kart-sirasi') as HTMLElement | null
  if (!gorunum || !kart || !kartSirasi || gorunum.clientWidth === 0) return
  const kartAraligi = Number.parseFloat(window.getComputedStyle(kartSirasi).columnGap) || 0
  const kartAdimi = kart.getBoundingClientRect().width + kartAraligi
  const gorunenKartSayisi = Math.max(
    1,
    Math.floor((gorunum.clientWidth + kartAraligi) / kartAdimi)
  )
  const sonAdim = Math.max(0, onerilenUrunler.length - gorunenKartSayisi)
  const adimDegisti = onerilenKaydirmaAdimi.value > sonAdim
  onerilenSonAdim.value = sonAdim
  if (adimDegisti) {
    onerilenKaydirmaAdimi.value = sonAdim
    gorunum.scrollTo({
      left: sonAdim * kartAdimi,
      behavior: 'smooth',
    })
  }
}

onMounted(() => {
  sliderZamanlayicisiniYenile()
  altSliderZamanlayicisiniYenile()
  yabanCarouselDurumunuGuncelle()
  onerilenSeridiAdimlariniGuncelle()
  window.addEventListener('resize', yabanCarouselDurumunuGuncelle)
  window.addEventListener('resize', onerilenSeridiAdimlariniGuncelle)
})

onUnmounted(() => {
  window.clearInterval(sliderZamanlayicisi)
  window.clearInterval(altSliderZamanlayicisi)
  window.removeEventListener('resize', yabanCarouselDurumunuGuncelle)
  window.removeEventListener('resize', onerilenSeridiAdimlariniGuncelle)
})
</script>

<template>
  <div>
    <section class="tanitim-alani" aria-label="Öne çıkan görseller">
      <div
        class="urun-slider"
        role="region"
        aria-label="Öne çıkan görseller"
        aria-roledescription="carousel"
      >
        <Transition :name="sliderGecisYonu">
          <img
            :key="sliderGorselleri[aktifSlaytIndeksi]?.src"
            class="slider-gorseli"
            :src="sliderGorselleri[aktifSlaytIndeksi]?.src"
            :alt="sliderGorselleri[aktifSlaytIndeksi]?.alt"
          />
        </Transition>
        <button
          type="button"
          class="slider-ok slider-geri"
          :class="{ 'is-selected': sonTiklananOk === 'sol' }"
          aria-label="Önceki slayt"
          @click="oncekiSlayt"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 2 5 12l10 10" />
          </svg>
        </button>
        <button
          type="button"
          class="slider-ok slider-ileri"
          :class="{ 'is-selected': sonTiklananOk === 'sag' }"
          aria-label="Sonraki slayt"
          @click="sonrakiSlayt"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m9 2 10 10-10 10" />
          </svg>
        </button>
      </div>
    </section>

    <section class="koleksiyon-bolumu" aria-label="Yılbaşı özel koleksiyonu">
      <div class="slider-noktalari" aria-label="Slayt seçimi">
        <button
          v-for="(slayt, index) in sliderGorselleri"
          :key="slayt.src"
          type="button"
          class="slider-noktasi"
          :class="{ 'is-active': aktifSlaytIndeksi === index }"
          :aria-label="`${index + 1}. slayt: ${slayt.alt}`"
          :aria-pressed="aktifSlaytIndeksi === index"
          @click="slaytSec(index)"
        />
      </div>

      <div class="koleksiyon-kartlari">
        <button
          v-for="kart in koleksiyonKartlari"
          :key="kart.ad"
          type="button"
          class="koleksiyon-karti"
          :class="{ 'is-selected': seciliKoleksiyonKarti === kart.ad }"
          :aria-pressed="seciliKoleksiyonKarti === kart.ad"
          @click="seciliKoleksiyonKarti = kart.ad"
        >
          <span
            class="koleksiyon-fotografi"
            :style="{
              backgroundImage: `url('${koleksiyonGorseli}')`,
              backgroundPosition: kart.konum,
            }"
            aria-hidden="true"
          ></span>
          <span class="koleksiyon-karti-adi">
            <span v-for="satir in kart.satirlar" :key="satir">{{ satir }}</span>
          </span>
        </button>
      </div>

      <div class="koleksiyon-ozel">
        <h2>Yılbaşı Özel Koleksiyonu</h2>
        <p>Sınırlı Sayıda</p>
        <button
          type="button"
          class="koleksiyon-kesfet"
          :class="{ 'is-selected': kesfetSecildi }"
          @click="koleksiyonKesfet"
        >
          Birbirinden özel kokuları keşfedin.
        </button>
      </div>

      <div
        ref="koleksiyonSeriBolumu"
        class="koleksiyon-seri-dugmeleri"
        aria-label="Koleksiyon serileri"
      >
        <button
          v-for="seri in koleksiyonSerileri"
          :key="seri"
          type="button"
          class="koleksiyon-seri-dugmesi"
          :class="{ 'is-selected': seciliKoleksiyonSerisi === seri }"
          :aria-pressed="seciliKoleksiyonSerisi === seri"
          @click="koleksiyonSerisiSec(seri)"
        >
          {{ seri }}
        </button>
      </div>

      <div
        v-if="
          seciliKoleksiyonSerisi === 'Yaban Mersini Ormanı' ||
          seciliKoleksiyonSerisi === 'Ballı Armut' ||
          seciliKoleksiyonSerisi === 'Shea & Kestane'
        "
        class="yaban-koleksiyon-seridi"
        :class="{ 'is-shea-kestane': seciliKoleksiyonSerisi === 'Shea & Kestane' }"
        :aria-label="`${seciliKoleksiyonSerisi} ürünleri`"
      >
        <div class="yaban-kaydirma-alani">
          <button
            v-if="
              koleksiyonCarouselTasiyor &&
              seciliKoleksiyonSerisi !== 'Shea & Kestane'
            "
            type="button"
            class="yaban-kaydirma-dugmesi"
            aria-label="Önceki ürünler"
            :disabled="yabanCarouselAtStart"
            @click="yabanCarouselKaydir(-1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 4-8 8 8 8" />
            </svg>
          </button>
          <div
            ref="yabanCarouselViewport"
            class="yaban-kaydirma-gorunumu"
            @scroll="yabanCarouselDurumunuGuncelle"
          >
            <div ref="yabanCarouselTrack" class="yaban-kart-sirasi">
              <article class="yaban-urun-karti yaban-kapak-karti">
                <img
                  :src="seciliKoleksiyonKapagi"
                  :alt="`${seciliKoleksiyonSerisi} koleksiyon kapağı`"
                />
              </article>
              <article
                v-for="urun in seciliKoleksiyonUrunleri"
                :key="urun.id"
                class="yaban-urun-karti"
              >
                <div class="yaban-urun-gorsel-kirpma">
                  <img :src="urun.gorsel" :alt="urun.ad" />
                  <span
                    v-if="seciliKoleksiyonSerisi === 'Shea & Kestane'"
                    class="yaban-yeni-etiketi"
                    :class="{
                      'is-yaban-yeni-dudak':
                        urun.id === 'shea-kestane-dudak-balsami-4-8g',
                    }"
                  >
                    YENİ
                  </span>
                  <button
                    type="button"
                    class="yaban-favori-dugmesi"
                    :class="{
                      'is-favorite': koleksiyonFavorileri.includes(urun.id),
                    }"
                    :aria-label="
                      koleksiyonFavorileri.includes(urun.id)
                        ? `${urun.ad} favorilerden çıkar`
                        : `${urun.ad} favorilere ekle`
                    "
                    :aria-pressed="koleksiyonFavorileri.includes(urun.id)"
                    @click="koleksiyonUrununuFavorile(urun)"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z"
                      />
                    </svg>
                  </button>
                </div>
                <div class="yaban-urun-detaylari">
                  <p class="yaban-urun-basligi">
                    {{ urun.kartAdi ?? urun.ad }}
                  </p>
                  <div class="yaban-urun-alt-bilgileri">
                    <div
                      v-if="typeof urun.puan === 'number'"
                      class="yaban-urun-puani"
                      :aria-label="`${urun.puan.toFixed(1)} üzerinden ${urun.puanSayisi} değerlendirme`"
                    >
                      <span class="yaban-puan-yildizlari" aria-hidden="true">
                        <span v-for="yildiz in 5" :key="yildiz">
                          {{ yildiz <= urun.puan ? '★' : '☆' }}
                        </span>
                      </span>
                      <span>{{ urun.puan.toFixed(1) }} ({{ urun.puanSayisi }})</span>
                    </div>
                    <p class="yaban-urun-olcusu">{{ urun.hacim }}</p>
                    <div class="yaban-fiyat-bloku">
                      <p class="yaban-urun-fiyati">
                        {{ fiyatGoster(urunBirimFiyati(urun, 1)) }} TL
                      </p>
                    </div>
                  </div>
                  <div class="yaban-alt-siparis">
                    <div class="yaban-alt-siparis-yazilari">
                      <p
                        v-if="
                          seciliKoleksiyonSerisi !== 'Shea & Kestane' ||
                          urun.id !== 'shea-kestane-el-balsami-30ml'
                        "
                        class="yaban-iki-adet-fiyati"
                      >
                        2 ve üzeri
                        {{ fiyatGosterYerel(urunBirimFiyati(urun, 2)) }} TL
                      </p>
                      <p class="yaban-indirim-seridi">
                        {{
                          urun.promosyonMetni ||
                          '2 adet ve üzeri %30 indirim!'
                        }}
                      </p>
                    </div>
                    <button
                      v-if="
                        seciliKoleksiyonSerisi === 'Shea & Kestane' ||
                        koleksiyonCarouselTasiyor
                      "
                      type="button"
                      class="yaban-sepete-ekle"
                      aria-label="Sepete Ekle"
                      title="Sepete Ekle"
                      :disabled="sepeteEklemeDevreDisi(urun)"
                      @click="sepeteEkle(urun, 1)"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 8h14l1 13H4L5 8Z" />
                        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
          <button
            type="button"
            class="yaban-kaydirma-dugmesi"
            aria-label="Sonraki ürünler"
            :disabled="yabanCarouselAtEnd"
            @click="yabanCarouselKaydir(1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 4 8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="urun-oneri-bolumu" aria-labelledby="urun-oneri-basligi">
      <div class="urun-oneri-icerigi">
        <h2 id="urun-oneri-basligi">Sepete Eklediklerin ve Beğenebileceklerin</h2>
        <div class="urun-oneri-kaydirma-alani">
          <button
            v-if="onerilenKaydirmaAdimi > 0"
            type="button"
            class="urun-oneri-ok urun-oneri-geri"
            :class="{ 'is-selected': onerilenSonTiklananOk === 'sol' }"
            aria-label="Önceki önerilen ürünler"
            @click="onerilenSeridiKaydir(-1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 4-8 8 8 8" />
            </svg>
          </button>
          <div ref="onerilenKaydirmaAlani" class="urun-oneri-gorunumu">
            <div class="urun-oneri-kart-sirasi">
              <article
                v-for="urun in onerilenUrunler"
                :key="urun.id"
                class="urun-oneri-karti"
              >
                <img class="urun-oneri-gorseli" :src="urun.gorsel" :alt="urun.ad" />
                <div class="urun-oneri-detaylari">
                  <p class="urun-oneri-urun-adi">
                    {{ urun.ad }}
                  </p>
                  <div class="urun-oneri-bilgileri">
                    <p class="urun-oneri-olcusu">{{ urun.hacim }}</p>
                    <div
                      class="urun-oneri-puani"
                      tabindex="0"
                      :aria-label="`${(urun.puan ?? 0).toFixed(1)} puan, ${urun.puanSayisi ?? 0} yorum`"
                    >
                      <span class="urun-oneri-yildizlar" aria-hidden="true">
                        <span
                          v-for="yildiz in 5"
                          :key="yildiz"
                          class="urun-oneri-yildiz"
                          :style="{
                            '--yildiz-dolulugu': `${Math.max(0, Math.min(1, (urun.puan ?? 0) - yildiz + 1)) * 100}%`,
                          }"
                        >★</span>
                      </span>
                      <span>{{ (urun.puan ?? 0).toFixed(1) }} ({{ urun.puanSayisi ?? 0 }})</span>
                    </div>
                    <div class="urun-oneri-alt-siparis">
                      <p class="urun-oneri-normal-fiyat">
                        {{ fiyatGoster(urunBirimFiyati(urun, 1)) }} TL
                      </p>
                      <div class="urun-oneri-siparis-satiri">
                        <div class="urun-oneri-kampanya-bilgileri">
                          <p class="urun-oneri-iki-adet-fiyati">
                            2 ve üzeri
                            {{ fiyatGoster(urunBirimFiyati(urun, 2)) }} TL
                          </p>
                          <p class="urun-oneri-indirim-seridi">
                            2 adet ve üzeri %20 indirim!
                          </p>
                        </div>
                        <button
                          type="button"
                          class="yaban-sepete-ekle urun-oneri-sepete-ekle"
                          :aria-label="`${urun.ad} ürününü sepete ekle`"
                          title="Sepete Ekle"
                          :disabled="sepeteEklemeDevreDisi(urun)"
                          @click="sepeteEkle(urun, 1)"
                        >
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M5 8h14l1 13H4L5 8Z" />
                            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
          <button
            v-if="onerilenKaydirmaAdimi < onerilenSonAdim"
            type="button"
            class="urun-oneri-ok urun-oneri-ileri"
            :class="{ 'is-selected': onerilenSonTiklananOk === 'sag' }"
            aria-label="Sonraki önerilen ürünler"
            @click="onerilenSeridiKaydir(1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 4 8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="kampanyalar-bolumu" aria-labelledby="kampanyalar-basligi">
      <div class="kampanyalar-icerigi">
        <h2 id="kampanyalar-basligi">KAMPANYALAR</h2>
        <p class="kampanyalar-tumunu-gor">Tümünü Gör</p>
        <div class="kampanyalar-gorselleri">
          <div class="kampanya-gorsel-cercevesi">
            <img
              class="kampanyalar-gorseli"
              :src="'/images/kampanyalar/senin-favorin-hangisi.png'"
              alt="Senin Favorin Hangisi?"
            />
          </div>
          <div class="kampanya-gorsel-cercevesi">
            <img
              class="kampanyalar-gorseli"
              :src="'/images/kampanyalar/avantajli-setler.png'"
              alt="Orijinal boy ve tanışma setlerinde avantajlı fiyatlar"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="yilbasi-kesfet-bolumu" aria-labelledby="yilbasi-kesfet-basligi">
      <div class="yilbasi-kesfet-icerigi">
        <h2 id="yilbasi-kesfet-basligi">Yeni Yılın Işıltısını Keşfet!</h2>
        <p class="yilbasi-kesfet-aciklamasi">
          Yılbaşına özel koleksiyonlar ve güzellik dolu sürprizler.
        </p>
        <p class="kampanyalar-tumunu-gor">Tümünü Gör</p>
        <div class="yilbasi-kesfet-kartlari">
          <article
            v-for="kart in yilbasiKesfetKartlari"
            :key="kart.gorsel"
            class="yilbasi-kesfet-karti"
          >
            <div class="yilbasi-kesfet-gorsel-alani">
              <video
                v-if="kart.video"
                class="yilbasi-kesfet-kart-medya"
                autoplay
                muted
                loop
                playsinline
                :aria-label="kart.baslik"
              >
                <source :src="kart.video.webm" type="video/webm" />
                <source :src="kart.video.mp4" type="video/mp4" />
              </video>
              <img
                v-else
                class="yilbasi-kesfet-kart-medya"
                :src="kart.gorsel"
                :alt="kart.baslik"
              />
              <div class="yilbasi-kesfet-kart-baslik-alani">
                <h3>{{ kart.baslik }}</h3>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="alt-slider-bolumu" aria-label="Kampanya bannerları">
      <div class="alt-slider-icerigi">
        <div
          class="alt-slider"
          role="region"
          aria-roledescription="carousel"
          aria-label="Kampanya bannerları"
        >
          <Transition :name="altSliderGecisYonu">
            <img
              :key="altSliderGorselleri[aktifAltSlaytIndeksi]?.src"
              class="alt-slider-gorseli"
              :src="altSliderGorselleri[aktifAltSlaytIndeksi]?.src"
              :alt="altSliderGorselleri[aktifAltSlaytIndeksi]?.alt"
            />
          </Transition>
          <button
            type="button"
            class="alt-slider-ok alt-slider-geri"
            :class="{ 'is-selected': sonTiklananAltOk === 'sol' }"
            aria-label="Önceki banner"
            @click="oncekiAltSlayt"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 2 5 12l10 10" />
            </svg>
          </button>
          <button
            type="button"
            class="alt-slider-ok alt-slider-ileri"
            :class="{ 'is-selected': sonTiklananAltOk === 'sag' }"
            aria-label="Sonraki banner"
            @click="sonrakiAltSlayt"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 2 10 10-10 10" />
            </svg>
          </button>
        </div>
        <div class="alt-slider-noktalari" aria-label="Banner seçimi">
          <button
            v-for="(slayt, index) in altSliderGorselleri"
            :key="slayt.src"
            type="button"
            class="alt-slider-noktasi"
            :class="{ 'is-active': aktifAltSlaytIndeksi === index }"
            :aria-label="`${index + 1}. banner`"
            :aria-pressed="aktifAltSlaytIndeksi === index"
            @click="altSlaytSec(index)"
          />
        </div>
      </div>
    </section>

    <section class="markamiz-bolumu" aria-labelledby="markamiz-basligi">
      <h2 id="markamiz-basligi">MARKAMIZ</h2>
      <div class="markamiz-video-alani">
        <video
          class="markamiz-videosu"
          autoplay
          muted
          loop
          playsinline
          aria-label="Yves Rocher markamız"
        >
          <source src="/images/videos/markamiz.mp4.webm" type="video/webm" />
        </video>
        <div class="markamiz-metin-paneli">
          <h3>Doğa Eşsiz Bir Zekâya Sahiptir</h3>
          <p>
            Dermo-botanik güzelliğin öncüsü Yves Rocher. O günden bu yana doğanın
            gücünü ortaya çıkarıyor ve geliştiriyoruz.
          </p>
        </div>
      </div>
    </section>

    <section class="markamiz-tanitim-bolumu" aria-label="Markamız hakkında">
      <div class="markamiz-tanitim-kartlari">
        <article
          v-for="kart in markamizTanitimKartlari"
          :key="kart.gorsel"
          class="markamiz-tanitim-karti"
        >
          <div class="markamiz-tanitim-metin">
            <h3>{{ kart.baslik }}</h3>
            <p>
              {{ kart.metinOnce }}<strong>{{ kart.metinKalin }}</strong
              >{{ kart.metinSonra }}
            </p>
          </div>
          <div class="markamiz-tanitim-gorsel-alani">
            <img :src="kart.gorsel" :alt="kart.alt" />
          </div>
        </article>
      </div>
    </section>

    <section class="sosyal-medya-bolumu" aria-labelledby="sosyal-medya-basligi">
      <div class="sosyal-medya-icerigi">
        <h2 id="sosyal-medya-basligi">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle class="sosyal-medya-instagram-noktasi" cx="17.5" cy="6.5" r="1" />
          </svg>
          <span>SOSYAL MEDYADA BİZİ TAKİP EDİN</span>
        </h2>
        <div class="sosyal-medya-kartlari">
          <a
            v-for="gorsel in sosyalMedyaGorselleri"
            :key="gorsel.src"
            class="sosyal-medya-karti"
            :href="gorsel.baglanti"
            :aria-label="`${gorsel.alt} Instagram gönderisini aç`"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div class="sosyal-medya-gorsel-alani">
              <img :src="gorsel.src" :alt="gorsel.alt" />
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="avantaj-seridi" aria-label="Alışveriş avantajları">
      <div class="avantaj-seridi-icerigi">
        <div
          v-for="oge in avantajOgeleri"
          :key="oge.gorsel"
          class="avantaj-seridi-ogesi"
        >
          <img
            class="avantaj-seridi-simgesi"
            :src="oge.gorsel"
            alt=""
            aria-hidden="true"
          />
          <span class="avantaj-seridi-metni">{{ oge.metin }}</span>
        </div>
      </div>

      <div class="product-grid">
        <article v-for="product in products" :key="product.id" class="product-card">
          <img
            :src="product.imageUrl"
            :alt="product.name || `Ürün ${product.code}`"
            loading="lazy"
          />
          <h3>{{ product.name || `Ürün #${product.code}` }}</h3>
          <p v-if="product.price !== null">
            {{ product.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) }} TL
          </p>
        </article>
      </div>
    </section>
  </div>
</template>