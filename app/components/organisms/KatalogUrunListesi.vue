<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import type { AsyncDataRequestStatus } from '#app'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import KatalogFiltreAlani from '~/components/organisms/KatalogFiltreAlani.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import type { BolumBanneri } from '~/types/katalog'
import type { FiltreGrubu, KatalogFiltreleri, KatalogSayfaYaniti } from '~/types/katalog'
import type { UrunKartiVerisi } from '~/types/urun'
import { kategoriSec, katalogSorguParametreleri, seciliKategoriler, urunDetayYolu } from '~/utils/katalog-yollari'

const props = defineProps<{
  ilkAdet?: number
  baslik: string
  /** Sayfa yolunda başlıktan farklı bir ad gösterir. */
  yolAdi?: string
  yol: string
  filtreler: KatalogFiltreleri
  durum: AsyncDataRequestStatus
  veri?: KatalogSayfaYaniti | null
  hataKodu?: number
  dizin?: { ad: string, yol: string }
  ekDizinler?: { ad: string, yol: string }[]
  bulunamadiBasligi?: string
  bakimKatalogu?: boolean
  filtreGruplari?: FiltreGrubu[]
  /** Bölüm ana sayfasında başlığın arkasındaki görsel ve kısa yollar. */
  banner?: BolumBanneri
  favoriIdleri?: ReadonlySet<string>
}>()
const emit = defineEmits<{
  filtrele: [filtreler: KatalogFiltreleri]
  temizle: []
  yenile: []
  'sepete-ekle': [urun: UrunKartiVerisi]
  'favori-degistir': [urun: UrunKartiVerisi]
  'hizli-incele': [urun: UrunKartiVerisi, detayYolu?: string]
}>()

// Filtre değişirken yeni yanıt gelene kadar önceki ürünler ekranda kalır.
const sonVeri = shallowRef(props.veri)
watch(() => props.veri, (veri) => { if (veri) sonVeri.value = veri })
const liste = computed(() => (props.veri ?? sonVeri.value)?.liste)
const secililer = computed(() => seciliKategoriler(props.filtreler))
const izgara = ref<HTMLElement | null>(null)
const ilkParca = ref(1)
const aktifParca = ref(1)
const parcaSayisi = computed(() => props.ilkAdet ? Math.ceil((liste.value?.urunler.length ?? 0) / props.ilkAdet) : 1)
const gosterilenSon = computed(() => Math.min(aktifParca.value * (props.ilkAdet ?? 0), liste.value?.urunler.length ?? 0))
watch(liste, () => { ilkParca.value = aktifParca.value = 1 })

function dahaFazla() {
  aktifParca.value += 1
}

