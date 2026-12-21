<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import KoleksiyonBanner from '~/components/organisms/KoleksiyonBanner.vue'
import KoleksiyonOneCikanlar from '~/components/organisms/KoleksiyonOneCikanlar.vue'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import hediyeSetiVerisi from '~/data/hediye-setleri.json'
import type { KatalogUrunu } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'

useSeoMeta({
  title: 'Yılbaşı Özel Koleksiyonu',
  description: 'Yılbaşı koleksiyonundaki bakım ürünlerini ve hediye setlerini inceleyin.',
  ogTitle: 'Yılbaşı Özel Koleksiyonu',
  ogDescription: 'Yılbaşı koleksiyonundaki bakım ürünlerini ve hediye setlerini inceleyin.',
})

const route = useRoute()
const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { data, status, refresh } = await useFetch<KatalogUrunu[]>('/api/yilbasi-koleksiyonu', {
  default: () => [],
  lazy: true,
})

const varsayilanUrunKodlari = [
  '05523', '04456', '02577', '02538',
  '02765', '30855', '61592', '61652',
  '37508', '51614', '21816', '20710',
  '42678', '41728', '35672', '49727',
  '35114', '49080', '02155', '30226',
  '45979', '01943', '29131', '44436',
  '30692', '46576', '58559', '00797',
  '9917217', '9917234', '9917223', '9917224',
  '9917225', '9917221', '9917227', '9917229',
  '9917228', '9917230', '9917237', '9917239',
  '9917222', '9917220', '9917219', '9917236',
  '9917238', '9917218', '31088', '18722',
  '9917235', '33344',
]
const siraliKoleksiyonUrunleri = computed(() => {
  const urunler = data.value ?? []
  const urunHaritasi = new Map(urunler.map(urun => [urun.id, urun]))
  const siraliUrunler = varsayilanUrunKodlari
    .map(kod => urunHaritasi.get(kod))
    .filter((urun): urun is KatalogUrunu => urun !== undefined)
  const siraliKodlar = new Set(varsayilanUrunKodlari)

  return [...siraliUrunler, ...urunler.filter(urun => !siraliKodlar.has(urun.id))]
})
const seriUrunKodlari: Record<string, string[]> = {
  'yaban-mersini-ormani': ['41728', '42678', '49727', '44436', '45979', '49080', '46576', '51614', '61652', '04456'],
  'balli-armut': ['20710', '21816', '35672', '29131', '30226', '35114', '30692', '37508', '61592', '05523'],
  'shea-kestane': ['01943', '02155', '58559'],
}
const hediyeSetiKodlari = new Set(hediyeSetiVerisi.map(urun => urun.id))
const seriSorgusu = computed(() => typeof route.query.seri === 'string' ? route.query.seri : '')
const koleksiyonUrunleri = computed(() => {
  const urunler = siraliKoleksiyonUrunleri.value.slice(0, 50)
  if (!seriSorgusu.value) return urunler
  if (seriSorgusu.value === 'hediye-setleri') {
    return urunler.filter(urun => hediyeSetiKodlari.has(urun.id))
  }
  const kodlar = seriUrunKodlari[seriSorgusu.value]
  if (!kodlar) return urunler
  const kodSeti = new Set(kodlar)
  return urunler.filter(urun => kodSeti.has(urun.urunKodu ?? urun.id))
})
const filtrelenmisUrunler = shallowRef<KatalogUrunu[] | null>(null)
const sonuclar = computed(() => filtrelenmisUrunler.value ?? koleksiyonUrunleri.value)
const sayfaBoyutu = 48
const tumUrunleriGoster = shallowRef(false)
watch(() => route.query.sayfa, () => { tumUrunleriGoster.value = false })
watch(seriSorgusu, () => {
  filtrelenmisUrunler.value = null
  tumUrunleriGoster.value = false
})
const sayfaSayisi = computed(() => Math.ceil(sonuclar.value.length / sayfaBoyutu))
const gosterilenSayfa = computed(() => {
  const sorgu = route.query.sayfa
  const sayfa = typeof sorgu === 'string' && /^\d+$/.test(sorgu) ? Number(sorgu) : 1
  return Math.max(1, Math.min(sayfaSayisi.value || 1, sayfa))
})
const sayfaBaslangici = computed(() => (gosterilenSayfa.value - 1) * sayfaBoyutu)
const gorunenUrunler = computed(() => {
  if (gosterilenSayfa.value === 1 && tumUrunleriGoster.value) return sonuclar.value
  return sonuclar.value.slice(sayfaBaslangici.value, sayfaBaslangici.value + sayfaBoyutu)
})
const gorunenUrunSonu = computed(() => Math.min(
  sonuclar.value.length,
  sayfaBaslangici.value + gorunenUrunler.value.length,
))

