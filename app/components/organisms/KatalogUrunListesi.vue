<script setup lang="ts">
import { computed } from 'vue'
import type { AsyncDataRequestStatus } from '#app'
import KatalogFiltreAlani from '~/components/organisms/KatalogFiltreAlani.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import type { KatalogFiltreleri, KatalogSayfaYaniti } from '~/types/katalog'
import type { UrunKartiVerisi } from '~/types/urun'
import { katalogSorguParametreleri, urunDetayYolu } from '~/utils/katalog-yollari'

const props = defineProps<{
  baslik: string
  yol: string
  filtreler: KatalogFiltreleri
  durum: AsyncDataRequestStatus
  veri?: KatalogSayfaYaniti | null
  hataKodu?: number
  dizin?: { ad: string, yol: string }
  bulunamadiBasligi?: string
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
const sayfaSayisi = computed(() => liste.value ? Math.ceil(liste.value.toplam / liste.value.limit) : 0)

function sayfaYolu(numara: number) {
  return {
    path: props.yol,
    query: { ...katalogSorguParametreleri(props.filtreler), sayfa: numara > 1 ? numara : undefined },
  }
}
</script>

<template>
  <main class="icerik katalog-urun-sayfasi">
    <nav class="katalog-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">Ana sayfa</NuxtLink>
      <NuxtLink v-if="dizin" :to="dizin.yol">{{ dizin.ad }}</NuxtLink>
    </nav>
    <h1>{{ hataKodu === 404 ? (bulunamadiBasligi ?? 'Katalog bulunamadı') : baslik }}</h1>
    <p v-if="veri?.grup?.aciklama">{{ veri.grup.aciklama }}</p>
    <p v-if="veri?.grup?.ornek">Bu marka ve ürünleri ders projesi için oluşturulmuş örnek verilerdir.</p>
    <slot name="grup-bilgisi" />

    <KatalogFiltreAlani v-if="hataKodu !== 404" :filtreler="filtreler"
      @uygula="emit('filtrele', $event)" @temizle="emit('temizle')" />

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
      <p role="status">{{ liste.toplam }} ürün</p>
      <div v-if="liste.urunler.length" class="katalog-urun-izgarasi" aria-label="Katalog ürünleri">
        <UrunKarti v-for="urun in liste.urunler" :key="urun.id" :urun="urun" koleksiyon-ozel
          :detay-adresi="urunDetayYolu(urun.id)" :favori-goster="Boolean(favoriIdleri)" :favoride="favoriIdleri?.has(urun.id)"
          hizli-inceleme @hizli-incele="(urun, yol) => emit('hizli-incele', urun, yol)"
          @sepete-ekle="emit('sepete-ekle', $event)" @favori-degistir="emit('favori-degistir', $event)" />
      </div>
      <p v-else>Bu sayfada ürün yok. <NuxtLink :to="sayfaYolu(1)">İlk sayfaya dön</NuxtLink>.</p>
      <nav v-if="sayfaSayisi > 1 && liste.sayfa <= sayfaSayisi" class="katalog-sayfalama" aria-label="Katalog sayfaları">
        <NuxtLink v-if="liste.sayfa > 1" :to="sayfaYolu(liste.sayfa - 1)">Önceki sayfa</NuxtLink>
        <span>Sayfa {{ liste.sayfa }} / {{ sayfaSayisi }}</span>
        <NuxtLink v-if="liste.sayfa < sayfaSayisi" :to="sayfaYolu(liste.sayfa + 1)">Sonraki sayfa</NuxtLink>
      </nav>
    </template>
  </main>
</template>

<style scoped>
.katalog-urun-sayfasi { max-width: 1370px; }
.katalog-yolu, .katalog-sayfalama { display: flex; gap: 10px 16px; flex-wrap: wrap; }
.katalog-sayfalama { justify-content: center; margin-block: 30px 12px; }
.katalog-urun-izgarasi { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; }
@media (max-width: 950px) { .katalog-urun-izgarasi { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 690px) { .katalog-urun-izgarasi { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; } }
</style>
