<script setup lang="ts">
import { computed } from 'vue'
import { useSiparisler } from '~/composables/useSiparisler'
import { useKimlikStore } from '~/stores/kimlik'
import { kurusuGoster } from '~/utils/siparis'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Siparişlerim', meta: [{ name: 'robots', content: 'noindex' }] })

const kimlikStore = useKimlikStore()
const { kullanilabilir, listele } = useSiparisler()
const anahtar = computed(() => 'siparislerim-' + (kimlikStore.kullanici?.uid ?? ''))
const { data, status, refresh } = await useAsyncData(anahtar, listele, { server: false, lazy: true })
const siparisler = computed(() => kimlikStore.oturumAcik ? (data.value ?? []) : [])
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' })
</script>

<template>
  <main class="icerik">
    <NuxtLink to="/hesabim">Hesabım</NuxtLink>
    <h1>Siparişlerim</h1>
    <p v-if="!kullanilabilir" role="status">Siparişlerinizi görmek için Firestore bağlantısı gerekli.</p>
    <p v-else-if="status === 'idle' || status === 'pending'" role="status">Siparişler yükleniyor…</p>
    <div v-else-if="status === 'error'" role="alert">
      <p>Siparişler yüklenemedi.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <p v-else-if="!siparisler.length">Henüz siparişiniz yok.</p>
    <ul v-else class="siparis-listesi">
      <li v-for="siparis in siparisler" :key="siparis.id">
        <NuxtLink :to="'/siparislerim/' + siparis.id">Sipariş {{ siparis.id }}</NuxtLink>
        <p>
          <span v-if="siparis.olusturulma">{{ tarihBicimi.format(siparis.olusturulma) }} · </span>
          Deneme siparişi · {{ kurusuGoster(siparis.toplamKurus) }}
        </p>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.siparis-listesi { display: grid; gap: 10px; padding: 0; list-style: none; }
li { overflow-wrap: anywhere; padding: 12px; border: 1px solid #c9d9ce; }
</style>
