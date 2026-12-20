<script setup lang="ts" generic="T extends { fiyat: number | null; kategori?: string | null; kategoriler?: string[] }">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import SecimKutusu from '~/components/atoms/SecimKutusu.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'
import UrunFiltreDugmeleri from '~/components/molecules/UrunFiltreDugmeleri.vue'

interface FiltrelenebilirUrun {
  fiyat: number | null
  kategori?: string | null
  kategoriler?: string[]
}

interface UrunFiltresi {
  enDusuk: number | null
  enYuksek: number | null
  kategoriler: string[]
  siralama: '' | 'artan' | 'azalan'
}

const props = withDefaults(defineProps<{
  urunler: T[]
  kategoriBasliklari?: string[]
  banner?: boolean
  sonucSayisiniGizle?: boolean
}>(), {
  kategoriBasliklari: () => [],
  banner: false,
})

const emit = defineEmits<{
  'filtre-degisti': [urunler: T[]]
  'filtre-uygulandi': []
}>()

const panelId = useId()
const mobil = useEkranEslesmesi('(max-width: 760px)')
const filtreAlani = ref<HTMLElement | null>(null)
const acikFiltre = ref('')
const panelBaslangici = ref(0)
const fiyatBicimi = new Intl.NumberFormat('tr-TR')
let acanDugme: HTMLElement | undefined

function bosFiltre(): UrunFiltresi {
  return { enDusuk: null, enYuksek: null, kategoriler: [], siralama: '' }
}

const uygulanan = ref<UrunFiltresi>(bosFiltre())
const taslak = ref<UrunFiltresi>(bosFiltre())

function urunKategorileri(urun: FiltrelenebilirUrun) {
  return new Set(urun.kategoriler ?? (urun.kategori ? [urun.kategori] : []))
}

const kategoriler = computed(() => {
  const adetler = new Map<string, number>()
  for (const urun of props.urunler) {
    for (const ad of urunKategorileri(urun)) {
      adetler.set(ad, (adetler.get(ad) ?? 0) + 1)
    }
  }
  const basliklar = new Set([...props.kategoriBasliklari, ...adetler.keys()])
  return [...basliklar].map((ad) => [ad, adetler.get(ad) ?? 0] as const)
})

const fiyatSinirlari = computed(() => {
  const fiyatlar = props.urunler
    .map((urun) => urun.fiyat)
    .filter((fiyat): fiyat is number => fiyat !== null && Number.isFinite(fiyat))
  if (!fiyatlar.length) return { enDusuk: 0, enYuksek: 0 }
  return {
    enDusuk: Math.floor(Math.min(...fiyatlar)),
    enYuksek: Math.ceil(Math.max(...fiyatlar)),
  }
})

const taslakAlt = computed(() => taslak.value.enDusuk ?? fiyatSinirlari.value.enDusuk)
const taslakUst = computed(() => taslak.value.enYuksek ?? fiyatSinirlari.value.enYuksek)
const fiyatDegisti = computed(() =>
  taslak.value.enDusuk !== null || taslak.value.enYuksek !== null ||
  uygulanan.value.enDusuk !== null || uygulanan.value.enYuksek !== null,
)
const taslakEtkin = computed(() =>
  taslak.value.kategoriler.length > 0 || Boolean(taslak.value.siralama) ||
  taslak.value.enDusuk !== null || taslak.value.enYuksek !== null,
)
const kategoriAdedi = computed(() =>
  (acikFiltre.value ? taslak.value : uygulanan.value).kategoriler.length,
)

const aralikBoyasi = computed(() => {
  const { enDusuk, enYuksek } = fiyatSinirlari.value
  const genislik = enYuksek - enDusuk
  return {
    '--aralik-baslangic': genislik ? ((taslakAlt.value - enDusuk) / genislik) * 100 + '%' : '0%',
    '--aralik-bitis': genislik ? ((taslakUst.value - enDusuk) / genislik) * 100 + '%' : '100%',
  }
})

function filtrele(filtre: UrunFiltresi) {
  return props.urunler.filter((urun) => {
    const fiyatFiltresiAktif = filtre.enDusuk !== null || filtre.enYuksek !== null
    const fiyatUygun = !fiyatFiltresiAktif || (
      urun.fiyat !== null &&
      (filtre.enDusuk === null || urun.fiyat >= filtre.enDusuk) &&
      (filtre.enYuksek === null || urun.fiyat <= filtre.enYuksek)
    )
    const kategoriUygun = !filtre.kategoriler.length ||
      [...urunKategorileri(urun)].some((ad) => filtre.kategoriler.includes(ad))
    return fiyatUygun && kategoriUygun
  })
}

