<script setup lang="ts">
import { computed } from 'vue'
import FavoriDugmesi from '~/components/atoms/FavoriDugmesi.vue'
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import AdetSecici from '~/components/molecules/AdetSecici.vue'
import type { SiparisKalemi } from '~/types/siparis'
import { kurusuGoster } from '~/utils/siparis'

const props = defineProps<{
  kalem: SiparisKalemi
  miktar?: string
  artirabilir: boolean
  favoride: boolean
}>()
const emit = defineEmits<{ 'adet-degistir': [degisim: number], 'favori-degistir': [] }>()

const oncekiKurus = computed(() => {
  const onceki = props.kalem.oncekiBirimKurus
  return onceki && onceki > props.kalem.birimKurus ? onceki : null
})
const indirimOrani = computed(() => oncekiKurus.value ? Math.round((1 - props.kalem.birimKurus / oncekiKurus.value) * 100) : 0)
</script>

<template>
  <article class="sepet-satiri">
    <UrunGorseli :src="kalem.gorsel" alt="" />
    <div class="satir-bilgisi">
      <h3><NuxtLink :to="'/urun/' + kalem.urunId">{{ kalem.ad }}</NuxtLink></h3>
      <p v-if="miktar">{{ miktar }}</p>
      <p v-if="indirimOrani" class="satir-indirimi">- {{ indirimOrani }}%</p>
      <p class="satir-fiyati">
        <del v-if="oncekiKurus">{{ kurusuGoster(oncekiKurus * kalem.adet) }}</del>
        <strong>{{ kurusuGoster(kalem.birimKurus * kalem.adet) }}</strong>
      </p>
    </div>
    <div class="satir-islemleri">
      <FavoriDugmesi :secili="favoride" :urun-adi="kalem.ad" @degistir="emit('favori-degistir')" />
      <AdetSecici :adet="kalem.adet" :artirabilir="artirabilir" :en-az="0" :grup-adi="kalem.ad + ' sepet adedi'"
        :azaltma-etiketi="kalem.adet > 1 ? kalem.ad + ' adedini azalt' : kalem.ad + ' ürününü sepetten kaldır'"
        :artirma-etiketi="kalem.ad + ' adedini artır'" @degistir="emit('adet-degistir', $event)" />
    </div>
  </article>
</template>

<style scoped>
.sepet-satiri { display: grid; grid-template-columns: 154px minmax(0, 1fr) auto; gap: 18px; padding: 24px 28px 24px 0; border: 0; border-bottom: 1px solid #ddd; border-radius: 0; }
.sepet-satiri > :deep(img), .sepet-satiri > :deep(.urun-gorsel-yedegi) { justify-self: end; width: 118px; height: 118px; object-fit: contain; font-size: 12px; }
h3 { margin: 0 0 4px; font-size: 17px; font-weight: 600; line-height: 1.3; overflow-wrap: anywhere; }
h3 a { color: inherit; text-decoration: none; }
h3 a:hover { text-decoration: underline; }
.sepet-satiri p { margin: 0 0 8px; }
.satir-indirimi { color: #014e2e; }
.sepet-satiri .satir-fiyati { margin: 14px 0 0; }
.satir-fiyati del { margin-right: 8px; }
.satir-fiyati strong { font-size: 16px; white-space: nowrap; }
.satir-islemleri { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; }
.satir-islemleri :deep(.favori-dugmesi) { color: #000; }
.satir-islemleri :deep(.sepet-adet-secici) { gap: 0; margin: 0; border: 1px solid #e4e4e4; border-radius: 16px; background: #f8f8f8; }
.satir-islemleri :deep(.sepet-adet-secici span) { min-width: 22px; text-align: center; }
.satir-islemleri :deep(.sepet-adet-secici button) { width: 30px; height: 30px; border: 0; background: none; color: #000; font-size: 20px; line-height: 1; }
@media (max-width: 600px) {
  .sepet-satiri { grid-template-columns: 84px minmax(0, 1fr) auto; gap: 10px; padding-right: 0; }
  .sepet-satiri > :deep(img), .sepet-satiri > :deep(.urun-gorsel-yedegi) { width: 84px; height: 84px; }
  h3 { font-size: 15px; }
}
</style>
