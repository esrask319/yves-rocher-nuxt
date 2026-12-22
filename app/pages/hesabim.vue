<script setup lang="ts">
import { computed } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import { useFavorilerStore } from '~/stores/favoriler'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Hesabım', meta: [{ name: 'robots', content: 'noindex' }] })

const favoriler = useFavorilerStore()
const baglantilar = computed(() => [
  { ad: 'Sıkça Sorulan Sorular', yol: '/sss', simge: 'soru' },
  { ad: 'Sipariş Takibi', yol: '/siparislerim', simge: 'kamyon' },
  { ad: 'YR Kart Ayrıcalıkları', yol: '/yr-club', simge: 'kart' },
  { ad: 'Puanlarım', yol: '/puanlarim', simge: 'puan' },
  { ad: 'Favorilerim (' + favoriler.favoriler.length + ')', yol: '/favorilerim', simge: 'kalp' },
  { ad: 'Bana Özel Kampanyalar', yol: '/kampanyalar', simge: 'kampanya' },
] as const)
</script>

<template>
  <main>
    <h1 class="sr-only">Hesabım</h1>
    <ul class="hesap-baglantilari">
      <li v-for="baglanti in baglantilar" :key="baglanti.yol">
        <NuxtLink :to="baglanti.yol"><Simge :ad="baglanti.simge" />{{ baglanti.ad }}</NuxtLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.hesap-baglantilari { margin: 24px 0 0; padding: 0; list-style: none; }
li + li { border-top: 1px solid #ddd; }
a { display: flex; align-items: center; gap: 10px; min-height: 56px; color: #000; font-size: 20px; font-weight: 700; line-height: 1.2; text-decoration: none; }
a:hover { color: #014e2e; }
svg { flex: none; width: 27px; height: 27px; color: #014e2e; }
</style>
