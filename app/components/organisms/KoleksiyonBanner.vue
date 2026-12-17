<script setup>
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import UrunFiltreDugmeleri from '../atoms/UrunFiltreDugmeleri.vue'

const props = defineProps({
  urunler: { type: Array, required: true },
})
const emit = defineEmits(['filtre-degisti'])

const panelId = useId()
const baslikId = useId()
const filtreAlani = ref(null)
const acikFiltre = ref('')
const panelBaslangici = ref(0)
let acanDugme
const banner ='/images/yilbasi-koleksiyonu-banner.webp'
const fiyatBicimi = new Intl.NumberFormat('tr-TR')
const kategoriBasliklari = [
  'YILBAŞI HEDİYE SETLERİ',
  'Happy Friday İndirimleri',
  'Happy Friday Vücut Bakımı İndirimleri',
  'VÜCUT & BANYO',
  'Vücut Bakım Setleri',
  'PARFÜM',
  'Makyaj Setleri',
  'MAKYAJ',
  'Happy Friday Parfüm İndirimleri',
  'Cilt Bakım Setleri',
  'Eau de Parfum - EDP',
  'Kadın Parfüm Setleri',
  'PARFÜM SERİSİNE GÖRE',
  'Comme une Evidence',
  'KOKU AİLESİNE GÖRE',
  'Çiçeksi Kokular',
  'ERKEK PARFÜM',
  'Eau de Toilette - EDT',
  'Erkek Parfüm Seti',
  'ERKEK',
  'Erkek Parfümler',
  'Erkek Vücut Bakımı',
  'Vücut Peelingleri ve Yağları',
  'Konsantre Duş Jelleri',
  'Monoi',
  'Happy Friday Makyaj İndirimleri',
]

function bosFiltre() {
  return { enDusuk: null, enYuksek: null, kategoriler: [], siralama: '' }
}

const uygulanan = ref(bosFiltre())
const taslak = ref(bosFiltre())

function urunKategorileri(urun) {
  return new Set(urun.kategoriler ?? (urun.kategori ? [urun.kategori] : []))
}

const kategoriler = computed(() => {
  const adetler = new Map()
  for (const urun of props.urunler) {
    for (const ad of urunKategorileri(urun)) {
      adetler.set(ad, (adetler.get(ad) ?? 0) + 1)
    }
  }
  const basliklar = new Set([...kategoriBasliklari, ...adetler.keys()])
  return [...basliklar].map((ad) => [ad, adetler.get(ad) ?? 0])
})

const fiyatSinirlari = computed(() => {
  const fiyatlar = props.urunler.map((urun) => urun.fiyat).filter(Number.isFinite)
  if (!fiyatlar.length) return { enDusuk: 0, enYuksek: 0 }
  return {
    enDusuk: Math.floor(Math.min(...fiyatlar)),
    enYuksek: Math.ceil(Math.max(...fiyatlar)),
  }
})

