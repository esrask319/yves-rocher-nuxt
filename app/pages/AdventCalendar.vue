<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch, type ComponentPublicInstance } from 'vue'
import DegerlendirmeFormu from '~/components/molecules/DegerlendirmeFormu.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import { useDegerlendirmeler } from '~/composables/useDegerlendirmeler'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import type { DegerlendirmeFormu as YorumBilgileri } from '~/types/hesap-verileri'
import gorseller from '~/data/advent-galeri.json'

const props = defineProps({
  favoride: { type: Boolean, default: undefined },
})
const emit = defineEmits<{ 'favori-degistir': [urun: typeof urun, secili: boolean] }>()
const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const kimlik = useKimlikStore()

const siteAdresi = 'https://www.yvesrocher.com.tr'
const sayfaKoku = import.meta.env.BASE_URL
const oneriGruplari = [
  {
    "id": "advent-benzer-urunler",
    "baslik": "Benzer Ürünler",
    "sabit": true,
    "urunler": [
      {
        "id": "9917224",
        "ad": "Yaşlanma Karşıtı Çantalı Bakım Seti-Gündüz Kremi 50 ml & Göz Kremi 15 ml & Konsantre Serum 30 ml",
        "gorsel": "https://www.yvesrocher.com.tr/image/product/9917224.jpg",
        "urunAdresi": "https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/yaslanma-karsiti-cantali-bakim-seti-gunduz-kremi-50-ml-et-goz-kremi-15-ml-et-konsantre-serum-30-ml/p/9917224",
        "fiyat": 5950.0,
        "fiyatEtiketi": "Özel set fiyatı!",
        "stokta": true
      },
      {
        "id": "9917220",
        "ad": "Plein Soleil Çantalı Layering Seti-EDP 100 ml & Saç ve Vücut Spreyi 150 ml",
        "gorsel": "https://www.yvesrocher.com.tr/image/product/9917220.jpg",
        "urunAdresi": "https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/plein-soleil-cantali-layering-seti-edp-100-ml-et-sac-ve-vucut-spreyi-150-ml/p/9917220",
        "fiyat": 3800.0,
        "fiyatEtiketi": "Özel set fiyatı!",
        "stokta": true
      },
      {
        "id": "9917225",
        "ad": "Işıltı Veren Çantalı Bakım Seti-Göz Kremi 15 ml & Gündüz Kremi 50 ml & Serum 30 ml",
        "gorsel": "https://www.yvesrocher.com.tr/image/product/9917225.jpg",
        "urunAdresi": "https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/isilti-veren-cantali-bakim-seti-goz-kremi-15-ml-et-gunduz-kremi-50-ml-et-serum-30-ml/p/9917225",
        "fiyat": 4800.0,
        "fiyatEtiketi": "Özel set fiyatı!",
        "stokta": true
      },
      {
        "id": "9917219",
        "ad": "Bouquet Ambre Çantalı Layering Seti-EDP 100 ml & Saç ve Vücut Spreyi 150 ml",
        "gorsel": "https://www.yvesrocher.com.tr/image/product/9917219.jpg",
        "urunAdresi": "https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/bouquet-ambre-cantali-layering-seti-edp-100-ml-et-sac-ve-vucut-spreyi-150-ml/p/9917219",
        "fiyat": 3800.0,
        "fiyatEtiketi": "Özel set fiyatı!",
        "stokta": true
      }
    ]
  },
  {
    "id": "advent-beraber-alinanlar",
    "baslik": "Beraber Alınan Ürünler",
    "urunler": [
      {
        "id": "34244",
        "ad": "Metamorphose Yoğun Hacim Veren Uzatıcı Kıvırıcı Maskara - Provitamin B5",
        "gorsel": "https://medias.yvesrocher.com.tr/medias/34244-image01.jpg?context=bWFzdGVyfGltYWdlc3wxMjA4NDZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYjIvaDJhLzEwMDIxNjA4NDIzNDU0LzM0MjQ0X2ltYWdlMDEuanBnfGYzODllYzI3MDJiMmVkNTYzNWI4MDEwM2ZlMjM0NDEzMWQyZDI2ZWE0ODBhZTMzMWU4ZTEwNzlkMTA1Yjg0ODQ&twic=v1%2Fresize%3D1038%2Fbackground%3Dwhite",
        "urunAdresi": "https://www.yvesrocher.com.tr/makyaj/goz-makyaji/maskara/p/34244",
        "fiyat": 1399.9,
        "miktar": "7.8 ml",
        "puan": 4.7,
        "yorumAdedi": 258,
        "stokta": true,
        "kampanya": {
          "enAzAdet": 2,
          "birimFiyat": 979.93
        }
      },
      {
        "id": "30313",
        "ad": "Comme Une Evidence EDP- Kadın Parfüm",
        "gorsel": "https://medias.yvesrocher.com.tr/medias/30313-01-30122025.jpg?context=bWFzdGVyfGltYWdlc3wzNDg2OTJ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oYTMvaDViLzEwMjA5NzgxMzgzMTk4LzMwMzEzXzAxXzMwMTIyMDI1LmpwZ3wzODg5NWM0MDhkNGIzMmQwYjIyYTkzODY3NWM2MzQ2MmE5YmQ3Nzk1MWExNTcyZDk3ZDNlOGI0MDMxNmRjY2Zh&twic=v1%2Fresize%3D1038%2Fbackground%3Dwhite",
        "urunAdresi": "https://www.yvesrocher.com.tr/parfum/kadin-parfum/eau-de-parfum-edp/comme-une-evidence-edp-kadin-parfum/p/30313",
        "fiyat": 3995,
        "miktar": "100 ml",
        "puan": 4.7,
        "yorumAdedi": 1880,
        "stokta": true,
        "kampanya": {
          "enAzAdet": 2,
          "birimFiyat": 2796.5
        }
      },
      {
        "id": "91373",
        "ad": "Arındırıcı Şampuan - Yağlı Saçlar- SLS,SLES içermez, Tuzsuz, Vegan",
        "gorsel": "https://medias.yvesrocher.com.tr/medias/91373-01-102025.jpg?context=bWFzdGVyfGltYWdlc3wzNzczMDd8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNzAvaGEyLzEwMTY1MjMwMTA4NzAyLzkxMzczXzAxXzEwMjAyNS5qcGd8NTc5Mzg5NDM2NDU5MGNhNTVjMzczOWYyMjg5MjIxZDIzZGI0ZWRhZWE4NDhlZTc3OTgzZDgxYjQ3NjE5MTZiZg&twic=v1%2Fresize%3D1038%2Fbackground%3Dwhite",
        "urunAdresi": "https://www.yvesrocher.com.tr/sac/sac-tipine-gore/yagli-saclar-icin-sac-bakimi/arindirici-sampuan-yagli-saclar-sls-sles-icermez-tuzsuz-vegan/p/91373",
        "fiyat": 599.9,
        "miktar": "300 ml",
        "puan": 4.6,
        "yorumAdedi": 1307,
        "stokta": true,
        "kampanya": {
          "enAzAdet": 2,
          "birimFiyat": 479.92
        }
      },
      {
        "id": "19045",
        "ad": "Canlandırıcı Antioksidan Prebiyotik Yüz Yıkama Jeli",
        "gorsel": "https://medias.yvesrocher.com.tr/medias/19045-01-092025.jpg?context=bWFzdGVyfGltYWdlc3wzOTc5NDZ8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oMGEvaDljLzEwMTQzNDU3NjA3NzEwLzE5MDQ1XzAxXzA5MjAyNS5qcGd8YTdiYzY2YTFmNWIyZGJhODExOTMxMGFjZjIyYTZhZGViYjE3NTIyMmEyNTU5ZjIzMzQ5ZGM1MDYzYTAxOTFkYw&twic=v1%2Fresize%3D1038%2Fbackground%3Dwhite",
        "urunAdresi": "https://www.yvesrocher.com.tr/cilt-bakimi/urun-tipine-gore/yuz-temizleme-jeli-ve-yagi/canlandirici-antioksidan-prebiyotik-yuz-yikama-jeli/p/19045",
        "fiyat": 1099.9,
        "miktar": "390 ml",
        "puan": 4.8,
        "yorumAdedi": 1289,
        "stokta": true,
        "kampanya": {
          "enAzAdet": 2,
          "birimFiyat": 879.92
        }
      }
    ]
  }
]

const fiyat = 7500
const indirimYuzdesi = 30
const kampanya = { enAzAdet: 2, birimFiyat: fiyat * (100 - indirimYuzdesi) / 100 }
const fiyatEtiketi = `${kampanya.enAzAdet} adet ve üzeri %${indirimYuzdesi} indirim!`
const normalFiyat = `${fiyat.toFixed(2)} TL`
const urun = {
  id: '18722',
  ad: 'Yılbaşı Advent Calendar Set',
  fiyat,
  gorsel: gorseller[0].src,
  urunAdresi: sayfaKoku + 'advent-calendar',
  kategori: 'Yılbaşı Özel Koleksiyonu',
  seri: 'Advent Calendar',
  stokta: true,
  yeni: true,
  fiyatEtiketi,
  kampanya,
}

