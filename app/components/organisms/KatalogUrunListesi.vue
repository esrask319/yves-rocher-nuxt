<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { AsyncDataRequestStatus } from '#app'
import KatalogFiltreAlani from '~/components/organisms/KatalogFiltreAlani.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import type { KatalogFiltreleri, KatalogSayfaYaniti } from '~/types/katalog'
import type { UrunKartiVerisi } from '~/types/urun'
import { katalogSorguParametreleri, urunDetayYolu } from '~/utils/katalog-yollari'

const props = defineProps<{
  ilkAdet?: number
  baslik: string
  yol: string
  filtreler: KatalogFiltreleri
  durum: AsyncDataRequestStatus
  veri?: KatalogSayfaYaniti | null
  hataKodu?: number
  dizin?: { ad: string, yol: string }
  ekDizinler?: { ad: string, yol: string }[]
  bulunamadiBasligi?: string
  bakimKatalogu?: boolean
  filtreGruplari?: { id: string, ad: string, secenekler: { ad: string, kategori: string }[] }[]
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

const liste = computed(() => props.veri?.liste)
const tumuAcik = ref(false)
watch(liste, () => { tumuAcik.value = false })
const gorunenler = computed(() => {
  const urunler = liste.value?.urunler ?? []
  return props.ilkAdet && !tumuAcik.value ? urunler.slice(0, props.ilkAdet) : urunler
})
const sayfaSayisi = computed(() => liste.value ? Math.ceil(liste.value.toplam / liste.value.limit) : 0)

function sayfaYolu(numara: number) {
  return {
    path: props.yol,
    query: { ...katalogSorguParametreleri(props.filtreler), sayfa: numara > 1 ? numara : undefined },
  }
}
</script>

<template>
  <main class="icerik katalog-urun-sayfasi" :class="{ 'katalog-urun-sayfasi--bakim': bakimKatalogu }">
    <nav class="katalog-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">{{ bakimKatalogu ? 'Anasayfa' : 'Ana sayfa' }}</NuxtLink>
      <NuxtLink v-if="dizin" :to="dizin.yol">{{ dizin.ad }}</NuxtLink>
      <NuxtLink v-for="ek in ekDizinler" :key="ek.yol" :to="ek.yol">{{ ek.ad }}</NuxtLink>
      <span v-if="bakimKatalogu" aria-current="page">{{ baslik }}</span>
    </nav>
    <h1>{{ hataKodu === 404 ? (bulunamadiBasligi ?? 'Katalog bulunamadı') : baslik }}</h1>
    <p v-if="!bakimKatalogu && veri?.grup?.aciklama">{{ veri.grup.aciklama }}</p>
    <p v-if="veri?.grup?.ornek">Bu marka ve ürünleri ders projesi için oluşturulmuş örnek verilerdir.</p>
    <slot name="grup-bilgisi" />

    <div v-if="hataKodu !== 404" :class="{ 'bakim-katalog-kontrolleri': bakimKatalogu }">
      <KatalogFiltreAlani :filtreler="filtreler" :panelde="bakimKatalogu" :gruplar="filtreGruplari"
        @uygula="emit('filtrele', $event)" @temizle="emit('temizle')" />
      <slot name="filtre-baglantilari" />
    </div>

    <p v-if="durum === 'pending' || durum === 'idle'" role="status">Ürünler yükleniyor…</p>
    <p v-else-if="hataKodu === 404" role="status">
      <NuxtLink v-if="dizin" :to="dizin.yol">{{ dizin.ad }} sayfasına dön</NuxtLink>
    </p>
    <p v-else-if="hataKodu === 400" role="alert">Filtre değerlerini kontrol edip yeniden uygula.</p>
    <div v-else-if="durum === 'error'" role="alert">
      <p>Katalog şu anda yüklenemiyor.</p>
      <button type="button" @click="emit('yenile')">Tekrar dene</button>
    </div>
    <p v-else-if="liste && !liste.toplam" role="status">Bu filtrelerle eşleşen ürün bulunamadı.</p>

    <template v-else-if="liste">
      <p role="status" class="katalog-sonuc">{{ liste.toplam }} {{ bakimKatalogu ? '\u00fcr\u00fcn bulundu' : '\u00fcr\u00fcn' }}</p>
      <slot name="one-cikanlar" :urunler="liste.urunler" />
      <div v-if="liste.urunler.length" class="katalog-urun-izgarasi" aria-label="Katalog ürünleri">
        <UrunKarti v-for="urun in gorunenler" :key="urun.id" :urun="urun" koleksiyon-ozel
          :detay-adresi="urunDetayYolu(urun.id)" :favori-goster="Boolean(favoriIdleri)" :favoride="favoriIdleri?.has(urun.id)"
          hizli-inceleme @hizli-incele="(urun, yol) => emit('hizli-incele', urun, yol)"
          @sepete-ekle="emit('sepete-ekle', $event)" @favori-degistir="emit('favori-degistir', $event)" />
      </div>
      <p v-else>Bu sayfada ürün yok. <NuxtLink :to="sayfaYolu(1)">İlk sayfaya dön</NuxtLink>.</p>
      <div v-if="ilkAdet && liste.urunler.length" class="daha-fazla">
        <span aria-live="polite">{{ gorunenler.length }} / {{ liste.toplam }} ürün</span>
        <button v-if="gorunenler.length < liste.urunler.length" type="button" @click="tumuAcik = true">Daha Fazla Ürün</button>
        <button v-else-if="tumuAcik" type="button" @click="tumuAcik = false">İlk {{ ilkAdet }} ürünü göster</button>
      </div>
      <nav v-if="sayfaSayisi > 1 && liste.sayfa <= sayfaSayisi" class="katalog-sayfalama" aria-label="Katalog sayfaları">
        <NuxtLink v-if="liste.sayfa > 1" :to="sayfaYolu(liste.sayfa - 1)">Önceki sayfa</NuxtLink>
        <span>Sayfa {{ liste.sayfa }} / {{ sayfaSayisi }}</span>
        <NuxtLink v-if="liste.sayfa < sayfaSayisi" :to="sayfaYolu(liste.sayfa + 1)">Sonraki sayfa</NuxtLink>
      </nav>
    </template>
    <slot name="ilgili-kategoriler" />
  </main>
</template>

<style scoped>
.katalog-urun-sayfasi { max-width: 1370px; }
:global(body:has(.katalog-urun-sayfasi--bakim)) { background-color: #fff; }
.katalog-urun-sayfasi--bakim { color: #172a21; }
.katalog-urun-sayfasi--bakim h1 { margin: 28px 0 16px; color: #014e2e; font: 700 26px/1.2 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-sonuc { margin: 0; padding: 20px 0 0; color: #000; font: 400 13px/1.2 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-yolu { margin-bottom: 14px; gap: 6px; color: #656963; font: 400 13px/1.35 Montserrat, sans-serif; }
.katalog-urun-sayfasi--bakim .katalog-yolu a { color: inherit; text-decoration: none; }
.katalog-urun-sayfasi--bakim .katalog-yolu a:not(:first-child) { text-transform: uppercase; }
.katalog-urun-sayfasi--bakim .katalog-yolu a::after { margin-inline-start: 6px; content: '\\203a'; }
.katalog-urun-sayfasi--bakim .katalog-yolu a:hover { text-decoration: underline; }
.bakim-katalog-kontrolleri { display: flex; flex-wrap: wrap; align-items: center; column-gap: 10px; }
.katalog-yolu, .katalog-sayfalama { display: flex; gap: 10px 16px; flex-wrap: wrap; }
.katalog-sayfalama { justify-content: '\\203a'; margin-block: 30px 12px; }
.katalog-urun-izgarasi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; }
@media (max-width: 950px) { .katalog-urun-izgarasi { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 690px) { .katalog-urun-izgarasi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; } }
.daha-fazla { display: grid; justify-items: center; gap: 14px; margin: 32px auto; color: #014e2e; }
.daha-fazla button { background: #014e2e; color: white; padding: 14px 44px; border: none; cursor: pointer; }
.daha-fazla button:hover { background: #073c28; }
</style>
