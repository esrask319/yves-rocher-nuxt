<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('islemRehberi')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <ol>
      <li><NuxtLink to="/urunler">Ürünleri incele</NuxtLink> ve seçtiklerini sepete ekle.</li>
      <li><NuxtLink to="/sepet">Sepetini aç</NuxtLink>, adetleri ve toplamı kontrol et.</li>
      <li id="teslimat">Hesabına giriş yaptıktan sonra örnek teslimat adresini seç ve kargo seçeneğini kontrol et.</li>
      <li id="odeme">Ödeme adımında deneme siparişinin özetini kontrol edip siparişi onayla.</li>
      <li><NuxtLink to="/siparislerim">Siparişlerim</NuxtLink> sayfasından sipariş durumunu görüntüle.</li>
    </ol>
  </BilgiSayfasi>
</template>
