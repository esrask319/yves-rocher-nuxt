<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import type { KatalogKarti } from '~/types/katalog'
import type { UrunKartiVerisi } from '~/types/urun'
import { urunDetayYolu } from '~/utils/katalog-yollari'

const props = withDefaults(defineProps<{
  baslik?: string
  kartlar: KatalogKarti[]
  favoriIdleri: ReadonlySet<string>
  miktarGoster?: boolean
  yesilTema?: boolean
}>(), { baslik: 'Kategorinin Öne Çıkanları' })
const emit = defineEmits<{
  'sepete-ekle': [urun: UrunKartiVerisi]
  'favori-degistir': [urun: UrunKartiVerisi]
  'hizli-incele': [urun: UrunKartiVerisi, detayYolu?: string]
}>()

const miktarBilgileri: Record<string, string> = { '00797': '4 g', '31088': '1 adet' }
const gosterilenKartlar = computed(() => props.kartlar.map((urun) => {
  const kartAdi = urun.id === '18722' && urun.ad.includes(' 24 ')
    ? urun.ad.slice(0, urun.ad.indexOf(' 24 '))
    : urun.kartAdi
  const miktar = miktarBilgileri[urun.id] ?? urun.miktar
  return { ...urun, ...(kartAdi ? { kartAdi } : {}), ...(miktar ? { miktar } : {}) }
}))

const baslikId = useId()
const listeId = useId()
const liste = ref<HTMLElement | null>(null)
const oncekiVar = ref(false)
const sonrakiVar = ref(true)
const okDikeyKonumu = ref(0)
let kaydirmaHedefi: number | null = null

function konumuGuncelle() {
  const alan = liste.value
  if (!alan) return

  if (kaydirmaHedefi !== null && Math.abs(alan.scrollLeft - kaydirmaHedefi) <= 1) kaydirmaHedefi = null
  const konum = kaydirmaHedefi ?? alan.scrollLeft
  oncekiVar.value = konum > 1
  sonrakiVar.value = konum < alan.scrollWidth - alan.clientWidth - 1

  const panel = alan.closest<HTMLElement>('.koleksiyon-one-cikanlar')
  const gorsel = alan.firstElementChild?.querySelector<HTMLElement>('.urun-gorseli')
  if (panel && gorsel) {
    const panelY = panel.getBoundingClientRect().top
    const gorselKutusu = gorsel.getBoundingClientRect()
    okDikeyKonumu.value = gorselKutusu.top - panelY + gorselKutusu.height * 0.8
  }
}

function elleKaydir() {
  kaydirmaHedefi = null
  konumuGuncelle()
}

function kaydir(yon: -1 | 1) {
  const alan = liste.value
  const ilkKart = alan?.firstElementChild
  const ikinciKart = ilkKart?.nextElementSibling
  if (!alan || !ilkKart || !ikinciKart) return

  const adim = ikinciKart.getBoundingClientRect().left - ilkKart.getBoundingClientRect().left
  if (adim <= 0) return
  const siradaki = Math.round((kaydirmaHedefi ?? alan.scrollLeft) / adim) + yon
  const son = alan.scrollWidth - alan.clientWidth
  kaydirmaHedefi = Math.max(0, Math.min(son, siradaki * adim))
  alan.scrollTo({
    left: kaydirmaHedefi,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })
  konumuGuncelle()
}

watch(liste, (alan, _, temizle) => {
  if (!alan) return
  konumuGuncelle()
  if (typeof ResizeObserver !== 'function') return
  const gozlemci = new ResizeObserver(elleKaydir)
  gozlemci.observe(alan)
  temizle(() => gozlemci.disconnect())
}, { flush: 'post' })
</script>

