<script setup lang="ts">
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import Simge from '~/components/atoms/Simge.vue'
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import { useSiparisGecmisi } from '~/composables/useSiparisGecmisi'
import { kurusuGoster } from '~/utils/siparis'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Siparişlerim', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, siparisler, status, refresh } = useSiparisGecmisi()
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long' })
</script>

<template>
  <main>
    <h1 class="sr-only">Siparişlerim</h1>
    <p v-if="!kullanilabilir" role="status">Siparişlerinizi görmek için Firestore bağlantısı gerekli.</p>
    <Yukleniyor v-else-if="status === 'idle' || status === 'pending'" mesaj="Siparişler yükleniyor…" />
    <div v-else-if="status === 'error'" role="alert">
      <p>Siparişler yüklenemedi.</p>
      <button type="button" class="hesap-dugmesi" @click="refresh()">Tekrar dene</button>
    </div>
    <div v-else-if="!siparisler.length" class="siparis-yok">
      <span><Simge ad="canta" /></span>
      <h2>Henüz görüntülenecek siparişiniz yok</h2>
      <p>Verilmiş bir siparişiniz bulunmadığı için sipariş geçmişinizi görüntüleyemiyoruz.</p>
    </div>
    <ul v-else class="hesap-kartlari">
      <li v-for="siparis in siparisler" :key="siparis.id" class="hesap-karti siparis-karti">
        <div>
          <h2>{{ siparis.olusturulma ? tarihBicimi.format(siparis.olusturulma) : 'Yeni sipariş' }}</h2>
          <p>Sipariş no {{ siparis.id }}</p>
          <p>Deneme siparişi · <strong>{{ kurusuGoster(siparis.toplamKurus) }}</strong></p>
          <NuxtLink class="hesap-islemi" :to="'/siparislerim/' + siparis.id">Sipariş detayı</NuxtLink>
        </div>
        <div class="siparis-gorselleri">
          <UrunGorseli v-for="kalem in siparis.kalemler.slice(0, 3)" :key="kalem.urunId" :src="kalem.gorsel" :alt="kalem.ad" />
        </div>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.siparis-yok { display: grid; justify-items: center; padding: 40px 16px 42px; border: 1px solid #ddd; border-radius: 12px; text-align: center; }
.siparis-yok span { display: grid; place-items: center; width: 56px; height: 56px; margin-bottom: 16px; border-radius: 50%; background: #e5eee7; color: #014e2e; }
.siparis-yok p { max-width: 370px; margin: 0; color: #666; }
.siparis-karti { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; }
.siparis-gorselleri { display: flex; gap: 10px; }
.siparis-gorselleri > * { width: 64px; height: 64px; object-fit: contain; font-size: 10px; }
</style>
