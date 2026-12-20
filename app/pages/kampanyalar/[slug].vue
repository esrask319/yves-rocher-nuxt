<script setup lang="ts">
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import type { KampanyaOzeti } from '~/types/katalog'

definePageMeta({ key: route => route.path })

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi<KampanyaOzeti>('Kampanya', 'kampanya')
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const dizin = { ad: 'Kampanyalar', yol: '/kampanyalar' }
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode" :dizin="dizin" bulunamadi-basligi="Kampanya bulunamadı"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle">
    <template #grup-bilgisi>
      <section v-if="data?.grup" class="kampanya-detayi" aria-label="Kampanya bilgileri">
        <img :src="data.grup.gorsel.src" :alt="data.grup.gorsel.alt">
        <details v-if="data.grup.kosullar.length">
          <summary>Kampanya koşulları</summary>
          <ul>
            <li v-for="kosul in data.grup.kosullar" :key="kosul">{{ kosul }}</li>
          </ul>
        </details>
      </section>
    </template>
  </KatalogUrunListesi>
</template>

<style scoped>
.kampanya-detayi img { display: block; max-width: 100%; max-height: 260px; margin-block: 18px; object-fit: contain; }
summary { cursor: pointer; }
</style>