const adayAdedi = computed(() => filtrele(taslak.value).length)
const sonuclar = computed(() => {
  const liste = filtrele(uygulanan.value)
  if (uygulanan.value.siralama) {
    const yon = uygulanan.value.siralama === 'artan' ? 1 : -1
    return liste.sort((a, b) => {
      if (a.fiyat === null) return b.fiyat === null ? 0 : 1
      if (b.fiyat === null) return -1
      return (a.fiyat - b.fiyat) * yon
    })
  }
  return liste
})

watch(sonuclar, (urunler) => emit('filtre-degisti', urunler), { immediate: true })

function altFiyatiDegistir(event: Event) {
  const input = event.target as HTMLInputElement
  const deger = Math.min(Number(input.value), taslakUst.value)
  taslak.value.enDusuk = deger === fiyatSinirlari.value.enDusuk ? null : deger
  input.value = String(deger)
}

function ustFiyatiDegistir(event: Event) {
  const input = event.target as HTMLInputElement
  const deger = Math.max(Number(input.value), taslakAlt.value)
  taslak.value.enYuksek = deger === fiyatSinirlari.value.enYuksek ? null : deger
  input.value = String(deger)
}

function paneliDegistir(panel: string, event: Event) {
  if (acikFiltre.value === panel) {
    acikFiltre.value = ''
    return
  }

  acanDugme = event.currentTarget as HTMLElement
  panelBaslangici.value = acanDugme.offsetLeft
  taslak.value = { ...uygulanan.value, kategoriler: [...uygulanan.value.kategoriler] }
  acikFiltre.value = panel
}

function paneliKapat() {
  if (!acikFiltre.value) return
  acikFiltre.value = ''
  acanDugme?.focus()
}

function disariTiklandi(event: PointerEvent) {
  if (acikFiltre.value && !filtreAlani.value?.contains(event.target as Node)) {
    acikFiltre.value = ''
  }
}

function uygula() {
  uygulanan.value = {
    ...taslak.value,
    kategoriler: [...taslak.value.kategoriler],
  }
  paneliKapat()
  emit('filtre-uygulandi')
}

function filtreleriTemizle() {
  taslak.value = bosFiltre()
  uygula()
}

watch(mobil, paneliKapat)

onMounted(() => document.addEventListener('pointerdown', disariTiklandi))
onBeforeUnmount(() => document.removeEventListener('pointerdown', disariTiklandi))
</script>

