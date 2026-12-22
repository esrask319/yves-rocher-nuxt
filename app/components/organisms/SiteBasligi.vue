<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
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
let menuyuAcan: HTMLElement | null = null
let menuOncekiBodyOverflow = ''

function hesabiGoster() {
  menuKapat()
  if (kimlikStore.oturumAcik) return navigateTo('/hesabim')
  arayuz.pencereyiAc({ tur: 'giris' })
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

function menuKlavyeKisayolu(event: KeyboardEvent) {
  if (menuAcik.value && event.key === 'Escape') {
    event.preventDefault()
    menuKapat()
  }
}

function menuBildirimiSec(id: string) {
  bildirimiOku(id)
  menuKapat()
}

function menuKisayoluSec(yol: '/bildirimler' | '/magazalar' | '/siparislerim' | '/hesabim' | '/giris') {
  menuKapat()
  return navigateTo(yol)
}

onMounted(() => window.addEventListener('keydown', menuKlavyeKisayolu))
onUnmounted(() => {
  if (menuAcik.value) document.body.style.overflow = menuOncekiBodyOverflow
  window.removeEventListener('keydown', menuKlavyeKisayolu)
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
            <span v-if="okunmamisBildirimler.length" class="bildirim-rozeti wbell-304492-badge">
              {{ okunmamisBildirimler.length }}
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
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.5 8h13a1 1 0 0 1 1 .9l1.3 11a1 1 0 0 1-1 1.1H4.2a1 1 0 0 1-1-1.1l1.3-11a1 1 0 0 1 1-.9ZM8.5 11V6.5a3.5 3.5 0 0 1 7 0V11" />
            </svg>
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
