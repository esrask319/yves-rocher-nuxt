<script setup lang="ts">
import { computed, ref } from 'vue'

const baslik = 'Cilt Bakımı Rehberi'
const aciklama = 'Bakım adımını seçerek ilgili ürün kategorisine geç.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })

const secenekler = {
  temizleme: { ad: 'Temizleyiciler', yol: '/kategori/yuz-temizleyiciler' },
  nemlendirme: { ad: 'Nemlendiriciler', yol: '/kategori/yuz-nemlendiricileri' },
  serum: { ad: 'Serumlar', yol: '/kategori/yuz-serumlari' },
} as const

const secim = ref<keyof typeof secenekler | ''>('')
const sonuc = computed(() => secim.value ? secenekler[secim.value] : undefined)
</script>

<template>
  <main class="icerik cilt-rehberi">
    <NuxtLink to="/">Ana sayfa</NuxtLink>
    <h1>{{ baslik }}</h1>
    <p>{{ aciklama }}</p>
    <fieldset>
      <legend>Hangi bakım adımı için ürün arıyorsun?</legend>
      <label v-for="(secenek, anahtar) in secenekler" :key="anahtar">
        <input v-model="secim" type="radio" name="bakim" :value="anahtar">
        {{ secenek.ad }}
      </label>
    </fieldset>
    <p v-if="sonuc">
      <NuxtLink :to="sonuc.yol">{{ sonuc.ad }} kategorisini incele</NuxtLink>
    </p>
  </main>
</template>

<style scoped>
h1 { margin: 26px 0 18px; color: #014e2e; font-size: 26px; }
.cilt-rehberi { max-width: 760px; }
fieldset { display: grid; gap: 12px; margin-block: 20px; padding: 16px; border: 1px solid #c9d9ce; }
label { display: flex; gap: 8px; align-items: center; }
a { color: #014e2e; text-underline-offset: 3px; }
</style>