<template>
  <div
    ref="filtreAlani"
    class="koleksiyon-filtre-alani"
    :class="{ 'koleksiyon-filtre-alani--sayfa': !banner }"
    :style="{ '--panel-baslangici': panelBaslangici + 'px' }"
    @keydown.esc.prevent="paneliKapat"
  >
    <div class="yr-filter-bar__row">
      <UrunFiltreDugmeleri
        :acik-filtre="acikFiltre"
        :panel-id="panelId"
        :fiyat-secili="fiyatDegisti"
        :kategori-secili="kategoriAdedi > 0"
        :kategori-adedi="kategoriAdedi"
        :banner="banner"
        @sec="paneliDegistir"
      />
    </div>

    <component v-if="!mobil || acikFiltre" :is="mobil ? PanelPenceresi : 'div'"
      v-bind="mobil ? { baslik: 'Filtreler', cekmece: true, kapatmaEtiketi: 'Filtreleri kapat' } : {}"
      @kapat="paneliKapat">
      <form v-show="acikFiltre" :id="panelId" class="koleksiyon-filtre-paneli" :class="{ 'koleksiyon-filtre-paneli--cekmece': mobil }" @submit.prevent="uygula">
        <div class="koleksiyon-panel-icerik">
          <fieldset v-if="acikFiltre === 'tumu' || acikFiltre === 'fiyat'">
            <legend>Fiyat</legend>
            <div class="koleksiyon-aralik" :style="aralikBoyasi">
              <input
                type="range"
                aria-label="En düşük fiyat"
                :min="fiyatSinirlari.enDusuk"
                :max="fiyatSinirlari.enYuksek"
                :value="taslakAlt"
                :class="{ 'koleksiyon-aralik-ustte': taslakAlt === fiyatSinirlari.enYuksek }"
                :disabled="fiyatSinirlari.enDusuk === fiyatSinirlari.enYuksek"
                @input="altFiyatiDegistir"
              />
              <input
                type="range"
                aria-label="En yüksek fiyat"
                :min="fiyatSinirlari.enDusuk"
                :max="fiyatSinirlari.enYuksek"
                :value="taslakUst"
                :disabled="fiyatSinirlari.enDusuk === fiyatSinirlari.enYuksek"
                @input="ustFiyatiDegistir"
              />
            </div>
            <div class="koleksiyon-fiyat-degerleri">
              <span>{{ fiyatBicimi.format(taslakAlt) }} TL</span>
              <span>{{ fiyatBicimi.format(taslakUst) }} TL</span>
            </div>
          </fieldset>

          <fieldset v-if="acikFiltre === 'tumu' || acikFiltre === 'kategori'">
            <legend>Kategori</legend>
            <div class="koleksiyon-kategori-listesi">
              <label v-for="[ad, adet] in kategoriler" :key="ad">
                <input v-model="taslak.kategoriler" type="checkbox" :value="ad" />
                {{ ad }} ({{ adet }})
              </label>
            </div>
          </fieldset>

          <label v-if="acikFiltre === 'tumu'" class="koleksiyon-siralama">
            Sıralama
            <SecimKutusu v-model="taslak.siralama">
              <option value="">Önerilen sıralama</option>
              <option value="artan">Fiyata göre artan</option>
              <option value="azalan">Fiyata göre azalan</option>
            </SecimKutusu>
          </label>
        </div>

        <div class="koleksiyon-panel-alt">
          <button v-if="acikFiltre === 'tumu'" type="button" class="koleksiyon-temizle" @click="filtreleriTemizle">
            Filtreleri temizle
          </button>
          <button
            type="submit"
            class="koleksiyon-uygula"
            :class="{ 'koleksiyon-uygula--etkin': taslakEtkin }"
          >
            {{ adayAdedi }} ürünü göster
          </button>
        </div>
      </form>
    </component>

    <p v-if="!sonucSayisiniGizle" class="koleksiyon-sonuc yr-filter-bar__count" role="status">
      <span class="yr-brand-banner__results">{{ sonuclar.length }} ürün bulundu</span>
    </p>
  </div>
</template>

<style scoped>
.koleksiyon-filtre-alani {
  position: relative;
  width: fit-content;
  max-width: 100%;
  padding-top: 14px;
  --urun-filtre-yesil: #014e2e;
  font-family: Montserrat, sans-serif;
}

.koleksiyon-filtre-alani--sayfa {
  width: 100%;
  padding-top: 0;
}

.yr-filter-bar__row {
  display: flex;
  align-items: center;
  min-width: 0;
}

.koleksiyon-filtre-alani--sayfa .yr-filter-bar__row {
  margin: 0;
  padding: 20px 0 0;
}

.koleksiyon-sonuc {
  margin: 14px 0 0;
  font-size: 13px;
}

.koleksiyon-filtre-alani--sayfa .koleksiyon-sonuc {
  margin: 0;
}

.koleksiyon-filtre-alani--sayfa .yr-brand-banner__results {
  display: block;
  margin: 0;
  padding: 20px 0 0;
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 13px;
  font-weight: 400;
}

.koleksiyon-filtre-paneli {
  position: absolute;
  z-index: 8;
  inset-block-start: 58px;
  inset-inline-start: 0;
  width: min(432px, calc(100vw - 2 * clamp(20px, 6vw, 116px)));
  box-sizing: border-box;
  border: 1px solid #d7e0d9;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 12px 30px #1d342429;
  font-size: 14px;
}

.koleksiyon-panel-icerik {
  display: grid;
  gap: 18px;
  max-height: min(350px, 55vh);
  overflow-y: auto;
  padding: 22px 16px 16px;
}

.koleksiyon-panel-icerik fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.koleksiyon-panel-icerik legend {
  margin-bottom: 8px;
  padding: 0;
  color: var(--urun-filtre-yesil);
  font-weight: 700;
}

