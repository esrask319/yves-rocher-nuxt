<script setup lang="ts">
import { computed } from 'vue'
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const kod = computed(() => props.error.statusCode || 500)
const bulunamadi = computed(() => kod.value === 404)
const baslik = computed(() => bulunamadi.value ? 'Sayfa bulunamadı' : 'Bir sorun oluştu')
const aciklama = computed(() => bulunamadi.value
  ? 'Bu adres değişmiş olabilir. Ana sayfadan veya kategorilerden devam edebilirsin.'
  : 'Sayfa şu anda açılmıyor. Ana sayfaya dönebilir veya yardım bölümünü açabilirsin.')
const baglantilar = computed(() => [
  { yol: '/', ad: 'Ana sayfaya dön' },
  bulunamadi.value ? { yol: '/kategori', ad: 'Kategorileri aç' } : { yol: '/sss', ad: 'Yardımı aç' },
])

useSeoMeta({ title: baslik, robots: 'noindex, nofollow' })

function devamEt(event: MouseEvent, yol: string) {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  return clearError({ redirect: yol })
}
</script>

<template>
  <main class="hata-sayfasi" aria-labelledby="hata-basligi">
    <p class="hata-kodu">{{ kod }}</p>
    <h1 id="hata-basligi">{{ baslik }}</h1>
    <p>{{ aciklama }}</p>
    <nav aria-label="Devam seçenekleri">
      <NuxtLink v-for="baglanti in baglantilar" :key="baglanti.yol" :to="baglanti.yol" custom v-slot="{ href }">
        <a :href="href ?? undefined" @click="devamEt($event, baglanti.yol)">{{ baglanti.ad }}</a>
      </NuxtLink>
    </nav>
  </main>
</template>

<style scoped>
.hata-sayfasi { display: flex; box-sizing: border-box; min-height: 100vh; flex-direction: column; align-items: center; justify-content: center; padding: 24px; background: #fff; line-height: 1.6; text-align: center; }
.hata-kodu { margin: 0; color: #014e2e; font-size: clamp(40px, 8vw, 76px); font-weight: 700; line-height: 1; }
h1 { margin: 16px 0 8px; }
nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 24px; }
a { padding: 8px 14px; border: 1px solid #014e2e; color: #014e2e; }
a:first-child { background: #014e2e; color: #fff; }
</style>
