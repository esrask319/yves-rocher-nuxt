<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('hakkimizda')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Mağaza demosu</h2>
    <p>
      Bu mağaza Web Programlama dersi için hazırlandı. Ürün keşfinden sipariş onayına kadar
      bir kozmetik mağazasında karşılaşabileceğin adımları örnek verilerle deneyebilirsin.
    </p>

    <h2>Kataloğu keşfet</h2>
    <p>
      <NuxtLink to="/kategori">Kategoriler</NuxtLink> sayfasından bakım, makyaj ve koku ürünlerini karşılaştır.
      Ürün detayında fiyatı, mevcut seçenekleri ve benzer ürünleri görebilirsin.
      Seçili ürünlerin koşulları <NuxtLink to="/kampanyalar">Kampanyalar</NuxtLink> sayfasında yer alır.
    </p>

    <h2>Deneme siparişini takip et</h2>
    <p>
      Sepetini hazırladıktan sonra bir örnek teslimat adresi ve kargo yöntemi seç.
      Onaylanan deneme siparişini <NuxtLink to="/siparislerim">Siparişlerim</NuxtLink> bölümünden açabilirsin.
    </p>
  </BilgiSayfasi>
</template>
