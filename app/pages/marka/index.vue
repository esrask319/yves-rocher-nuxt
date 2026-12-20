<script setup lang="ts">
import KatalogDizini from '~/components/organisms/KatalogDizini.vue'
import type { KatalogDizinYaniti } from '~/types/katalog'

const baslik = 'Markalar'
const aciklama = 'Ders projesinin kataloğundaki markaları ve örnek marka ürünlerini inceleyin.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })

const { data, status, error, refresh } = await useFetch<KatalogDizinYaniti>('/api/markalar', { lazy: true })
if (import.meta.server && error.value) setResponseStatus(503)
</script>

<template>
  <KatalogDizini :baslik="baslik" yol="/marka" :gruplar="data?.gruplar" :durum="status" @yenile="refresh()" />
</template>
