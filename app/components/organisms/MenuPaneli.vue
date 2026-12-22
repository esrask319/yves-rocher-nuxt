<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import BakimMenuIcerigi from '~/components/molecules/BakimMenuIcerigi.vue'
import { bakimMenuleri } from '~/data/bakim-menu'
import YilbasiMenuKartlari from '~/components/organisms/YilbasiMenuKartlari.vue'
import type { BakimMenusu, MenuPaneliKategori } from '~/types/menu-paneli'

const props = defineProps<{
  acik: boolean
  kategoriler: MenuPaneliKategori[]
}>()
const emit = defineEmits<{
  kapat: []
}>()

const seciliKategori = ref<MenuPaneliKategori | null>(null)
const bakimMenusu = computed<BakimMenusu | undefined>(() => seciliKategori.value ? bakimMenuleri.get(seciliKategori.value.yol) : undefined)
const tumUrunlerMetinleri: Record<string, string> = { 'cilt-bakimi': 'Tüm Cilt Bakım Ürünleri', sac: 'Tüm Saç Bakım Ürünleri', parfum: 'Tüm Parfümler', 'gunes-monoi': 'Tüm Güneş Ürünleri', setler: 'Tüm Set Ürünleri' }
const acikGruplar = ref<Record<string, boolean>>({})
const panel = ref<HTMLElement | null>(null)
const kapatDugmesi = ref<HTMLButtonElement | null>(null)

watch(() => props.acik, async (acik) => {
  if (!acik) {
    seciliKategori.value = null
    acikGruplar.value = {}
    return
  }
  await nextTick()
  if (seciliKategori.value) {
    kapatDugmesi.value?.focus()
  } else {
    panel.value?.querySelector<HTMLButtonElement>('.menu-panel-ana-kategori')?.focus()
  }
})

function kategoriAc(kategori: MenuPaneliKategori) {
  seciliKategori.value = kategori
  acikGruplar.value = Object.fromEntries(kategori.gruplar.map(grup => [grup.ad, true]))
}

function anaMenuyeDon() {
  seciliKategori.value = null
  acikGruplar.value = {}
}

function grupDurumunuDegistir(ad: string) {
  acikGruplar.value = { ...acikGruplar.value, [ad]: !acikGruplar.value[ad] }
}
</script>

