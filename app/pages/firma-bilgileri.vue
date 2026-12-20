<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'

const sayfa = useBilgiSayfasi('firma')
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <h2>Proje bilgileri</h2>
    <p>Bu ders projesi ürün listeleme, sepet ve örnek sipariş akışlarını göstermek için hazırlanmıştır.</p>
    <h2>İletişim ve hizmetler</h2>
    <p><NuxtLink to="/iletisim">İletişim</NuxtLink> formunda örnek mesajını önizleyebilirsin. Temsili şubeler ve saatleri <NuxtLink to="/magazalar">mağaza rehberinde</NuxtLink> yer alır.</p>
    <p><NuxtLink to="/gizlilik-politikasi">Deneme hesap verilerinin nasıl işlendiğini incele.</NuxtLink></p>
  </BilgiSayfasi>
</template>