<template>
  <section class="koleksiyon-one-cikanlar" :class="{ 'koleksiyon-one-cikanlar--yesil': yesilTema }" :style="{ '--ok-dikey-konumu': okDikeyKonumu + 'px' }" :aria-labelledby="baslikId">
    <h2 :id="baslikId">{{ baslik }}</h2>
    <div :id="listeId" ref="liste" class="koleksiyon-one-cikanlar-listesi" role="group"
      :aria-label="baslik" tabindex="0"
      @keydown.left.self.prevent="kaydir(-1)" @keydown.right.self.prevent="kaydir(1)"
      @scroll.passive="konumuGuncelle" @scrollend="elleKaydir" @wheel.passive="elleKaydir" @pointerdown="elleKaydir">
      <UrunKarti v-for="urun in gosterilenKartlar" :key="urun.id"
        class="yilbasi-karti yilbasi-karti--one-cikan"
        :urun="urun" :gorsel-adresi="urun.oneCikanGorseli" :detay-adresi="urunDetayYolu(urun.id)"
        :favoride="favoriIdleri.has(urun.id)" baslik-etiketi="h3"
        :favori-goster="false" :hizli-inceleme="false" :yeni-etiketi-goster="false"
        koleksiyon-ozel :kompakt-miktar-goster="miktarGoster" :puan-goster="yesilTema"
        @sepete-ekle="emit('sepete-ekle', $event)"
      />
    </div>

    <div class="koleksiyon-one-cikanlar-oklari">
      <button type="button" aria-label="Öne çıkanlarda önceki ürün" :aria-controls="listeId" :disabled="!oncekiVar" @click="kaydir(-1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12 3-7 7 7 7" /></svg>
      </button>
      <button type="button" aria-label="Öne çıkanlarda sonraki ürün" :aria-controls="listeId" :disabled="!sonrakiVar" @click="kaydir(1)">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m8 3 7 7-7 7" /></svg>
      </button>
    </div>
  </section>
</template>

<style scoped>
.koleksiyon-one-cikanlar {
  --sira-araligi: 12px;
  --kart-sayisi: 6;
  position: relative;
  box-sizing: border-box;
  width: 80%;
  max-width: 1600px;
  margin-inline: auto;
  padding: 15px;
  border-radius: 0;
  background: #dfede0;
}

.koleksiyon-one-cikanlar h2 {
  margin: 0 0 17px;
  color: #014e2e;
  font-family: Montserrat, system-ui, sans-serif;
  font-size: clamp(22px, 1.5vw, 24px);
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
}

.koleksiyon-one-cikanlar-listesi {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - (var(--kart-sayisi) - 1) * var(--sira-araligi)) / var(--kart-sayisi));
  gap: var(--sira-araligi);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.koleksiyon-one-cikanlar-listesi::-webkit-scrollbar { display: none; }
.koleksiyon-one-cikanlar-listesi :deep(.yilbasi-karti) { height: 100%; scroll-snap-align: start; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-gorseli) {
  box-sizing: border-box;
  aspect-ratio: 232 / 269;
  max-height: none;
  padding: 0;
  background: #fff;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-gorseli img) { object-fit: contain; object-position: center; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-seri-satiri) { display: none; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-metni) { display: flex; flex: 1; flex-direction: column; padding: 20px 0 0; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-basligi) {
  color: #000;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-alt) {
  --urun-sepet-boyutu: 64px;
  grid-template-rows: 20px 16px minmax(80px, auto);
  padding-block-start: 40px;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-puani > span) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-kampanya-bandi) { display: none; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyati) {
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: 0;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyat-satiri) { gap: 0; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyati) { white-space: nowrap; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-puani) { margin-block-end: 0; line-height: 12px; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyat-bilgisi) { gap: 2px; justify-content: flex-end; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyat-bilgisi:has(.urun-indirim-satiri, .urun-fiyat-notu)) { justify-content: flex-start; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-indirim-satiri del) { color: #9a9a9a; font-size: 13px; font-weight: 400; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-fiyat-notu) {
  width: fit-content;
  max-width: 100%;
  box-sizing: border-box;
  padding: 0;
  border-radius: 0;
  background: #fff;
  color: #000;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.25;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-sepet-dugmesi) {
  width: 64px;
  min-height: 64px;
  border-radius: 0;
  background: #014e2e;
}
.koleksiyon-one-cikanlar-listesi :deep(.urun-sepet-dugmesi svg) { width: 32px; height: 32px; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-sepet-dugmesi svg path) { stroke-width: 1.7; }
.koleksiyon-one-cikanlar-listesi :deep(.urun-puan-yildizlari) {
  display: inline-block;
  width: 60px;
  height: 12px;
  color: #014e2e;
  font-size: 12px;
  line-height: 12px;
  --yildiz-dolu: #014e2e;
  --yildiz-bos: #014e2e;
}