<template>
  <Transition name="menu-panel">
    <div v-if="acik" class="menu-panel-kaplama" @click.self="emit('kapat')">
      <aside
        ref="panel"
        class="menu-panel-icerik"
        :class="{ 'menu-paneli--bakim': bakimMenusu }"
        role="dialog"
        aria-modal="true"
        :aria-label="seciliKategori ? `Menu ${seciliKategori.ad}` : 'Menü'"
        @keydown.esc.stop.prevent="emit('kapat')"
      >
        <header class="menu-panel-ust" :class="{ 'menu-panel-ust-yilbasi': seciliKategori?.yol === '/yilbasi-ozel-koleksiyonu', 'menu-panel-ust-bakim': bakimMenusu }">
          <button
            v-if="seciliKategori"
            type="button"
            class="menu-panel-geri"
            aria-label="Ana menüye dön"
            @click="anaMenuyeDon"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6M9 12h12" /></svg>
          </button>
          <div v-if="seciliKategori" class="menu-panel-baslik-alani">
            <h2 class="menu-panel-baslik">
              <template v-if="seciliKategori.yol === '/yilbasi-ozel-koleksiyonu'">YILBAŞI ÖZEL<br />KOLEKSİYONU</template>
              <template v-else>{{ seciliKategori.ad }}</template>
            </h2>
            <NuxtLink
              v-if="seciliKategori.yol === '/yilbasi-ozel-koleksiyonu'"
              class="menu-panel-tum-urunler"
              :to="seciliKategori.yol"
              @click="emit('kapat')"
            >Tüm Yılbaşı Özel Koleksiyon Ürünleri</NuxtLink>
            <NuxtLink
              v-else-if="bakimMenusu"
              class="menu-panel-tum-urunler"
              :to="seciliKategori.yol"
              @click="emit('kapat')"
            >{{ tumUrunlerMetinleri[seciliKategori.id] ?? `Tüm ${seciliKategori.ad} Ürünleri` }}</NuxtLink>
          </div>
          <button v-if="seciliKategori" ref="kapatDugmesi" type="button" class="menu-panel-kapat" aria-label="Menüyü kapat" @click="emit('kapat')">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </header>

        <div v-if="!seciliKategori" class="menu-panel-govde">
          <nav aria-label="Ürün kategorileri">
            <ul class="menu-panel-ana-liste">
              <li v-for="kategori in kategoriler" :key="kategori.id">
                <NuxtLink v-if="kategori.id === 'kampanyalar' || kategori.id === 'green-impact'" class="menu-panel-ana-kategori" :to="kategori.yol" @click="emit('kapat')">
                  <span>{{ kategori.ad }}</span>
                </NuxtLink>
                <button v-else type="button" class="menu-panel-ana-kategori" @click="kategoriAc(kategori)">
                  <span>{{ kategori.ad }}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                </button>
              </li>
            </ul>
          </nav>
          <slot />
        </div>

        <div v-else :key="seciliKategori.id" class="menu-panel-govde menu-panel-detay" :class="{ 'menu-panel-detay-yilbasi': seciliKategori.yol === '/yilbasi-ozel-koleksiyonu', 'menu-panel-detay-bakim': bakimMenusu }">
          <NuxtLink v-if="!bakimMenusu && !seciliKategori.yilbasiKartlari" class="menu-panel-tum-urunler" :to="seciliKategori.yol" @click="emit('kapat')">
            Tüm {{ seciliKategori.ad }} ürünleri
          </NuxtLink>

          <YilbasiMenuKartlari v-if="seciliKategori.yol === '/yilbasi-ozel-koleksiyonu'" @sec="emit('kapat')" />

          <BakimMenuIcerigi v-else-if="bakimMenusu" :menu="bakimMenusu" @sec="emit('kapat')" />

          <template v-else-if="seciliKategori.id === 'markamiz'">
            <p class="menu-panel-marka-giris">1959'dan bu yana tutku ve kararlılıkla, tüm uzmanlarımız, çalışanlarımız ve sizlerle beraber doğa ile bağ kuruyor, bitkilerin gücüne inanıyoruz.</p>
            <NuxtLink v-for="kart in seciliKategori.yilbasiKartlari" :key="kart.ad" :to="kart.yol" class="menu-panel-marka-karti" @click="emit('kapat')">
              <img :src="kart.gorsel" alt="" width="668" height="460" />
              <strong>{{ kart.ad }}</strong>
            </NuxtLink>
          </template>

          <div v-else-if="seciliKategori.yilbasiKartlari?.length" class="menu-panel-yilbasi-kartlari" :aria-label="seciliKategori.ad">
            <NuxtLink v-for="kart in seciliKategori.yilbasiKartlari" :key="kart.ad" :to="kart.yol" class="menu-panel-yilbasi-karti" @click="emit('kapat')">
              <img :src="kart.gorsel" :alt="kart.ad" />
              <strong>{{ kart.ad }}</strong>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
            </NuxtLink>
          </div>

          <div v-if="!bakimMenusu && seciliKategori.tanitimKartlari?.length" class="menu-panel-tanitim-kaydirma" aria-label="Öne çıkan kategoriler">
            <NuxtLink v-for="kart in seciliKategori.tanitimKartlari" :key="kart.ad" :to="kart.yol" class="menu-panel-tanitim-karti" @click="emit('kapat')">
              <img :src="kart.gorsel" :alt="kart.ad" />
              <span>{{ kart.ad }}</span>
            </NuxtLink>
          </div>

          <nav v-if="!bakimMenusu && seciliKategori.gruplar.length" class="menu-panel-gruplar" :aria-label="`${seciliKategori.ad} alt kategorileri`">
            <section v-for="(grup, index) in seciliKategori.gruplar" :key="grup.ad" class="menu-panel-grup">
              <button
                :id="`menu-panel-grup-${seciliKategori.id}-${index}-baslik`"
                type="button"
                class="menu-panel-grup-basligi"
                :aria-expanded="acikGruplar[grup.ad]"
                :aria-controls="`menu-panel-grup-${seciliKategori.id}-${index}`"
                @click="grupDurumunuDegistir(grup.ad)"
              >
                {{ grup.ad }}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <ul v-if="acikGruplar[grup.ad]" :id="`menu-panel-grup-${seciliKategori.id}-${index}`">
                <li v-for="baglanti in grup.baglantilar" :key="baglanti.ad">
                  <NuxtLink v-if="baglanti.yol" :to="baglanti.yol" @click="emit('kapat')">{{ baglanti.ad }}</NuxtLink>
                  <span v-else class="menu-panel-baglanti-kapali" aria-disabled="true">{{ baglanti.ad }}</span>
                </li>
                <li v-if="grup.tumu"><NuxtLink class="menu-panel-grup-tumu" :to="grup.tumu" @click="emit('kapat')">Tümünü gör</NuxtLink></li>
              </ul>
            </section>
          </nav>
        </div>
      </aside>
    </div>
  </Transition>
