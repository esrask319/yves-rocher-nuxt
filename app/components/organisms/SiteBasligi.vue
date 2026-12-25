<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import AdetRozeti from '~/components/atoms/AdetRozeti.vue'
import BildirimListesi from '~/components/molecules/BildirimListesi.vue'
import MenuPaneli from '~/components/organisms/MenuPaneli.vue'
import UrunArama from '~/components/organisms/UrunArama.vue'
import { useBildirimler } from '~/composables/useBildirimler'
import { menuPaneliKategorileri } from '~/data/menu-paneli'
import { useArayuzStore } from '~/stores/arayuz'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'

defineProps<{
  /** Sayfa aşağı kaydırıldığında başlık tek satıra iner. */
  kucuk: boolean
}>()

const route = useRoute()
const arayuz = useArayuzStore()
const kimlikStore = useKimlikStore()
const sepetStore = useSepetStore()
const { okunmamislar: okunmamisBildirimler, oku: bildirimiOku } = useBildirimler()
const satir = ref<HTMLElement | null>(null)
const menu = ref<HTMLElement | null>(null)
defineExpose({ satir, menu })

const menuAcik = ref(false)
const menuBildirimleriAcik = ref(false)
const bildirimlerAcik = ref(false)
const bildirimAlani = ref<HTMLElement | null>(null)
let menuyuAcan: HTMLElement | null = null
let menuOncekiBodyOverflow = ''

function hesabiGoster() {
  menuKapat()
  return navigateTo(kimlikStore.oturumAcik ? '/hesabim' : '/giris')
}