const oneCikanUrunKodlari: string[] = [
  '9917234', '18722', '04456', '9917229', '9917220',
  '00797', '9917230', '9917217', '61652', '31088',
]
const oneCikanUrunler = computed(() => {
  const urunHaritasi = new Map(siraliKoleksiyonUrunleri.value.map(urun => [urun.id, urun]))
  return oneCikanUrunKodlari.map(id => urunHaritasi.get(id)).filter(urun => urun !== undefined)
})

const kesifBaglantilari = [
  { ad: 'Vücut & Banyo', yol: '/kategori/vucut-banyo' },
  { ad: 'Saç', yol: '/kategori/sac' },
  { ad: 'Makyaj', yol: '/kategori/makyaj' },
  { ad: 'Cilt Bakımı', yol: '/kategori/cilt-bakimi' },
  { ad: 'Size Özel Hediye Önerileri', yol: '/HediyeOnerileri' },
  { ad: 'Parfüm', yol: '/kategori/parfum' },
  { ad: 'Erkek', yol: '/kategori/erkek' },
  { ad: 'Green Impact Index Ürünleri', yol: 'https://www.yves-rocher.com.tr/green-impact-index' },
]

function sayfaYolu(sayfa: number) {
  return {
    path: route.path,
    query: { ...route.query, sayfa: sayfa > 1 ? sayfa : undefined },
    hash: '#yilbasi-urunler',
  }
}

function filtreyiUygula(liste: KatalogUrunu[]) {
  filtrelenmisUrunler.value = liste
  tumUrunleriGoster.value = false
}

function ilkSayfayaDon() {
  if (route.query.sayfa !== undefined) {
    return navigateTo({ ...sayfaYolu(1), hash: route.hash }, { replace: true })
  }
}
</script>

