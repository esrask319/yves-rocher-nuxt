<script setup lang="ts">
import { urunBirimFiyati } from '~/data/yuz-temizleme-urunleri'
import type { Urun } from '~/types/urun'

defineProps<{ urun: Urun, eklenebilir: boolean }>()
const emit = defineEmits<{ incele: [urun: Urun], 'sepete-ekle': [urun: Urun] }>()
</script>

<template>
  <article class="asistan-urun-karti">
    <img :src="urun.gorsel" :alt="urun.ad" />
    <div class="asistan-urun-bilgisi">
      <h3>{{ urun.ad }}</h3>
      <p>{{ urun.hacim }}</p>
      <p>{{ urunBirimFiyati(urun, 1).toFixed(2) }} TL</p>
      <div class="asistan-urun-aksiyonlari">
        <button type="button" @click="emit('incele', urun)">Ürünü İncele</button>
        <button type="button" :disabled="!eklenebilir" @click="emit('sepete-ekle', urun)">Sepete Ekle</button>
      </div>
    </div>
  </article>
</template>