.koleksiyon-aralik {
  position: relative;
  height: 30px;
  margin: 0 6px;
}

.koleksiyon-aralik::before {
  position: absolute;
  inset: calc(50% - 2px) 6px auto;
  height: 4px;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    #dfeae1 0 var(--aralik-baslangic),
    var(--urun-filtre-yesil) var(--aralik-baslangic) var(--aralik-bitis),
    #dfeae1 var(--aralik-bitis) 100%
  );
  content: '';
}

.koleksiyon-aralik input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  appearance: none;
  background: transparent;
  pointer-events: none;
}

.koleksiyon-aralik input::-webkit-slider-thumb {
  width: 12px;
  height: 12px;
  appearance: none;
  border: 0;
  border-radius: 50%;
  background: var(--urun-filtre-yesil);
  cursor: ew-resize;
  pointer-events: auto;
}

.koleksiyon-aralik input::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 0;
  border-radius: 50%;
  background: var(--urun-filtre-yesil);
  cursor: ew-resize;
  pointer-events: auto;
}

.koleksiyon-aralik input:focus,
.koleksiyon-aralik input:hover {
  z-index: 1;
}

.koleksiyon-aralik .koleksiyon-aralik-ustte {
  z-index: 2;
}

.koleksiyon-fiyat-degerleri {
  display: flex;
  justify-content: space-between;
  font-variant-numeric: tabular-nums;
}

.koleksiyon-kategori-listesi {
  display: grid;
  gap: 7px;
  max-height: 250px;
  overflow-y: auto;
  font-size: 13px;
}

.koleksiyon-kategori-listesi label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 26px;
  color: #24201c;
  cursor: pointer;
}

.koleksiyon-kategori-listesi input {
  display: grid;
  flex: none;
  place-items: center;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  margin: 0;
  appearance: none;
  border: 1px solid #717771;
  border-radius: 2px;
  background: #fff;
  cursor: inherit;
}

.koleksiyon-kategori-listesi input:checked {
  border-color: var(--urun-filtre-yesil);
  background: var(--urun-filtre-yesil);
}

.koleksiyon-kategori-listesi input:checked::after {
  width: 8px;
  height: 4px;
  border-bottom: 1px solid white;
  border-left: 1px solid white;
  transform: translateY(-1px) rotate(-45deg);
  content: '';
}

.koleksiyon-siralama {
  display: grid;
  gap: 6px;
  color: var(--urun-filtre-yesil);
  font-weight: 700;
}

.koleksiyon-siralama select {
  width: 100%;
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid #b8cfc0;
  border-radius: 6px;
  background: #fff;
  color: #24201c;
  font: inherit;
  font-weight: 400;
}

.koleksiyon-panel-alt {
  display: grid;
  gap: 8px;
  padding: 12px 16px 16px;
}

.koleksiyon-panel-alt button {
  font: inherit;
  cursor: pointer;
}

.koleksiyon-temizle {
  justify-self: start;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--urun-filtre-yesil);
  text-decoration: underline;
}

.koleksiyon-panel-alt .koleksiyon-uygula {
  width: 100%;
  min-height: 55px;
  padding: 8px 12px;
  border: 0;
  border-radius: 0;
  background: #5a7b6e;
  color: #fff;
  font-weight: 500;
  text-transform: uppercase;
}

.koleksiyon-panel-alt .koleksiyon-uygula--etkin {
  background: var(--urun-filtre-yesil);
}

.koleksiyon-panel-alt .koleksiyon-uygula--etkin:hover {
  background: #063d28;
}

.koleksiyon-filtre-alani :focus-visible {
  outline: 2px solid var(--urun-filtre-yesil);
  outline-offset: 3px;
}

@media (forced-colors: active) {
  .koleksiyon-kategori-listesi input {
    display: revert;
    appearance: auto;
  }

  .koleksiyon-kategori-listesi input:checked::after {
    content: none;
  }
}

@media (min-width: 900px) {
  .koleksiyon-filtre-paneli {
    inset-inline-start: var(--panel-baslangici);
  }
}

@media (max-width: 680px) {
  .koleksiyon-filtre-paneli {
    inset-block-start: auto;
    margin-top: 6px;
  }
}
.koleksiyon-filtre-paneli--cekmece {
  position: static;
  width: 100%;
  margin: 0;
  border: 0;
  box-shadow: none;
}
</style>