const icerikGruplari = [
  {
    ad: 'Cilt Bakımı',
    urunler: [
      'Normal/Kuru Ciltler İçin Micellar Makyaj Temizleme Suyu – 50 ml',
      'Çift Fazlı Yoğun Göz Makyaj Temizleyici – 50 ml',
      'Karma, Yağlı Ciltler İçin Yüz Yıkama Jeli – 30 ml',
      'Normal/Kuru Ciltler İçin Canlandırıcı Yüz Peelingi – 30 ml',
      'Normal/Kuru Ciltler İçin Nem Maskesi – 30 ml',
      'Işıltı Veren Peeling Maske – 30 ml',
    ],
  },
  {
    ad: 'Saç Bakımı',
    urunler: [
      'Yıpranmış Saçlar İçin Onarıcı Bitkisel Keratin Şampuan – 50 ml',
      'Normal/Kuru Saçlar İçin Besleyici Kolay Tarama Şampuanı – 50 ml',
    ],
  },
  {
    ad: 'Hijyen ve Vücut Temizliği',
    urunler: [
      'Arındırıcı Yumuşatıcı Jel Vücut Peelingi Okyanus Esintisi – 30 ml',
      'Monoi Saç ve Vücut Şampuanı – 50 ml',
      'Katı Duş Jeli Mine Çiçeği & Papatya – 25 g',
      'Duş Jeli Okyanus Esintisi – 50 ml',
      'El Kremi Oryantal Argan & Gül – 30 ml',
    ],
  },
  {
    ad: 'Makyaj',
    urunler: [
      'Göz Kalemi – Siyah',
      'Metamorphose Yoğun Hacim Veren Uzatıcı Kıvırıcı Maskara Mini – 5 ml',
      'Laque Botanique Ultra Parlak Renkli Oje – Bordo',
    ],
  },
  {
    ad: 'Parfüm',
    urunler: ['Pleines Natures Sur La Lande Eau de Parfum Mini – 5 ml'],
  },
  {
    ad: 'Yılbaşı Koleksiyonu',
    urunler: [
      'Yılbaşı Vücut Losyonu Yaban Mersini Ormanı – 30 ml',
      'Yılbaşı Dudak Balsamı Yaban Mersini Ormanı – 4,8 g',
      'Yılbaşı Duş Jeli Yaban Mersini Ormanı – 50 ml',
      'Yılbaşı El Kremi Ballı Armut – 30 ml',
      'Yılbaşı Peelingi Ballı Armut – 30 ml',
      'Yılbaşı Duş Jeli Ballı Armut – 50 ml',
      'Yılbaşı Vücut Losyonu Shea & Kestane – 30 ml',
    ],
  },
]

const sikcaSorulanlar = [
  {
    soru: 'Yves Rocher Advent Calendar nedir?',
    yanit: 'Yves Rocher Advent Calendar, 24 farklı sürpriz güzellik ürününü bir araya getiren özel tasarımlı bir yılbaşı takvimidir. Cilt bakımı, saç bakımı, vücut bakımı, makyaj ve parfüm ürünleriyle her gün yeni bir keşif sunar. Kendinize veya sevdiklerinize yılbaşı heyecanını yaşatacak bir hediye alternatifidir.',
  },
  {
    soru: 'Advent Calendar içinde hangi ürünler var?',
    yanit: 'Yves Rocher Advent Calendar 6 cilt bakım, 2 saç bakım, 5 hijyen ve vücut bakım, 3 makyaj, 1 parfüm ve 7 yılbaşı koleksiyonu ürünü içerir.',
    urunleriGoster: true,
  },
  {
    soru: 'Advent Calendar ne zaman açılmaya başlanır?',
    yanit: 'Advent Calendar, 1 Aralık’tan itibaren her gün ilgili numaralı bölme açılarak kullanılır. 24 Aralık’a kadar her gün yeni bir güzellik sürprizi keşfedebilirsiniz. Dilerseniz takviminizi farklı bir tarihte açmaya başlayarak kendi keşif ritüelinizi de oluşturabilirsiniz.',
  },
  {
    soru: 'Advent Calendar içindeki ürünlerin içerik özellikleri nelerdir?',
    yanit: 'Takvimde farklı bakım ihtiyaçlarına yönelik formüller bir araya gelir. Saç bakım ürünleri arasında bitkisel keratin içeren onarıcı şampuan bulunur. Yılbaşı koleksiyonunda Ballı Armut, Yaban Mersini Ormanı ve Shea & Kestane serilerinden ürünler yer alır. İçerikler her ürüne göre değiştiğinden, ayrıntılı içerik listesini ve kullanım uyarılarını ilgili ürünün ambalajından inceleyebilirsiniz.',
  },
  {
    soru: 'Advent Calendar içindeki ürünler tam boy mu, mini boy mu?',
    yanit: 'Advent Calendar, ağırlıklı olarak mini boy ürünlerden oluşur. Takvimde 30 ve 50 ml’lik bakım ürünlerinin yanı sıra 5 ml mini maskara, 5 ml mini parfüm, 25 g katı duş jeli ve 4,8 g dudak balsamı bulunur. Her ürünün boyutunu ürün detayında inceleyebilirsiniz.',
  },
]

const kesifBaglantilari = [
  { ad: 'YILBAŞI ÖZEL KOLEKSİYONU', yol: '/yilbasi-ozel-koleksiyonu' },
  { ad: 'VÜCUT & BANYO', yol: '/kategori/vucut-banyo' },
  { ad: 'SAÇ', yol: '/kategori/sac' },
  { ad: 'MAKYAJ', yol: '/kategori/makyaj' },
  { ad: 'CİLT BAKIMI', yol: '/kategori/cilt-bakimi' },
  { ad: 'SİZE ÖZEL HEDİYE ÖNERİLERİ', yol: '/HediyeOnerileri' },
  { ad: 'PARFÜM', yol: '/kategori/parfum' },
  { ad: 'ERKEK', yol: '/kategori/erkek' },
]

const sonucGorseli = ref(
  'https://medias.yvesrocher.com.tr/medias/?context=bWFzdGVyfGltYWdlc3w0MDU4MTI3fGltYWdlL3BuZ3xzeXNfbWFzdGVyL2ltYWdlcy9oOWIvaGY3LzEwMzc1NTQyMTQ1MDU0fDM2MDUzN2M2NTA5NWM3MmEzMTZiNzQwZDJhZjI5OWY0NDM0MjUwMWE1MjQxYTY2NDQ2ZDY2MzFmYzg3YTk1ZGQ',
)
const sonucDegerleri = [
  {
    adet: icerikGruplari.reduce((toplam, grup) => toplam + grup.urunler.length, 0),
    ad: 'Sürpriz Ürün',
  },
  {
    adet: icerikGruplari.find((grup) => grup.ad === 'Yılbaşı Koleksiyonu')?.urunler.length ?? 0,
    ad: 'Yılbaşı koleksiyon ürünü',
  },
]

const odemeYontemleri = [
  { ad: 'Visa', ikon: 'visa' },
  { ad: 'Mastercard', ikon: 'mastercard' },
  { ad: 'Maestro', ikon: 'maestro' },
  { ad: 'American Express', ikon: 'american-express' },
  { ad: 'Troy', ikon: 'troy' },
]
const odemeIkonlariAdresi =
  siteAdresi + '/stencil-integration/66db0aa7/dist/web-design-system/assets/icons/payment-methods/'
const kosullar = [
  { ad: 'Satış Sözleşmesi', yol: '/satissozlesmesi' },
  { ad: 'Yorum Yayınlama Kuralları', yol: '/tuketici-yorum-yayinlama-esas-ve-kurallari' },
]

const fiyatBicimi = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const puanBicimi = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 })
const yorumTarihBicimi = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Istanbul',
  day: '2-digit',
  month: '2-digit',
  year: '2-digit',
})
const etkinGorsel = ref(0)
const oneriAlanlari: Record<string, HTMLElement> = {}
const oneriOkDurumu = ref<Record<string, { geri: boolean, ileri: boolean }>>({})
const yuklenmeyenGorseller = ref(new Set<string>())
const urunAlani = shallowRef<HTMLElement | null>(null)
const galeriAlani = shallowRef<HTMLElement | null>(null)
const galeriUst = ref(0)
const altSepetAcik = ref(false)
const altSepetCubugu = shallowRef<HTMLElement | null>(null)
const altSepetYuksekligi = ref(0)

watch(altSepetCubugu, (cubuk, _, onCleanup) => {
  if (!cubuk) return

  const yuksekligiOlc = () => {
    altSepetYuksekligi.value = Math.ceil(cubuk.getBoundingClientRect().height)
  }
  yuksekligiOlc()
  if (typeof ResizeObserver !== 'function') return

  const gozlemci = new ResizeObserver(yuksekligiOlc)
  gozlemci.observe(cubuk)
  onCleanup(() => gozlemci.disconnect())
}, { flush: 'post' })
const favori = computed(() => props.favoride ?? favoriler.favoriIdleri.has(urun.id))

const { yorumlar: hesapYorumlari, yukleniyor, gonderiliyor, listeHatasi, islemHatasi, kullanilabilir, kaydet } = useDegerlendirmeler()
const mevcutYorum = computed(() => hesapYorumlari.value.find(yorum => yorum.urunId === urun.id))
const yorumFormuAcik = ref(false)
const yorumKaydedildi = ref(false)
const yorumAlani = shallowRef<HTMLElement | null>(null)
const puanFiltresi = ref(0)
const puanSecenekleri = [5, 4, 3, 2, 1]
const siralamaMenusu = shallowRef<HTMLDetailsElement | null>(null)
const siralamaDugmesi = shallowRef<HTMLElement | null>(null)
type YorumOyu = 'evet' | 'hayir'

interface KatalogYorumu {
  id: number
  puan: number
  tarih: number
  baslik?: string
  metin: string
  oylar: Record<YorumOyu, number>
  oy: YorumOyu | null
  medya?: string[]
  dogrulanmis?: boolean
}

interface YorumSiralamasi {
  ad: string
  karsilastir?: (a: KatalogYorumu, b: KatalogYorumu) => number
  filtre?: (yorum: KatalogYorumu) => boolean
}

