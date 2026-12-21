<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import BannerKaruseli from '~/components/organisms/BannerKaruseli.vue'
import { useFavorilerStore } from '~/stores/favoriler'
import { useMagazaStore } from '../stores/magaza'
import { useSepetStore } from '~/stores/sepet'
import type { BannerYaniti, KampanyaOzeti, KatalogDizinYaniti } from '~/types/katalog'
import type { Urun, UrunKartiVerisi } from '../types/urun'
import hamHediyeSetleri from '../data/hediye-setleri'
import {
  balliArmutKapakGorseli,
  balliArmutUrunleri,
  sheaKestaneKapakGorseli,
  sheaKestaneUrunleri,
  yabanMersiniKapakGorseli,
  yabanMersiniUrunleri,
} from '../data/yilbasi-koleksiyonu'
import { yuzTemizlemeUrunleri } from '../data/yuz-temizleme-urunleri'
import { yeniUrunler } from '../data/products'

const magazaStore = useMagazaStore()
const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()

const aciklama = 'Bakım ürünlerini, hediye setlerini ve örnek kampanyaları incele.'
useSeoMeta({ title: 'Yves Rocher', description: aciklama, ogTitle: 'Yves Rocher', ogDescription: aciklama })

const bannerIstegi = useFetch<BannerYaniti>('/api/bannerlar', { lazy: true })
const kampanyaIstegi = useFetch<KatalogDizinYaniti<KampanyaOzeti>>('/api/kampanyalar', { lazy: true })
const [bannerSorgusu, kampanyaSorgusu] = await Promise.all([bannerIstegi, kampanyaIstegi])
const { data: bannerlar, status: bannerDurumu, refresh: bannerlariYenile } = bannerSorgusu
const { data: kampanyalar, status: kampanyaDurumu, refresh: kampanyalariYenile } = kampanyaSorgusu
const anaSayfaKampanyalari = computed(() => kampanyalar.value?.gruplar.filter(kampanya => kampanya.anaSayfada) ?? [])

const urunler = yuzTemizlemeUrunleri
const hediyeSetleri: Urun[] = hamHediyeSetleri.map(set => ({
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
}))

