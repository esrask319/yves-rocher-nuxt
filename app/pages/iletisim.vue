<script setup lang="ts">
import IletisimFormu from '~/components/molecules/IletisimFormu.vue'
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('iletisim')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Yardım al</h2>
    <ul>
      <li><NuxtLink to="/sss">Alışveriş ve hesapla ilgili sıkça sorulan sorular</NuxtLink></li>
      <li><NuxtLink to="/siparislerim">Deneme siparişlerinin ayrıntıları</NuxtLink></li>
      <li><NuxtLink to="/iade-ve-degisim">İade ve değişim talebi için gerekli bilgiler</NuxtLink></li>
    </ul>

    <h2>Deneme mesajı</h2>
    <p>Bir konu seçip örnek mesajını yaz. Mesajın önizlemesi bu sayfada açılır.</p>
    <IletisimFormu />
  </BilgiSayfasi>
</template>
