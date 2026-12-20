<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import UrunFiltreDugmeleri from '~/components/molecules/UrunFiltreDugmeleri.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import { urunDetayYolu } from '~/utils/katalog-yollari'
import type { KatalogUrunu } from '~/types/katalog'

useSeoMeta({
  title: 'Hediye Önerileri',
  description: 'Yılbaşı için bakım ve koku hediye setlerine göz atın.',
  ogTitle: 'Hediye Önerileri',
  ogDescription: 'Yılbaşı için seçilen bakım ve koku hediye setleri.',
})

const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { data, status, refresh } = await useFetch<KatalogUrunu[]>('/api/hediye-setleri', {
  default: () => [],
  lazy: true,
})
const urunler = computed(() => data.value ?? [])
const anaSayfaAdresi = import.meta.env.BASE_URL
const sayfaAlani = shallowRef<HTMLElement | null>(null)
const ustMenuYuksekligi = ref(0)
const acikFiltre = ref('')
const mobil = useEkranEslesmesi('(max-width: 760px)')
watch(mobil, () => { acikFiltre.value = '' })
const kategori = ref('')
const fiyatAraligi = ref('')
const siralama = ref('liste')

let sabitUstMenu: HTMLElement | undefined
let ustMenuGozlemcisi: ResizeObserver | undefined

