<script setup lang="ts">
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import KimlikFormu from '~/components/molecules/KimlikFormu.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import type { KimlikBilgileri } from '~/types/kimlik'

defineProps<{ devreDisi: boolean, baglantiYok: boolean, gonderiliyor: boolean, hata: string }>()
const emit = defineEmits<{ kapat: [], gonder: [bilgiler: KimlikBilgileri] }>()
</script>

<template>
  <PanelPenceresi baslik="Giriş yap" :mesgul="gonderiliyor" kapatma-etiketi="Giriş penceresini kapat" @kapat="emit('kapat')">
    <FormMesaji v-if="baglantiYok" metin="Kimlik doğrulama bağlantısı ayarlanamadı." hata />
    <KimlikFormu islem="giris" :devre-disi="devreDisi" :gonderiliyor="gonderiliyor" @gonder="emit('gonder', $event)" />
    <FormMesaji :metin="hata" hata />
    <nav class="giris-pencere-baglantilari" aria-label="Hesap işlemleri">
      <NuxtLink to="/kayit" @click="emit('kapat')">Hesap oluştur</NuxtLink>
      <NuxtLink to="/sifre-sifirla" @click="emit('kapat')">Şifremi unuttum</NuxtLink>
    </nav>
  </PanelPenceresi>
</template>

<style scoped>
.giris-pencere-baglantilari { display: flex; flex-wrap: wrap; gap: 8px 16px; }
.giris-pencere-baglantilari a { color: #244d37; }
</style>
