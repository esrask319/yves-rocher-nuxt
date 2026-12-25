<script setup lang="ts">
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import SiparisOzeti from '~/components/molecules/SiparisOzeti.vue'
import SiparisUrunleri from '~/components/molecules/SiparisUrunleri.vue'
import { useSiparisDetayi } from '~/composables/useSiparisDetayi'
import { adresMetni } from '~/utils/adres'
import { kargoSecenekleri } from '~/utils/siparis'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useHead({ title: 'Sipariş detayı', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, siparis, status, refresh } = useSiparisDetayi()
const tarihBicimi = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' })
</script>

<template>
  <main>
    <h1><NuxtLink to="/siparislerim" aria-label="Siparişlerime dön" />Sipariş detayı</h1>
    <p v-if="!kullanilabilir" role="status">Sipariş kaydını görmek için Firestore bağlantısı gerekli.</p>
    <Yukleniyor v-else-if="status === 'idle' || status === 'pending'" mesaj="Sipariş yükleniyor…" />
    <div v-else-if="status === 'error'" role="alert">
      <p>Sipariş yüklenemedi.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <template v-else-if="siparis">
      <p>Sipariş no {{ siparis.id }}</p>
      <p v-if="siparis.olusturulma">{{ tarihBicimi.format(siparis.olusturulma) }}</p>
      <h2>Teslimat</h2>
      <p>{{ siparis.adres.alici }}<br>{{ adresMetni(siparis.adres) }}</p>
      <p>{{ kargoSecenekleri.find(secenek => secenek.kod === siparis?.kargoKodu)?.ad }}</p>
      <SiparisUrunleri class="siparis-kalemleri" :kalemler="siparis.kalemler" />
      <SiparisOzeti :kalemler="siparis.kalemler" :ara-toplam-kurus="siparis.araToplamKurus" :kargo-kurus="siparis.kargoKurus" toplam-goster />
    </template>
    <p v-else>Sipariş bulunamadı.</p>
  </main>
</template>

<style scoped>
.siparis-kalemleri { margin: 20px 0; }
</style>
