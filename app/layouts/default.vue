<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import AdetRozeti from '~/components/atoms/AdetRozeti.vue'
import UrunAramaFormu from '~/components/molecules/UrunAramaFormu.vue'
import GirisPenceresi from '~/components/organisms/GirisPenceresi.vue'
import HizliUrunPenceresi from '~/components/organisms/HizliUrunPenceresi.vue'
import MiniSepet from '~/components/organisms/MiniSepet.vue'
import { magazaDuyurulari } from '~/data/magaza-duyurulari'
import { useKimlikFormu } from '~/composables/useKimlikFormu'
import { altKategoriBaglantilari, aramaMetniniAl } from '~/utils/katalog-yollari'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import type { Urun } from '../types/urun'
import { urunBirimFiyati, yuzTemizlemeUrunleri } from '../data/yuz-temizleme-urunleri'

const route = useRoute()
const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { kimlikStore, gonderiliyor: girisSuruyor, hata: girisHatasi, gonder: girisYap } = useKimlikFormu('giris', () => {
  arayuz.pencereyiKapat()
  arayuz.bildir('Hesabına giriş yapıldı.')
})
const hizliUrunEkleniyor = ref(false)
const urunler = yuzTemizlemeUrunleri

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
  const katalogUrunu = urunler.find(urun => urun.id === bilgi.id)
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
})

const modalGorselleri = [
  { src: '/images/slider/banyo-vucut.jpeg', alt: 'Banyo ve vücut ürünleri' },
  { src: '/images/slider/parfum-makyaj.jpeg', alt: 'Parfüm ve makyaj ürünleri' },
  { src: '/images/slider/yilbasi-koleksiyonu.jpeg', alt: 'Yılbaşı koleksiyonu' },
]

const aktifArama = computed(() => route.path === '/arama' ? aramaMetniniAl(route.query.q) : '')

function urunAra(metin: string) {
  menuKapat()
  return navigateTo({ path: '/arama', query: { q: metin } })
}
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
const acikAltMenu = ref('')
let menuOncekiBodyOverflow = ''

interface MenuBaglantisi {
  ad: string
  hedef: string
  altBaglantilar?: ReturnType<typeof altKategoriBaglantilari>
}

function kategoriMenuBaglantisi(ad: string, slug: string): MenuBaglantisi {
  return { ad, hedef: '/kategori/' + slug, altBaglantilar: altKategoriBaglantilari(slug) }
}

const menuKategorileri: MenuBaglantisi[] = [
  {
    ad: 'Yılbaşı Özel Koleksiyonu',
    hedef: '/yilbasi-ozel-koleksiyonu',
    altBaglantilar: [
      ...altKategoriBaglantilari('yilbasi-koleksiyonu'),
      { ad: 'Advent Calendar', yol: '/AdventCalendar' },
      { ad: 'Hediye Önerileri', yol: '/HediyeOnerileri' },
    ],
  },
  kategoriMenuBaglantisi('Cilt Bakımı', 'cilt-bakimi'),
  kategoriMenuBaglantisi('Saç', 'sac'),
  kategoriMenuBaglantisi('Makyaj', 'makyaj'),
  kategoriMenuBaglantisi('Parfüm', 'parfum'),
  kategoriMenuBaglantisi('Vücut & Banyo', 'vucut-banyo'),
  kategoriMenuBaglantisi('Güneş & Monoï', 'gunes-monoi'),
  kategoriMenuBaglantisi('Erkek', 'erkek'),
  kategoriMenuBaglantisi('Setler', 'setler'),
  { ad: 'Tüm kategoriler', hedef: '/kategori' },
  { ad: 'Markalar', hedef: '/marka' },
  { ad: 'Kampanyalar', hedef: '/kampanyalar' },
  { ad: 'Green Impact Index', hedef: '/yesil-etki' },
  {
    ad: 'Markamız',
    hedef: '/#markamiz-basligi',
    altBaglantilar: [
      { ad: 'Hakkımızda', yol: '/hakkimizda' },
      { ad: 'Bitkisel Bakım Rehberi', yol: '/markamiz/dermo-botanik' },
      { ad: 'Ambalaj ve Yeniden Kullanım', yol: '/markamiz/dogayi-koruma' },
      { ad: 'Cilt Bakımı Rehberi', yol: '/cilt-analizi' },
    ],
  },
]