<template>
  <main class="yilbasi-sayfasi" lang="tr">
    <div class="yilbasi-icerigi">
      <KoleksiyonBanner :key="seriSorgusu" :urunler="koleksiyonUrunleri"
        @filtre-degisti="filtreyiUygula" @filtre-uygulandi="ilkSayfayaDon" />

      <KoleksiyonOneCikanlar v-if="status === 'success' && oneCikanUrunler.length"
        :kartlar="oneCikanUrunler" :favori-idleri="favoriler.favoriIdleri"
        @sepete-ekle="sepet.sepeteEkle" @favori-degistir="favoriler.favoriyiDegistir"
        @hizli-incele="arayuz.urunuIncele" />

      <section id="yilbasi-urunler" class="yilbasi-urunler" aria-label="Koleksiyon &#252;r&#252;nleri">
        <p v-if="status === 'pending' || status === 'idle'" class="yilbasi-sonuc" role="status">Ürünler yükleniyor…</p>
        <div v-else-if="status === 'error'" class="yilbasi-sonuc" role="alert">
          <p>Katalog şu anda yüklenemiyor.</p>
          <button class="yilbasi-sayfa-dugmesi" type="button" @click="refresh()">Tekrar dene</button>
        </div>
        <p v-else-if="!gorunenUrunler.length" class="yilbasi-sonuc" role="status">
          Seçtiğiniz filtrelere uygun ürün bulunamadı.
        </p>

        <div v-else class="yilbasi-urun-listesi">
          <UrunKarti v-for="urun in gorunenUrunler" :key="urun.id"
            class="yilbasi-karti" :urun="urun" :detay-adresi="urunDetayYolu(urun.id)"
            baslik-etiketi="h3" koleksiyon-ozel :seri-goster="true" favori-goster
            :favoride="favoriler.favoriIdleri.has(urun.id)"
            @favori-degistir="favoriler.favoriyiDegistir"
            @sepete-ekle="sepet.sepeteEkle" />
        </div>

        <nav v-if="status === 'success' && sayfaSayisi > 1" class="yilbasi-sayfalama" aria-label="&#220;r&#252;n sayfalama">
          <p class="yilbasi-sayfalama-sayaci" role="status">{{ gorunenUrunSonu }} / {{ sonuclar.length }} &#252;r&#252;n</p>
          <button v-if="gosterilenSayfa === 1 && gorunenUrunler.length < sonuclar.length"
            class="yilbasi-daha-fazla" type="button" @click="tumUrunleriGoster = true">
            Daha Fazla &#220;r&#252;n
          </button>
          <div v-if="sayfaSayisi > 0" class="yilbasi-sayfa-dugmeleri">
            <NuxtLink v-if="gosterilenSayfa > 1" :to="sayfaYolu(gosterilenSayfa - 1)" aria-current-value="false"
              class="yilbasi-sayfa-dugmesi" aria-label="&#214;nceki sayfa">&#171;</NuxtLink>
            <span v-else class="yilbasi-sayfa-dugmesi yilbasi-sayfa-dugmesi--devre-disi" aria-disabled="true" aria-label="&#214;nceki sayfa">&#171;</span>

            <template v-for="sayfa in sayfaSayisi" :key="sayfa">
              <span v-if="gosterilenSayfa === sayfa" class="yilbasi-sayfa-dugmesi yilbasi-sayfa-dugmesi--aktif" aria-current="page">{{ sayfa }}</span>
              <NuxtLink v-else :to="sayfaYolu(sayfa)" aria-current-value="false" class="yilbasi-sayfa-dugmesi" :aria-label="'Sayfa ' + sayfa">
                {{ sayfa }}
              </NuxtLink>
            </template>

            <NuxtLink v-if="gosterilenSayfa < sayfaSayisi" :to="sayfaYolu(gosterilenSayfa + 1)" aria-current-value="false"
              class="yilbasi-sayfa-dugmesi" aria-label="Sonraki sayfa">&#187;</NuxtLink>
            <span v-else class="yilbasi-sayfa-dugmesi yilbasi-sayfa-dugmesi--devre-disi" aria-disabled="true" aria-label="Sonraki sayfa">&#187;</span>
          </div>
        </nav>
      </section>

    </div>

    <KesifVeAvantajlar class="yilbasi-kesif" :baglantilar="kesifBaglantilari">
      <section class="yilbasi-koleksiyon-aciklamasi" aria-labelledby="yilbasi-koleksiyon-aciklamasi-baslik">
        <h2 id="yilbasi-koleksiyon-aciklamasi-baslik">Yılbaşı Koleksiyonu ve Hediye Seçenekleri | Yves Rocher</h2>
        <p>Yves Rocher yılbaşı koleksiyonunu keşfedin! Ballı Armut, Yaban Mersini Ormanı ve Shea &amp; Kestane kokularıyla kendinize ve sevdiklerinize özel hediyeler seçin.</p>
      </section>
    </KesifVeAvantajlar>
  </main>
</template>

<style scoped>
.yilbasi-sayfasi {
  --kahve: #58392b;
  --kenar: #ded0c1;
  --genislik: min(84%, 1520px);
  background: #fff;
  color: #382a22;
  font-family: Montserrat, system-ui, sans-serif;
}

.yilbasi-icerigi { display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; gap: 32px; margin-inline: auto; }
.yilbasi-urunler { width: var(--genislik); min-width: 0; margin-inline: auto; scroll-margin-top: 16px; }
.yilbasi-icerigi :deep(.koleksiyon-one-cikanlar) { margin-block: 0; }

.yilbasi-katalog-basligi {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--kenar);
}

.yilbasi-katalog-basligi h2,
.yilbasi-kesif :deep(.magaza-kesif h2) {
  margin: 0;
  color: var(--kahve);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(1.7rem, 3.6vw, 2.65rem);
  font-weight: 400;
  line-height: 1.15;
}

