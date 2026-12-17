<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import KoleksiyonBanner from '~/components/organisms/KoleksiyonBanner.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import urunler from '~/data/yilbasi-koleksiyonu.json'

const emit = defineEmits(['sepete-ekle'])
const sayfaAlani = ref(null)
const gosterilenSayfa = ref(1)
const oneCikanListesi = ref(null)
const oneCikanSolaAcik = ref(false)
const oneCikanSagaAcik = ref(true)
const ozelPuanlar = {
  '18722': { puan: 1.5, yorumAdedi: 2 },
  '05523': { puan: 1, yorumAdedi: 1 },
  '20710': { puan: 5, yorumAdedi: 1 },
  '42678': { puan: 5, yorumAdedi: 1 },
  '35672': { puan: 5, yorumAdedi: 1 },
  '45979': { puan: 3, yorumAdedi: 2 },
  '31088': { puan: 4.1, yorumAdedi: 10 },
  '33344': { puan: 5, yorumAdedi: 18 },
}
const yuzdeOtuzUrunKodlari = new Set([
  '18722', '05523', '04456', '02577', '02538',
  '02765', '30855', '61592', '61652', '37508',
  '51614', '21816', '20710', '42678', '41728',
  '35672', '49727', '35114', '49080', '02155',
  '29131', '44436', '30692', '46576', '58559',
])
const ozelKampanyaMetinleri = new Map([
  ['30226', '2500TL ve üzeri alışverişlerde özel fiyat! veya 2 adet ve üzeri %30 indirim!'],
  ['45979', '2500TL ve üzeri alışverişlerde özel fiyat! veya 2 adet ve üzeri %30 indirim!'],
  ['01943', '2500TL ve üzeri alışverişlerde özel fiyat! veya 2 adet ve üzeri %30 indirim!'],
])
const yilbasiSerisiUrunKodlari = new Set([
  '18722', '05523', '04456', '61592', '61652',
  '37508', '51614', '21816', '20710', '42678',
  '41728', '35672', '49727', '35114', '49080',
  '02155', '30226', '45979', '01943', '29131',
  '44436', '30692', '46576', '58559', '00797',
  '31088', '33344', '9917231', '9917235', '9917233',
])
const gizliSeriUrunKodlari = new Set([
  '9917217', '9917234', '9917223', '9917224', '9917225',
  '9917221', '9917227', '9917229', '9917228', '9917230',
  '9917237', '9917239', '9917222', '9917220', '9917219',
  '9917236', '9917238', '9917218', '9999741', '9917232',
  '9917150',
])
const seriAdlari = new Map([
  ['02577', 'COMME UNE EVIDENCE'],
  ['02765', 'COMME UNE EVIDENCE'],
  ['9916915', 'COMME UNE EVIDENCE'],
  ['02538', 'PLEINES NATURES'],
  ['30855', 'PLEINES NATURES'],
  ['9916865', 'BOIS DE SAUGE'],
  ['9917125', 'COULEURS NATURE'],
  ['9999295', 'COULEURS NATURE'],
  ['9917031', 'BAIN DE NATURE'],
])
const ciltTipleri = new Map([
  ['21816', 'Tüm Cilt Tipleri'],
  ['20710', 'Tüm Cilt Tipleri'],
  ['42678', 'Tüm Cilt Tipleri'],
  ['41728', 'Tüm Cilt Tipleri'],
  ['35672', 'Tüm Cilt Tipleri'],
  ['49727', 'Tüm Cilt Tipleri'],
  ['30226', 'Tüm Cilt Tipleri'],
  ['45979', 'Tüm Cilt Tipleri'],
  ['29131', 'Tüm Cilt Tipleri'],
  ['44436', 'Tüm Cilt Tipleri'],
  ['30692', 'Tüm Cilt Tipleri'],
  ['46576', 'Tüm Cilt Tipleri'],
  ['35114', 'Tüm Cilt/Saç Tipleri'],
  ['49080', 'Tüm Cilt/Saç Tipleri'],
])
const koleksiyonUrunleri = urunler.map((urun) => {
  const seri = gizliSeriUrunKodlari.has(urun.id)
    ? null
    : seriAdlari.get(urun.id) ??
      (yilbasiSerisiUrunKodlari.has(urun.id)
        ? 'YILBAŞI ÖZEL KOLEKSİYONU'
        : urun.seri)
  const ozelKampanyaMetni = ozelKampanyaMetinleri.get(urun.id)
  const koleksiyonKampanyasi = ozelKampanyaMetni
    ? { metin: ozelKampanyaMetni, ozel: true }
    : yuzdeOtuzUrunKodlari.has(urun.id)
      ? {
          metin: '2 adet ve üzeri %30 indirim!',
          birimFiyat: Math.round(urun.fiyat * 0.7 * 100) / 100,
        }
      : null

  return {
    ...urun,
    seri: seri ?? null,
    ciltTipi: ciltTipleri.get(urun.id) ?? null,
    puan: ozelPuanlar[urun.id]?.puan ?? null,
    yorumAdedi: ozelPuanlar[urun.id]?.yorumAdedi ?? null,
    ...(koleksiyonKampanyasi ? { koleksiyonKampanyasi } : {}),
  }
})
const filtrelenmisUrunler = ref(koleksiyonUrunleri)
const gorunenUrunler = computed(() =>
  gosterilenSayfa.value === 1
    ? filtrelenmisUrunler.value.slice(0, 48)
    : filtrelenmisUrunler.value.slice(48, 96),
)
const gorunenUrunSayisi = computed(() =>
  gosterilenSayfa.value === 1
    ? Math.min(48, filtrelenmisUrunler.value.length)
    : filtrelenmisUrunler.value.length,
)
const sayfaSayisi = computed(() => Math.ceil(filtrelenmisUrunler.value.length / 48))
const oneCikanUrunKodlari = [
  '9917235', '9917224', '9917231', '9917236', '9917234',
  '9917223', '51614', '9917232', '18722', '9917218',
]
const oneCikanKampanyaliUrunKodlari = new Set(['18722', '04456'])
const urunHaritasi = new Map(koleksiyonUrunleri.map((urun) => [urun.id, urun]))
const oneCikanUrunler = oneCikanUrunKodlari
  .map((id) => ({
    urun: urunHaritasi.get(id),
    gorselAdresi: `https://www.yvesrocher.com.tr/image/product/${id}.jpg`,
    kampanyaMetni: oneCikanKampanyaliUrunKodlari.has(id) ? '' : 'Özel set fiyatı!',
  }))
  .filter((kart) => kart.urun)
