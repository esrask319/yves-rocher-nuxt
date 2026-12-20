<script setup lang="ts">
import KatalogUrunListesi from '~/components/organisms/KatalogUrunListesi.vue'
import { useKatalogSayfasi } from '~/composables/useKatalogSayfasi'
import { useSepetStore } from '~/stores/sepet'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'

definePageMeta({ key: route => route.path })

const sepet = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu } = useKatalogSayfasi('Marka', 'marka')
const { data, status, error, refresh } = await istek
if (import.meta.server && error.value) setResponseStatus(error.value.statusCode ?? 503)

const dizin = { ad: 'Markalar', yol: '/marka' }
</script>

<template>
  <KatalogUrunListesi :baslik="baslik" :yol="listeYolu" :filtreler="filtreler"
    :favori-idleri="favoriler.favoriIdleri" @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele"
    :veri="data" :durum="status" :hata-kodu="error?.statusCode" :dizin="dizin" bulunamadi-basligi="Marka bulunamadı"
    @filtrele="filtrele" @temizle="filtreleriTemizle" @yenile="refresh()" @sepete-ekle="sepet.sepeteEkle" />
</template>