const taslakAlt = computed(() => taslak.value.enDusuk ?? fiyatSinirlari.value.enDusuk)
const taslakUst = computed(() => taslak.value.enYuksek ?? fiyatSinirlari.value.enYuksek)
const fiyatDegisti = computed(() =>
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

function filtrele(filtre) {
  return props.urunler.filter((urun) => {
    const fiyatUygun = (filtre.enDusuk === null || urun.fiyat >= filtre.enDusuk) &&
      (filtre.enYuksek === null || urun.fiyat <= filtre.enYuksek)
    const kategoriUygun = !filtre.kategoriler.length ||
      [...urunKategorileri(urun)].some((ad) => filtre.kategoriler.includes(ad))
    return fiyatUygun && kategoriUygun
  })
}

const adayAdedi = computed(() => filtrele(taslak.value).length)
const sonuclar = computed(() => {
  const liste = filtrele(uygulanan.value)
  if (uygulanan.value.siralama === 'artan') return liste.sort((a, b) => a.fiyat - b.fiyat)
  if (uygulanan.value.siralama === 'azalan') return liste.sort((a, b) => b.fiyat - a.fiyat)
  return liste
})
watch(sonuclar, (urunler) => emit('filtre-degisti', urunler), { immediate: true })

function altFiyatiDegistir(event) {
  const deger = Math.min(Number(event.target.value), taslakUst.value)
  taslak.value.enDusuk = deger === fiyatSinirlari.value.enDusuk ? null : deger
  event.target.value = deger
}

function ustFiyatiDegistir(event) {
  const deger = Math.max(Number(event.target.value), taslakAlt.value)
  taslak.value.enYuksek = deger === fiyatSinirlari.value.enYuksek ? null : deger
  event.target.value = deger
}

function paneliDegistir(panel, event) {
  if (acikFiltre.value === panel) {
    acikFiltre.value = ''
    return
  }

  acanDugme = event.currentTarget
  panelBaslangici.value = acanDugme.offsetLeft
  taslak.value = { ...uygulanan.value, kategoriler: [...uygulanan.value.kategoriler] }
  acikFiltre.value = panel
}

function paneliKapat() {
  if (!acikFiltre.value) return
  acikFiltre.value = ''
  acanDugme?.focus()
}

function disariTiklandi(event) {
  if (acikFiltre.value && !filtreAlani.value?.contains(event.target)) acikFiltre.value = ''
}

function uygula() {
  uygulanan.value = taslak.value
  paneliKapat()
}

onMounted(() => document.addEventListener('pointerdown', disariTiklandi))
onBeforeUnmount(() => document.removeEventListener('pointerdown', disariTiklandi))
</script>

<template>
  <section class="koleksiyon-banner" :aria-labelledby="baslikId">
    <div class="koleksiyon-icerik">
      <header class="koleksiyon-yazi">
        <nav class="koleksiyon-yolu" aria-label="Sayfa yolu">
          <ol>
            <li><a href="/">Anasayfa</a></li>
            <li aria-current="page">
              <span aria-hidden="true">/</span>
              YILBAŞI ÖZEL KOLEKSİYONU
            </li>
          </ol>
        </nav>
        <h1 :id="baslikId">Yılbaşı Özel Koleksiyonu</h1>
        <p>
          Yılbaşı koleksiyonumuzun birbirinden özel kokularını keşfedin.<br />
          <strong>Ballı Armut:</strong> Armutun tatlı kokusunu bal ve vanilyanın sıcak notalarıyla buluşturan, kakule dokunuşuyla zenginleşen bir koku.<br />
          <strong>Yaban Mersini Ormanı:</strong> Yaban mersini, ahududu ve böğürtlenin canlı kokusunu sandal ağacı ve vanilyayla tamamlayan, meyvemsi ve odunsu bir koku.<br />
          <strong>Shea &amp; Kestane:</strong> Shea, kestane ve pamuk çiçeği notalarını bir araya getiren, yumuşak ve rahatlatıcı bir koku.
        </p>
        <p>
          Tüm yılbaşı koleksiyonunda 2 adet ve üzeri %30 indirim! İndirim, belirtilen kategoriden 2 adet ve üzeri ürün alımlarında sepet sayfasında uygulanmaktadır.<br />
          Bu kampanya 3 - 31 Aralık tarihleri arasında mağazalarımız, web sitemiz ve mobil uygulamamızda geçerlidir. Bu kampanya stoklarla sınırlıdır.
        </p>
      </header>

      <div
        ref="filtreAlani"
        class="koleksiyon-filtre-alani"
        :style="{ '--panel-baslangici': panelBaslangici + 'px' }"
        @keydown.esc.prevent="paneliKapat"
      >
        <UrunFiltreDugmeleri
          :acik-filtre="acikFiltre"
          :panel-id="panelId"
          :fiyat-secili="fiyatDegisti"
          :kategori-secili="kategoriAdedi > 0"
          :kategori-adedi="kategoriAdedi"
          banner
          @sec="paneliDegistir"
        />

        <form v-show="acikFiltre" :id="panelId" class="koleksiyon-filtre-paneli" @submit.prevent="uygula">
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
              <select v-model="taslak.siralama">
                <option value="">Önerilen sıralama</option>
                <option value="artan">Fiyata göre artan</option>
                <option value="azalan">Fiyata göre azalan</option>
              </select>
            </label>
          </div>

          <div class="koleksiyon-panel-alt">
            <button v-if="acikFiltre === 'tumu'" type="button" class="koleksiyon-temizle" @click="taslak = bosFiltre()">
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
        <p class="koleksiyon-sonuc" role="status">{{ sonuclar.length }} ürün bulundu</p>
      </div>
    </div>
    <img class="koleksiyon-banner-gorseli" :src="banner" alt="" aria-hidden="true" />
  </section>
</template>

<style scoped>
.koleksiyon-banner {
  position: relative;
  isolation: isolate;
  --urun-filtre-yesil: #014e2e;
  background-color: #edc8b5;
  color: #24201c;
  font-family: Montserrat, sans-serif;
}

.koleksiyon-banner::before {
  position: absolute;
  z-index: 1;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 234, 221, 0.28), transparent 52%);
  content: '';
  pointer-events: none;
}

