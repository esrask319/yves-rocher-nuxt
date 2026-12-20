<script setup lang="ts">
import type { AsyncDataRequestStatus } from '#app'
import type { KatalogGrubuOzeti } from '~/types/katalog'

defineProps<{
  baslik: string
  yol: string
  gruplar?: KatalogGrubuOzeti[]
  durum: AsyncDataRequestStatus
}>()
const emit = defineEmits<{ yenile: [] }>()
</script>

<template>
  <main class="icerik katalog-dizini">
    <nav class="katalog-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">Ana sayfa</NuxtLink>
      <NuxtLink to="/urunler">Tüm ürünler</NuxtLink>
    </nav>
    <h1>{{ baslik }}</h1>
    <p v-if="durum === 'pending' || durum === 'idle'" role="status">Katalog yükleniyor…</p>
    <div v-else-if="durum === 'error'" role="alert">
      <p>Katalog şu anda yüklenemiyor.</p>
      <button type="button" @click="emit('yenile')">Tekrar dene</button>
    </div>
    <p v-else-if="!gruplar?.length" role="status">Katalogda kayıt bulunamadı.</p>
    <ul v-else class="katalog-dizin-listesi">
      <li v-for="grup in gruplar" :key="grup.slug">
        <h2><NuxtLink :to="yol + '/' + grup.slug">{{ grup.ad }}</NuxtLink></h2>
        <p>{{ grup.aciklama }}</p>
        <p>{{ grup.urunAdedi }} ürün<span v-if="grup.ornek"> · Örnek marka</span></p>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.katalog-dizini { max-width: 1180px; }
.katalog-yolu { display: flex; flex-wrap: wrap; gap: 8px 16px; }
.katalog-dizin-listesi { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; padding: 0; list-style: none; }
li { padding: 16px; border: 1px solid #d1ddd3; }
h2 { margin: 0; font-size: 19px; }
p:last-child { margin-bottom: 0; }
</style>
