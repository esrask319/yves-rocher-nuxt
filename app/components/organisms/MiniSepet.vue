<script setup lang="ts">
import Dugme from '~/components/atoms/Dugme.vue'
import Fiyat from '~/components/atoms/Fiyat.vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'
import SepetUrunSatiri from '~/components/molecules/SepetUrunSatiri.vue'
import type { SepetKalemi, Urun } from '~/types/urun'
import { sepetBirimFiyati, sepetSatirTutari, sepetStokSiniri } from '~/utils/sepet'

defineProps<{
  kalemler: SepetKalemi[]
  araToplam: number
  yukleniyor: boolean
  kaydediliyor: boolean
  yuklemeHatasi: boolean
  hata: string
}>()
const emit = defineEmits<{
  kapat: []
  yenile: []
  'adet-degistir': [id: Urun['id'], degisim: number]
  kaldir: [id: Urun['id']]
}>()
</script>

<template>
  <PanelPenceresi baslik="Mini sepet" cekmece kapatma-etiketi="Sepeti kapat" @kapat="emit('kapat')">
    <Yukleniyor v-if="yukleniyor" mesaj="Sepetin yükleniyor…" />
    <FormMesaji :metin="hata" hata />
    <Dugme v-if="yuklemeHatasi" @click="emit('yenile')">Tekrar dene</Dugme>
    <div v-if="kalemler.length" class="mini-sepet-satirlari">
      <SepetUrunSatiri v-for="kalem in kalemler" :key="kalem.urun.id"
        :ad="kalem.urun.ad" :adet="kalem.adet" :birim-fiyat="sepetBirimFiyati(kalem)"
        :satir-tutari="sepetSatirTutari(kalem) / 100" :artirabilir="kalem.adet < sepetStokSiniri(kalem.urun)"
        @adet-degistir="emit('adet-degistir', kalem.urun.id, $event)" @kaldir="emit('kaldir', kalem.urun.id)" />
      <p class="mini-sepet-toplami" aria-live="polite">Ara toplam <strong><Fiyat :tutar="araToplam" /></strong></p>
      <Yukleniyor v-if="kaydediliyor" mesaj="Sepetin kaydediliyor…" />
    </div>
    <p v-else-if="!yukleniyor && !yuklemeHatasi">Sepetiniz boş.</p>
    <nav class="mini-sepet-baglantilari" aria-label="Sepet bağlantıları">
      <NuxtLink to="/sepet" @click="emit('kapat')">Sepeti görüntüle</NuxtLink>
      <NuxtLink v-if="kalemler.length && !yukleniyor && !kaydediliyor && !yuklemeHatasi"
        to="/odeme" @click="emit('kapat')">Ödemeye geç</NuxtLink>
      <Dugme v-if="!kalemler.length" @click="emit('kapat')">Alışverişe devam et</Dugme>
    </nav>
  </PanelPenceresi>
</template>

<style scoped>
.mini-sepet-satirlari { display: grid; gap: 10px; }
.mini-sepet-satirlari :deep(.sepet-satiri) { min-width: 0; margin: 0; padding: 12px; }
.mini-sepet-satirlari :deep(h2) { margin: 0; font-size: 16px; overflow-wrap: anywhere; }
.mini-sepet-toplami { display: flex; justify-content: space-between; gap: 8px; border-top: 1px solid #c7d4cb; padding-top: 14px; }
.mini-sepet-baglantilari { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin-top: 14px; }
.mini-sepet-baglantilari a { color: #244d37; }
</style>
