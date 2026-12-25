<script setup lang="ts">
import type { KatalogKarti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'

defineProps<{ urun: KatalogKarti, eklenebilir: boolean }>()
const emit = defineEmits<{ incele: [], 'sepete-ekle': [urun: KatalogKarti] }>()
</script>

<template>
  <article class="asistan-urun-karti">
    <img :src="urun.gorsel" alt="" width="76" height="96" />
    <div>
      <h3>{{ urun.kartAdi ?? urun.ad }}</h3>
      <p>{{ urun.miktar }}</p>
      <p><strong>{{ urun.fiyat?.toFixed(2) }} TL</strong></p>
      <div class="asistan-urun-eylemleri">
        <NuxtLink :to="urunDetayYolu(urun.id)" @click="emit('incele')">Ürünü İncele</NuxtLink>
        <button type="button" :disabled="!eklenebilir" @click="emit('sepete-ekle', urun)">Sepete Ekle</button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.asistan-urun-karti { display: flex; gap: 10px; padding: 10px; border: 1px solid #e8e8e8; border-radius: 8px; font-size: 13px; }
img { flex: none; object-fit: contain; }
h3 { margin: 0 0 5px; font-size: 13px; }
p { margin: 0 0 3px; }
.asistan-urun-eylemleri { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.asistan-urun-eylemleri > * { padding: 7px 10px; border: 1px solid #23492f; border-radius: 16px; background: #23492f; color: #fff; font: inherit; font-size: 12px; font-weight: 600; text-decoration: none; cursor: pointer; }
.asistan-urun-eylemleri > button { background: #fff; color: #23492f; }
.asistan-urun-eylemleri > button:disabled { opacity: .5; cursor: default; }
</style>
