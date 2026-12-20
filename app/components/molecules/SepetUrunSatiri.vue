<script setup lang="ts">
import Fiyat from '~/components/atoms/Fiyat.vue'
import AdetSecici from '~/components/molecules/AdetSecici.vue'
const props = defineProps<{
  ad: string
  adet: number
  birimFiyat: number
  satirTutari: number
  artirabilir: boolean
}>()

const emit = defineEmits<{
  'adet-degistir': [degisim: number]
  kaldir: []
}>()

</script>

<template>
  <article class="sepet-satiri">
    <h2>{{ props.ad }}</h2>
    <AdetSecici :adet="props.adet" :artirabilir="props.artirabilir" :grup-adi="props.ad + ' sepet adedi'"
      :azaltma-etiketi="props.ad + ' adedini azalt'" :artirma-etiketi="props.ad + ' adedini artır'" baslik
      @degistir="emit('adet-degistir', $event)" />
    <p>Birim fiyat <Fiyat :tutar="props.birimFiyat" /></p>
    <p>Satır tutarı <Fiyat :tutar="props.satirTutari" /></p>
    <button type="button" class="sepete-ekle" :aria-label="props.ad + ' ürününü kaldır'"
      @click="emit('kaldir')">Kaldır</button>
  </article>
</template>
