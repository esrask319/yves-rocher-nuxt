<script setup lang="ts">
import { computed } from 'vue'
import KatalogDizini from '~/components/organisms/KatalogDizini.vue'
import type { KatalogDizinYaniti } from '~/types/katalog'

const baslik = 'Kategoriler'
const aciklama = 'Bakım, makyaj ve koku kategorilerindeki ürünleri inceleyin.'
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })

const { data, status, error, refresh } = await useFetch<KatalogDizinYaniti>('/api/kategoriler', { lazy: true })
if (import.meta.server && error.value) setResponseStatus(503)
const anaKategoriler = computed(() => data.value?.gruplar.filter(grup => !grup.ustSlug))
</script>

<template>
  <KatalogDizini :baslik="baslik" yol="/kategori" :gruplar="anaKategoriler" :durum="status" @yenile="refresh()" />
</template>
