<script setup lang="ts">
import { onMounted } from 'vue'
import { magazaDuyurulari } from '~/data/magaza-duyurulari'

const baslik = 'Bildirimler'
const aciklama = 'Katalog, kampanya ve üyelik duyurularına ulaş.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })
const okundu = useState('magaza-duyurulari-okundu', () => false)
onMounted(() => { okundu.value = true })
</script>

<template>
  <main class="icerik duyuru-sayfasi">
    <NuxtLink to="/">Ana sayfa</NuxtLink>
    <h1>{{ baslik }}</h1>
    <ul>
      <li v-for="duyuru in magazaDuyurulari" :key="duyuru.yol">
        <NuxtLink :to="duyuru.yol">{{ duyuru.baslik }}</NuxtLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.duyuru-sayfasi { max-width: 760px; }
ul { margin: 0; padding: 0; list-style: none; border-block-start: 1px solid #c9d9ce; }
li { border-block-end: 1px solid #c9d9ce; }
li a { display: block; padding: 16px 0; color: #014e2e; text-underline-offset: 3px; }
</style>