onMounted(() => {
  const sayfa = sayfaAlani.value
  const uygulama = sayfa?.closest('#app')
  if (!sayfa || !uygulama) return

  const adaylar = uygulama.querySelectorAll<HTMLElement>(
    '[data-site-header], #site-header, .site-header, .main-header, .ust-bolum, header, [role="banner"]',
  )
  const ustMenu = [...adaylar].find((aday) =>
    !aday.contains(sayfa) &&
    !sayfa.contains(aday) &&
    (aday.compareDocumentPosition(sayfa) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
  )
  if (!ustMenu) return

  sabitUstMenu = ustMenu
  while (sabitUstMenu.parentElement && !sabitUstMenu.parentElement.contains(sayfa)) {
    sabitUstMenu = sabitUstMenu.parentElement
  }

  sabitUstMenu.classList.add('hediye-sabit-ust-menu')
  const yuksekligiGuncelle = () => {
    ustMenuYuksekligi.value = sabitUstMenu?.getBoundingClientRect().height ?? 0
  }
  yuksekligiGuncelle()

  if (typeof ResizeObserver === 'function') {
    ustMenuGozlemcisi = new ResizeObserver(yuksekligiGuncelle)
    ustMenuGozlemcisi.observe(sabitUstMenu)
  }
})

onBeforeUnmount(() => {
  ustMenuGozlemcisi?.disconnect()
  sabitUstMenu?.classList.remove('hediye-sabit-ust-menu')
})

const koleksiyonAciklamasi = `Yılbaşı Özel Koleksiyon hediye setleri; küre ve ev şeklindeki metal kutularıyla
romantik, koleksiyonluk bir görünüm sunuyor. Koku ailesinin tüm ürün çeşitlerini bir araya getiren
bu özel setler, sevdiklerine tam bir yılbaşı hikâyesi armağan etmek isteyenler için ideal. Hem bakım
hem koku deneyimini tek kutuda sunarak şık ve anlamlı bir hediye alternatifi yaratıyor. Yeni yıl
ruhunu taşıyan bu tatlı kutular, hediye edilen herkesi mutlu edecek. Sevdiğine sıcak bir kış hikâyesi
armağan etmek isteyenler için ideal. Tek kutuda tamamlanmış, tatlı bir yılbaşı hediyesi.`

const kesifBaglantilari = [
  { ad: 'YILBAŞI ÖZEL KOLEKSİYONU', yol: '/yilbasi-ozel-koleksiyonu' },
  { ad: 'ÜRÜN TİPİNE GÖRE', yol: 'https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/urun-tipine-gore/c/62000' },
  { ad: 'KOKU AİLESİNE GÖRE', yol: 'https://www.yvesrocher.com.tr/yilbasi-ozel-koleksiyonu/koku-ailesine-gore/c/61000' },
]

const kategoriler = computed(() => [...new Set(urunler.value.flatMap(urun => urun.kategori ? [urun.kategori] : []))])

const fiyatSecenekleri = [
  { id: '0-1000', ad: '1.000 TL altı', min: 0, max: 1000 },
  { id: '1000-3000', ad: '1.000–2.999,99 TL', min: 1000, max: 3000 },
  { id: '3000-ustu', ad: '3.000 TL ve üzeri', min: 3000, max: Infinity },
]

const gorunenUrunler = computed(() => {
  const aralik = fiyatSecenekleri.find((secenek) => secenek.id === fiyatAraligi.value)
  const sonuc = urunler.value.filter((urun) => {
    const kategoriUyuyor = !kategori.value || urun.kategori === kategori.value
    const fiyatUyuyor = !aralik || (urun.fiyat >= aralik.min && urun.fiyat < aralik.max)
    return kategoriUyuyor && fiyatUyuyor
  })

  if (siralama.value === 'artan') return sonuc.sort((a, b) => a.fiyat - b.fiyat)
  if (siralama.value === 'azalan') return sonuc.sort((a, b) => b.fiyat - a.fiyat)
  return sonuc
})

function filtreleriTemizle() {
  kategori.value = ''
  fiyatAraligi.value = ''
  siralama.value = 'liste'
}

function filtrePaneliniDegistir(panel: string) {
  acikFiltre.value = acikFiltre.value === panel ? '' : panel
}
</script>

<template>
  <section
    ref="sayfaAlani"
    class="hediye-sayfasi"
    :style="{ '--hediye-ust-menu-yuksekligi': ustMenuYuksekligi + 'px' }"
    aria-labelledby="hediye-baslik"
    lang="tr"
  >
    <div class="hediye-ust">
      <div class="hediye-icerik hediye-liste-icerik">
        <nav class="hediye-yolu" aria-label="Sayfa yolu">
          <ol>
            <li><a :href="anaSayfaAdresi">Anasayfa</a></li>
            <li><span aria-hidden="true">/</span> YILBAŞI ÖZEL KOLEKSİYONU</li>
            <li aria-current="page"><span aria-hidden="true">/</span> YILBAŞI HEDİYE SETLERİ</li>
          </ol>
        </nav>

        <header class="hediye-basligi">
          <h1 id="hediye-baslik">YILBAŞI HEDİYE SETLERİ</h1>
          <p>{{ koleksiyonAciklamasi }}</p>
        </header>
      </div>
    </div>

    <div class="hediye-filtre-alani">
      <div class="hediye-icerik hediye-liste-icerik filtreler">
        <UrunFiltreDugmeleri
          :acik-filtre="acikFiltre"
          panel-id="hediye-filtre-paneli"
          :fiyat-secili="Boolean(fiyatAraligi)"
          :kategori-secili="Boolean(kategori)"
          @sec="filtrePaneliniDegistir"
        />

        <component v-if="!mobil || acikFiltre" :is="mobil ? PanelPenceresi : 'div'"
          v-bind="mobil ? { baslik: 'Hediye filtreleri', cekmece: true, kapatmaEtiketi: 'Filtreleri kapat' } : {}"
          @kapat="acikFiltre = ''">
          <div v-show="acikFiltre" id="hediye-filtre-paneli" class="filtre-paneli" :class="{ 'filtre-paneli--cekmece': mobil }">
            <label v-show="acikFiltre === 'tumu' || acikFiltre === 'fiyat'">
              Fiyat
              <select v-model="fiyatAraligi">
                <option value="">Tüm fiyatlar</option>
                <option v-for="secenek in fiyatSecenekleri" :key="secenek.id" :value="secenek.id">
                  {{ secenek.ad }}
                </option>
              </select>
            </label>
            <label v-show="acikFiltre === 'tumu' || acikFiltre === 'kategori'">
              Kategori
              <select v-model="kategori">
                <option value="">Tüm kategoriler</option>
                <option v-for="secenek in kategoriler" :key="secenek" :value="secenek">
                  {{ secenek }}
                </option>
              </select>
            </label>
            <label v-show="acikFiltre === 'tumu'">
              Sıralama
              <select v-model="siralama">
                <option value="liste">Varsayılan sıra</option>
                <option value="artan">En düşük fiyat</option>
                <option value="azalan">En yüksek fiyat</option>
              </select>
            </label>
            <button type="button" class="temizle" @click="filtreleriTemizle">
              Filtreleri temizle
            </button>
            <Dugme v-if="mobil" gorunum="birincil" @click="acikFiltre = ''">Sonuçları gör</Dugme>
          </div>
        </component>
      </div>
    </div>

    <p v-if="status === 'pending' || status === 'idle'" class="hediye-icerik sonuc-adedi" role="status">
      Hediye setleri yükleniyor…
    </p>
    <div v-else-if="status === 'error'" class="hediye-icerik sonuc-adedi" role="alert">
      <p>Hediye setleri şu anda yüklenemiyor.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <p v-else class="hediye-icerik hediye-liste-icerik sonuc-adedi" role="status">
      {{ gorunenUrunler.length ? gorunenUrunler.length + ' ürün bulundu' : 'Seçtiğiniz filtrelere uygun ürün bulunamadı.' }}
    </p>

    <div v-if="status === 'success' && gorunenUrunler.length" class="hediye-icerik urunler">
      <UrunKarti
        v-for="urun in gorunenUrunler"
        :key="urun.id"
        :urun="urun"
        :detay-adresi="urunDetayYolu(urun.id)"
        :hizli-inceleme="false"
        :favori-goster="false"
        @favori-degistir="favoriler.favoriyiDegistir"
        @sepete-ekle="sepetStore.sepeteEkle"
      />
    </div>

    <KesifVeAvantajlar class="hediye-kesif" :baglantilar="kesifBaglantilari">
      <section class="hediye-icerik hediye-bilgi" aria-labelledby="hediye-bilgi-basligi">
        <h2 id="hediye-bilgi-basligi">YILBAŞI HEDİYE SETLERİ</h2>
        <p>{{ koleksiyonAciklamasi }}</p>
      </section>
    </KesifVeAvantajlar>
  </section>
</template>

<style scoped>
.hediye-sayfasi {
  --hediye-yesil: #014e2e;
  --hediye-liste-genisligi: 1360px;
  background: #fff;
  color: #1a2a23;
  font-family: Montserrat, sans-serif;
}

.hediye-icerik {
  max-width: 1260px;
  margin-inline: auto;
  padding-inline: 20px;
}

.hediye-ust {
  padding: 24px 0 0;
  background: #fff;
}

.hediye-liste-icerik,
.urunler {
  box-sizing: border-box;
  max-width: var(--hediye-liste-genisligi);
}

.hediye-liste-icerik {
  padding-inline: 44px;
}

:global(#app .hediye-sabit-ust-menu) {
  position: sticky;
  top: 0;
  z-index: 30;
  border-bottom: 2px solid #014e2e;
  background-color: #fff;
}

.hediye-filtre-alani {
  position: sticky;
  top: var(--hediye-ust-menu-yuksekligi, 0px);
  z-index: 20;
  background-color: #fff;
}

.hediye-yolu ol {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: #808080;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
}

.hediye-yolu li {
  display: flex;
  gap: 8px;
}

.hediye-yolu a {
  color: inherit;
  text-decoration: none;
}

.hediye-yolu a:hover {
  text-decoration: underline;
}

.hediye-basligi {
  max-width: 680px;
}

.hediye-basligi h1,
.hediye-basligi p {
  font-family: inherit;
}

.hediye-sayfasi :deep(.filtre-dugmesi:is(:hover, [aria-expanded='true'], .filtre-dugmesi--secili)) {
  background: #dfede0;
  box-shadow: none;
}

.hediye-basligi h1 {
  margin: 0 0 4px;
  padding-top: 34px;
  color: var(--hediye-yesil);
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
}

.hediye-basligi p {
  margin: 0 0 16px;
  color: #000;
  font-size: 14px;
  font-weight: 500;
  line-height: 16px;
}

.filtreler {
  padding-block: 16px;
}

.filtre-paneli {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
  max-width: 720px;
  max-height: 45vh;
  margin-top: 12px;
  padding: 16px;
  border: 1px solid #d6e3d9;
  border-radius: 6px;
  overflow-y: auto;
  background: #f6faf6;
}

.filtre-paneli--cekmece { display: grid; max-height: none; margin: 0; padding: 0; border: 0; background: #fff; }

.filtre-paneli label {
  display: grid;
  flex: 1 1 150px;
  gap: 6px;
  color: var(--hediye-yesil);
  font-size: 13px;
  font-weight: 600;
}

.filtre-paneli select,
.temizle {
  min-width: 0;
  min-height: 36px;
  padding: 8px 10px;
  border: 1px solid #b9cdc0;
  border-radius: 6px;
  background: #fff;
  color: inherit;
  font: inherit;
  font-size: 13px;
  font-weight: 400;
}

.temizle {
  border-radius: 999px;
  color: var(--hediye-yesil);
  cursor: pointer;
}

.sonuc-adedi {
  margin-block: 0;
  padding-block: 4px 24px;
  color: #000;
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
  text-align: left;
}

.urunler {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  row-gap: 48px;
  padding-block: 48px 44px;
}

.urunler > .urun-karti {
  height: 100%;
  padding-inline: 24px;
}

.urunler :deep(.urun-karti-icerigi) {
  flex: 1;
  padding: 10px 0 0;
}

.urunler :deep(.urun-metni-baglantisi) {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.urunler :deep(.urun-metni) { flex: 1; }

.urunler :deep(.urun-alt) {
  margin-block-start: 0;
  padding-block-start: 104px;
}

.hediye-kesif { --kesif-genisligi: min(var(--hediye-liste-genisligi), calc(100% - 32px)); }
.hediye-kesif :deep(.magaza-kesif) { padding-inline: 0; }
.hediye-kesif :deep(.hediye-bilgi) { box-sizing: border-box; width: min(var(--hediye-liste-genisligi), calc(100% - 32px)); max-width: var(--hediye-liste-genisligi); margin-inline: auto; padding-inline: 0; }
.hediye-kesif :deep(.hediye-bilgi p) { max-width: none; margin: 0; text-align: left; }

.hediye-sayfasi :deep(.urun-set-fiyati) {
  padding-block: 2px;
  padding-inline: 0;
  text-align: left;
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  justify-items: start;
  margin-inline: 0;
  padding-inline: 0;
  text-align: left;
}

.hediye-bilgi {
  padding-block: 32px 44px;
}

.hediye-bilgi h2 {
  margin: 0 0 20px;
  color: var(--hediye-yesil);
  font-family: inherit;
  font-size: 26px;
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
}

.hediye-bilgi p {
  max-width: 920px;
  margin: 0 auto;
  color: #000;
  font-size: 14px;
  line-height: 1.5;
}

@media (max-width: 1023px) {
  .urunler {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 727px) {
  .urunler :deep(.urun-alt) { padding-block-start: 32px; }

  .urunler {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .hediye-liste-icerik {
    padding-inline: 20px;
  }

  .urunler {
    grid-template-columns: minmax(0, 1fr);
  }

  .urunler > .urun-karti {
    padding-inline: 0;
  }
}

.hediye-sayfasi :focus-visible {
  outline: 2px solid #196547;
  outline-offset: 2px;
}
</style>
