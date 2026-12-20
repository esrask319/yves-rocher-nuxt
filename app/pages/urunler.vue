<script setup lang="ts">
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi('Tüm ürünler')
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle" />
</template>