function sepetiGoster() {
  menuKapat()
  return navigateTo('/sepet')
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

function menuAc(olay: MouseEvent) {
  if (menuAcik.value) {
    menuKapat()
    return
  }

  menuyuAcan = olay.currentTarget as HTMLElement
  menuOncekiBodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  menuAcik.value = true
}

function menuKapat() {
  if (!menuAcik.value) {
    return
  }

  menuAcik.value = false
  document.body.style.overflow = menuOncekiBodyOverflow
  nextTick(() => menuyuAcan?.focus({ preventScroll: true }))
}

function bildirimleriKapat(odakla = false) {
  if (!bildirimlerAcik.value) return
  bildirimlerAcik.value = false
  if (odakla) bildirimAlani.value?.querySelector('button')?.focus()
}

function bildirimiSec(id: string) {
  bildirimiOku(id)
  bildirimleriKapat()
}

function disariTiklandi(olay: PointerEvent) {
  if (!bildirimAlani.value?.contains(olay.target as Node)) bildirimleriKapat()
}

watch(() => route.fullPath, () => bildirimleriKapat())

function menuKlavyeKisayolu(event: KeyboardEvent) {
  if (event.key === 'Escape') bildirimleriKapat(true)
  if (menuAcik.value && event.key === 'Escape') {
    event.preventDefault()
    menuKapat()
  }
}

function menuBildirimiSec(id: string) {
  bildirimiOku(id)
  menuKapat()
}

function menuKisayoluSec(yol: '/magazalar' | '/siparislerim' | '/hesabim' | '/giris') {
  menuKapat()
  return navigateTo(yol)
}

onMounted(() => {
  window.addEventListener('keydown', menuKlavyeKisayolu)
  document.addEventListener('pointerdown', disariTiklandi)
})
onUnmounted(() => {
  if (menuAcik.value) document.body.style.overflow = menuOncekiBodyOverflow
  window.removeEventListener('keydown', menuKlavyeKisayolu)
  document.removeEventListener('pointerdown', disariTiklandi)
})
</script>

<template>
  <header class="ust-bolum">
    <div class="duyuru-seridi">
      1.500 TL VE ÜZERİ ALIŞVERİŞLERDE <strong>ÜCRETSİZ KARGO!</strong>
    </div>
    <div ref="satir" class="ust-icerik">
      <a class="magaza-adi" href="/" @click.prevent="kategoriGoster">
        <span>YVES ROCHER</span>
        <span class="marka-france">FRANCE</span>
      </a>
      <button
        type="button"
        class="menu-dugmesi baslik-menu-dugmesi"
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
      <UrunArama />
      <nav class="hizli-baglantilar" aria-label="Hesap ve mağaza bağlantıları">
        <div ref="bildirimAlani" class="bildirim-alani">
          <button
            type="button"
            class="bildirim-dugmesi"
            aria-label="Bildirimler"
            :aria-expanded="bildirimlerAcik"
            aria-controls="bildirim-paneli"
            @click="bildirimlerAcik = !bildirimlerAcik"
          >
            <span class="simge-ile-rozet">
              <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3.800c-4 0-6.300 2.700-6.300 6.200 0 4-.7 5.500-2.200 7.800-.5 1-.1 1.600 1 1.600h15c1.100 0 1.500-.6 1-1.600-1.500-2.300-2.200-3.800-2.200-7.800 0-3.500-2.300-6.200-6.300-6.200Z" /><path d="M11 21.500a3 3 0 0 0 6 0" /></svg>
              <span v-if="okunmamisBildirimler.length" class="bildirim-rozeti wbell-304492-badge">
                {{ okunmamisBildirimler.length }}
              </span>
            </span>
          </button>
          <section v-if="bildirimlerAcik" id="bildirim-paneli" class="bildirim-paneli" aria-labelledby="bildirim-paneli-basligi">
            <h2 id="bildirim-paneli-basligi">
              <NuxtLink to="/bildirimler">Bildirimler</NuxtLink>
              <span v-if="okunmamisBildirimler.length">{{ okunmamisBildirimler.length }} yeni</span>
            </h2>
            <BildirimListesi :bildirimler="okunmamisBildirimler" @sec="bildirimiSec" />
          </section>
        </div>
        <button
          type="button"
          class="aciklamali-simge"
          aria-label="Favoriler"
          @click="favorileriGoster"
        >
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 26.500c-3.500-4.200-8-7.700-10.700-11.700C-1 8.300 2.500 1.800 8 1.800c3 0 5 2 6 4.500 1-2.500 3-4.500 6-4.500 5.500 0 9 6.500 4.700 13C22 18.800 17.500 22.300 14 26.500Z" /></svg>
          <span class="navbar-tooltip" aria-hidden="true">Favorilerim</span>
        </button>
        <NuxtLink to="/favorilerim" class="aciklamali-simge hizli-favori-link" aria-label="Favorilerim">
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 26.500c-3.500-4.200-8-7.700-10.700-11.700C-1 8.300 2.500 1.800 8 1.800c3 0 5 2 6 4.500 1-2.500 3-4.500 6-4.500 5.500 0 9 6.500 4.700 13C22 18.800 17.500 22.300 14 26.500Z" /></svg>
          <span class="navbar-tooltip" aria-hidden="true">Favorilerim</span>
        </NuxtLink>
        <button
          type="button"
          class="aciklamali-simge"
          aria-label="Mağazalar"
          @click="menuKisayoluSec('/magazalar')"
        >
          <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 27.300C11.500 23 3 18 3 10.500 3 5 8 1.500 14 1.500s11 3.500 11 9C25 18 16.500 23 14 27.300Z" /><ellipse cx="14" cy="10.600" rx="6.500" ry="5.700" /></svg>
          <span class="navbar-tooltip" aria-hidden="true">Mağazalar</span>
        </button>
        <button
          type="button"
          class="aciklamali-simge"
          aria-label="Hesabım"
          @click="hesabiGoster"
        >
          <svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="8.400" r="7.200" /><path d="M1.500 27.600c-2-6.100 3.500-9.100 12.500-9.100s14.500 3 12.500 9.100" /></svg>
          <span v-if="kimlikStore.kullanici?.ad" class="hesap-adi">{{ kimlikStore.kullanici.ad.split(' ')[0] }}</span>
          <span class="navbar-tooltip" aria-hidden="true">Hesabım</span>
        </button>
        <button
          type="button"
          class="sepet-sayaci aciklamali-simge"
          :aria-label="`Sepet, ${sepetStore.sepetAdetToplami} ürün`"
          @click="sepetiGoster"
        >
          <span class="simge-ile-rozet">
            <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M8.800 12V6a5.200 5 0 0 1 10.400 0v6" /><path d="M4.800 8Q14 6.200 23.200 8l3.600 16.500q.4 2.700-2.500 2.700H3.700q-2.900 0-2.500-2.700Z" /></svg>
            <AdetRozeti :adet="sepetStore.sepetAdetToplami" class="sepet-adet" />
          </span>
          <span class="navbar-tooltip" aria-hidden="true">Sepetim</span>
        </button>
      </nav>
    </div>
    <nav ref="menu" class="alt-navigasyon" :inert="kucuk || undefined" aria-label="Öne çıkan koleksiyonlar">
      <div class="alt-navigasyon-icerik">
        <div class="menu-alani">
          <button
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

  <MenuPaneli :acik="menuAcik" :kategoriler="menuPaneliKategorileri" @kapat="menuKapat">
    <section class="menu-kisayollar" aria-labelledby="menu-kisayollar-basligi">
      <h2 id="menu-kisayollar-basligi">Kısayollarım</h2>
      <div class="menu-kisayol-hesap">
        <span class="menu-kisayol-profil">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
        </span>
        <div>
          <p>Daha iyi bir alışveriş deneyimi için</p>
          <button type="button" @click="menuKisayoluSec(kimlikStore.oturumAcik ? '/hesabim' : '/giris')">{{ kimlikStore.oturumAcik ? 'Hesabım' : 'Giriş Yap / Üye Ol' }}</button>
        </div>
      </div>
      <ul class="menu-kisayol-listesi">
        <li><button type="button" :aria-expanded="menuBildirimleriAcik" aria-controls="menu-bildirimleri" @click="menuBildirimleriAcik = !menuBildirimleriAcik"><svg class="menu-bildirim-zili" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg><span>Bildirimlerim</span><span v-if="okunmamisBildirimler.length" class="bildirim-rozeti menu-bildirim-rozeti">{{ okunmamisBildirimler.length }}</span><svg class="menu-bildirim-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
          <div v-show="menuBildirimleriAcik" id="menu-bildirimleri" class="menu-bildirimleri"><BildirimListesi :bildirimler="okunmamisBildirimler" @sec="menuBildirimiSec" /></div>
        </li>
        <li><button type="button" @click="favorileriGoster"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" /></svg><span>Favorilerim</span></button></li>
        <li><button type="button" @click="menuKisayoluSec('/siparislerim')"><svg class="menu-kamyon-simgesi" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5h11v10h-11z" /><path d="M13.5 10h4l4 4v2.5h-8z" /><circle cx="7" cy="18.5" r="1.8" /><circle cx="18" cy="18.5" r="1.8" /></svg><span>Sipariş Takibi</span></button></li>
        <li><button type="button" @click="menuKisayoluSec('/magazalar')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-7.3 8-13a8 8 0 1 0-16 0c0 5.7 8 13 8 13Z" /><circle cx="12" cy="9" r="2.5" /></svg><span>Tüm mağazalar</span></button></li>
      </ul>
    </section>
  </MenuPaneli>
</template>
