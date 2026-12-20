<script setup lang="ts">
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import AdresFormu from '~/components/molecules/AdresFormu.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import type { AdresBilgileri } from '~/types/siparis'

defineProps<{ adres?: AdresBilgileri, kaydediliyor: boolean, hata: string }>()
const emit = defineEmits<{ kapat: [], kaydet: [adres: AdresBilgileri] }>()
</script>

<template>
  <PanelPenceresi :baslik="adres ? 'Adresi düzenle' : 'Adres ekle'" :mesgul="kaydediliyor"
    kapatma-etiketi="Adres penceresini kapat" @kapat="emit('kapat')">
    <AdresFormu :adres="adres" :kaydediliyor="kaydediliyor" @kaydet="emit('kaydet', $event)" />
    <FormMesaji :metin="hata" hata />
  </PanelPenceresi>
</template>