const altFooterUlkeMenusuAcik = ref(false)
const altFooterUlkeSecici = ref<HTMLElement | null>(null)
const altFooterUlkeleri = [
  { ad: 'Türkiye', yol: '/', harici: false },
  { ad: 'Fransa', yol: 'https://www.yves-rocher.fr/', harici: true },
  { ad: 'Almanya', yol: 'https://www.yves-rocher.de/', harici: true },
  { ad: 'İspanya', yol: 'https://www.yves-rocher.es/', harici: true },
  { ad: 'İtalya', yol: 'https://www.yves-rocher.it/', harici: true },
]

const bildirimlerOkundu = useState('magaza-duyurulari-okundu', () => false)
const okunmamisBildirimSayisi = computed(() => bildirimlerOkundu.value ? 0 : magazaDuyurulari.length)
const bultenEposta = ref('')
const bultenOnaylandi = ref(false)

function bulteniOnizle() {
  bultenEposta.value = ''
  bultenOnaylandi.value = true
}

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
  const stoktaOlanlar = urunler.filter(urun => (urun.stok ?? 0) > 0)
  const { kategori, altKategori, ilgi } = hediyeCevaplari.value

  if (kategori === 'Kararsızım') {
    return stoktaOlanlar
  }

  if (kategori !== 'Kişisel bakım' || altKategori !== 'Cilt bakımı' || !ilgi) {
    return []
  }

  const ilgiyleEslesir: Record<string, (urun: Urun) => boolean> = {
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
  ...new Set(urunler.flatMap(urun => urun.ciltTipleri ?? [])),
])
const rehberOneriUrunleri = computed(() =>
  urunler.filter(
    urun =>
      (urun.stok ?? 0) > 0 && (urun.ciltTipleri ?? []).includes(rehberCiltTipi.value),
  ),
)

function fiyatGoster(fiyat: number) {
  return fiyat.toFixed(2)
}

function hesabiGoster() {
  menuKapat()
  if (kimlikStore.oturumAcik) return navigateTo('/hesabim')
  girisHatasi.value = ''
  arayuz.pencereyiAc({ tur: 'giris' })
}

function sepetiGoster() {
  arayuz.pencereyiAc({ tur: 'sepet' })
}

async function hizliUrunuSepeteEkle() {
  const pencere = arayuz.pencere
  if (pencere?.tur !== 'urun' || hizliUrunEkleniyor.value || !sepetStore.eklenebilir(pencere.urun)) return
  hizliUrunEkleniyor.value = true
  try {
    if (await sepetStore.sepeteEkle(pencere.urun)) {
      arayuz.bildir('Ürün sepete eklendi.')
      if (arayuz.pencere === pencere) sepetiGoster()
    }
  } finally {
    hizliUrunEkleniyor.value = false
  }
}

function favorileriGoster() {
  menuKapat()
  return navigateTo('/favorilerim')
}

async function kategoriGoster() {
  arayuz.pencereyiKapat()
  menuKapat()
  arayuz.temizle()
  if (route.path !== '/') {
    await navigateTo('/')
  }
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
  acikAltMenu.value = ''
  document.body.style.overflow = menuOncekiBodyOverflow
  nextTick(() => menuDugmesi.value?.focus())
}

function menuKlavyeKisayolu(event: KeyboardEvent) {
  if (menuAcik.value && event.key === 'Escape') {
    event.preventDefault()
    menuKapat()
  }
}

function menuKisayoluSec(yol: '/bildirimler' | '/magazalar' | '/siparislerim') {
  menuKapat()
  return navigateTo(yol)
}

function altMenuyuDegistir(hedef: string) {
  acikAltMenu.value = acikAltMenu.value === hedef ? '' : hedef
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

function onerilenUrunuIncele(urun: Urun) {
  hediyeModalAcik.value = false
  alisverisYardimPaneliAcik.value = false
  arayuz.urunuIncele(urun)
}

async function onerilenUrunuSepeteEkle(urun: Urun) {
  if (!sepetStore.eklenebilir(urun)) return
  if (!await sepetStore.sepeteEkle(urun)) return
  hediyeModalAcik.value = false
  alisverisYardimPaneliAcik.value = false
  return sepetiGoster()
}

function onerilenUrunSepetteStoktaMi(urun: Urun) {
  return !sepetStore.eklenebilir(urun)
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
    arayuz.pencereyiKapat()
    arayuz.temizle()
  },
)

