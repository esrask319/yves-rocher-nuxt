<script setup lang="ts">
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'

definePageMeta({ layout: 'hesap' })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })

const favoriler = useFavorilerStore()
const kimlik = useKimlikStore()
const tabanYolu = useRuntimeConfig().app.baseURL

function gorselYolu(gorsel: string) {
  return gorsel.startsWith('/') ? tabanYolu + gorsel.slice(1) : gorsel
}
</script>

<template>
  <main class="icerik favoriler-sayfasi">
    <h1>Favorilerim</h1>
    <p v-if="!kimlik.oturumAcik">
      Favorilerini hesabında saklamak için <NuxtLink to="/giris?devam=favorilerim">giriş yap</NuxtLink>.
    </p>
    <p v-if="favoriler.durum === 'yukleniyor'" role="status">Favoriler yükleniyor…</p>
    <p v-if="favoriler.hata" role="alert">{{ favoriler.hata }}</p>
    <button v-if="favoriler.durum === 'hata'" type="button" @click="favoriler.yenidenYukle()">Tekrar dene</button>
    <ul v-if="favoriler.favoriler.length" class="favori-listesi">
      <li v-for="urun in favoriler.favoriler" :key="urun.id">
        <NuxtLink :to="urun.yol" class="favori-urun">
          <img v-if="urun.gorsel" :src="gorselYolu(urun.gorsel)" alt="" loading="lazy">
          <span>{{ urun.ad }}</span>
        </NuxtLink>
        <button type="button" :aria-label="urun.ad + ' favorilerden çıkar'" @click="favoriler.kaldir(urun.id)">Çıkar</button>
      </li>
    </ul>
    <p v-else-if="favoriler.durum === 'yerel' || favoriler.durum === 'hazir'">
      Favori listen boş. <NuxtLink to="/urunler">Ürünleri keşfet</NuxtLink>.
    </p>
  </main>
</template>

<style scoped>
.favoriler-sayfasi { max-width: 840px; }
.favori-listesi { display: grid; gap: 10px; padding: 0; list-style: none; }
.favori-listesi li, .favori-urun { display: flex; align-items: center; gap: 12px; }
.favori-listesi li { justify-content: space-between; padding: 12px; border: 1px solid #d1ddd3; }
.favori-urun img { width: 54px; height: 54px; object-fit: contain; }
.favori-urun span { overflow-wrap: anywhere; }
button { padding: 7px; font: inherit; cursor: pointer; }
</style>
