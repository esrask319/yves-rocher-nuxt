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
    <NuxtLink to="/">Ana sayfa</NuxtLink>
    <h1>{{ baslik }}</h1>
    <div class="duyuru-kutusu"><BildirimListesi :bildirimler="okunmamislar" @sec="oku" /></div>
  </main>
</template>

<style scoped>
.duyuru-sayfasi { max-width: 760px; }
.duyuru-kutusu { padding: 16px; background: #dfede0; }
</style>