const oySecenekleri = [
  { deger: 'evet', ad: 'Evet' },
  { deger: 'hayir', ad: 'Hayır' },
] as const
const siralamaSecenekleri: YorumSiralamasi[] = [
  { ad: 'En yeniden en eskiye' },
  { ad: 'En eskiden en yeniye', karsilastir: (a, b) => yeniYorumOnce(b, a) },
  {
    ad: 'En alakalı yorumlar',
    karsilastir: (a, b) => yorumOyAdedi(b, 'evet') - yorumOyAdedi(a, 'evet') || yeniYorumOnce(a, b),
  },
  { ad: 'Medya ile', filtre: (yorum) => Boolean(yorum.medya?.length) },
  { ad: 'Doğrulanmış satın alma', filtre: (yorum) => yorum.dogrulanmis === true },
  { ad: 'En yüksekten en düşüğe', karsilastir: (a, b) => b.puan - a.puan || yeniYorumOnce(a, b) },
  { ad: 'En düşükten en yükseğe', karsilastir: (a, b) => a.puan - b.puan || yeniYorumOnce(a, b) },
]
const yorumSirasi = shallowRef(siralamaSecenekleri[0])
const yorumlar = ref<KatalogYorumu[]>([
  {
    id: 1,
    puan: 2,
    tarih: Date.UTC(2026, 10, 25),
    baslik: '5 tam boy ürün',
    metin: '5 tam boy ürün diyor ama hepsi seyahat boy çıktı. Beklentimin çok altında bir advent calender oldu 🥺',
    oylar: { evet: 1, hayir: 1 },
    oy: null,
  },
  {
    id: 2,
    puan: 1,
    tarih: Date.UTC(2026, 10, 28),
    baslik: '-',
    metin: '-',
    oylar: { evet: 0, hayir: 2 },
    oy: null,
  },
])
const yorumAdedi = computed(() => yorumlar.value.length)
const ortalamaPuan = computed(() => {
  const toplamPuan = yorumlar.value.reduce((toplam, yorum) => toplam + yorum.puan, 0)
  return toplamPuan / (yorumAdedi.value || 1)
})
const puanDagilimi = computed(() => puanSecenekleri.map((puan) => {
  const adet = yorumlar.value.filter((yorum) => yorum.puan === puan).length
  return { puan, adet, yuzde: adet * 100 / (yorumAdedi.value || 1) }
}))
const gorunenYorumlar = computed(() => {
  const { filtre, karsilastir = yeniYorumOnce } = yorumSirasi.value
  return yorumlar.value
    .filter((yorum) =>
      (puanFiltresi.value === 0 || yorum.puan === puanFiltresi.value) &&
      (!filtre || filtre(yorum)),
    )
    .sort(karsilastir)
})

let ustMenu: HTMLElement | undefined
let kisaMenuParcalari: ReturnType<typeof kisaMenuParcalariniBul>
let kargoBandi: Element | undefined
let oncekiKaydirmaY = 0
let altBilgiImzasi: Element | undefined
let altBilgiCizgisi: Element | undefined
let masaustuYerlesimi: MediaQueryList | undefined
let boyutGozlemcisi: ResizeObserver | undefined
let kaydirmaKaresi: number | null = null

function kaydirmaDurumunuGuncelle() {
  kaydirmaKaresi = null
  kisaMenuKonumunuOlc()
  if (!urunAlani.value || !galeriAlani.value) return
  const { top, bottom } = urunAlani.value.getBoundingClientRect()
  const galeriBoyu = galeriAlani.value.getBoundingClientRect().height
  const ustMenuAlti = Math.max(0, ustMenu?.getBoundingClientRect().bottom ?? 0)

  // Galeri uzun olduğunda alt kontroller ekranın altına kadar kayabilir.
  galeriUst.value = Math.min(ustMenuAlti, window.innerHeight - galeriBoyu)
  const sepetEsigi = masaustuYerlesimi?.matches
    ? galeriUst.value + galeriBoyu
    : window.innerHeight

  altSepetAcik.value = top < ustMenuAlti && bottom < sepetEsigi
}

function kaydirmaGuncellemesiniPlanla() {
  if (kaydirmaKaresi === null) {
    kaydirmaKaresi = window.requestAnimationFrame(kaydirmaDurumunuGuncelle)
  }
}

function oneriAlaniniAyarla(id: string, alan: Element | ComponentPublicInstance | null) {
  if (alan instanceof HTMLElement) oneriAlanlari[id] = alan
  else delete oneriAlanlari[id]
}

function oneriOklariniGuncelle(id: string) {
  const alan = oneriAlanlari[id]
  if (!alan) return
  oneriOkDurumu.value[id] = {
    geri: alan.scrollLeft > 2,
    ileri: alan.scrollLeft + alan.clientWidth + 2 < alan.scrollWidth,
  }
}

function onerileriKaydir(id: string, yon: number) {
  const alan = oneriAlanlari[id]
  if (!alan?.firstElementChild) return
  const kart = alan.firstElementChild

  const aralik = parseFloat(getComputedStyle(alan).columnGap)
  const adim = kart.getBoundingClientRect().width + aralik
  alan.scrollBy({
    left: yon * adim,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  })
}

function kisaMenuParcalariniBul() {
  if (!ustMenu) return

  const arama = ustMenu.querySelector<HTMLElement>('input[type="search"], input[placeholder^="Ara" i]')
  const dugme = [...ustMenu.querySelectorAll<HTMLElement>('button, a, [role="button"]')].find((eleman) =>
    eleman.offsetWidth > 0 &&
    [eleman.textContent, eleman.getAttribute('aria-label')].some((metin) =>
      metin?.trim().toLocaleLowerCase('tr') === 'menü',
    ),
  )
  if (!arama || !dugme) return

  let satir = dugme
  while (satir.parentElement && !satir.parentElement.contains(arama)) {
    satir = satir.parentElement
  }
  if (satir === dugme || satir.contains(arama) || !satir.parentElement) return

  const ortakKapsayici = satir.parentElement
  let aramaKutusu: HTMLElement | undefined
  for (let alan = arama; alan.parentElement && alan.parentElement !== ortakKapsayici; alan = alan.parentElement) {
    const kapsayici = alan.parentElement
    const stil = getComputedStyle(kapsayici)
    const yatay = /grid/.test(stil.display)
      ? stil.gridTemplateColumns.trim().split(/\s+/).length > 1
      : /flex/.test(stil.display) && stil.flexDirection.startsWith('row')
    if (yatay && kapsayici.children.length >= 2) aramaKutusu = alan
  }
  if (!aramaKutusu) return

  const gizlenecekler: Element[] = []
  for (let eleman = dugme; eleman !== satir && eleman.parentElement; eleman = eleman.parentElement) {
    gizlenecekler.push(...[...eleman.parentElement.children].filter((kardes) => {
      const stil = getComputedStyle(kardes)
      return kardes !== eleman &&
        stil.display !== 'none' &&
        !['absolute', 'fixed'].includes(stil.position) &&
        !kardes.matches('[role="menu"], [role="dialog"]')
    }))
  }

  ustMenu.classList.add('advent-ust-menu-uyumlu')
  satir.classList.add('advent-ust-menu-alt-satir')
  aramaKutusu.classList.add('advent-ust-menu-arama')
  for (const eleman of gizlenecekler) eleman.classList.add('advent-ust-menu-kisa-gizli')
  return { satir, aramaKutusu, dugme, gizlenecekler }
}

function kisaMenuKonumunuOlc() {
  if (!kisaMenuParcalari || !ustMenu?.classList.contains('advent-ust-menu-kisa')) return

  const { aramaKutusu, dugme, satir } = kisaMenuParcalari
  const dugmeGenisligi = Math.ceil(dugme.getBoundingClientRect().width)
  const aralik = 16
  ustMenu.style.setProperty('--advent-ust-menu-ara-boslugu', dugmeGenisligi + aralik + 'px')
  const arama = aramaKutusu.getBoundingClientRect()
  const referans = satir.offsetParent ?? ustMenu
  const ust = referans.getBoundingClientRect()
  const solKenar = ust.left + referans.clientLeft - referans.scrollLeft
  const ustKenar = ust.top + referans.clientTop - referans.scrollTop
  const satirOlcusu = satir.getBoundingClientRect()
  const dugmeOlcusu = dugme.getBoundingClientRect()
  const dugmeSolPayi = dugmeOlcusu.left - satirOlcusu.left
  const dugmeDikeyPayi = dugmeOlcusu.top + dugmeOlcusu.height / 2 - satirOlcusu.top - satirOlcusu.height / 2
  ustMenu.style.setProperty('--advent-ust-menu-sol', arama.left - solKenar - dugmeGenisligi - aralik - dugmeSolPayi + 'px')
  ustMenu.style.setProperty('--advent-ust-menu-ust', arama.top - ustKenar + arama.height / 2 - dugmeDikeyPayi + 'px')
}

function kargoBandiniBul() {
  if (!ustMenu) return
  const metin = (eleman: Element) => (eleman.textContent ?? '').replace(/\s+/g, ' ').trim().toLocaleUpperCase('tr')
  const adaylar = [...ustMenu.querySelectorAll('div, p, span, aside, section, a')]
  let bant = adaylar.findLast((eleman) =>
    /^1[. ]?500\s*TL\s*VE\s*ÜZERİ\s*ALIŞVERİŞLERDE\s*ÜCRETSİZ\s*KARGO!?$/.test(metin(eleman)),
  )
  if (!bant) return
  while (bant.parentElement && bant.parentElement !== ustMenu && metin(bant.parentElement) === metin(bant)) {
    bant = bant.parentElement
  }
  bant.classList.add('advent-ust-menu-kargo')
  return bant
}

