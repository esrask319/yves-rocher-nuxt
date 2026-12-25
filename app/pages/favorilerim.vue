<script setup lang="ts">
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import FavoriDugmesi from '~/components/atoms/FavoriDugmesi.vue'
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
  <main>
    <h1><NuxtLink to="/hesabim" aria-label="Hesabıma dön" />Favorilerim</h1>
    <p v-if="!kimlik.oturumAcik">
      Favorilerinizi hesabınızda saklamak için <NuxtLink to="/giris?devam=favorilerim">giriş yapın</NuxtLink>.
    </p>
    <Yukleniyor v-if="favoriler.durum === 'yukleniyor'" mesaj="Favoriler yükleniyor…" />
    <p v-if="favoriler.hata" role="alert">{{ favoriler.hata }}</p>
    <button v-if="favoriler.durum === 'hata'" type="button" class="hesap-dugmesi" @click="favoriler.yenidenYukle()">Tekrar dene</button>
    <ul v-if="favoriler.favoriler.length" class="hesap-kartlari favori-listesi">
      <li v-for="urun in favoriler.favoriler" :key="urun.id" class="hesap-karti">
        <NuxtLink :to="urun.yol">
          <img v-if="urun.gorsel" :src="gorselYolu(urun.gorsel)" alt="" loading="lazy">
          <span>{{ urun.ad }}</span>
        </NuxtLink>
        <FavoriDugmesi secili :urun-adi="urun.ad" @degistir="favoriler.kaldir(urun.id)" />
      </li>
    </ul>
    <p v-else-if="favoriler.durum === 'yerel' || favoriler.durum === 'hazir'" class="favori-yok">Favorilerinizde ürün bulunmamaktadır.</p>
  </main>
</template>

<style scoped>
.favori-listesi { grid-template-columns: repeat(auto-fill, minmax(min(100%, 200px), 1fr)); }
li { position: relative; text-align: center; }
li a { display: grid; justify-items: center; gap: 12px; color: #000; font-weight: 600; line-height: 1.3; text-decoration: none; }
li a:hover span { text-decoration: underline; }
li img { width: 150px; height: 150px; object-fit: contain; }
li button { position: absolute; top: 8px; right: 8px; }
.favori-yok { color: #808080; }
</style>
