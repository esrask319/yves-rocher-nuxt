<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { NuxtLink } from '#components'
import type { Banner } from '~/types/katalog'

const props = defineProps<{ bannerlar: Banner[], baslik: string, alt?: boolean }>()

const oklar = [
  { yon: 'geri', adim: -1, etiket: 'Önceki', cizgi: 'M15 2 5 12l10 10' },
  { yon: 'ileri', adim: 1, etiket: 'Sonraki', cizgi: 'm9 2 10 10-10 10' },
] as const
type Ok = typeof oklar[number]

const sinif = computed(() => props.alt ? 'alt-slider' : 'slider')
const slaytAdi = computed(() => props.alt ? 'banner' : 'slayt')
const aktifIndeks = ref(0)
const aktifBanner = computed(() => props.bannerlar[aktifIndeks.value])
const sonOk = ref<Ok['yon']>()
const gecis = ref<Ok['yon']>('ileri')
const baglantiOdakta = ref(false)
let zamanlayici: number | undefined

function gecisYap(indeks: number, yon: Ok['yon']) {
  const adet = props.bannerlar.length
  if (adet < 2) return
  gecis.value = yon
  aktifIndeks.value = (indeks + adet) % adet
}

function zamanlayiciyiYenile() {
  window.clearInterval(zamanlayici)
  if (props.bannerlar.length < 2 || baglantiOdakta.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  zamanlayici = window.setInterval(() => gecisYap(aktifIndeks.value + 1, 'ileri'), 5000)
}

function oklaSec(ok: Ok) {
  sonOk.value = ok.yon
  gecisYap(aktifIndeks.value + ok.adim, ok.yon)
  zamanlayiciyiYenile()
}

function noktadanSec(indeks: number) {
  const adet = props.bannerlar.length
  const ileri = (indeks - aktifIndeks.value + adet) % adet
  const geri = (aktifIndeks.value - indeks + adet) % adet
  gecisYap(indeks, ileri <= geri ? 'ileri' : 'geri')
  zamanlayiciyiYenile()
}

function odagiAyarla(odakta: boolean) {
  baglantiOdakta.value = odakta
  zamanlayiciyiYenile()
}

watch(() => props.bannerlar, () => {
  aktifIndeks.value = 0
  if (import.meta.client) zamanlayiciyiYenile()
})
onMounted(zamanlayiciyiYenile)
onUnmounted(() => window.clearInterval(zamanlayici))
</script>

<template>
  <section v-if="aktifBanner" :class="alt ? 'alt-slider-bolumu' : 'tanitim-alani'" :aria-label="baslik">
    <div :class="{ 'alt-slider-icerigi': alt }">
      <div :class="alt ? 'alt-slider' : 'urun-slider'" role="region" :aria-label="baslik" aria-roledescription="karusel">
        <Transition :name="'slider-' + gecis">
          <component :is="aktifBanner.hedef ? NuxtLink : 'div'" :key="aktifBanner.id"
            :class="sinif + '-gorseli'" class="banner-yuzeyi" :to="aktifBanner.hedef"
            @focus="odagiAyarla(true)" @blur="odagiAyarla(false)">
            <img :src="aktifBanner.src" :alt="aktifBanner.alt" :loading="alt ? 'lazy' : 'eager'">
          </component>
        </Transition>
        <template v-if="bannerlar.length > 1">
          <button v-for="ok in oklar" :key="ok.yon" type="button"
            :class="[sinif + '-ok', sinif + '-' + ok.yon, { 'is-selected': sonOk === ok.yon }]"
            :aria-label="ok.etiket + ' ' + slaytAdi" @click="oklaSec(ok)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="ok.cizgi" /></svg>
          </button>
        </template>
      </div>
      <div v-if="bannerlar.length > 1" :class="sinif + '-noktalari'" :aria-label="alt ? 'Banner seçimi' : 'Slayt seçimi'">
        <button v-for="(banner, indeks) in bannerlar" :key="banner.id" type="button"
          :class="[sinif + '-noktasi', { 'is-active': aktifIndeks === indeks }]"
          :aria-label="`${indeks + 1}. ${slaytAdi} · ${banner.alt}`" :aria-pressed="aktifIndeks === indeks"
          @click="noktadanSec(indeks)" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.banner-yuzeyi img { display: block; width: 100%; height: 100%; object-fit: contain; }
.slider-gorseli img { object-fit: cover; object-position: center; }
.banner-yuzeyi:focus-visible { outline: 2px solid white; outline-offset: -4px; }
@media (prefers-reduced-motion: reduce) {
  .banner-yuzeyi { transition: none; }
}
</style>
