<script setup lang="ts">
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import OdemeAdimlari from '~/components/molecules/OdemeAdimlari.vue'
import SiparisOzeti from '~/components/molecules/SiparisOzeti.vue'
import SiparisUrunleri from '~/components/molecules/SiparisUrunleri.vue'
import { useSiparisDetayi } from '~/composables/useSiparisDetayi'
import { adresMetni } from '~/utils/adres'
import { kargoSecenekleri } from '~/utils/siparis'

definePageMeta({ layout: 'odeme', middleware: 'auth' })
useHead({ title: 'Sipariş onayı', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, siparis, status, refresh } = useSiparisDetayi()
</script>

<template>
  <main>
    <OdemeAdimlari :aktif="3" />
    <p v-if="!kullanilabilir" role="status">Sipariş kaydını görmek için Firestore bağlantısı gerekli.</p>
    <Yukleniyor v-else-if="status === 'idle' || status === 'pending'" mesaj="Sipariş yükleniyor…" />
    <div v-else-if="status === 'error'" role="alert">
      <p>Sipariş yüklenemedi.</p>
      <button type="button" @click="refresh()">Tekrar dene</button>
    </div>
    <section v-else-if="siparis" class="siparis-onayi">
      <h1>Siparişiniz alındı</h1>
      <p>Sipariş no <strong>{{ siparis.id }}</strong></p>
      <p class="deneme-notu">Bu bir deneme siparişidir. Ücret alınmadı, ürün gönderilmeyecek.</p>
      <h2>Teslimat</h2>
      <p>{{ siparis.adres.alici }}<br>{{ adresMetni(siparis.adres) }}</p>
      <p>{{ kargoSecenekleri.find(secenek => secenek.kod === siparis?.kargoKodu)?.ad }}</p>
      <SiparisUrunleri class="siparis-kalemleri" :kalemler="siparis.kalemler" />
      <SiparisOzeti :kalemler="siparis.kalemler" :ara-toplam-kurus="siparis.araToplamKurus" :kargo-kurus="siparis.kargoKurus" toplam-goster />
      <nav aria-label="Sipariş sonrası bağlantılar">
        <NuxtLink class="onay-dugmesi" to="/">Alışverişe devam et</NuxtLink>
        <NuxtLink :to="'/siparislerim/' + siparis.id">Sipariş detayını gör</NuxtLink>
      </nav>
    </section>
    <p v-else>Sipariş bulunamadı. <NuxtLink to="/siparislerim">Siparişlerime dön</NuxtLink>.</p>
  </main>
</template>

<style scoped>
.siparis-onayi { width: min(680px, 100%); margin-inline: auto; line-height: 1.6; }
h1 { margin-bottom: 12px; color: #014e2e; }
h2 { margin: 24px 0 8px; font-size: 18px; }
p { margin: 0 0 12px; overflow-wrap: anywhere; }
.deneme-notu { padding: 14px 16px; border-radius: 4px; background: #f2faf4; }
.siparis-kalemleri { margin: 20px 0; }
nav { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 24px; }
nav a { color: #014e2e; }
nav .onay-dugmesi { padding: 13px 22px; border-radius: 4px; background: #014e2e; color: #fff; font-weight: 700; text-decoration: none; }
</style>