.yilbasi-urunler :deep(.koleksiyon-filtre-alani) { --urun-filtre-yesil: #58392b; margin-bottom: 18px; }
.yilbasi-sonuc { margin: 14px 0 0; padding: 16px 0; }

.yilbasi-urun-listesi {
  --urun-sepet-boyutu: 64px;
  --yildiz-dolu: #014e2e;
  --yildiz-bos: #014e2e;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: clamp(24px, 3vw, 44px) clamp(14px, 2.4vw, 32px);
}

.yilbasi-urun-listesi :deep(.urun-karti) { height: 100%; background: #fff; }
.yilbasi-urun-listesi :deep(.urun-karti-icerigi) { padding: 10px 0 0; }
.yilbasi-urun-listesi :deep(.urun-metni) { display: flex; flex-direction: column; min-height: 0; padding: 0; }
.yilbasi-urun-listesi :deep(.urun-seri-satiri) {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 8px;
  margin-bottom: 8px;
  min-width: 0;
}
.yilbasi-urun-listesi :deep(.urun-serisi) {
  min-width: 0;
  margin: 0;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 12px;
  font-weight: 700;
  line-height: 15.2px;
  text-transform: uppercase;
  white-space: normal;
}
.yilbasi-urun-listesi :deep(.urun-cilt-tipi) {
  margin: 0;
  color: #000;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 15.2px;
}
.yilbasi-urun-listesi :deep(.urun-alt) {
  --sepet-kenari: var(--urun-sepet-boyutu, 64px);
  grid-template-rows: 20px 22px minmax(80px, auto);
  padding-block-start: clamp(30px, 2.7vw, 44px);
}
.yilbasi-urun-listesi :deep(.urun-puani) { margin-block-end: 0; }
.yilbasi-urun-listesi :deep(.urun-fiyat-bilgisi) { justify-content: flex-start; }
.yilbasi-urun-listesi :deep(.urun-alt--kampanyasiz .urun-fiyat-bilgisi) { justify-content: flex-end; }
.yilbasi-urun-listesi :deep(.yeni-etiketi) {
  padding: 5px 10px;
  background: #fff;
  color: #000;
  font: 400 12px/1.2 Montserrat, sans-serif;
}
.yilbasi-urun-listesi :deep(.urun-karti-favorisi) { width: 32px; height: 32px; min-width: 32px; min-height: 32px; }
.yilbasi-urun-listesi :deep(.urun-karti-favorisi svg) { width: 20px; height: 20px; }
.yilbasi-urun-listesi :deep(.urun-set-fiyati) {
  padding: 5px 4px;
  border-radius: 0;
  background: #d1ffd5;
  color: #000;
  font-size: 14px;
  font-weight: 400;
}
.yilbasi-urun-listesi :deep(.urun-puan-yildizlari) { font-size: 18px; }
.yilbasi-urun-listesi :deep(.urun-sepet-dugmesi) { width: 64px; min-height: 64px; }

.yilbasi-sayfalama {
  display: grid;
  justify-items: center;
  row-gap: 24px;
  margin-block: 60px 10px;
  color: #000;
  font-family: Montserrat, sans-serif;
}
.yilbasi-sayfalama-sayaci { margin: 0; color: #000; font-size: 14px; font-weight: 400; line-height: 1.2; }
.yilbasi-daha-fazla {
  box-sizing: border-box;
  height: 50px;
  padding: 0 16px;
  border: 1px solid #014e2e;
  border-radius: 0;
  background: #fff;
  color: #014e2e;
  font: 400 16px/1.2 Montserrat, sans-serif;
  cursor: pointer;
}
.yilbasi-sayfa-dugmeleri { display: flex; align-items: center; justify-content: center; gap: 8px; }
.yilbasi-sayfalama .yilbasi-sayfa-dugmesi {
  display: inline-grid;
  width: 40px;
  height: 40px;
  box-sizing: border-box;
  place-items: center;
  border: 1px solid transparent;
  border-radius: 0;
  background: #fff;
  color: #000;
  font: 700 16px/1 Montserrat, sans-serif;
  text-decoration: none;
}
.yilbasi-sayfalama .yilbasi-sayfa-dugmesi--aktif { border-color: #014e2e; background: #dfede0; }
.yilbasi-sayfalama .yilbasi-sayfa-dugmesi--devre-disi { opacity: .4; }
.yilbasi-sayfalama :is(a, button):focus-visible { outline: 2px solid #014e2e; outline-offset: 2px; }

.yilbasi-kesif { --kesif-genisligi: var(--genislik); --kesif-ayirici: var(--kenar); }
.yilbasi-kesif :deep(.magaza-kesif) { margin-block: 60px 0; padding: 24px 0; border-block-start: 1px solid #ddd; background: transparent; }
.yilbasi-kesif :deep(.magaza-kesif h2) {
  margin: 0 0 20px;
  color: var(--color-primary, #014e2e);
  font-family: Montserrat, sans-serif;
  font-size: 26px;
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
}
.yilbasi-kesif :deep(.kesif-baglantilari) { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; }
.yilbasi-kesif :deep(.kesif-baglantilari a) {
  min-height: 55px;
  padding: 0 16px;
  border: 1px solid #000;
  border-radius: 0;
  background: #fff;
  color: #000;
  font: 400 16px/1.15 Montserrat, sans-serif;
  text-transform: uppercase;
}
.yilbasi-kesif :deep(.kesif-baglantilari li:nth-child(4) a) { width: fit-content; min-width: 0; padding-inline: 11px; }

.yilbasi-kesif :deep(.kesif-baglantilari a:hover) { border-color: #014e2e; background: #e8f2e9; }

.yilbasi-koleksiyon-aciklamasi {
  box-sizing: border-box;
  width: var(--genislik);
  margin-inline: auto;
  padding: 30px 0 16px;
  background: #fff;
  color: #000;
  font-family: Montserrat, sans-serif;
  text-align: center;
}
.yilbasi-koleksiyon-aciklamasi h2 {
  margin: 0 0 18px;
  color: #014e2e;
  font-family: Montserrat, sans-serif;
  font-size: 24px;
  font-weight: 400;
  line-height: 1.2;
}
.yilbasi-koleksiyon-aciklamasi p {
  margin: 0 0 16px;
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.5;
}

.yilbasi-sayfasi :deep(a:focus-visible),
.yilbasi-sayfasi :deep(button:focus-visible),
.yilbasi-sayfasi :deep(.koleksiyon-one-cikanlar-listesi:focus-visible) {
  outline: 2px solid #014e2e;
  outline-offset: 2px;
}

@media (max-width: 1024px) {
  .yilbasi-urunler { width: calc(100% - 48px); }
  .yilbasi-urun-listesi { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 640px) {
  .yilbasi-urunler { width: calc(100% - 32px); }
  .yilbasi-urun-listesi { --urun-sepet-boyutu: 50px; }
  .yilbasi-urun-listesi :deep(.urun-alt) { grid-template-rows: 20px 22px minmax(80px, auto); padding-block-start: 16px; }
  .yilbasi-urun-listesi :deep(.urun-seri-satiri) { margin-bottom: 8px; }
  .yilbasi-urun-listesi :deep(.urun-sepet-dugmesi) { width: 50px; min-height: 50px; }
  .yilbasi-urun-listesi { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (min-width: 1280px) {
  .yilbasi-kesif :deep(.kesif-baglantilari li:nth-child(8)) {
    display: flex;
    flex: 0 0 100%;
    justify-content: center;
  }
  .yilbasi-koleksiyon-aciklamasi h2,
  .yilbasi-koleksiyon-aciklamasi p { white-space: nowrap; }
}

:global(.hediye-asistani-sabit.hediye-asistani-sayfa-ici) {
  position: fixed;
  z-index: 8;
  top: 50%;
  left: 0;
  margin: 0;
  transform: translateY(-50%);
}

:global(.alisveris-yardimcisi.alisveris-yardimcisi-sayfa-ici) {
  position: fixed;
  z-index: 10;
  right: 20px;
  bottom: 20px;
  left: auto;
  width: fit-content;
  margin: 0;
  flex-direction: column;
  align-items: flex-end;
}

:global(.alisveris-yardimcisi-sayfa-ici .rehber-whatsapp-dugmeleri) { flex-direction: column; }
</style>