function parcaAc(numara: number) {
  ilkParca.value = aktifParca.value = numara
  izgara.value?.scrollIntoView({ block: 'start' })
}
const gorunenler = computed(() => {
  const urunler = liste.value?.urunler ?? []
  return props.ilkAdet ? urunler.slice((ilkParca.value - 1) * props.ilkAdet, gosterilenSon.value) : urunler
})
// Filtre satırı banner üzerindeyken saydam, başlığın altına yapıştığında beyazdır.
const filtreSiniri = ref<HTMLElement | null>(null)
const filtreYapisti = ref(false)
function filtreKonumunuGuncelle() {
  if (filtreSiniri.value) filtreYapisti.value = filtreSiniri.value.getBoundingClientRect().top < 130
}
onMounted(() => {
  if (!props.banner) return
  filtreKonumunuGuncelle()
  window.addEventListener('scroll', filtreKonumunuGuncelle, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', filtreKonumunuGuncelle))

const sayfaSayisi = computed(() => liste.value ? Math.ceil(liste.value.toplam / liste.value.limit) : 0)

function etiketYolu(kategori: string) {
  const etiketler = props.banner?.etiketler.map(etiket => etiket.kategori) ?? []
  return { path: props.yol, query: katalogSorguParametreleri(kategoriSec(props.filtreler, etiketler, secililer.value.has(kategori) ? [] : [kategori])) }
}

function sayfaYolu(numara: number) {
  return {
    path: props.yol,
    query: { ...katalogSorguParametreleri(props.filtreler), sayfa: numara > 1 ? numara : undefined },
  }
}
</script>

<template>
  <div class="katalog-kapsayici">
  <main class="icerik katalog-urun-sayfasi" :class="{ 'katalog-urun-sayfasi--bakim': bakimKatalogu, 'katalog-urun-sayfasi--banner': banner, 'katalog-urun-sayfasi--etiketsiz': banner && !banner.etiketler.length }">
    <img v-if="banner" class="katalog-banner-gorseli" :src="banner.gorsel" alt="" fetchpriority="high" />
    <nav class="katalog-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">{{ bakimKatalogu ? 'Anasayfa' : 'Ana sayfa' }}</NuxtLink>
      <NuxtLink v-if="dizin" :to="dizin.yol">{{ dizin.ad }}</NuxtLink>
      <NuxtLink v-for="ek in ekDizinler" :key="ek.yol" :to="ek.yol">{{ ek.ad }}</NuxtLink>
      <span v-if="bakimKatalogu" aria-current="page">{{ yolAdi ?? baslik }}</span>
    </nav>
    <h1>{{ hataKodu === 404 ? (bulunamadiBasligi ?? 'Katalog bulunamadı') : baslik }}</h1>
    <p v-if="!bakimKatalogu && veri?.grup?.aciklama">{{ veri.grup.aciklama }}</p>
    <p v-if="veri?.grup?.ornek">Bu marka ve ürünleri ders projesi için oluşturulmuş örnek verilerdir.</p>
    <slot name="grup-bilgisi" />

    <template v-if="banner">
      <p v-if="banner.baslik" class="katalog-etiket-basligi">{{ banner.baslik }}</p>
      <nav v-if="banner.etiketler.length" class="katalog-etiketleri" :aria-label="banner.baslik ?? 'Öne çıkan seriler'">
        <NuxtLink v-for="etiket in banner.etiketler" :key="etiket.kategori" :to="etiketYolu(etiket.kategori)"
          :class="{ 'katalog-etiketi--gorselli': etiket.gorsel, 'katalog-etiketi--secili': secililer.has(etiket.kategori) }">
          <img v-if="etiket.gorsel" :src="etiket.gorsel" alt="" width="61" height="60" />{{ etiket.ad }}
        </NuxtLink>
      </nav>
      <span ref="filtreSiniri" />
    </template>

    <div v-if="hataKodu !== 404" :class="{ 'bakim-katalog-kontrolleri': bakimKatalogu, 'bakim-katalog-kontrolleri--saydam': banner && !filtreYapisti }">
      <KatalogFiltreAlani :filtreler="filtreler" :gruplar="filtreGruplari" :liste="liste" :banner="Boolean(banner)"
        @uygula="emit('filtrele', $event)" @temizle="emit('temizle')" />
      <slot name="filtre-baglantilari" />
    </div>

    <Yukleniyor v-if="!liste && (durum === 'pending' || durum === 'idle')" mesaj="Ürünler yükleniyor…" />
    <p v-else-if="hataKodu === 404" role="status">
      <NuxtLink v-if="dizin" :to="dizin.yol">{{ dizin.ad }} sayfasına dön</NuxtLink>
    </p>
    <p v-else-if="hataKodu === 400" role="alert">Filtre değerlerini kontrol edip yeniden uygula.</p>
    <div v-else-if="durum === 'error'" role="alert">
      <p>Katalog şu anda yüklenemiyor.</p>
      <button type="button" @click="emit('yenile')">Tekrar dene</button>
    </div>
    <p v-else-if="liste && !liste.toplam" role="status" :class="{ 'katalog-sonuc': bakimKatalogu }">{{ bakimKatalogu ? '0 ürün bulundu' : 'Bu filtrelerle eşleşen ürün bulunamadı.' }}</p>

    <template v-else-if="liste">
      <p role="status" class="katalog-sonuc">{{ liste.toplam }} {{ bakimKatalogu ? '\u00fcr\u00fcn bulundu' : '\u00fcr\u00fcn' }}</p>
      <slot name="one-cikanlar" />
      <div v-if="liste.urunler.length" ref="izgara" class="katalog-urun-izgarasi" aria-label="Katalog ürünleri">
        <UrunKarti v-for="urun in gorunenler" :key="urun.id" :urun="urun" koleksiyon-ozel :bakim-karti="bakimKatalogu"
          :detay-adresi="urunDetayYolu(urun.id)" :favori-goster="Boolean(favoriIdleri)" :favoride="favoriIdleri?.has(urun.id)"
          :hizli-inceleme="!bakimKatalogu" @hizli-incele="(urun, yol) => emit('hizli-incele', urun, yol)"
          @sepete-ekle="emit('sepete-ekle', $event)" @favori-degistir="emit('favori-degistir', $event)" />
      </div>
      <p v-else>Bu sayfada ürün yok. <NuxtLink :to="sayfaYolu(1)">İlk sayfaya dön</NuxtLink>.</p>
      <nav v-if="ilkAdet && parcaSayisi > 1" class="daha-fazla" aria-label="Ürün listesi sayfaları">
        <span aria-live="polite">{{ gosterilenSon }} / {{ liste.toplam }} ürün</span>
        <button v-if="aktifParca < parcaSayisi" type="button" class="daha-fazla-dugmesi" @click="dahaFazla">Daha Fazla Ürün</button>
        <ul class="parca-listesi">
          <li><button type="button" aria-label="İlk sayfa" :disabled="aktifParca === 1" @click="parcaAc(1)">«</button></li>
          <li v-for="numara in parcaSayisi" :key="numara">
            <button type="button" :aria-label="'Sayfa ' + numara" :aria-current="numara === aktifParca ? 'page' : undefined" @click="parcaAc(numara)">{{ numara }}</button>
          </li>
          <li><button type="button" aria-label="Son sayfa" :disabled="aktifParca === parcaSayisi" @click="parcaAc(parcaSayisi)">»</button></li>
        </ul>
      </nav>
      <nav v-if="sayfaSayisi > 1 && liste.sayfa <= sayfaSayisi" class="katalog-sayfalama" aria-label="Katalog sayfaları">
        <NuxtLink v-if="liste.sayfa > 1" :to="sayfaYolu(liste.sayfa - 1)">Önceki sayfa</NuxtLink>
        <span>Sayfa {{ liste.sayfa }} / {{ sayfaSayisi }}</span>
        <NuxtLink v-if="liste.sayfa < sayfaSayisi" :to="sayfaYolu(liste.sayfa + 1)">Sonraki sayfa</NuxtLink>
      </nav>
    </template>
    <slot name="ilgili-kategoriler" />
  </main>
  <slot name="sayfa-sonu" />
  </div>
</template>

<style scoped>
.katalog-urun-sayfasi { max-width: 1370px; }
.katalog-yolu { font-size: 13px; }
.katalog-yolu a { color: inherit; text-decoration: none; }
.katalog-yolu a:hover { text-decoration: underline; }
.katalog-urun-sayfasi h1 { margin: 26px 0 18px; color: #014e2e; font-size: 26px; }
:global(body:has(.katalog-urun-sayfasi--bakim)) { background-color: #fff; }
.katalog-urun-sayfasi--bakim { box-sizing: border-box; width: min(84%, 1328px); max-width: none; padding-inline: 0; color: #172a21; font-family: Montserrat, Arial, sans-serif; }
.katalog-urun-sayfasi--bakim h1 { margin: 28px 0 16px; color: #014e2e; font: 700 26px/1.2 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-sonuc { margin: 0; padding: 20px 0 0; color: #000; font: 400 13px/1.2 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-yolu { margin-bottom: 14px; gap: 5px; color: #707070; font: 400 12px/1.25 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-yolu a { color: inherit; text-decoration: none; }
.katalog-urun-sayfasi--bakim .katalog-yolu a:not(:first-child) { text-transform: uppercase; }
.katalog-urun-sayfasi--bakim .katalog-yolu a::after { margin-inline-start: 5px; content: '>'; }
.katalog-urun-sayfasi--bakim .katalog-yolu a:hover { text-decoration: underline; }
.bakim-katalog-kontrolleri { display: flex; flex-wrap: wrap; align-items: center; column-gap: 10px; }
@media (min-width: 761px) {
  /* Filtre satırı kaydırırken başlığın altında kalır; beyaz zemin ekranın kenarlarına kadar uzanır. */
  .bakim-katalog-kontrolleri { position: sticky; z-index: 9; top: var(--baslik-alti, 0px); margin-block: -14px; padding-block: 14px; }
  .bakim-katalog-kontrolleri::before { position: absolute; z-index: -1; inset: 0 -100vmax; background: #fff; content: ''; }
}
.katalog-kapsayici { overflow-x: clip; }
.katalog-urun-sayfasi--banner { position: relative; margin-block-start: 24px; }
.katalog-banner-gorseli { position: absolute; z-index: 0; inset-block-start: -24px; inset-inline-start: calc(50% - 50vw); width: 100vw; height: 302px; object-fit: cover; object-position: 100% 50%; }
.katalog-urun-sayfasi--banner > :not(.katalog-banner-gorseli, .bakim-katalog-kontrolleri) { position: relative; }
.katalog-urun-sayfasi--banner .katalog-urun-izgarasi { margin-block-start: 55px; }
.katalog-etiket-basligi { margin: 0 0 16px; color: #000; font: 400 13px/15px Montserrat, sans-serif; }
.katalog-etiketleri { display: flex; flex-wrap: wrap; gap: 8px 10px; margin-block-end: 25px; }
.katalog-etiketleri a { display: inline-flex; align-items: center; min-height: 32px; box-sizing: border-box; padding: 6px 11px; border: 1px solid #014e2e; border-radius: 50px; color: #014e2e; font: 400 11.5px/1.2 Montserrat, sans-serif; text-decoration: none; }
.katalog-etiketleri .katalog-etiketi--gorselli { gap: 16px; padding: 6px; border: 0; border-radius: 0; background: #dfede0; font-size: 14px; }
.katalog-etiketleri a:hover { background: #dfede0; }
.katalog-etiketleri a.katalog-etiketi--secili:not(.katalog-etiketi--gorselli) { background: #014e2e; color: #fff; }
.katalog-etiketleri .katalog-etiketi--gorselli:is(:hover, .katalog-etiketi--secili) { background: #c4dcc6; }
.katalog-etiketi--gorselli img { display: block; width: 61px; height: 60px; object-fit: cover; }
@media (min-width: 761px) {
  /* Kısa yolu olmayan banner filtre satırından sonra da sürer, ürünler görselin altında başlar. */
  .katalog-urun-sayfasi--etiketsiz .katalog-banner-gorseli { height: 250px; }
  .katalog-urun-sayfasi--etiketsiz .katalog-sonuc { margin-block-start: 98px; }
  .bakim-katalog-kontrolleri--saydam::before { display: none; }
}
@media (max-width: 760px) {
  .katalog-urun-sayfasi--banner .katalog-banner-gorseli { position: static; display: block; height: 150px; margin: -24px 0 16px calc(50% - 50vw); }
  .katalog-urun-sayfasi--banner .katalog-urun-izgarasi { margin-block-start: 20px; }
  .katalog-etiketleri { flex-wrap: nowrap; margin-block-end: 8px; overflow-x: auto; scrollbar-width: none; }
  .katalog-etiketleri a { flex: none; }
}
.katalog-yolu, .katalog-sayfalama { display: flex; gap: 10px 16px; flex-wrap: wrap; }
.katalog-sayfalama { justify-content: center; margin-block: 30px 12px; }
.katalog-urun-izgarasi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; }
.katalog-urun-sayfasi--bakim .katalog-urun-izgarasi { gap: 48px; }
@media (max-width: 950px) { .katalog-urun-izgarasi { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 690px) { .katalog-urun-izgarasi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; } }
@media (max-width: 1279px) {
  .katalog-urun-sayfasi--bakim { width: 92%; }
  .katalog-urun-sayfasi--bakim .katalog-urun-izgarasi { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .katalog-urun-sayfasi--bakim { width: calc(100% - 32px); }
  .katalog-urun-sayfasi--bakim .katalog-urun-izgarasi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 8px; }
}
.daha-fazla { display: grid; justify-items: center; gap: 24px; margin-block-start: 60px; color: #000; font: 400 16px/18.4px Montserrat, Arial, sans-serif; }
.daha-fazla button { background: #fff; color: #000; font: inherit; cursor: pointer; }
.daha-fazla .daha-fazla-dugmesi { min-height: 55px; padding: 0 16px; border: 1px solid #014e2e; color: #014e2e; }
.parca-listesi { display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
.parca-listesi button { width: 40px; height: 40px; padding: 0; border: 1px solid transparent; font-size: 14px; font-weight: 700; }
.parca-listesi [aria-current="page"] { border-color: #014e2e; background: #dfede0; color: #014e2e; }
.parca-listesi button:disabled { background: #fff; color: #808080; opacity: .5; cursor: default; }
.daha-fazla button:hover:not(:disabled) { background: #dfede0; }
.katalog-urun-izgarasi { scroll-margin-top: 24px; }
.katalog-urun-sayfasi--bakim .katalog-urun-izgarasi { scroll-margin-top: 80px; }
</style>
