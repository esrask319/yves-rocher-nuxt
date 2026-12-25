<script setup lang="ts">
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import type { KimlikBilgileri, KimlikIslemi } from '~/types/kimlik'

defineProps<{ islem: KimlikIslemi, bilgi: string, devreDisi: boolean, baglantiYok: boolean, gonderiliyor: boolean, hata: string }>()
const emit = defineEmits<{ kapat: [], gonder: [bilgiler: KimlikBilgileri], degistir: [islem: KimlikIslemi] }>()
</script>

<template>
  <PanelPenceresi baslik="Giriş yap" :mesgul="gonderiliyor" kapatma-etiketi="Giriş penceresini kapat" @kapat="emit('kapat')">
    <FormMesaji v-if="baglantiYok" metin="Kimlik doğrulama bağlantısı ayarlanamadı." hata />
    <p v-if="islem === 'ad'">Bu numarayla ilk girişiniz. Adınızı ve soyadınızı yazın.</p>
    <FormMesaji :metin="bilgi" />
    <KimlikFormu :key="islem" :islem="islem" :devre-disi="devreDisi" :gonderiliyor="gonderiliyor" @gonder="emit('gonder', $event)" />
    <FormMesaji :metin="hata" hata />
    <nav class="giris-pencere-baglantilari" aria-label="Hesap işlemleri">
      <button v-if="islem === 'telefon'" type="button" @click="emit('degistir', 'giris')">E-posta ile giriş yap</button>
      <button v-else-if="islem !== 'ad'" type="button" @click="emit('degistir', 'telefon')">Telefonla giriş yap</button>
      <NuxtLink v-if="islem === 'giris'" to="/kayit" @click="emit('kapat')">E-posta ile hesap oluştur</NuxtLink>
      <NuxtLink v-if="islem === 'giris'" to="/sifre-sifirla" @click="emit('kapat')">Şifremi unuttum</NuxtLink>
    </nav>
  </PanelPenceresi>
</template>

<style scoped>
.giris-pencere-baglantilari { display: flex; flex-wrap: wrap; gap: 8px 16px; }
.giris-pencere-baglantilari :is(a, button) { padding: 0; border: 0; background: none; color: #244d37; font: inherit; text-decoration: underline; cursor: pointer; }
</style>