const katalogYeniUrunler = yeniUrunler
const resmiUrunAdresi = (kod: string) => `https://www.yvesrocher.com.tr/urun/p/${kod}`
const indirimNotu = 'SON 10 GÜNÜN EN DÜŞÜK FİYATI'
const onerilenUrunler: Urun[] = [
  { id: '28579', urunKodu: '28579', ad: 'Çinko & Salisilik Asit Nemlendirici Jel Krem', kartAdi: 'Çinko & Salisilik Asit Nemlendirici Jel Krem', kategori: 'Cilt Bakımı', altKategori: 'Yüz Bakımı', tur: 'Nemlendirici Jel Krem', hacim: '50 ml', fiyat: 683.94, fiyatKarsilastirmasi: { oncekiFiyat: 1139.90, not: indirimNotu }, puan: 4.7, puanSayisi: 1422, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/28579.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/28579' },
  { id: '96007', urunKodu: '96007', ad: 'Keratin Arjinin Isı Koruyucu Serum', kartAdi: 'Keratin Arjinin Isı Koruyucu Serum', kategori: 'Saç', altKategori: 'Saç Bakımı', tur: 'Isı Koruyucu Serum', hacim: '100 ml', fiyat: 503.94, fiyatKarsilastirmasi: { oncekiFiyat: 839.90, not: indirimNotu }, puan: 4.8, puanSayisi: 3093, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/96007.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/96007' },
  { id: '26522', urunKodu: '26522', ad: 'Siyah Nokta Karşıtı Kömür/Kil Maskesi', kartAdi: 'Siyah Nokta Karşıtı Kömür/Kil Maskesi', kategori: 'Cilt Bakımı', altKategori: 'Yüz Maskesi', tur: 'Yüz Maskesi', hacim: '75 ml', fiyat: 479.94, fiyatKarsilastirmasi: { oncekiFiyat: 799.90, not: indirimNotu }, puan: 4.8, puanSayisi: 4569, stok: 99, stokta: true, gorsel: '/images/urun-onerileri/01-komur-kil-maske-75ml.png', kaynak: 'https://www.yvesrocher.com.tr/urun/p/26522' },
  { id: '19252', urunKodu: '19252', ad: 'Çift Fazlı Göz Makyaj Temizleyici', kartAdi: 'Çift Fazlı Göz Makyaj Temizleyici', kategori: 'Makyaj', altKategori: 'Göz Makyajı', tur: 'Göz Makyaj Temizleyici', hacim: '100 ml', fiyat: 389.94, fiyatKarsilastirmasi: { oncekiFiyat: 649.90, not: indirimNotu }, puan: 4.4, puanSayisi: 8, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/19252.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/19252' },
  { id: '56315', urunKodu: '56315', ad: 'Pamuk Çiçeği & Ebegümeci Roll-on', kartAdi: 'Pamuk Çiçeği & Ebegümeci Roll-on', kategori: 'Vücut & Banyo', altKategori: 'Deodorant', tur: 'Roll-on', hacim: '50 ml', fiyat: 239.94, fiyatKarsilastirmasi: { oncekiFiyat: 399.90, not: indirimNotu }, puan: 4.8, puanSayisi: 1429, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/56315.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/56315' },
  { id: '63005', urunKodu: '63005', ad: 'Güçlendirici Prebiyotik Şampuan', kartAdi: 'Güçlendirici Prebiyotik Şampuan', kategori: 'Saç', altKategori: 'Şampuan', tur: 'Şampuan', hacim: '300 ml', fiyat: 479.94, fiyatKarsilastirmasi: { oncekiFiyat: 799.90, not: indirimNotu }, puan: 4.7, puanSayisi: 3799, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/63005.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/63005' },
  { id: '34244', urunKodu: '34244', ad: 'Metamorphose Siyah Maskara', kartAdi: 'Metamorphose Siyah Maskara', kategori: 'Makyaj', altKategori: 'Göz Makyajı', tur: 'Maskara', hacim: '7.8 ml', fiyat: 839.94, fiyatKarsilastirmasi: { oncekiFiyat: 1399.90, not: indirimNotu }, puan: 4.8, puanSayisi: 17650, stok: 99, stokta: true, gorsel: 'https://www.yvesrocher.com.tr/image/product/34244.jpg', kaynak: 'https://www.yvesrocher.com.tr/urun/p/34244' },
  { id: '19468', urunKodu: '19468', ad: 'Prebiyotik Yüz Yıkama Jeli', kartAdi: 'Prebiyotik Yüz Yıkama Jeli', kategori: 'Cilt Bakımı', altKategori: 'Yüz Temizleme', tur: 'Yüz Yıkama Jeli', hacim: '390 ml', fiyat: 659.94, fiyatKarsilastirmasi: { oncekiFiyat: 1099.90, not: indirimNotu }, puan: 4.8, puanSayisi: 2631, stok: 99, stokta: true, gorsel: '/images/urun-onerileri/02-prebiyotik-yikama-jeli-390ml.png', kaynak: 'https://www.yvesrocher.com.tr/urun/p/19468' },
  { id: '19140', urunKodu: '19140', ad: 'Prebiyotik Yüz Yıkama Jeli', kartAdi: 'Prebiyotik Yüz Yıkama Jeli', kategori: 'Cilt Bakımı', altKategori: 'Yüz Temizleme', tur: 'Yüz Yıkama Jeli', hacim: '125 ml', fiyat: 419.94, fiyatKarsilastirmasi: { oncekiFiyat: 699.90, not: indirimNotu }, puan: 4.9, puanSayisi: 74, stok: 99, stokta: true, gorsel: '/images/urun-onerileri/03-prebiyotik-yikama-jeli-125ml.png', kaynak: 'https://www.yvesrocher.com.tr/urun/p/19140' },
  { id: '43510', urunKodu: '43510', ad: 'Gözenek Sıkılaştırıcı Tonik-Süksinik Asit & Çinko', kartAdi: 'Gözenek Sıkılaştırıcı Tonik-Süksinik Asit & Çinko', kategori: 'Cilt Bakımı', altKategori: 'Tonik', tur: 'Tonik', hacim: '150 ml', fiyat: 419.94, fiyatKarsilastirmasi: { oncekiFiyat: 699.90, not: indirimNotu }, puan: 4.7, puanSayisi: 664, stok: 99, stokta: true, gorsel: '/images/urun-onerileri/04-gozenek-sikilastirici-tonik-150ml.png', kaynak: 'https://www.yvesrocher.com.tr/urun/p/43510' },
].map(urun => ({ ...urun, aciklama: urun.ad, icerik: 'Ürün içeriği ambalajında belirtilmiştir.', kullanim: 'Ürün ambalajındaki kullanım talimatlarına uyun.' }))
const yilbasiTumUrunler = [
  ...(yabanMersiniUrunleri),
  ...(balliArmutUrunleri),
  ...(sheaKestaneUrunleri),
]

magazaStore.koleksiyonlariAyarla(hediyeSetleri, yilbasiTumUrunler, [
  ...urunler,
  ...onerilenUrunler,
  ...yilbasiTumUrunler,
])

const yilbasiKesfetKartlari = [
  {
    gorsel: '/images/yilbasi-kesfet/yilbasi-koleksiyonu.jpeg',
    hedef: '/yilbasi-ozel-koleksiyonu',
    video: {
      webm: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-1.mp4?twic=v1/cover=300x439/output=vp9',
      mp4: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-1.mp4?twic=v1/cover=300x439/output=h264',
    },
    baslik: 'Yılbaşı Koleksiyonu: Sezonun en özel kokuları!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/hediye-setleri.jpeg',
    hedef: '/yilbasi-ozel-koleksiyonu?seri=hediye-setleri',
    baslik: 'Hediye setleriyle sevdiklerini şımart!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/yilbasi-firsatlari.jpeg',
    hedef: '/kampanyalar/yilbasi',
    video: {
      webm: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-3.mp4?twic=v1/cover=300x439/output=vp9',
      mp4: 'https://medias.yves-rocher.fr/videos/XMAS26/hp_xmas_26-offre-3.mp4?twic=v1/cover=300x439/output=h264',
    },
    baslik: 'Yılbaşına özel fırsatları kaçırma!',
  },
  {
    gorsel: '/images/yilbasi-kesfet/advent-calendar.jpeg',
    hedef: '/urun/18722',
    baslik: 'Advent Calendar ile her gün yeni bir sürpriz!',
  },
]

const markamizTanitimKartlari = [
  {
    baslik: 'Biz Kimiz?',
    yol: '/hakkimizda',
    gorsel: '/images/markamiz/biz-kimiz.png',
    alt: 'Biz Kimiz?',
    metinOnce: '',
    metinKalin: 'Bitkisel Kozmetik®',
    metinSonra: ' anlayışının öncüsü Yves Rocher’yi keşfedin!',
  },
  {
    baslik: 'Dermo-Botanik Uzmanlığımız',
    yol: '/markamiz/dermo-botanik',
    gorsel: '/images/markamiz/dermo-botanik-uzmanligimiz.png',
    alt: 'Dermo-Botanik Uzmanlığımız',
    metinOnce: '',
    metinKalin: 'Cilt bilimi',
    metinSonra: ', bitkilerin gücüyle buluşuyor.',
  },
  {
    baslik: 'Doğayı Koruma Sözümüz',
    yol: '/markamiz/dogayi-koruma',
    gorsel: '/images/markamiz/dogayi-koruma-sozumuz.png',
    alt: 'Doğayı Koruma Sözümüz',
    metinOnce: 'Kadınlar ve tüm canlılar için ',
    metinKalin: 'sorumlu güzellik',
    metinSonra: '',
  },
  {
    baslik: 'Cilt Analizi',
    yol: '/cilt-analizi',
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

const seciliKoleksiyonKarti = ref('')
const kesfetSecildi = ref(false)
const seciliKoleksiyonSerisi = computed(() => magazaStore.seciliKoleksiyonSerisi)

const seciliKoleksiyonUrunleri = computed<Urun[]>(() => {
  const harita: Record<string, Urun[]> = {
    'Yaban Mersini Ormanı': yabanMersiniUrunleri,
    'Ballı Armut': balliArmutUrunleri,
    'Shea & Kestane': sheaKestaneUrunleri,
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
const yabanCarouselViewport = ref<HTMLElement | null>(null)
const yabanCarouselTrack = ref<HTMLElement | null>(null)
const yabanCarouselAtStart = ref(true)
const yabanCarouselAtEnd = ref(false)
const koleksiyonCarouselTasiyor = ref(false)
let yabanKaydirmaHedefi: number | null = null

const onerilenKaydirmaAlani = ref<HTMLElement | null>(null)
const onerilenKaydirmaAdimi = ref(0)
const onerilenSonAdim = ref(6)
const onerilenAdimlari = ref(Array.from({ length: 7 }, (_, index) => index))
const onerilenSonTiklananOk = ref<'sol' | 'sag' | null>(null)

const urunAdetleri = computed<Record<string | number, number>>(() => {
  const varsayilan: Record<string | number, number> = {}
  for (const urun of [
    ...urunler,
    ...yilbasiTumUrunler,
    ...onerilenUrunler,
    ...hediyeSetleri,
  ]) {
    varsayilan[urun.id] = magazaStore.urunAdetleri[urun.id] ?? 1
  }
  return varsayilan
})

function koleksiyonUrununuFavorile(urun: Pick<Urun, 'id' | 'ad' | 'gorsel'>) {
  return favoriler.favoriyiDegistir(urun, '/yilbasi-ozel-koleksiyonu')
}

function yabanCarouselKaydir(yon: number) {
  const gorunum = yabanCarouselViewport.value
  const kartlar = yabanCarouselTrack.value?.children
  if (!gorunum || !kartlar || kartlar.length < 2) return
  const adim =
    (kartlar[1] as HTMLElement).getBoundingClientRect().left -
    (kartlar[0] as HTMLElement).getBoundingClientRect().left
  if (adim <= 0) return
  const enSag = Math.max(0, gorunum.scrollWidth - gorunum.clientWidth)
  const mevcutKonum = yabanKaydirmaHedefi ?? gorunum.scrollLeft
  const siradakiIndeks = Math.round(mevcutKonum / adim) + yon
  const hedef = Math.max(0, Math.min(enSag, siradakiIndeks * adim))
  yabanKaydirmaHedefi = hedef
  yabanCarouselAtStart.value = hedef <= 1
  yabanCarouselAtEnd.value = hedef >= enSag - 1
  gorunum.scrollTo({
    left: hedef,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
}

function yabanCarouselElleKaydir() {
  yabanKaydirmaHedefi = null
  yabanCarouselDurumunuGuncelle()
}

function yabanCarouselDurumunuGuncelle() {
  const gorunum = yabanCarouselViewport.value
  if (!gorunum) return
  const tasiyor = gorunum.scrollWidth > gorunum.clientWidth + 1
  const enSag = Math.max(0, gorunum.scrollWidth - gorunum.clientWidth)
  if (yabanKaydirmaHedefi !== null && Math.abs(gorunum.scrollLeft - yabanKaydirmaHedefi) <= 1) {
    yabanKaydirmaHedefi = null
  }
  const konum = yabanKaydirmaHedefi ?? gorunum.scrollLeft
  koleksiyonCarouselTasiyor.value = tasiyor
  yabanCarouselAtStart.value = !tasiyor || konum <= 1
  yabanCarouselAtEnd.value = !tasiyor || konum >= enSag - 1
}

function koleksiyonSerisiSec(seri: string) {
  magazaStore.koleksiyonSerisiDegistir(seri)
  if (seri === 'Yaban Mersini Ormanı' || seri === 'Ballı Armut' || seri === 'Shea & Kestane') {
    yabanKaydirmaHedefi = null
    yabanCarouselAtStart.value = true
    yabanCarouselAtEnd.value = false
    nextTick(() => {
      if (!yabanCarouselViewport.value) return
      yabanCarouselViewport.value.scrollLeft = 0
      yabanCarouselDurumunuGuncelle()
    })
  }
}

function urunKartiBilgisi(urun: Urun): UrunKartiVerisi {
  return {
    ...urun,
    miktar: urun.hacim,
    yorumAdedi: urun.puanSayisi,
    fiyatEtiketi: urun.promosyonMetni,
    urunAdresi: urun.kaynak,
  }
}

function sepeteEklemeDevreDisi(urun: Urun): boolean {
  return !sepetStore.eklenebilir(urun, urunAdetleri.value[urun.id] ?? 1)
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
  const adimlar = onerilenAdimlari.value
  const mevcutIndeks = adimlar.findIndex(adim => adim === onerilenKaydirmaAdimi.value)
  const yeniIndeks = Math.max(0, Math.min(adimlar.length - 1, mevcutIndeks + yon))
  const yeniAdim = adimlar[yeniIndeks] ?? 0
  const kartSirasi = gorunum.querySelector('.urun-oneri-kart-sirasi') as HTMLElement | null
  const kartAraligi = kartSirasi ? Number.parseFloat(window.getComputedStyle(kartSirasi).columnGap) || 0 : 0
  onerilenKaydirmaAdimi.value = yeniAdim
  onerilenSonTiklananOk.value = yon < 0 ? 'sol' : 'sag'
  gorunum.scrollTo({ left: yeniAdim * (kart.getBoundingClientRect().width + kartAraligi), behavior: 'smooth' })
}

function onerilenKaydirmayiEslestir() {
  const gorunum = onerilenKaydirmaAlani.value
  const kart = gorunum?.querySelector('.urun-oneri-karti') as HTMLElement | null
  const sira = gorunum?.querySelector('.urun-oneri-kart-sirasi') as HTMLElement | null
  if (!gorunum || !kart || !sira) return
  const aralik = Number.parseFloat(window.getComputedStyle(sira).columnGap) || 0
  const adim = kart.getBoundingClientRect().width + aralik
  if (adim > 0) onerilenKaydirmaAdimi.value = Math.max(0, Math.min(onerilenSonAdim.value, Math.round(gorunum.scrollLeft / adim)))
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
  const adimlar = Array.from({ length: sonAdim + 1 }, (_, index) => index)
  const adimDegisti = onerilenKaydirmaAdimi.value > sonAdim || !adimlar.includes(onerilenKaydirmaAdimi.value)
  onerilenAdimlari.value = adimlar
  onerilenSonAdim.value = sonAdim
  if (adimDegisti) {
    onerilenKaydirmaAdimi.value = adimlar[adimlar.length - 1] ?? 0
    gorunum.scrollTo({ left: onerilenKaydirmaAdimi.value * kartAdimi, behavior: 'smooth' })
  }
}

onMounted(() => {
  yabanCarouselDurumunuGuncelle()
  onerilenSeridiAdimlariniGuncelle()
  window.addEventListener('resize', yabanCarouselDurumunuGuncelle)
  window.addEventListener('resize', onerilenSeridiAdimlariniGuncelle)
})

onUnmounted(() => {
  window.removeEventListener('resize', yabanCarouselDurumunuGuncelle)
  window.removeEventListener('resize', onerilenSeridiAdimlariniGuncelle)
})
</script>

<template>
  <div>
    <BannerKaruseli v-if="bannerlar?.ust.length" :bannerlar="bannerlar.ust" baslik="Öne çıkan görseller" />
    <div v-else-if="bannerDurumu === 'error'" class="icerik" role="alert">
      <p>Öne çıkan bannerlar yüklenemedi.</p>
      <button type="button" @click="bannerlariYenile()">Tekrar dene</button>
    </div>
    <p v-else-if="bannerDurumu === 'pending' || bannerDurumu === 'idle'" class="icerik" role="status">
      Öne çıkan bannerlar yükleniyor…
    </p>

    <section class="koleksiyon-bolumu" aria-label="Yılbaşı özel koleksiyonu">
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
              !yabanCarouselAtStart &&
              seciliKoleksiyonSerisi !== 'Shea & Kestane'
            "
            type="button"
            class="yaban-kaydirma-dugmesi yaban-kaydirma-geri"
            aria-label="Önceki ürünler"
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
            @scrollend="yabanCarouselElleKaydir"
            @wheel.passive="yabanCarouselElleKaydir"
            @pointerdown="yabanCarouselElleKaydir"
          >
            <div ref="yabanCarouselTrack" class="yaban-kart-sirasi">
              <article class="yaban-urun-karti yaban-kapak-karti">
                <img
                  :src="seciliKoleksiyonKapagi"
                  :alt="`${seciliKoleksiyonSerisi} koleksiyon kapağı`"
                />
              </article>
              <UrunKarti
                v-for="urun in seciliKoleksiyonUrunleri"
                :key="urun.id"
                class="yaban-urun-karti"
                :urun="{ ...urunKartiBilgisi(urun), yeni: seciliKoleksiyonSerisi === 'Shea & Kestane' }"
                koleksiyon-ozel
                :seri-goster="seciliKoleksiyonSerisi === 'Yaban Mersini Ormanı'"
                koleksiyon-etiketi="YILBAŞI ÖZEL KOLEKSİYONU"
                :favoride="favoriler.favoriIdleri.has(String(urun.id))"
                favori-goster
                :yeni-etiketi-goster="seciliKoleksiyonSerisi === 'Shea & Kestane'"
                baslik-etiketi="h3"
                @favori-degistir="koleksiyonUrununuFavorile"
                @sepete-ekle="sepetStore.sepeteEkle"
              />
            </div>
          </div>
          <button
            type="button"
            class="yaban-kaydirma-dugmesi yaban-kaydirma-ileri"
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
            type="button"
            class="urun-oneri-ok urun-oneri-geri"
            :class="{ 'is-selected': onerilenSonTiklananOk === 'sol' }"
            :disabled="onerilenKaydirmaAdimi <= 0"
            aria-label="Önceki önerilen ürünler"
            @click="onerilenSeridiKaydir(-1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 4-8 8 8 8" />
            </svg>
          </button>
          <div ref="onerilenKaydirmaAlani" class="urun-oneri-gorunumu" @scroll="onerilenKaydirmayiEslestir">
            <div class="urun-oneri-kart-sirasi">
              <UrunKarti
                v-for="urun in onerilenUrunler"
                :key="urun.id"
                class="urun-oneri-karti"
                :urun="urunKartiBilgisi(urun)"
                baslik-etiketi="h3"
                :seri-goster="false"
                :puan-goster="urun.urunKodu !== '34244'"
                favori-goster
                :favoride="favoriler.favoriIdleri.has(String(urun.id))"
                @favori-degistir="favoriler.favoriyiDegistir"
                @sepete-ekle="sepetStore.sepeteEkle"
              />
            </div>
          </div>
          <button
            type="button"
            class="urun-oneri-ok urun-oneri-ileri"
            :class="{ 'is-selected': onerilenSonTiklananOk === 'sag' }"
            :disabled="onerilenKaydirmaAdimi >= onerilenSonAdim"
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
        <NuxtLink class="kampanyalar-tumunu-gor" to="/kampanyalar">Tümünü Gör</NuxtLink>
        <p v-if="kampanyaDurumu === 'pending' || kampanyaDurumu === 'idle'" role="status">Kampanyalar yükleniyor…</p>
        <div v-else-if="kampanyaDurumu === 'error'" role="alert">
          <p>Kampanyalar yüklenemedi.</p>
          <button type="button" @click="kampanyalariYenile()">Tekrar dene</button>
        </div>
        <div v-else-if="anaSayfaKampanyalari.length" class="kampanyalar-gorselleri">
          <NuxtLink v-for="kampanya in anaSayfaKampanyalari" :key="kampanya.slug" :to="'/kampanyalar/' + kampanya.slug"
            class="kampanya-gorsel-cercevesi">
            <img class="kampanyalar-gorseli" :src="kampanya.gorsel.src" :alt="kampanya.gorsel.alt" loading="lazy">
          </NuxtLink>
        </div>
        <p v-else>Gösterilecek kampanya yok.</p>
      </div>
    </section>

    <section class="yilbasi-kesfet-bolumu" aria-labelledby="yilbasi-kesfet-basligi">
      <div class="yilbasi-kesfet-icerigi">
        <h2 id="yilbasi-kesfet-basligi">Yeni Yılın Işıltısını Keşfet!</h2>
        <p class="yilbasi-kesfet-aciklamasi">
          Yılbaşına özel koleksiyonlar ve güzellik dolu sürprizler.
        </p>
        <NuxtLink class="kampanyalar-tumunu-gor" to="/yilbasi-ozel-koleksiyonu">Tümünü Gör</NuxtLink>
        <div class="yilbasi-kesfet-kartlari">
          <NuxtLink
            v-for="kart in yilbasiKesfetKartlari"
            :key="kart.gorsel"
            :to="kart.hedef"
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
          </NuxtLink>
        </div>
      </div>
    </section>

    <BannerKaruseli v-if="bannerlar?.alt.length" :bannerlar="bannerlar.alt" baslik="Kampanya bannerları" alt />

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
            <h3><NuxtLink :to="kart.yol">{{ kart.baslik }}</NuxtLink></h3>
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
    </section>

  </div>
</template>
