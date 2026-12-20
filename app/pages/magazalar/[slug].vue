<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import magazaVerisi from '~/data/ornek-magazalar.json'
import type { MagazaKaydi } from '~/types/magaza'

definePageMeta({ key: route => route.path })

const slug = useRoute().params.slug
const magazalar: MagazaKaydi[] = magazaVerisi
const magaza = magazalar.find(kayit => kayit.slug === slug)
if (!magaza) throw createError({ statusCode: 404, statusMessage: 'Magaza bulunamadi' })

const sayfa = {
  yol: '/magazalar/' + magaza.slug,
  baslik: magaza.ad,
  aciklama: magaza.ilce + ', ' + magaza.sehir + ' için örnek mağaza bilgileri.',
}
useSeoMeta({
  title: sayfa.baslik,
  description: sayfa.aciklama,
  ogTitle: sayfa.baslik,
  ogDescription: sayfa.aciklama,
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <p><NuxtLink :to="{ path: '/magazalar', query: { sehir: magaza.sehir } }">{{ magaza.sehir }} listesini aç</NuxtLink></p>
    <dl class="magaza-detaylari">
      <dt>Temsili adres</dt>
      <dd>{{ magaza.adres }}, {{ magaza.ilce }} / {{ magaza.sehir }}</dd>
      <dt>Temsili çalışma saatleri</dt>
      <dd>{{ magaza.calismaSaatleri }}</dd>
    </dl>
    <h2>Örnek hizmetler</h2>
    <ul>
      <li v-for="hizmet in magaza.hizmetler" :key="hizmet">{{ hizmet }}</li>
    </ul>
  </BilgiSayfasi>
</template>

<style scoped>
.magaza-detaylari dt { font-weight: 700; }
.magaza-detaylari dd { margin: 0 0 14px; }
</style>
