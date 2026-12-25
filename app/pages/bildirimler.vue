<script setup lang="ts">
import BildirimListesi from '~/components/molecules/BildirimListesi.vue'
import { useBildirimler } from '~/composables/useBildirimler'

const baslik = 'Bildirimler'
const aciklama = 'Katalog, kampanya ve üyelik duyurularına ulaş.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })
const { okunmamislar, oku } = useBildirimler()
</script>

<template>
  <main class="icerik duyuru-sayfasi">
    <nav class="sayfa-yolu" aria-label="Sayfa yolu"><NuxtLink to="/">Anasayfa</NuxtLink> &gt; <span aria-current="page">{{ baslik }}</span></nav>
    <h1>{{ baslik }}</h1>
    <div class="duyuru-kutusu"><BildirimListesi :bildirimler="okunmamislar" @sec="oku" /></div>
  </main>
</template>

<style scoped>
.duyuru-sayfasi { max-width: 760px; font-family: Montserrat, Arial, sans-serif; }
.sayfa-yolu { font-size: 13px; }
.sayfa-yolu a { color: inherit; text-decoration: none; }
.sayfa-yolu a:hover { text-decoration: underline; }
h1 { margin: 26px 0 18px; color: #014e2e; font: 700 26px/1.2 Montserrat, Arial, sans-serif; }
.duyuru-kutusu { padding: 16px; border-radius: 14px; background: #dfede0; }
</style>