.koleksiyon-one-cikanlar-oklari {
  position: absolute;
  z-index: 2;
  inset-inline: 14px;
  top: var(--ok-dikey-konumu, 160px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  transform: translateY(-50%);
  pointer-events: none;
}
.koleksiyon-one-cikanlar-oklari button {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: #fff;
  color: #014e2e;
  line-height: 1;
  cursor: pointer;
  pointer-events: auto;
}

.koleksiyon-one-cikanlar-oklari button svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.koleksiyon-one-cikanlar-oklari button:first-child { margin-right: auto; }
.koleksiyon-one-cikanlar-oklari button:last-child { margin-left: auto; }
.koleksiyon-one-cikanlar-oklari button:hover { background: #f6fbf6; }
.koleksiyon-one-cikanlar-oklari button:is(:active, :focus-visible) { outline: 1px solid #014e2e; outline-offset: 2px; }
.koleksiyon-one-cikanlar-oklari button:disabled { display: none; }

@media (max-width: 1160px) { .koleksiyon-one-cikanlar { --kart-sayisi: 4; } }
@media (max-width: 800px) { .koleksiyon-one-cikanlar { --kart-sayisi: 3; } }
@media (max-width: 1000px) { .koleksiyon-one-cikanlar { width: calc(100% - 40px); } }
@media (max-width: 550px) {
  .koleksiyon-one-cikanlar { --kart-sayisi: 2; width: calc(100% - 32px); }
  .koleksiyon-one-cikanlar h2 { white-space: normal; }
  .koleksiyon-one-cikanlar-listesi :deep(.urun-alt) { grid-template-rows: 20px 16px minmax(80px, auto); column-gap: 0; padding-block-start: 28px; }
  .koleksiyon-one-cikanlar-listesi :deep(.urun-fiyati) { font-size: clamp(14px, 3.9vw, 16px); }
}

.koleksiyon-one-cikanlar--yesil { --kart-sayisi: 6; width: 100%; max-width: none; padding: 15px 15px 47px; }
.koleksiyon-one-cikanlar--yesil h2 { margin-bottom: 14px; font-size: 24px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-gorseli) { aspect-ratio: 312 / 362; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-gorseli img) { object-fit: cover; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-metni) { padding-block-start: 21px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-basligi) { min-height: 58.5px; margin: 0; line-height: 19.5px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-kart-aciklamasi) { display: none; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-alt) { grid-template-rows: 16px 18px auto; column-gap: 12px; padding-block-start: 31px; font-family: Montserrat, Arial, sans-serif; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-miktari) { margin: 0; color: #000; font-size: 12px; line-height: 15px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-puani > .urun-puan-yildizlari) { position: relative; width: auto; height: 16px; margin: 0; overflow: visible; clip: auto; font-size: 17px; line-height: 16px; --yildiz-bos: #d3e1d4; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-fiyat-bilgisi) { gap: 4px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-indirim-satiri) { gap: 8px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-indirim-orani) { padding: 0 8px; border-radius: 4px; line-height: 20px; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-indirim-satiri del) { font-size: 12px; white-space: nowrap; }
.koleksiyon-one-cikanlar--yesil :deep(.urun-fiyat-notu) { width: 100%; margin-block-start: 5px; line-height: 14px; text-transform: uppercase; }
.koleksiyon-one-cikanlar--yesil .koleksiyon-one-cikanlar-oklari { inset-inline: 31px; top: 44.5%; }

@media (max-width: 1279px) { .koleksiyon-one-cikanlar--yesil { --kart-sayisi: 3; } }
@media (max-width: 760px) {
  .koleksiyon-one-cikanlar--yesil { --kart-sayisi: 2; }
  .koleksiyon-one-cikanlar--yesil :deep(.urun-alt) { --urun-sepet-boyutu: 48px; column-gap: 6px; }
  .koleksiyon-one-cikanlar--yesil :deep(.urun-sepet-dugmesi) { width: 48px; min-height: 48px; }
  .koleksiyon-one-cikanlar--yesil :deep(.urun-indirim-satiri) { flex-wrap: wrap; gap: 0 6px; }
  .koleksiyon-one-cikanlar--yesil :deep(.urun-fiyat-notu) { font-size: 10px; line-height: 12px; }
}
</style>