function sayfaKaydirildi() {
  const y = window.scrollY
  if (ustMenu && y !== oncekiKaydirmaY) {
    ustMenu.classList.toggle('advent-ust-menu-kisa', y > 96 && y > oncekiKaydirmaY)
  }
  oncekiKaydirmaY = window.scrollY
  kaydirmaGuncellemesiniPlanla()
}

function altBilgiyiDuzenle(uygulama: Element | Document, urunBolumu: HTMLElement) {
  const metinler = [...uygulama.querySelectorAll('p, span, strong, h2, h3, h4, h5, h6, div')]
    .filter((eleman) =>
      !eleman.contains(urunBolumu) &&
      (urunBolumu.compareDocumentPosition(eleman) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    )
  const metniBul = (aranan: string) => metinler.findLast((eleman) =>
    (eleman.textContent ?? '').normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replaceAll('ı', 'i')
      .replace(/\s*®\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase() === aranan,
  )
  altBilgiImzasi = metniBul('bitkisel kozmetik laboratuvarlari')
  if (!altBilgiImzasi) return
  altBilgiImzasi.classList.add('advent-alt-bilgi-imza')

  let satir: Element | null | undefined = metniBul('takipte kalin')
  while (satir && satir !== uygulama && !satir.contains(altBilgiImzasi)) {
    const onceki = satir.previousElementSibling
    if (parseFloat(getComputedStyle(satir).borderTopWidth) > 0) {
      altBilgiCizgisi = satir
      altBilgiCizgisi.classList.add('advent-alt-bilgi-ust-cizgisi')
      break
    }
    if (onceki?.matches('hr') || (onceki && parseFloat(getComputedStyle(onceki).borderBottomWidth) > 0)) {
      altBilgiCizgisi = onceki
      altBilgiCizgisi.classList.add('advent-alt-bilgi-onceki-cizgi')
      break
    }
    satir = satir.parentElement
  }
}

onMounted(() => {
  const alan = urunAlani.value
  if (!alan) return
  const uygulama = alan.closest('#app') ?? document
  const menuAdaylari = uygulama.querySelectorAll<HTMLElement>(
    '[data-site-header], #site-header, .site-header, .main-header, .ust-bolum, header, [role="banner"]',
  )
  ustMenu = [...menuAdaylari].find((menu) =>
    !menu.contains(alan) &&
    (menu.compareDocumentPosition(alan) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
  )
  while (ustMenu?.parentElement && !ustMenu.parentElement.contains(alan)) {
    ustMenu = ustMenu.parentElement
  }
  ustMenu?.classList.add('advent-ust-menu-ayirici')
  kisaMenuParcalari = kisaMenuParcalariniBul()
  kargoBandi = kargoBandiniBul()
  oncekiKaydirmaY = window.scrollY
  altBilgiyiDuzenle(uygulama, alan)

  masaustuYerlesimi = window.matchMedia('(min-width: 761px)')
  window.addEventListener('scroll', sayfaKaydirildi, { passive: true })
  window.addEventListener('resize', kaydirmaGuncellemesiniPlanla)
  document.addEventListener('click', siralamaDisinaTikla)

  if (typeof ResizeObserver === 'function') {
    boyutGozlemcisi = new ResizeObserver(() => {
      kaydirmaGuncellemesiniPlanla()
      for (const grup of oneriGruplari) oneriOklariniGuncelle(grup.id)
    })
    boyutGozlemcisi.observe(alan)
    if (galeriAlani.value) boyutGozlemcisi.observe(galeriAlani.value)
    if (ustMenu) boyutGozlemcisi.observe(ustMenu)
    for (const alan of Object.values(oneriAlanlari)) boyutGozlemcisi.observe(alan)
  }

  for (const grup of oneriGruplari) oneriOklariniGuncelle(grup.id)
  kaydirmaDurumunuGuncelle()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', sayfaKaydirildi)
  window.removeEventListener('resize', kaydirmaGuncellemesiniPlanla)
  document.removeEventListener('click', siralamaDisinaTikla)
  ustMenu?.classList.remove('advent-ust-menu-ayirici', 'advent-ust-menu-uyumlu', 'advent-ust-menu-kisa')
  kargoBandi?.classList.remove('advent-ust-menu-kargo')
  if (kisaMenuParcalari) {
    const { satir, aramaKutusu, gizlenecekler } = kisaMenuParcalari
    satir.classList.remove('advent-ust-menu-alt-satir')
    aramaKutusu.classList.remove('advent-ust-menu-arama')
    for (const eleman of gizlenecekler) eleman.classList.remove('advent-ust-menu-kisa-gizli')
    for (const ad of ['ara-boslugu', 'sol', 'ust']) {
      ustMenu?.style.removeProperty('--advent-ust-menu-' + ad)
    }
  }
  altBilgiImzasi?.classList.remove('advent-alt-bilgi-imza')
  altBilgiCizgisi?.classList.remove('advent-alt-bilgi-ust-cizgisi', 'advent-alt-bilgi-onceki-cizgi')
  boyutGozlemcisi?.disconnect()
  if (kaydirmaKaresi !== null) window.cancelAnimationFrame(kaydirmaKaresi)
})

function gorselSec(index: number) {
  if (index >= 0 && index < gorseller.length) etkinGorsel.value = index
}

function favoriyiDegistir() {
  const secildi = !favori.value
  if (props.favoride == null) void favoriler.favoriyiDegistir(urun, '/AdventCalendar')
  emit('favori-degistir', urun, secildi)
}

function yeniYorumOnce(a: KatalogYorumu, b: KatalogYorumu) {
  return b.tarih - a.tarih || b.id - a.id
}

function yorumOyAdedi(yorum: KatalogYorumu, oy: YorumOyu) {
  return yorum.oylar[oy] + Number(yorum.oy === oy)
}

function yorumOyla(yorum: KatalogYorumu, oy: YorumOyu) {
  yorum.oy = yorum.oy === oy ? null : oy
}

function siralamaDisinaTikla(event: MouseEvent) {
  const menu = siralamaMenusu.value
  if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false
}

function siralamayiKapat() {
  const menu = siralamaMenusu.value
  if (!menu?.open) return
  menu.open = false
  siralamaDugmesi.value?.focus({ preventScroll: true })
}

function yorumSirasiSec(secenek: YorumSiralamasi) {
  yorumSirasi.value = secenek
  siralamayiKapat()
}

async function yorumAlaniAc() {
  if (!kimlik.oturumAcik) return navigateTo('/giris?devam=AdventCalendar')
  yorumFormuAcik.value = true
  await nextTick()
  yorumAlani.value?.focus()
}

async function yorumEkle(bilgiler: YorumBilgileri) {
  yorumKaydedildi.value = await kaydet(urun.id, urun.ad, bilgiler)
}
</script>

<template>
  <section class="advent-sayfasi" aria-labelledby="advent-baslik" lang="tr">
    <div class="advent-icerik">
      <div ref="urunAlani" class="advent-urun">
        <section
          ref="galeriAlani"
          class="advent-galeri"
          :style="{ '--advent-galeri-ust': `${galeriUst}px` }"
          aria-label="Ürün görselleri"
          @keydown.left.prevent="gorselSec(etkinGorsel - 1)"
          @keydown.right.prevent="gorselSec(etkinGorsel + 1)"
        >
          <div class="advent-fotograf">
            <div class="advent-galeri-pencere" aria-live="polite">
              <div
                class="advent-galeri-seridi"
                :style="{ transform: `translateX(${-etkinGorsel * 100}%)` }"
              >
                <div
                  v-for="(gorsel, index) in gorseller"
                  :key="gorsel.src"
                  class="advent-fotograf-gorseli"
                  :aria-hidden="index !== etkinGorsel"
                >
                  <img
                    v-if="!yuklenmeyenGorseller.has(gorsel.src)"
                    :src="gorsel.src"
                    :alt="gorsel.alt"
                    :fetchpriority="index === etkinGorsel ? 'high' : 'low'"
                    width="1038"
                    decoding="async"
                    @error="yuklenmeyenGorseller.add(gorsel.src)"
                  />
                  <span v-else>{{ gorsel.alt }}. Görsel yüklenemedi.</span>
                </div>
              </div>
            </div>
            <button
              class="advent-galeri-oku advent-galeri-oku--onceki"
              type="button"
              aria-label="Önceki görsel"
              :disabled="etkinGorsel === 0"
              @click="gorselSec(etkinGorsel - 1)"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m12 3-7 7 7 7" />
              </svg>
            </button>
            <button
              class="advent-galeri-oku advent-galeri-oku--sonraki"
              type="button"
              aria-label="Sonraki görsel"
              :disabled="etkinGorsel === gorseller.length - 1"
              @click="gorselSec(etkinGorsel + 1)"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m8 3 7 7-7 7" />
              </svg>
            </button>
            <div class="advent-galeri-alt">
              <div class="advent-galeri-noktalar" role="group" aria-label="Görsel seçimi">
                <button
                  v-for="(gorsel, index) in gorseller"
                  :key="gorsel.src"
                  class="advent-galeri-nokta"
                  type="button"
                  :aria-label="(index + 1) + '. görsel. ' + gorsel.alt"
                  :aria-pressed="etkinGorsel === index"
                  @click="gorselSec(index)"
                ></button>
              </div>
              <a class="advent-benzer" href="#advent-benzer-urunler">
                BENZER ÜRÜNLERİ İNCELE
              </a>
            </div>
          </div>
        </section>

        <div class="advent-bilgiler">
          <nav class="advent-yol" aria-label="Sayfa yolu">
            <NuxtLink to="/">Anasayfa</NuxtLink>
            <span aria-hidden="true">/</span>
            <NuxtLink to="/yilbasi-ozel-koleksiyonu">
              YILBAŞI ÖZEL KOLEKSİYONU
            </NuxtLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{{ urun.ad }}</span>
          </nav>

          <div class="advent-bilgiler-ust">
            <span class="advent-yeni">YENİ</span>
            <button
              class="advent-favori"
              type="button"
              :aria-label="favori ? 'Favorilerden çıkar' : 'Favorilere ekle'"
              :aria-pressed="favori"
              @click="favoriyiDegistir"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 20s-8-4.8-8-10.2a4.3 4.3 0 0 1 8-2.4 4.3 4.3 0 0 1 8 2.4C20 15.2 12 20 12 20Z"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
          <p class="advent-koleksiyon">YILBAŞI ÖZEL KOLEKSİYONU</p>
          <h1 id="advent-baslik">
            {{ urun.ad }}
            <span class="advent-urun-adedi">24 Sürpriz Ürün</span>
          </h1>

          <div class="advent-degerlendirme">
            <span class="advent-yildizlar" aria-hidden="true">
              ★★★★★
              <span :style="{ width: ortalamaPuan * 20 + '%' }">★★★★★</span>
            </span>
            <a class="advent-yorum-baglantisi" href="#advent-yorum-baslik">
              {{ puanBicimi.format(ortalamaPuan) }} / 5 · {{ yorumAdedi }} değerlendirme
            </a>
            <button type="button" class="advent-yorum-dugmesi" @click="yorumAlaniAc">
              Yorum Ekle
            </button>
          </div>

          <p class="advent-set-aciklamasi">
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7.2" />
              <path d="m4.7 8.1 2.1 2.1 4.3-4.5" />
            </svg>
            24 güzellik sürprizinden oluşan set
          </p>

          <div class="advent-satin-alma">
            <button
              class="advent-sepet-dugmesi advent-satin-alma-dugmesi"
              type="button"
              @click="sepetStore.sepeteEkle(urun)"
            >
              <span>Sepete Ekle</span>
              <strong>{{ normalFiyat }}</strong>
            </button>
            <div class="advent-fiyat-bilgileri">
              <p class="advent-kampanya">{{ urun.fiyatEtiketi }}</p>
              <p class="advent-fiyat">{{ normalFiyat }}</p>
              <p class="advent-kampanya-fiyati">
                {{ kampanya.enAzAdet }} ve üzeri {{ fiyatBicimi.format(kampanya.birimFiyat) }} TL
              </p>
              <p class="advent-seri">{{ urun.seri }}</p>
            </div>
          </div>

          <section class="advent-teslimat" aria-label="Ödeme ve kargo">
            <div class="advent-odeme-kutusu">
              <div class="advent-odeme-satiri">
                <span>Güvenli Ödeme</span>
                <ul class="advent-odeme-yontemleri" aria-label="Ödeme yöntemleri">
                  <li v-for="yontem in odemeYontemleri" :key="yontem.ikon">
                    <img
                      :src="odemeIkonlariAdresi + 'icon-' + yontem.ikon + '.svg'"
                      :alt="yontem.ad"
                      width="38"
                      height="28"
                      loading="lazy"
                    />
                  </li>
                </ul>
              </div>
              <p class="advent-kargo-satiri">Ücretsiz Kargo</p>
            </div>
          </section>

          <ul class="advent-kosullar" aria-label="Sözleşmeler ve kurallar">
            <li v-for="kosul in kosullar" :key="kosul.yol">
              <svg viewBox="0 0 16 20" fill="none" aria-hidden="true">
                <path d="M3 1h6l4 4v14H3z M9 1v4h4 M5 8h6 M5 11h6 M5 14h5" />
              </svg>
              <div>
                <span>{{ kosul.ad }}</span>
                <a
                  :href="siteAdresi + kosul.yol"
                  :aria-label="kosul.ad + ' bağlantısını görüntüleyin'"
                  target="_blank"
                  rel="noopener"
                >Görüntüleyin</a>
              </div>
            </li>
          </ul>

          <details class="advent-detay advent-akordeon">
            <summary>
              <span>Detay</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="m3.5 7 6.5 6.5L16.5 7" />
              </svg>
            </summary>
            <div class="advent-detay-icerigi">
              <h2>Setin içindekiler</h2>
              <p>Takvimi 1 Aralık’tan itibaren her gün bir bölme açarak kullanabilirsin.</p>
              <div class="advent-icerik-gruplari">
                <section v-for="grup in icerikGruplari" :key="grup.ad">
                  <h3>{{ grup.ad }} · {{ grup.urunler.length }} ürün</h3>
                  <ul>
                    <li v-for="ad in grup.urunler" :key="ad">{{ ad }}</li>
                  </ul>
                </section>
              </div>
              <p>Menşei Fransa · Ürün kodu {{ urun.id }}</p>
            </div>
          </details>
        </div>
      </div>

      <section class="advent-sonuc" aria-labelledby="advent-sonuc-baslik">
        <img
          class="advent-sonuc-gorseli"
          :src="sonucGorseli"
          alt="Advent Calendar ve Yılbaşı Koleksiyonu ürünleri"
          loading="lazy"
          decoding="async"
          @error.once="sonucGorseli = gorseller[2].src"
        />
        <div class="advent-sonuc-bilgileri">
          <h2 id="advent-sonuc-baslik">Sonuç</h2>
          <ul class="advent-sonuc-listesi">
            <li v-for="deger in sonucDegerleri" :key="deger.ad">
              <span class="advent-sonuc-adedi">{{ deger.adet }}</span>
              <span>{{ deger.ad }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section class="advent-yorum-alani" aria-labelledby="advent-yorum-baslik">
        <header class="advent-yorum-baslik-alani">
          <h2 id="advent-yorum-baslik">Yorumlar</h2>
          <p>Ürünle ilgili deneyiminizi paylaşın.</p>
          <button
            class="advent-sepet-dugmesi advent-yorum-yaz"
            type="button"
            aria-controls="advent-yorum-formu"
            :aria-expanded="yorumFormuAcik"
            @click="yorumAlaniAc"
          >
            {{ mevcutYorum ? 'Yorumunu düzenle' : 'Yorum yazın' }}
          </button>
        </header>

        <div
          v-show="yorumFormuAcik"
          id="advent-yorum-formu"
          ref="yorumAlani"
          class="advent-yorum-formu"
          tabindex="-1"
        >
          <template v-if="yorumFormuAcik && kimlik.oturumAcik">
            <p v-if="!kullanilabilir">Değerlendirme kaydetmek için Firestore bağlantısı gerekli.</p>
            <p v-else-if="yukleniyor" role="status">Değerlendirmen yükleniyor…</p>
            <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
            <template v-else>
              <p>Değerlendirmeni hesabından görüntüleyebilir ve düzenleyebilirsin.</p>
              <DegerlendirmeFormu :mevcut="mevcutYorum" :kaydediliyor="gonderiliyor" @kaydet="yorumEkle" />
              <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
              <p v-else-if="yorumKaydedildi" role="status">Değerlendirmen kaydedildi.</p>
              <NuxtLink to="/yorumlarim">Yorumlarım</NuxtLink>
            </template>
          </template>
        </div>

        <div class="advent-yorum-ozeti">
          <div class="advent-yorum-toplam">
            <div class="advent-yorum-ortalama">
              <strong>{{ puanBicimi.format(ortalamaPuan) }}</strong>
              <span>/5</span>
            </div>
            <span class="advent-yildizlar advent-ozet-yildizlari" aria-hidden="true">
              ★★★★★
              <span :style="{ width: ortalamaPuan * 20 + '%' }">★★★★★</span>
            </span>
            <span>{{ yorumAdedi }} Yorum</span>
          </div>
          <ul class="advent-puan-dagilimi" aria-label="Yıldız puanlarının dağılımı">
            <li
              v-for="deger in puanDagilimi"
              :key="deger.puan"
              :aria-label="`${deger.puan} yıldız, ${deger.adet} değerlendirme`"
            >
              <span class="advent-puan-seviyesi">
                {{ deger.puan }} <span aria-hidden="true">★</span>
              </span>
              <span class="advent-puan-cubugu" aria-hidden="true">
                <span :style="{ width: deger.yuzde + '%' }"></span>
              </span>
              <span class="advent-puan-adedi">{{ deger.adet }}</span>
            </li>
          </ul>
        </div>

        <div class="advent-yorum-filtre">
          <h3>Yorumları Filtrele</h3>
          <div class="advent-yorum-derecelendirme">
            <select v-model.number="puanFiltresi" aria-label="Derecelendirme">
              <option :value="0">Derecelendirme</option>
              <option v-for="puan in puanSecenekleri" :key="puan" :value="puan">
                {{ puan }} yıldız
              </option>
            </select>
            <span class="advent-secim-oku" aria-hidden="true"></span>
          </div>
          <details
            ref="siralamaMenusu"
            class="advent-yorum-siralama"
            @keydown.esc="siralamayiKapat"
          >
            <summary ref="siralamaDugmesi">
              <span>
                Sıralama türü
                <span class="advent-siralama-degeri">{{ yorumSirasi.ad }}</span>
              </span>
              <span class="advent-secim-oku" aria-hidden="true"></span>
            </summary>
            <ul aria-label="Sıralama seçenekleri">
              <li v-for="secenek in siralamaSecenekleri" :key="secenek.ad">
                <button
                  type="button"
                  :aria-pressed="yorumSirasi === secenek"
                  @click="yorumSirasiSec(secenek)"
                >
                  {{ secenek.ad }}
                  <span v-if="yorumSirasi === secenek" aria-hidden="true">✓</span>
                </button>
              </li>
            </ul>
          </details>
        </div>

        <ul
          v-if="gorunenYorumlar.length"
          class="advent-yorumlar"
          tabindex="-1"
          aria-label="Ürün yorumları"
        >
          <li v-for="yorum in gorunenYorumlar" :key="yorum.id" class="advent-yorum-karti">
            <strong class="advent-yorum-yazari">Anonim</strong>
            <div class="advent-yorum-icerigi">
              <div class="advent-yorum-karti-ust">
                <span
                  class="advent-yorum-yildizlari"
                  role="img"
                  :aria-label="`5 üzerinden ${yorum.puan} yıldız`"
                >
                  <svg
                    v-for="yildiz in 5"
                    :key="yildiz"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      d="M12 2.2 15.2 8.6 22.4 9.7 17.2 14.8 18.4 22 12 18.6 5.6 22 6.8 14.8 1.6 9.7 8.8 8.6Z"
                      :fill="yildiz <= yorum.puan ? 'currentColor' : 'none'"
                      stroke="currentColor"
                      stroke-width="1.15"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <time :datetime="new Date(yorum.tarih).toISOString()">
                  {{ yorumTarihBicimi.format(yorum.tarih) }}
                </time>
              </div>
              <h4 v-if="yorum.baslik">{{ yorum.baslik }}</h4>
              <p>{{ yorum.metin }}</p>
              <div class="advent-yorum-oylari" role="group" aria-label="Yardımcı oldu mu?">
                <span>Yardımcı oldu mu?</span>
                <button
                  v-for="secenek in oySecenekleri"
                  :key="secenek.deger"
                  type="button"
                  :aria-pressed="yorum.oy === secenek.deger"
                  @click="yorumOyla(yorum, secenek.deger)"
                >
                  {{ secenek.ad }} ({{ yorumOyAdedi(yorum, secenek.deger) }})
                </button>
              </div>
            </div>
          </li>
        </ul>
        <p v-else class="advent-yorum-bos" role="status">Bu seçime uygun yorum bulunamadı.</p>
      </section>

      <section
        v-for="grup in oneriGruplari"
        :id="grup.id"
        :key="grup.id"
        class="advent-oneri"
        :aria-labelledby="grup.id + '-baslik'"
      >
        <div class="advent-oneri-baslik">
          <h2 :id="grup.id + '-baslik'">{{ grup.baslik }}</h2>
          <div
            v-if="!grup.sabit && (oneriOkDurumu[grup.id]?.geri || oneriOkDurumu[grup.id]?.ileri)"
            class="advent-oneri-oklari"
          >
            <button
              v-for="yo in [-1, 1]"
              :key="yo"
              type="button"
              :aria-label="yo < 0 ? 'Önceki ürün' : 'Sonraki ürün'"
              :disabled="yo < 0 ? !oneriOkDurumu[grup.id].geri : !oneriOkDurumu[grup.id].ileri"
              @click="onerileriKaydir(grup.id, yo)"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  :d="yo < 0 ? 'm12 4-6 6 6 6' : 'm8 4 6 6-6 6'"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
        <div
          :ref="grup.sabit ? undefined : (alan) => oneriAlaniniAyarla(grup.id, alan)"
          class="advent-oneri-listesi"
          :class="{ 'advent-oneri-listesi-sabit': grup.sabit }"
          :tabindex="grup.sabit ? undefined : 0"
          role="group"
          :aria-label="grup.baslik"
          @scroll.passive="oneriOklariniGuncelle(grup.id)"
        >
          <UrunKarti
            v-for="urun in grup.urunler"
            :key="urun.id"
            :urun="urun"
            baslik-etiketi="h3"
            hizli-inceleme @hizli-incele="arayuz.urunuIncele"
          favori-goster :favoride="favoriler.favoriIdleri.has(String(urun.id))"
            @favori-degistir="favoriler.favoriyiDegistir"
            @sepete-ekle="sepetStore.sepeteEkle($event)"
          />
        </div>
      </section>

      <section class="advent-sss" aria-labelledby="advent-sss-basligi">
        <h2 id="advent-sss-basligi">Sıkça Sorulan Sorular</h2>
        <details
          v-for="item in sikcaSorulanlar"
          :key="item.soru"
          class="advent-sss-soru advent-akordeon"
        >
          <summary>
            <span>{{ item.soru }}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              aria-hidden="true"
              focusable="false"
            >
              <path d="m3.5 7 6.5 6.5L16.5 7" />
            </svg>
          </summary>
          <div class="advent-sss-yanit">
            <p>{{ item.yanit }}</p>
            <ul v-if="item.urunleriGoster" class="advent-sss-urunler">
              <li v-for="grup in icerikGruplari" :key="grup.ad">
                <strong>{{ grup.ad }}</strong>
                <span>{{ grup.urunler.join(', ') }}</span>
              </li>
            </ul>
          </div>
        </details>
      </section>

      <KesifVeAvantajlar class="advent-kesif-alt" :baglantilar="kesifBaglantilari" />
    </div>

    <div
      v-if="altSepetAcik"
      ref="altSepetCubugu"
      class="advent-alt-sepet"
      role="region"
      aria-label="Sepete ekleme"
    >
      <strong class="advent-alt-sepet-urun">{{ urun.ad }}</strong>
      <button
        class="advent-sepet-dugmesi advent-satin-alma-dugmesi"
        type="button"
        @click="sepetStore.sepeteEkle(urun)"
      >
        <span>Sepete Ekle</span>
        <strong>{{ normalFiyat }}</strong>
      </button>
    </div>

    <Teleport to="body">
      <div
        v-if="altSepetAcik"
        class="advent-alt-sepet-boslugu"
        :style="{ height: altSepetYuksekligi + 'px' }"
        aria-hidden="true"
      ></div>
    </Teleport>
  </section>
</template>

<style scoped>
:global(.advent-ust-menu-ayirici) {
  position: sticky;
  top: 0;
  z-index: 30;
  border-bottom: 2px solid #014e2e;
  background-color: #fff;
}

@media (min-width: 761px) {
  :global(html:has(.advent-ust-menu-uyumlu)) {
    overflow-anchor: none;
  }

  :global(.advent-ust-menu-kisa .advent-ust-menu-arama) {
    min-width: 0;
    margin-inline-start: var(--advent-ust-menu-ara-boslugu, 120px);
  }

  :global(.advent-ust-menu-kisa .advent-ust-menu-alt-satir) {
    position: absolute;
    inset: var(--advent-ust-menu-ust, 28px) auto auto var(--advent-ust-menu-sol, 0);
    z-index: 1;
    width: max-content;
    min-height: 0;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    transform: translateY(-50%);
  }

  :global(.advent-ust-menu-kisa .advent-ust-menu-kisa-gizli) {
    display: none;
  }
}

:global(.advent-ust-menu-kisa .advent-ust-menu-kargo) {
  display: none;
}

:global(.advent-alt-bilgi-imza) {
  display: block;
}

:global(.advent-alt-bilgi-imza::after) {
  display: block;
  height: clamp(12px, 1vw, 16px);
  content: '';
}

:global(.advent-alt-bilgi-ust-cizgisi) {
  border-top-width: 0 !important;
}

:global(.advent-alt-bilgi-onceki-cizgi) {
  border-bottom-width: 0 !important;
}

:global(hr.advent-alt-bilgi-onceki-cizgi) {
  display: none;
}

.advent-sayfasi {
  --advent-yesil: #014e2e;
  --advent-bordo: #601927;
  --advent-kenar: #d8e2d8;
  --advent-ayirici: #ccc;
  --advent-alt-genisligi: min(1520px, calc(100% - clamp(32px, 16vw, 240px)));
  background: #fff;
  color: #17261c;
  font-family: Montserrat, sans-serif;
}

.advent-yol {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin: 0 0 16px;
  color: #667069;
  font-size: 12px;
  line-height: 1.2;
}

.advent-yol a:any-link {
  border-bottom: 0;
  color: inherit;
  text-decoration: none;
}

.advent-urun,
.advent-sonuc {
  display: grid;
  grid-template-columns: minmax(0, 36fr) minmax(0, 64fr);
  gap: clamp(24px, 4vw, 56px);
}

.advent-urun {
  align-items: start;
}

.advent-fotograf,
.advent-fotograf img {
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.advent-fotograf {
  position: relative;
}

.advent-galeri-pencere {
  overflow: hidden;
}

.advent-galeri-seridi {
  display: flex;
  align-items: flex-start;
  width: 100%;
  transition: transform 380ms ease-in-out;
}

.advent-fotograf-gorseli {
  flex: 0 0 100%;
  min-width: 0;
}

.advent-fotograf img {
  display: block;
  width: 100%;
  height: auto;
}

.advent-fotograf-gorseli > span {
  display: grid;
  min-height: 160px;
  place-items: center;
  padding: 16px;
  text-align: center;
}

.advent-galeri-oku,
.advent-favori {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  padding: 0;
  background: #fff;
  color: var(--advent-yesil);
  cursor: pointer;
}

.advent-galeri-oku {
  position: absolute;
  top: 50%;
  width: 36px;
  height: 36px;
  border: 1px solid transparent;
  border-radius: 0;
  transform: translateY(-50%);
}

.advent-galeri-oku--onceki {
  left: 0;
}

.advent-galeri-oku--sonraki {
  right: 0;
}

.advent-galeri-oku:is(:focus, :active) {
  border-color: var(--advent-yesil);
}

.advent-galeri-oku:disabled {
  visibility: hidden;
}

.advent-galeri-oku svg {
  width: 20px;
  height: 20px;
  stroke: currentColor;
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.advent-galeri-alt {
  position: absolute;
  inset: auto 0 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-inline: clamp(8px, 2vw, 20px) 8px;
  pointer-events: none;
}

.advent-galeri-noktalar {
  display: flex;
  pointer-events: auto;
}

.advent-galeri-nokta {
  display: grid;
  place-items: center;
  width: 24px;
  height: 28px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--advent-yesil);
  cursor: pointer;
}

.advent-galeri-nokta::before {
  box-sizing: border-box;
  width: 9px;
  height: 9px;
  border: 1px solid currentColor;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 70%);
  content: '';
}

.advent-galeri-nokta[aria-pressed='true']::before {
  background: currentColor;
}

.advent-benzer {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: fit-content;
  max-width: 44%;
  min-height: 36px;
  margin-inline-start: auto;
  padding: 8px clamp(6px, 1vw, 16px);
  border-radius: 0;
  background: var(--advent-yesil);
  color: #fff;
  font-size: clamp(10px, 1.25vw, 13px);
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  text-decoration: none;
  pointer-events: auto;
}

.advent-benzer:hover {
  background: #003c24;
}

.advent-bilgiler {
  min-width: 0;
  padding: 24px clamp(16px, 5vw, 76px) 0 0;
}

.advent-bilgiler-ust {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.advent-bilgiler .advent-yeni {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  border: 1px solid #000;
  border-radius: 0;
  background: #fff;
  box-shadow: none;
  color: #000;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.15;
}

.advent-bilgiler .advent-favori {
  width: 31px;
  height: 31px;
  border: 1px solid var(--advent-yesil);
  border-radius: 50%;
  box-shadow: none;
  color: var(--advent-yesil);
}

.advent-bilgiler .advent-favori[aria-pressed='true'] {
  background: #eaf3eb;
}

.advent-favori svg {
  width: 20px;
  height: 20px;
}

.advent-favori svg path {
  fill: none;
  stroke: var(--advent-yesil);
}

.advent-favori[aria-pressed='true'] svg path {
  fill: var(--advent-yesil);
}

.advent-koleksiyon {
  margin: 16px 0 8px;
  color: var(--advent-bordo);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
}

.advent-bilgiler h1 {
  margin: 0 0 16px;
  color: #000;
  font: inherit;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
}

.advent-urun-adedi {
  margin-inline-start: 16px;
  font: inherit;
  font-weight: 400;
}

.advent-degerlendirme {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  min-height: 28px;
  color: #000;
  font-size: 13px;
}

.advent-yildizlar {
  position: relative;
  color: transparent;
  font-size: 20px;
  line-height: 1;
  white-space: nowrap;
  -webkit-text-stroke: 0.8px var(--advent-yesil);
}

.advent-yildizlar > span {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: var(--advent-yesil);
}

.advent-yorum-baglantisi {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.advent-yorum-dugmesi {
  padding: 0;
  border: 0;
  background: transparent;
  color: #000;
  font: inherit;
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.advent-set-aciklamasi {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 16px 0 0;
  color: #000;
  font-size: 12px;
  line-height: 1.2;
}

.advent-set-aciklamasi svg {
  flex: none;
  width: 16px;
  height: 16px;
  stroke: var(--advent-yesil);
  stroke-width: 1.15;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.advent-satin-alma {
  margin-block: 32px 16px;
  padding-block: 16px 30px;
  border-block: 1px solid var(--advent-ayirici);
}

.advent-fiyat-bilgileri {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.advent-fiyat-bilgileri p {
  margin: 0;
}

.advent-fiyat {
  color: #000;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.2;
}

.advent-kampanya {
  padding: 4px 12px;
  border-radius: 0;
  background: var(--advent-yesil);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
}

.advent-kampanya-fiyati {
  color: #000;
  font-size: 12px;
  line-height: 1.2;
}

.advent-seri {
  color: #000;
  font-size: 12px;
  font-weight: 700;
}

.advent-sepet-dugmesi {
  width: 100%;
  min-height: 55px;
  padding-inline: 16px;
  border: 0;
  border-radius: 6px;
  background: var(--advent-yesil);
  color: #fff;
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.advent-sepet-dugmesi:hover {
  background: #003c24;
}

.advent-satin-alma-dugmesi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding: 0 16px;
  border-radius: 0;
  font-weight: 400;
  text-align: left;
}

.advent-satin-alma-dugmesi strong {
  font-weight: 700;
  white-space: nowrap;
}

.advent-odeme-kutusu {
  padding: 12px 22px;
  border: 1px solid var(--advent-ayirici);
  border-radius: 0;
  color: #000;
  font-size: 13px;
  line-height: 1.2;
}

.advent-odeme-satiri {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 10px 12px;
}

.advent-kargo-satiri {
  margin: 0;
  padding: 10px 12px;
  border-top: 1px solid var(--advent-ayirici);
}

.advent-odeme-yontemleri {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.advent-odeme-yontemleri img {
  display: block;
  object-fit: contain;
}

.advent-kosullar {
  display: grid;
  gap: 12px;
  margin: 8px 0 0;
  padding: 0 0 16px;
  border-bottom: 1px solid var(--advent-ayirici);
  color: #000;
  font-size: 13px;
  line-height: 1.2;
  list-style: none;
}

.advent-kosullar li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.advent-kosullar svg {
  flex: none;
  width: 16px;
  height: 20px;
  stroke: var(--advent-yesil);
  stroke-width: 1.1;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.advent-kosullar a {
  display: block;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.advent-sonuc {
  align-items: center;
  margin-top: clamp(28px, 4vw, 60px);
}

.advent-sonuc-gorseli {
  display: block;
  width: 100%;
  aspect-ratio: 6 / 5;
  object-fit: cover;
}

.advent-sonuc-bilgileri {
  padding-inline-end: clamp(16px, 5vw, 76px);
}

.advent-sonuc-bilgileri h2 {
  margin: 0 0 clamp(16px, 3vw, 36px);
  color: var(--advent-yesil);
  font-size: clamp(22px, 2.5vw, 30px);
  font-weight: 500;
  line-height: 1.2;
}

.advent-sonuc-listesi {
  display: grid;
  gap: clamp(12px, 2.5vw, 32px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.advent-sonuc-listesi li {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px clamp(16px, 4vw, 60px);
  background: #e1eee4;
  color: #17261c;
  font-size: 15px;
}

.advent-sonuc-adedi {
  display: grid;
  place-items: center;
  flex: none;
  width: 62px;
  aspect-ratio: 1;
  box-sizing: border-box;
  border: 4px solid var(--advent-yesil);
  border-radius: 50%;
  color: var(--advent-yesil);
  font-size: 24px;
  font-weight: 600;
}

.advent-alt-sepet {
  position: fixed;
  z-index: 20;
  inset: auto 0 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 12px 20px;
  padding: 12px clamp(12px, 2vw, 24px);
  padding-bottom: max(12px, env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--advent-kenar);
  background: #fff;
}

.advent-alt-sepet-boslugu {
  flex: none;
}

.advent-alt-sepet-urun {
  color: #17261c;
  font-size: 14px;
  font-weight: 600;
}

.advent-alt-sepet .advent-satin-alma-dugmesi {
  margin-bottom: 0;
}

.advent-detay {
  border-bottom: 1px solid var(--advent-ayirici);
  font-size: 14px;
  line-height: 1.5;
}

.advent-akordeon summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 16px;
  color: #000;
  font-size: 16px;
  font-weight: 700;
  list-style: none;
  cursor: pointer;
}

.advent-akordeon summary::-webkit-details-marker {
  display: none;
}

.advent-akordeon summary svg {
  flex: none;
  width: 16px;
  height: 16px;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.advent-akordeon[open] summary svg {
  transform: rotate(180deg);
}

.advent-detay-icerigi {
  padding: 0 16px 16px;
}

.advent-detay-icerigi h2 {
  margin: 0;
  font-size: 16px;
}

.advent-icerik-gruplari {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 24px;
}

.advent-icerik-gruplari h3 {
  margin: 0 0 4px;
  font-size: 14px;
}

.advent-icerik-gruplari ul {
  margin: 0;
  padding-inline-start: 18px;
}

.advent-yorum-alani {
  --advent-yorum-zemini: #fafafa;
  box-sizing: border-box;
  width: calc(100% - 32px);
  max-width: 1180px;
  margin: clamp(40px, 5vw, 72px) auto 0;
  font-size: 14px;
  line-height: 1.5;
}

.advent-yorum-baslik-alani {
  display: grid;
  justify-items: center;
  gap: clamp(14px, 2vw, 24px);
  margin-bottom: 28px;
  text-align: center;
}

.advent-yorum-baslik-alani h2 {
  margin: 0;
  scroll-margin-top: 112px;
  color: var(--advent-yesil);
  font-size: clamp(24px, 2.4vw, 28px);
  font-weight: 500;
  line-height: 1.2;
}

.advent-yorum-baslik-alani p {
  margin: 0;
  color: #2d2d2d;
}

.advent-yorum-yaz {
  width: min(100%, 300px);
  border-radius: 0;
  font-weight: 400;
}

.advent-yorum-formu {
  display: grid;
  gap: 8px;
  box-sizing: border-box;
  max-width: 560px;
  margin: 0 auto 28px;
  padding: clamp(16px, 3vw, 24px);
  gap: 12px;
  border: 1px solid var(--advent-kenar);
}

.advent-yorum-filtre select {
  box-sizing: border-box;
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #a5b3a7;
  border-radius: 0;
  background: #fff;
  color: #17261c;
  font: inherit;
}

.advent-yorum-ozeti {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: clamp(24px, 5vw, 64px);
  padding: clamp(20px, 4vw, 42px) clamp(16px, 4vw, 48px);
  border: 1px solid #ededed;
  background: var(--advent-yorum-zemini);
}

.advent-yorum-toplam {
  display: grid;
  justify-items: start;
  gap: 6px;
}

.advent-yorum-ortalama {
  display: flex;
  align-items: baseline;
  gap: 6px;
  color: #59655c;
  font-size: 20px;
}

.advent-yorum-ortalama strong {
  color: #17261c;
  font-size: clamp(44px, 6vw, 64px);
  line-height: 1;
}

.advent-ozet-yildizlari {
  font-size: 30px;
}

.advent-puan-dagilimi {
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.advent-puan-dagilimi li {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 30px;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.advent-puan-seviyesi {
  display: flex;
  align-items: center;
  gap: 7px;
}

.advent-puan-seviyesi span {
  color: var(--advent-yesil);
  font-size: 20px;
  line-height: 1;
}

.advent-puan-cubugu {
  height: 9px;
  background: #ededed;
}

.advent-puan-cubugu span {
  display: block;
  height: 100%;
  background: var(--advent-yesil);
}

.advent-puan-adedi {
  color: #566057;
  text-align: end;
}

.advent-yorum-filtre {
  display: grid;
  gap: 18px;
  margin-top: 36px;
}

.advent-yorum-filtre h3 {
  margin: 0;
  font-size: 20px;
  line-height: 1.25;
}

.advent-yorum-derecelendirme {
  position: relative;
  width: min(100%, 200px);
}

.advent-yorum-derecelendirme select {
  appearance: none;
  min-height: 46px;
  padding-inline: 16px 36px;
  border-color: #a5a5a5;
  cursor: pointer;
}

.advent-yorum-derecelendirme .advent-secim-oku {
  position: absolute;
  top: 50%;
  inset-inline-end: 13px;
  transform: translateY(-70%) rotate(45deg);
  pointer-events: none;
}

.advent-yorum-siralama {
  position: relative;
  justify-self: end;
  width: min(100%, 326px);
}

.advent-yorum-siralama summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  min-height: 46px;
  padding: 10px 14px;
  border: 1px solid #a5a5a5;
  background: #fff;
  list-style: none;
  cursor: pointer;
}

.advent-yorum-siralama summary::-webkit-details-marker {
  display: none;
}

.advent-siralama-degeri {
  margin-inline-start: 8px;
}

.advent-secim-oku {
  flex: none;
  width: 7px;
  height: 7px;
  margin-inline-end: 3px;
  border: solid currentColor;
  border-width: 0 2px 2px 0;
  transform: translateY(-2px) rotate(45deg);
}

.advent-yorum-siralama[open] .advent-secim-oku {
  transform: translateY(2px) rotate(225deg);
}

.advent-yorum-siralama ul {
  position: absolute;
  z-index: 21;
  inset: calc(100% + 5px) 0 auto;
  max-height: min(290px, 48vh);
  overflow: auto;
  margin: 0;
  padding: 0;
  border: 1px solid #a5a5a5;
  background: #fff;
  list-style: none;
}

.advent-yorum-siralama button {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 9px 14px;
  border: 0;
  background: #fff;
  color: #17261c;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.advent-yorum-siralama button:is(:hover, :focus-visible, [aria-pressed='true']) {
  background: var(--advent-yesil);
  color: #fff;
}

.advent-yorumlar {
  display: grid;
  gap: 12px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}

.advent-yorum-karti {
  display: grid;
  grid-template-columns: minmax(104px, 1fr) minmax(0, 2fr);
  gap: clamp(12px, 3vw, 36px);
  padding: 22px clamp(16px, 3vw, 28px);
  background: var(--advent-yorum-zemini);
}

.advent-yorum-yazari {
  font-weight: 600;
}

.advent-yorum-karti-ust {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 6px 14px;
}

.advent-yorum-yildizlari {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 6px;
  color: var(--advent-yesil);
}

.advent-yorum-karti time {
  color: #626262;
  font-size: 13px;
}

.advent-yorum-karti h4 {
  margin: 8px 0 0;
  font-size: 16px;
  line-height: 1.3;
}

.advent-yorum-karti p {
  margin: 8px 0 0;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.advent-yorum-oylari {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 14px;
  color: #626262;
  font-size: 13px;
}

.advent-yorum-oylari button {
  padding: 3px 5px;
  border: 0;
  background: transparent;
  color: #17261c;
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.advent-yorum-oylari button:is(:hover, [aria-pressed='true']) {
  background: var(--advent-yesil);
  color: #fff;
}

.advent-yorum-bos {
  margin: 20px 0 0;
  color: #566057;
}

.advent-oneri {
  --urun-gorsel-yuksekligi: auto;
  --urun-gorsel-orani: 274 / 318;
  --urun-metni-yuksekligi: 84px;
  --urun-metni-dolgu: 8px 0 12px;
  width: min(1080px, var(--advent-alt-genisligi));
  margin: clamp(18px, 2vw, 28px) auto 0;
  scroll-margin-top: 92px;
}

.advent-oneri-baslik {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.advent-oneri-baslik h2 {
  grid-column: 2;
  margin: 0;
  color: var(--advent-yesil);
  font-size: clamp(21px, 2.4vw, 26px);
  font-weight: 700;
  text-align: center;
}

.advent-oneri-oklari {
  display: flex;
  grid-column: 3;
  justify-self: end;
  gap: 6px;
}

.advent-oneri-oklari button {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid var(--advent-kenar);
  border-radius: 0;
  color: var(--advent-yesil);
  background: #fff;
  cursor: pointer;
}

.advent-oneri-oklari button:hover:not(:disabled) {
  background: #e1eee4;
}

.advent-oneri-oklari button:disabled {
  opacity: 0.45;
  cursor: default;
}

.advent-oneri-listesi {
  --oneri-araligi: 16px;
  --oneri-sutunlari: 4;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - (var(--oneri-sutunlari) - 1) * var(--oneri-araligi)) / var(--oneri-sutunlari));
  gap: var(--oneri-araligi);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  padding-bottom: 6px;
}

.advent-oneri-listesi > * {
  margin: 0;
  padding: 0;
  scroll-snap-align: start;
}

.advent-oneri-listesi-sabit {
  grid-auto-flow: row;
  grid-template-columns: repeat(var(--oneri-sutunlari), minmax(0, 1fr));
  overflow: visible;
  scroll-snap-type: none;
}

.advent-sss {
  width: var(--advent-alt-genisligi);
  margin: clamp(28px, 4vw, 44px) auto 0;
  padding-top: 28px;
  border-top: 1px solid var(--advent-ayirici);
}

.advent-sss h2 {
  margin: 0 0 20px;
  color: var(--advent-yesil);
  font-size: 24px;
  font-weight: 400;
  line-height: 1.25;
  text-align: center;
}

.advent-sss-soru {
  border-bottom: 1px solid var(--advent-ayirici);
}

.advent-sss-soru summary {
  box-sizing: border-box;
  min-height: 92px;
  padding-block: 34px;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.4;
}

.advent-sss-yanit {
  max-width: 900px;
  padding: 0 16px 18px;
  font-size: 14px;
  line-height: 1.55;
}

.advent-sss-yanit p {
  margin: 0;
}

.advent-sss-urunler {
  display: grid;
  gap: 8px;
  margin: 10px 0 0;
  padding-inline-start: 18px;
}

.advent-sss-urunler strong {
  margin-inline-end: 6px;
}

.advent-kesif-alt {
  --kesif-genisligi: var(--advent-alt-genisligi);
  --kesif-ayirici: var(--advent-ayirici);
  --kesif-alt-cizgisi: 0;
  margin-top: clamp(32px, 4vw, 48px);
}

.advent-sayfasi :focus-visible {
  outline: 2px solid var(--advent-yesil);
  outline-offset: 3px;
}

@media (min-width: 761px) {
  .advent-galeri {
    position: sticky;
    top: var(--advent-galeri-ust);
  }
}

@media (max-width: 760px) {
  .advent-oneri-listesi {
    --oneri-sutunlari: 3;
    --oneri-araligi: 12px;
  }

  .advent-oneri-listesi-sabit {
    --oneri-sutunlari: 2;
  }

  .advent-sayfasi {
    --advent-alt-genisligi: calc(100% - clamp(32px, 12vw, 96px));
  }

  .advent-sss-soru summary {
    min-height: 52px;
    padding-block: 12px;
  }

  .advent-urun,
  .advent-sonuc,
  .advent-icerik-gruplari {
    grid-template-columns: minmax(0, 1fr);
  }

  .advent-bilgiler,
  .advent-sonuc-bilgileri {
    padding: 0 16px;
  }

  .advent-alt-sepet {
    grid-template-columns: minmax(0, 1fr);
    gap: 6px;
  }

  .advent-odeme-kutusu {
    padding: 8px 12px;
  }
}

@media (max-width: 560px) {
  .advent-oneri-baslik {
    grid-template-columns: minmax(0, 1fr);
  }

  .advent-oneri-baslik h2,
  .advent-oneri-oklari {
    grid-column: 1;
  }

  .advent-oneri-listesi {
    --oneri-sutunlari: 2;
  }

  .advent-yorum-ozeti {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }

  .advent-yorum-toplam {
    justify-items: center;
  }

  .advent-yorum-karti {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .advent-galeri-seridi {
    transition: none;
  }
}

</style>