const kesifBaglantilari = [
  { ad: 'VÜCUT & BANYO', yol: '/vucut-et-banyo/c/40000' },
  { ad: 'SAÇ', yol: '/sac/c/50000' },
  { ad: 'MAKYAJ', yol: '/makyaj/c/20000' },
  { ad: 'CİLT BAKIMI', yol: '/cilt-bakimi/c/10000' },
  { ad: 'SİZE ÖZEL HEDİYE ÖNERİLERİ', yol: '/size-ozel-hediye-onerileri/c/60000' },
  { ad: 'PARFÜM', yol: '/parfum/c/30000' },
  { ad: 'ERKEK', yol: '/erkek/c/37000' },
  { ad: 'GREEN IMPACT INDEX ÜRÜNLERİ', yol: 'https://www.yves-rocher.com.tr/green-impact-index' },
]

function urunFiltrele(liste) {
  filtrelenmisUrunler.value = liste
  gosterilenSayfa.value = 1
}

function sayfayiGoster(sayfa) {
  gosterilenSayfa.value = Math.max(1, Math.min(sayfa, sayfaSayisi.value || 1))
}

function oneCikanKonumunuGuncelle() {
  const liste = oneCikanListesi.value
  if (!liste) return

  const enSag = Math.max(0, liste.scrollWidth - liste.clientWidth)
  oneCikanSolaAcik.value = liste.scrollLeft > 1
  oneCikanSagaAcik.value = liste.scrollLeft < enSag - 1
}

