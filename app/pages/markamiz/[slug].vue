<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import MarkaSayfasi from '~/components/organisms/MarkaSayfasi.vue'
import markaSayfalari from '~/data/marka-sayfalari.json'
import type { MarkaSayfasiIcerigi } from '~/types/marka'

definePageMeta({ key: route => route.path })

const kariyer = {
  yol: '/markamiz/kariyer',
  baslik: 'Mağaza Ekibi',
  aciklama: 'Örnek bir kozmetik mağazasındaki çalışma alanlarını tanı.',
}

const slug = String(useRoute().params.slug)
const { hakkimizda: _, ...sayfalar } = markaSayfalari
const markaSayfasi = Object.hasOwn(sayfalar, slug) ? (sayfalar as Record<string, MarkaSayfasiIcerigi>)[slug] : undefined
if (!markaSayfasi && slug !== 'kariyer') throw createError({ statusCode: 404, statusMessage: 'Marka sayfasi bulunamadi' })

const baslik = markaSayfasi ? markaSayfasi.baslik.join(' ').trim() : kariyer.baslik
const aciklama = markaSayfasi?.aciklama ?? kariyer.aciklama
useSeoMeta({ title: baslik, description: aciklama, ogTitle: baslik, ogDescription: aciklama })
</script>

<template>
  <MarkaSayfasi v-if="markaSayfasi" :sayfa="markaSayfasi" />
  <BilgiSayfasi v-else :sayfa="kariyer">
    <p>Mağaza ekibi ürünleri düzenler, müşterilere katalogda yol gösterir ve örnek teslimat işlemlerini takip eder. Bu sayfa ders projesindeki mağaza görevlerini tanıtır.</p>
    <p><NuxtLink to="/magazalar">Örnek mağazaları incele</NuxtLink></p>
  </BilgiSayfasi>
</template>
