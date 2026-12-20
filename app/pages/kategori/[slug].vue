<script setup lang="ts">
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { altKategoriBaglantilari, ustKategoriBaglantisi } from '~/utils/katalog-yollari'

definePageMeta({ key: route => route.path })

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi('Kategori', 'kategori')
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const rotaSlug = useRoute().params.slug
const slug = typeof rotaSlug === 'string' ? rotaSlug : ''
const altKategoriler = altKategoriBaglantilari(slug)
const dizin = ustKategoriBaglantisi(slug) ?? { ad: 'Kategoriler', yol: '/kategori' }
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode" :dizin="dizin" bulunamadi-basligi="Kategori bulunamadı"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle">
    <template #grup-bilgisi>
      <nav v-if="altKategoriler.length" class="kategori-alt-baglantilar" aria-label="Alt kategoriler">
        <NuxtLink v-for="kategori in altKategoriler" :key="kategori.yol" :to="kategori.yol">
          {{ kategori.ad }}
        </NuxtLink>
      </nav>
    </template>
  </KatalogUrunListesi>
</template>

<style scoped>
.kategori-alt-baglantilar { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 16px; }
.kategori-alt-baglantilar a { padding: 8px 12px; border: 1px solid #bbcfbf; color: #014e2e; }
.kategori-alt-baglantilar a:hover { background: #e8f1e7; }
</style>