.koleksiyon-banner-gorseli {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 0;
  object-fit: cover;
  object-position: center;
}

.koleksiyon-icerik {
  position: relative;
  z-index: 2;
  width: min(100% - 2 * clamp(20px, 6vw, 116px), 1500px);
  margin-inline: auto;
  padding-block: 24px;
}

.koleksiyon-yazi {
  width: min(48%, 620px);
}

.koleksiyon-yolu ol {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
  color: #686868;
  font-size: 12px;
  line-height: 1.4;
  text-transform: none;
}

.koleksiyon-yolu li {
  display: flex;
  gap: 8px;
}

.koleksiyon-yolu a {
  color: inherit;
  text-decoration: none;
}

.koleksiyon-yolu a:hover {
  text-decoration: underline;
}

.koleksiyon-yazi h1 {
  margin: 0 0 10px;
  color: #014e2e;
  font-size: clamp(26px, 2.4vw, 34px);
  font-weight: 700;
  line-height: 1.14;
}

.koleksiyon-yazi p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.5;
}

.koleksiyon-yazi strong {
  font-weight: 700;
}

.koleksiyon-filtre-alani {
  position: relative;
  width: fit-content;
  max-width: 100%;
  padding-top: 14px;
}

.koleksiyon-sonuc {
  margin: 14px 0 0;
  font-size: 13px;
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

@media (forced-colors: active) {
  .koleksiyon-kategori-listesi input {
    display: revert;
    appearance: auto;
  }

  .koleksiyon-kategori-listesi input:checked::after {
    content: none;
  }
}

.koleksiyon-siralama {
  display: grid;
  gap: 6px;
  color: var(--urun-filtre-yesil);
  font-weight: 700;
}

.koleksiyon-siralama select {
  min-height: 40px;
  padding: 8px 12px;
  border: 1px solid #b8cfc0;
  border-radius: 6px;
  font: inherit;
  width: 100%;
  background: #fff;
  color: #24201c;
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

.koleksiyon-banner :focus-visible {
  outline: 2px solid var(--urun-filtre-yesil);
  outline-offset: 3px;
}

@media (min-width: 900px) {
  .koleksiyon-filtre-paneli {
    inset-inline-start: var(--panel-baslangici);
  }
}

@media (max-width: 1050px) {
  .koleksiyon-banner::before {
    background: linear-gradient(90deg, #edc8b5 4%, #edc8b5f7 43%, #edc8b500 64%);
  }

  .koleksiyon-banner-gorseli {
    object-position: 57% center;
  }

  .koleksiyon-yazi {
    width: 54%;
  }
}

@media (max-width: 680px) {
  .koleksiyon-banner {
    display: flex;
    flex-direction: column;
    overflow-x: clip;
  }

  .koleksiyon-banner::before {
    display: none;
  }

  .koleksiyon-icerik {
    order: 1;
    padding-block: 24px;
  }

  .koleksiyon-yazi {
    width: auto;
  }

  .koleksiyon-banner-gorseli {
    position: static;
    order: 2;
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }

  .koleksiyon-filtre-paneli {
    inset-block-start: auto;
    margin-top: 6px;
  }
}
</style>
