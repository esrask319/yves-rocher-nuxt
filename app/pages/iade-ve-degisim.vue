<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('iade')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Deneme talebini hazırla</h2>
    <ol>
      <li><NuxtLink to="/siparislerim">Siparişlerim</NuxtLink> sayfasında ilgili deneme siparişini aç.</li>
      <li>Sipariş numarasıyla birlikte hangi ürün için iade veya değişim istediğini belirle.</li>
      <li><NuxtLink to="/iletisim">İletişim</NuxtLink> sayfasında <strong>İade ve değişim</strong> konusunu seçip örnek talebini önizle.</li>
    </ol>

    <h2>Sipariş özetini kontrol et</h2>
    <p>
      Sipariş detayında kayıtlı ürün adedini, seçilen kargo yöntemini ve sipariş toplamını bulabilirsin.
      Bu adımları ders projesinin deneme verileriyle uygulayabilirsin.
    </p>
  </BilgiSayfasi>
</template>