watch(() => sepetStore.hata, mesaj => {
  if (mesaj && route.path !== '/sepet') arayuz.bildir(mesaj)
})

watch(() => favoriler.hata, mesaj => {
  if (mesaj && route.path !== '/favorilerim') arayuz.bildir(mesaj)
})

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
        <a class="magaza-adi" href="/" @click.prevent="kategoriGoster">
          <span>YVES ROCHER</span>
          <span class="marka-france">FRANCE</span>
        </a>
        <UrunAramaFormu :arama="aktifArama" @ara="urunAra" />
        <nav class="hizli-baglantilar" aria-label="Hesap ve mağaza bağlantıları">
          <button
            type="button"
            class="bildirim-dugmesi"
            aria-label="Bildirimler"
            @click="menuKisayoluSec('/bildirimler')"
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
            @click="favorileriGoster"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
            </svg>
            <span class="navbar-tooltip" aria-hidden="true">Favorilerim</span>
          </button>
          <button
            type="button"
            class="aciklamali-simge"
            aria-label="Mağazalar"
            @click="menuKisayoluSec('/magazalar')"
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
            :aria-haspopup="kimlikStore.oturumAcik ? undefined : 'dialog'"
            @click="hesabiGoster"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
            <span class="navbar-tooltip" aria-hidden="true">Hesabım</span>
          </button>
          <button
            type="button"
            class="sepet-sayaci aciklamali-simge"
            :aria-label="`Sepet, ${sepetStore.sepetAdetToplami} ürün`"
            aria-haspopup="dialog"
            @click="sepetiGoster"
          >
            <span class="simge-ile-rozet">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="21" r="1" />
                <circle cx="18" cy="21" r="1" />
              </svg>
              <AdetRozeti :adet="sepetStore.sepetAdetToplami" class="sepet-adet" />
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
          <NuxtLink
            class="yr-club-link"
            to="/yr-club"
          >
            YR Club
          </NuxtLink>
          <NuxtLink class="kampanyalar-link" to="/kampanyalar">
            Kampanyalar
          </NuxtLink>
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
                  <div class="menu-kategori-basligi">
                    <NuxtLink
                      :to="kategori.hedef"
                      class="menu-kategori-satiri"
                      @click="menuKapat"
                    >
                      <span>{{ kategori.ad }}</span>
                    </NuxtLink>
                    <button
                      v-if="kategori.altBaglantilar?.length"
                      type="button"
                      class="menu-alt-dugmesi"
                      :aria-label="kategori.ad + ' alt kategorileri'"
                      :aria-expanded="acikAltMenu === kategori.hedef"
                      :aria-controls="'menu-alt-' + index"
                      @click="altMenuyuDegistir(kategori.hedef)"
                    >
                      <svg class="menu-satir-oku" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  <ul
                    v-if="kategori.altBaglantilar?.length"
                    v-show="acikAltMenu === kategori.hedef"
                    :id="'menu-alt-' + index"
                    class="menu-alt-baglantilar"
                  >
                    <li v-for="baglanti in kategori.altBaglantilar" :key="baglanti.yol">
                      <NuxtLink :to="baglanti.yol" @click="menuKapat">{{ baglanti.ad }}</NuxtLink>
                    </li>
                  </ul>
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
                  <button type="button" @click="hesabiGoster">
                    {{ kimlikStore.oturumAcik ? 'Hesabım' : 'Giriş Yap / Üye Ol' }}
                  </button>
                </div>
              </div>
              <ul class="menu-kisayol-listesi">
                <li>
                  <button type="button" @click="menuKisayoluSec('/bildirimler')">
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
                  <button type="button" @click="favorileriGoster">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
                    </svg>
                    <span>Favorilerim</span>
                  </button>
                </li>
                <li>
                  <button type="button" @click="menuKisayoluSec('/siparislerim')">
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
                  <button type="button" @click="menuKisayoluSec('/magazalar')">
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

    <p v-if="arayuz.bildirim" class="bolum-mesaji" role="status">
      {{ arayuz.bildirim }}
    </p>

    <slot />

    <footer v-if="route.path !== '/sepet'" class="site-footer">
      <div class="site-footer-ana">
        <div class="site-footer-icerik">
          <nav class="site-footer-menuler" aria-label="Alt menü">
            <div class="site-footer-menu-sutunu">
              <section class="site-footer-menu-grubu">
                <h2>SERVİSLER</h2>
                <ul>
                  <li><NuxtLink to="/magazalar">Mağazalarımız</NuxtLink></li>
                  <li><NuxtLink to="/urunler">Tüm ürünler</NuxtLink></li>
                  <li><NuxtLink to="/kategori">Kategoriler</NuxtLink></li>
                  <li><NuxtLink to="/marka">Markalar</NuxtLink></li>
                </ul>
              </section>
              <section class="site-footer-menu-grubu">
                <h2>YVES ROCHER HAKKINDA</h2>
                <ul>
                  <li><NuxtLink to="/hakkimizda">Biz Kimiz?</NuxtLink></li>
                  <li><NuxtLink to="/markamiz/dogayi-koruma">Ambalaj ve Yeniden Kullanım</NuxtLink></li>
                  <li><NuxtLink to="/markamiz/kariyer">Mağaza Ekibi</NuxtLink></li>
                  <li><NuxtLink to="/yesil-etki">Yeşil Etki Rehberi</NuxtLink></li>
                </ul>
              </section>
            </div>
            <section class="site-footer-menu-grubu">
              <h2>YARDIM &amp; İLETİŞİM</h2>
              <ul>
                <li><NuxtLink to="/sss">Sıkça Sorulan Sorular</NuxtLink></li>
                <li><NuxtLink to="/iletisim">Bize Ulaşın</NuxtLink></li>
                <li><NuxtLink to="/iade-ve-degisim">İade ve Değişim</NuxtLink></li>
                <li><NuxtLink to="/firma-bilgileri">Firma Bilgileri</NuxtLink></li>
                <li><NuxtLink to="/islem-rehberi">İşlem Rehberi</NuxtLink></li>
              </ul>
            </section>
          </nav>

          <div class="site-footer-paneller">
            <section class="site-footer-panel site-footer-bulten">
              <h2>E-Bülten ve Üyelik</h2>
              <form class="site-footer-bulten-formu" @submit.prevent="bulteniOnizle">
                <input
                  v-model="bultenEposta"
                  type="email"
                  aria-label="E-Posta Adresiniz"
                  placeholder="E-Posta Adresiniz"
                  autocomplete="email"
                  required
                />
                <button type="submit" aria-label="E-bülten deneme formunu gönder">
                  <span aria-hidden="true">&gt;</span>
                </button>
              </form>
              <p v-if="bultenOnaylandi" class="bulten-onayi" role="status">Deneme formu tamamlandı.</p>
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
                    <a href="https://apps.apple.com/tr/app/yves-rocher-beaut%C3%A9-makeup/id485296924">
                      <img src="/images/footer/app-store.png" alt="App Store’da uygulamayı aç" />
                    </a>
                    <a href="https://play.google.com/store/apps/details?id=com.yvesrocher">
                      <img src="/images/footer/google-play.png" alt="Google Play’de uygulamayı aç" />
                    </a>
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
              <a href="https://www.facebook.com/YvesRocherTurkey"><img src="/images/footer/facebook.png" alt="Facebook" /></a>
              <a href="https://www.instagram.com/yvesrocherturkiye/"><img src="/images/footer/instagram.png" alt="Instagram" /></a>
              <a href="https://www.tiktok.com/@yvesrocher"><img src="/images/footer/tiktok.png" alt="TikTok" /></a>
              <a href="https://www.youtube.com/@YvesRocherTurkiye"><img src="/images/footer/youtube.png" alt="YouTube" /></a>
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
                aria-controls="site-footer-country-options"
                :aria-expanded="altFooterUlkeMenusuAcik"
                @click="altFooterUlkeMenusuAcik = !altFooterUlkeMenusuAcik"
              >
                <span>Ülke seçin</span>
                <span class="site-footer-ulke-ok" aria-hidden="true"></span>
              </button>
              <ul
                v-show="altFooterUlkeMenusuAcik"
                id="site-footer-country-options"
                class="site-footer-ulke-listesi"
                aria-label="Ülke siteleri"
              >
                <li v-for="ulke in altFooterUlkeleri" :key="ulke.yol">
                  <NuxtLink
                    :to="ulke.yol"
                    :external="ulke.harici"
                    :target="ulke.harici ? '_blank' : undefined"
                    @click="altFooterUlkeMenusuAcik = false"
                  >
                    {{ ulke.ad }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="site-footer-alt">
        <div class="site-footer-alt-icerik">
          <div class="site-footer-yasal-metinler">
            <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
            <NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink>
            <NuxtLink to="/firma-bilgileri">Şirket Bilgileri</NuxtLink>
            <NuxtLink to="/gizlilik-politikasi#tarayici-verileri">Tarayıcı Verileri</NuxtLink>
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

    <MiniSepet v-if="arayuz.pencere?.tur === 'sepet'"
      :kalemler="sepetStore.sepet" :ara-toplam="sepetStore.araToplam"
      :yukleniyor="sepetStore.durum === 'yukleniyor'" :kaydediliyor="sepetStore.kaydediliyor"
      :yukleme-hatasi="sepetStore.durum === 'hata'" :hata="sepetStore.hata"
      @kapat="arayuz.pencereyiKapat" @yenile="sepetStore.yenidenYukle"
      @adet-degistir="sepetStore.sepetAdetDegistir" @kaldir="sepetStore.sepettenKaldir" />

    <GirisPenceresi v-else-if="arayuz.pencere?.tur === 'giris'"
      :devre-disi="kimlikStore.durum !== 'hazir'" :baglanti-yok="kimlikStore.durum === 'baglanti-yok'"
      :gonderiliyor="girisSuruyor" :hata="girisHatasi" @kapat="arayuz.pencereyiKapat" @gonder="girisYap" />

    <HizliUrunPenceresi v-else-if="arayuz.pencere?.tur === 'urun'" :urun="arayuz.pencere.urun"
      :detay-yolu="arayuz.pencere.detayYolu" :eklenebilir="sepetStore.eklenebilir(arayuz.pencere.urun)"
      :ekleniyor="hizliUrunEkleniyor" @kapat="arayuz.pencereyiKapat"
      @sepete-ekle="hizliUrunuSepeteEkle" />

    <aside
      class="hediye-asistani-sabit"
      :class="{ 'is-open': hediyeAsistaniAcik, 'hediye-asistani-sayfa-ici': route.path === '/yilbasi-ozel-koleksiyonu' }"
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

    <div class="alisveris-yardimcisi"
      :class="{ 'alisveris-yardimcisi-sayfa-ici': route.path === '/yilbasi-ozel-koleksiyonu' }">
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

<style scoped>
.menu-kategori-basligi { display: flex; align-items: stretch; }
.menu-kategori-basligi .menu-kategori-satiri { flex: 1; min-width: 0; }
.menu-kategori-basligi .menu-kategori-satiri > span { white-space: normal; }

.menu-alt-dugmesi {
  display: grid;
  flex: 0 0 44px;
  place-items: center;
  min-height: 44px;
  border: 0;
  background: transparent;
  color: #014e2e;
  cursor: pointer;
}

.menu-alt-dugmesi:hover, .menu-alt-dugmesi:focus-visible { background: #e8f1e7; }
.menu-alt-dugmesi[aria-expanded='true'] svg { transform: rotate(180deg); }
.menu-alt-baglantilar { margin: 0; padding: 0 12px 8px 24px; list-style: none; }

.menu-alt-baglantilar a, .site-footer-ulke-listesi a {
  display: block;
  padding: 9px 12px;
  color: #014e2e;
  text-underline-offset: 3px;
}

.menu-alt-baglantilar a:hover, .site-footer-ulke-listesi a:hover { background: #e8f1e7; }
.bulten-onayi { grid-column: 1 / -1; margin: 8px 0 0; }
</style>