function oneCikanlariKaydir(yon) {
  const liste = oneCikanListesi.value
  if (!liste) return

  const kart = liste.querySelector('.urun-karti')
  if (!kart) return

  const aralik = Number.parseFloat(window.getComputedStyle(liste).columnGap) || 0
  const adim = kart.getBoundingClientRect().width + aralik
  liste.scrollBy({ left: yon * adim, behavior: 'smooth' })
}

let sabitUstMenu
let oneCikanBoyutGozlemcisi

onMounted(async () => {
  const sayfa = sayfaAlani.value
  const uygulama = sayfa?.closest('#app')
  if (uygulama) {
    const adaylar = uygulama.querySelectorAll(
      '[data-site-header], #site-header, .site-header, .main-header, .ust-bolum, header, [role="banner"]',
    )
    const ustMenu = [...adaylar].find((aday) =>
      !aday.contains(sayfa) &&
      !sayfa.contains(aday) &&
      (aday.compareDocumentPosition(sayfa) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    )
    if (ustMenu) {
      sabitUstMenu = ustMenu
      while (sabitUstMenu.parentElement && !sabitUstMenu.parentElement.contains(sayfa)) {
        sabitUstMenu = sabitUstMenu.parentElement
      }
      sabitUstMenu.classList.add('yilbasi-sabit-ust-menu')
    }
  }

  await nextTick()
  oneCikanKonumunuGuncelle()
  if (oneCikanListesi.value && typeof ResizeObserver === 'function') {
    oneCikanBoyutGozlemcisi = new ResizeObserver(oneCikanKonumunuGuncelle)
    oneCikanBoyutGozlemcisi.observe(oneCikanListesi.value)
  }
  window.addEventListener('resize', oneCikanKonumunuGuncelle)
})

onBeforeUnmount(() => {
  sabitUstMenu?.classList.remove('yilbasi-sabit-ust-menu')
  oneCikanBoyutGozlemcisi?.disconnect()
  window.removeEventListener('resize', oneCikanKonumunuGuncelle)
})
</script>

<template>
  <main ref="sayfaAlani" class="yilbasi-sayfasi" lang="tr">
    <KoleksiyonBanner :urunler="koleksiyonUrunleri" @filtre-degisti="urunFiltrele" />

    <section class="koleksiyon-one-cikanlar" aria-labelledby="koleksiyon-one-cikanlar-baslik">
      <header class="koleksiyon-one-cikanlar-basligi">
        <h2 id="koleksiyon-one-cikanlar-baslik">Kategorinin Öne Çıkanları</h2>
        <div class="koleksiyon-one-cikanlar-oklari">
          <button
            type="button"
            aria-label="Öne çıkanlarda önceki ürünler"
            :disabled="!oneCikanSolaAcik"
            @click="oneCikanlariKaydir(-1)"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Öne çıkanlarda sonraki ürünler"
            :disabled="!oneCikanSagaAcik"
            @click="oneCikanlariKaydir(1)"
          >
            ›
          </button>
        </div>
      </header>

      <div
        ref="oneCikanListesi"
        class="koleksiyon-one-cikanlar-listesi"
        @scroll.passive="oneCikanKonumunuGuncelle"
      >
        <UrunKarti
          v-for="kart in oneCikanUrunler"
          :key="kart.urun.id"
          :urun="kart.urun"
          :gorsel-adresi="kart.gorselAdresi"
          :kampanya-metni="kart.kampanyaMetni"
          koleksiyon-ozel
          kompakt
          @sepete-ekle="emit('sepete-ekle', $event)"
        />
      </div>
    </section>

    <section class="yilbasi-urunler" aria-label="Yılbaşı ürün listesi">
      <div v-if="gorunenUrunler.length" class="yilbasi-urun-listesi">
        <UrunKarti
          v-for="urun in gorunenUrunler"
          :key="urun.id"
          :urun="urun"
          koleksiyon-ozel
          @sepete-ekle="emit('sepete-ekle', $event)"
        />
      </div>
      <p v-else class="yilbasi-sonuc-yok">
        Seçtiğiniz filtrelere uygun ürün bulunamadı.
      </p>

      <nav class="yilbasi-sayfalama" aria-label="Ürün sayfaları">
        <p class="yilbasi-sayac">
          {{ gorunenUrunSayisi }} / {{ filtrelenmisUrunler.length }} ürün
        </p>
        <div class="yilbasi-sayfa-dugmeleri">
          <button
            v-if="sayfaSayisi > 1"
            type="button"
            class="yilbasi-sayfa-dugmesi"
            aria-label="Önceki sayfa"
            :disabled="gosterilenSayfa === 1"
            @click="sayfayiGoster(gosterilenSayfa - 1)"
          >
            «
          </button>
          <button
            type="button"
            class="yilbasi-sayfa-dugmesi"
            :class="{ 'yilbasi-sayfa-dugmesi--secili': gosterilenSayfa === 1 }"
            :aria-current="gosterilenSayfa === 1 ? 'page' : undefined"
            @click="sayfayiGoster(1)"
          >
            1
          </button>
          <button
            v-if="sayfaSayisi > 1"
            type="button"
            class="yilbasi-sayfa-dugmesi"
            :class="{ 'yilbasi-sayfa-dugmesi--secili': gosterilenSayfa === 2 }"
            :aria-current="gosterilenSayfa === 2 ? 'page' : undefined"
            @click="sayfayiGoster(2)"
          >
            2
          </button>
          <button
            v-if="sayfaSayisi > 1"
            type="button"
            class="yilbasi-sayfa-dugmesi"
            aria-label="Sonraki sayfa"
            :disabled="gosterilenSayfa === sayfaSayisi"
            @click="sayfayiGoster(gosterilenSayfa + 1)"
          >
            »
          </button>
        </div>
      </nav>
    </section>

    <KesifVeAvantajlar class="yilbasi-kesif" :baglantilar="kesifBaglantilari" />
  </main>
</template>

<style scoped>
.yilbasi-sayfasi {
  color: #1a2a23;
  background: #fff;
  font-family: Montserrat, sans-serif;
}

:global(#app .yilbasi-sabit-ust-menu) {
  position: sticky;
  top: 0;
  z-index: 30;
  border-bottom: 2px solid #014e2e;
  background-color: #fff;
}

:global(#app .yilbasi-sabit-ust-menu .bildirim-dugmesi),
:global(#app .yilbasi-sabit-ust-menu .sepet-sayaci) {
  background-color: #014e2e;
  color: #fff;
}

:global(#app .yilbasi-sabit-ust-menu .bildirim-dugmesi:is(:hover, :focus-visible)),
:global(#app .yilbasi-sabit-ust-menu .sepet-sayaci:is(:hover, :focus-visible)) {
  background-color: #014e2e;
  color: #fff;
}

.koleksiyon-one-cikanlar {
  box-sizing: border-box;
  width: min(100% - 48px, 1280px);
  margin: 30px auto 0;
  padding: 24px;
  background: #dfede0;
}

.koleksiyon-one-cikanlar-basligi {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 20px;
}

.koleksiyon-one-cikanlar-basligi h2 {
  margin: 0;
  color: #014e2e;
  font-size: clamp(20px, 2vw, 26px);
  font-weight: 600;
  text-align: center;
}

.koleksiyon-one-cikanlar-oklari {
  position: absolute;
  inset-inline-end: 0;
  top: 50%;
  display: flex;
  gap: 8px;
  transform: translateY(-50%);
}

.koleksiyon-one-cikanlar-oklari button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 1px solid transparent;
  background: #fff;
  color: #014e2e;
  font: inherit;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}

.koleksiyon-one-cikanlar-oklari button:active,
.koleksiyon-one-cikanlar-oklari button:focus-visible {
  border-color: #014e2e;
  outline: 1px solid #014e2e;
  outline-offset: 0;
}

.koleksiyon-one-cikanlar-oklari button:disabled {
  opacity: 0.4;
  cursor: default;
}

.koleksiyon-one-cikanlar-listesi {
  display: flex;
  align-items: stretch;
  gap: 16px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}

.koleksiyon-one-cikanlar-listesi::-webkit-scrollbar {
  display: none;
}

.koleksiyon-one-cikanlar-listesi :deep(.urun-karti) {
  flex: 0 0 calc((100% - 80px) / 6);
  scroll-snap-align: start;
}

.yilbasi-urunler {
  width: min(100% - 48px, 1280px);
  margin-inline: auto;
}

.yilbasi-urunler {
  padding-block: 36px 72px;
  border-top: 1px solid #e6ebe7;
}

.yilbasi-urun-listesi {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px 20px;
}

.yilbasi-urun-listesi :deep(.urun-gorseli) {
  height: auto;
  aspect-ratio: 1;
}

.yilbasi-urun-listesi :deep(.urun-gorseli img) {
  object-fit: contain;
}

.yilbasi-sonuc-yok {
  padding: 32px 0;
  color: #55665e;
}

.yilbasi-sayfalama {
  display: grid;
  justify-items: center;
  gap: 16px;
  margin-top: 60px;
}

.yilbasi-sayac {
  margin: 0;
  color: #000;
  font-size: 16px;
  font-weight: 400;
}

.yilbasi-sayfa-dugmeleri {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.yilbasi-sayfa-dugmesi {
  min-height: 36px;
  padding: 8px 12px;
  border: 1px solid #014e2e;
  background: #fff;
  color: #014e2e;
  font-family: Montserrat, sans-serif;
  font-size: 14px;
  cursor: pointer;
}

.yilbasi-sayfa-dugmesi--secili {
  background: #dff0dc;
}

.yilbasi-sayfa-dugmesi:disabled {
  opacity: 0.45;
  cursor: default;
}

@media (max-width: 1100px) {
  .koleksiyon-one-cikanlar-listesi :deep(.urun-karti) {
    flex-basis: calc((100% - 64px) / 5);
  }
}

@media (max-width: 900px) {
  .koleksiyon-one-cikanlar-listesi :deep(.urun-karti) {
    flex-basis: calc((100% - 48px) / 4);
  }

  .yilbasi-urun-listesi {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .koleksiyon-one-cikanlar {
    padding: 18px;
  }

  .koleksiyon-one-cikanlar-listesi :deep(.urun-karti) {
    flex-basis: calc((100% - 32px) / 3);
  }

  .koleksiyon-one-cikanlar-oklari {
    position: static;
    justify-content: center;
    transform: none;
  }

  .koleksiyon-one-cikanlar-basligi {
    flex-direction: column;
  }

  .yilbasi-urun-listesi {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 14px;
  }
}

@media (max-width: 460px) {
  .koleksiyon-one-cikanlar {
    width: min(100% - 32px, 1280px);
    padding: 14px;
  }

  .koleksiyon-one-cikanlar-listesi :deep(.urun-karti) {
    flex-basis: calc((100% - 16px) / 2);
  }

  .yilbasi-urunler {
    width: min(100% - 32px, 1280px);
  }

  .yilbasi-urun-listesi {
    grid-template-columns: 1fr 1fr;
    gap: 24px 10px;
  }
}

@media (min-width: 900px) {
  .yilbasi-sayfasi :deep(.yilbasi-kesif .kesif-baglantilari) {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 12px;
  }

  .yilbasi-sayfasi :deep(.yilbasi-kesif .kesif-baglantilari li:nth-child(8)) {
    grid-column: 4;
  }
}
</style>