</template>

<style scoped>
.menu-panel-kaplama { position: fixed; z-index: 10000; inset: 0; display: flex; background: rgb(0 0 0 / 42%); }
.menu-panel-icerik { display: flex; width: min(500px, 100vw); height: 100vh; height: 100dvh; flex: 0 0 auto; flex-direction: column; overflow: hidden; background: #fff; color: #000; font-family: Montserrat, Arial, sans-serif; box-shadow: 4px 0 24px rgb(0 0 0 / 16%); }
.menu-panel-enter-active, .menu-panel-leave-active { transition: opacity 220ms ease; }
.menu-panel-enter-active .menu-panel-icerik, .menu-panel-leave-active .menu-panel-icerik { transition: transform 220ms ease; }
.menu-panel-enter-from, .menu-panel-leave-to { opacity: 0; }
.menu-panel-enter-from .menu-panel-icerik, .menu-panel-leave-to .menu-panel-icerik { transform: translateX(-100%); }
.menu-panel-ust { display: grid; min-height: 48px; padding: 4px 16px; grid-template-columns: 44px minmax(0, 1fr) 44px; align-items: center; gap: 8px; background: #fff; }
.menu-panel-ust-yilbasi { min-height: 112px; border-bottom: 0; }
.menu-panel-baslik-alani { min-width: 0; text-align: center; }
.menu-panel-baslik { overflow: hidden; margin: 0; color: #000; font-size: 20px; font-weight: 700; line-height: 24px; text-align: center; text-overflow: ellipsis; text-transform: uppercase; }
.menu-panel-ust-yilbasi .menu-panel-baslik { font-size: 22px; }
.menu-panel-geri, .menu-panel-kapat { display: grid; width: 44px; height: 44px; padding: 10px; place-items: center; border: 0; border-radius: 0; background: transparent; color: #014e2e; cursor: pointer; }
.menu-panel-geri:hover, .menu-panel-kapat:hover, .menu-panel-geri:active, .menu-panel-kapat:active { background: #dfede0; }
.menu-panel-geri svg, .menu-panel-kapat svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.menu-panel-govde { display: flex; min-height: 0; padding: 0; flex: 1; flex-direction: column; overflow: auto; overscroll-behavior: contain; font-family: Montserrat, Arial, sans-serif; }
.menu-panel-detay:not(.menu-panel-detay-yilbasi) { padding: 14px 20px 24px; }
.menu-panel-detay-yilbasi { padding: 0 0 16px; }
.menu-panel-detay-bakim { display: block; min-width: 0; }
.menu-panel-ana-liste, .menu-panel-grup ul { margin: 0; padding: 0; list-style: none; }
.menu-panel-ana-kategori { display: flex; width: 100%; min-height: 58px; padding: 16px; align-items: center; justify-content: space-between; gap: 12px; border: 0; background: #fff; color: #000; font: 600 20px/1.3 Montserrat, Arial, sans-serif; text-align: left; text-decoration: none; text-transform: uppercase; cursor: pointer; }
.menu-panel-ana-liste li:first-child .menu-panel-ana-kategori { background: #e2d59f; }
.menu-panel-ana-liste li:nth-last-child(-n + 3):not(:last-child) .menu-panel-ana-kategori { font-weight: 800; }
.menu-panel-ana-kategori:hover { background-color: #f3f7f4; }
.menu-panel-ana-liste li:first-child .menu-panel-ana-kategori:hover { background-color: #e2d59f; }
.menu-panel-ana-kategori svg { width: 22px; height: 22px; flex: 0 0 auto; fill: none; stroke: currentColor; stroke-width: 1.7; }
.menu-panel-tum-urunler { display: inline-block; margin: 4px 0 0; color: #480819; font: 400 13px/1.4 Montserrat, Arial, sans-serif; text-align: center; text-decoration: underline; text-underline-offset: 2px; }
.menu-panel-ust-yilbasi .menu-panel-tum-urunler { margin-top: 4px; }
.menu-panel-ust-bakim .menu-panel-tum-urunler { margin-top: 4px; color: #000; }
.menu-panel-ust-bakim .menu-panel-tum-urunler:hover { color: #014e2e; }
.menu-panel-yilbasi-kartlari { display: grid; gap: 16px; margin-bottom: 20px; }
.menu-panel-yilbasi-karti { display: grid; min-height: 120px; padding: 7px 12px; grid-template-columns: 150px minmax(0, 1fr) 24px; align-items: center; gap: 14px; background: #dfede0; color: #25392f; text-decoration: none; }
.menu-panel-yilbasi-karti img { width: 150px; height: 105px; object-fit: cover; }
.menu-panel-yilbasi-karti strong { font-size: 16px; font-weight: 750; line-height: 1.25; text-transform: uppercase; }
.menu-panel-yilbasi-karti svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.5; }
.menu-panel-marka-giris { margin: 0 0 24px; font-size: 14px; line-height: 20px; text-align: center; }
.menu-panel-marka-karti { position: relative; display: block; margin: 0 -10px 28px; flex: none; color: #fff; }
.menu-panel-marka-karti img { display: block; width: 100%; height: auto; }
.menu-panel-marka-karti::after { position: absolute; inset: 50% 0 0; background: linear-gradient(180deg, transparent, rgb(0 0 0 / 70%)); content: ''; }
.menu-panel-marka-karti strong { position: absolute; z-index: 1; right: 18px; bottom: 28px; left: 18px; font-size: 18px; font-weight: 700; line-height: 24px; }
.menu-panel-marka-karti:hover strong { text-decoration: underline; text-underline-offset: 3px; }
.menu-panel-tanitim-kaydirma { display: flex; margin: 0 -20px 24px; padding: 0 20px 8px; gap: 16px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scrollbar-width: thin; }
.menu-panel-tanitim-karti { position: relative; display: block; width: 205px; height: 295px; flex: 0 0 205px; overflow: hidden; color: #111; scroll-snap-align: start; text-decoration: none; }
.menu-panel-tanitim-karti img { display: block; width: 100%; height: 100%; object-fit: cover; }
.menu-panel-tanitim-karti span { position: absolute; right: 0; bottom: 14px; left: 0; padding: 12px 14px; background: rgb(255 255 255 / 92%); font-size: 15px; font-weight: 700; line-height: 1.3; text-transform: uppercase; }
.menu-panel-gruplar { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 24px; }
.menu-panel-grup-basligi { display: flex; width: 100%; margin: 0 0 12px; padding: 0; align-items: center; justify-content: space-between; gap: 8px; border: 0; background: transparent; color: #111; font: inherit; font-size: 18px; font-weight: 700; line-height: 1.3; text-align: left; cursor: pointer; }
.menu-panel-grup-basligi svg { width: 20px; height: 20px; flex: 0 0 auto; fill: none; stroke: currentColor; stroke-width: 1.6; transition: transform 160ms ease; }
.menu-panel-grup-basligi[aria-expanded='false'] svg { transform: rotate(-90deg); }
.menu-panel-grup ul { display: grid; gap: 9px; }
.menu-panel-grup ul a { color: #242424; font-size: 14px; line-height: 1.4; text-decoration: none; }
.menu-panel-grup ul .menu-panel-grup-tumu { color: #014e2e; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }
.menu-panel-baglanti-kapali { color: #6b6b6b; font-size: 14px; line-height: 1.4; }
.menu-panel-grup a:hover, .menu-panel-grup a:focus-visible, .menu-panel-yilbasi-karti:hover strong { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 520px) {
  .menu-panel-icerik { width: 100vw; }
  .menu-panel-ust { min-height: 48px; padding-inline: 12px; }
  .menu-panel-ust-yilbasi { min-height: 112px; }
  .menu-panel-govde { padding: 0; }
  .menu-panel-detay:not(.menu-panel-detay-yilbasi) { padding: 12px 16px 22px; }
  .menu-panel-yilbasi-karti { min-height: 120px; padding-inline: 7px; grid-template-columns: minmax(105px, 150px) minmax(0, 1fr) 20px; gap: 10px; }
  .menu-panel-yilbasi-karti img { width: 100%; height: 105px; }
  .menu-panel-yilbasi-karti strong { font-size: 14px; }
  .menu-panel-tanitim-kaydirma { margin-inline: -16px; padding-inline: 16px; }
  .menu-panel-gruplar { grid-template-columns: 1fr; gap: 22px; }
}
@media (prefers-reduced-motion: reduce) {
  .menu-panel-enter-active, .menu-panel-leave-active, .menu-panel-enter-active .menu-panel-icerik, .menu-panel-leave-active .menu-panel-icerik { transition-duration: 0.01ms; }
}
</style>
