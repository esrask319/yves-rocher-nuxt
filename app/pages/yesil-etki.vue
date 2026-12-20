<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('yesilEtki')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Ürün seçerken neleri karşılaştırabilirsin?</h2>
    <dl>
      <dt>Ambalaj</dt>
      <dd>Malzeme türünü ve ambalajın bulunduğun yerde nasıl ayrıştırıldığını kontrol et.</dd>
      <dt>Doldurma seçeneği</dt>
      <dd>Tekrar kullanılabilen kabın yedek ambalaj seçeneği olup olmadığına bak.</dd>
      <dt>Kullanım miktarı</dt>
      <dd>Ürün boyutunu kullanım sıklığına göre seçerek fazla ürün alımını azalt.</dd>
    </dl>
    <p>Bu rehber ders projesi için hazırlanan örnek ürün karşılaştırmalarını içerir.</p>
    <p><NuxtLink to="/kategori/sampuanlar">Şampuan ve yedek ambalaj seçeneklerini incele</NuxtLink></p>
  </BilgiSayfasi>
</template>

<style scoped>
dt { font-weight: 700; }
dd { margin: 0 0 14px; }
</style>
