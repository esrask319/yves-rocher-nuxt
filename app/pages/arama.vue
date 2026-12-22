<script setup lang="ts">
import { computed } from 'vue'
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import type { KatalogFiltreleri, KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { katalogFiltreleriniAl, katalogSorguParametreleri } from '~/utils/katalog-yollari'

const route = useRoute()
const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
// Adreste `q`, ortak katalog bileşenlerinde `ara` kullanılır.
const filtreler = computed(() => katalogFiltreleriniAl({ ...route.query, ara: route.query.q ?? route.query.ara }))
const arama = computed(() => filtreler.value.ara)
const sayfa = computed(() => Math.max(1, Math.trunc(Number(route.query.sayfa)) || 1))

const { data, status, error, refresh } = await useAsyncData(
  () => JSON.stringify(['arama', filtreler.value, sayfa.value]),
  async (_nuxtApp, { signal }) => {
    if (!arama.value) return null
    const liste = await $fetch<KatalogYaniti<KatalogKarti>>('/api/arama', {
      query: { ...katalogSorguParametreleri(filtreler.value), sayfa: sayfa.value, limit: 200 },
      signal,
    })
    return { grup: null, liste }
  },
  { lazy: true },
)
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const aciklama = 'Mağaza kataloğunda ürün adı, seri veya ürün koduyla arama yapın.'
useSeoMeta({
  title: () => arama.value ? arama.value + ' · Arama sonuçları' : 'Ürün ara',
  description: aciklama,
  ogTitle: 'Ürün arama',
  ogDescription: aciklama,
})

function filtrele(yeni: KatalogFiltreleri) {
  const { ara, ...digerleri } = katalogSorguParametreleri(yeni)
  return navigateTo({ path: '/arama', query: { q: ara ?? arama.value, ...digerleri } })
}
</script>

<template>
  <main v-if="!arama" class="icerik">
    <h1>Ürün ara</h1>
    <p>Ürün adı, seri veya ürün kodu aramak için üstteki arama alanını kullanın.</p>
  </main>
  <KatalogUrunListesi v-else baslik="Sonuçlar" yol-adi="Arama sonucu" yol="/arama" :filtreler="filtreler" bakim-katalogu :ilk-adet="48"
    :filtre-gruplari="[]" :veri="data" :durum="status" :hata-kodu="error?.statusCode" :favori-idleri="favoriler.favoriIdleri"
    @filtrele="filtrele" @temizle="navigateTo({ path: '/arama', query: { q: arama } })" @yenile="refresh()"
    @sepete-ekle="sepet.sepeteEkle" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele">
    <template #grup-bilgisi>
      <p v-if="data" class="arama-ozeti">«{{ arama }}» aramanızda {{ data.liste.toplam }} sonuç bulundu</p>
    </template>
    <template #sayfa-sonu>
      <KesifVeAvantajlar class="arama-avantajlari" :baglantilar="[]" :kesif-goster="false" tek-satir />
    </template>
  </KatalogUrunListesi>
</template>

<style scoped>
.arama-ozeti { margin: -10px 0 20px; color: #000; font-size: 15px; }
.arama-avantajlari { margin-block-start: 40px; }
</style>
