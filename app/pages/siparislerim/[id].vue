<script setup lang="ts">
import { useSiparisDetayi } from '~/composables/useSiparisDetayi'
import { kargoSecenekleri, kurusuGoster } from '~/utils/siparis'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Sipariş detayı', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, siparis, status, refresh } = useSiparisDetayi()
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' })
</script>

<template>
  <main class="icerik">
    <NuxtLink to="/siparislerim">Siparişlerim</NuxtLink>
    <h1>Sipariş detayı</h1>
    <p v-if="!kullanilabilir" role="status">Sipariş kaydını görmek için Firestore bağlantısı gerekli.</p>
    <p v-else-if="status === 'idle' || status === 'pending'" role="status">Sipariş yükleniyor…</p>
    <div v-else-if="status === 'error'" role="alert">
      <p>Sipariş yüklenemedi.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <template v-else-if="siparis">
      <p>Sipariş no {{ siparis.id }}</p>
      <p v-if="siparis.olusturulma">{{ tarihBicimi.format(siparis.olusturulma) }}</p>
      <h2>Ürünler</h2>
      <ul>
        <li v-for="kalem in siparis.kalemler" :key="kalem.urunId">
          {{ kalem.ad }} · {{ kalem.adet }} adet · {{ kurusuGoster(kalem.adet * kalem.birimKurus) }}
        </li>
      </ul>
      <h2>Teslimat</h2>
      <p>{{ siparis.adres.alici }} · {{ siparis.adres.acikAdres }} · {{ siparis.adres.ilce }} / {{ siparis.adres.il }}</p>
      <p>{{ kargoSecenekleri.find(secenek => secenek.kod === siparis?.kargoKodu)?.ad }} · {{ kurusuGoster(siparis.kargoKurus) }}</p>
      <p><strong>Toplam {{ kurusuGoster(siparis.toplamKurus) }}</strong></p>
    </template>
    <p v-else>Sipariş bulunamadı.</p>
  </main>
</template>
