<script setup lang="ts">
import { useSiparisDetayi } from '~/composables/useSiparisDetayi'
import { kurusuGoster } from '~/utils/siparis'

definePageMeta({ layout: 'odeme', middleware: 'auth' })
useHead({ title: 'Sipariş onayı', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, siparis, status, refresh } = useSiparisDetayi()
</script>

<template>
  <main>
    <p v-if="!kullanilabilir" role="status">Sipariş kaydını görmek için Firestore bağlantısı gerekli.</p>
    <p v-else-if="status === 'idle' || status === 'pending'" role="status">Sipariş yükleniyor…</p>
    <div v-else-if="status === 'error'" role="alert">
      <p>Sipariş yüklenemedi.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <section v-else-if="siparis">
      <h1>Deneme siparişiniz alındı</h1>
      <p>Sipariş no {{ siparis.id }}</p>
      <p>Toplam {{ kurusuGoster(siparis.toplamKurus) }}</p>
      <NuxtLink :to="'/siparislerim/' + siparis.id">Sipariş detayını gör</NuxtLink>
    </section>
    <p v-else>Sipariş bulunamadı. <NuxtLink to="/siparislerim">Siparişlerime dön</NuxtLink>.</p>
  </main>
</template>
