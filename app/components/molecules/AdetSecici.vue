<script setup lang="ts">
withDefaults(defineProps<{
  adet: number
  artirabilir: boolean
  grupAdi?: string
  azaltmaEtiketi?: string
  artirmaEtiketi?: string
  baslik?: boolean
  /** 0 verilirse son adet de azaltılabilir ve ürün listeden çıkar. */
  enAz?: number
}>(), {
  grupAdi: 'Ürün adedi',
  azaltmaEtiketi: 'Adedi azalt',
  artirmaEtiketi: 'Adedi artır',
  enAz: 1,
})
const emit = defineEmits<{ degistir: [degisim: -1 | 1] }>()
</script>

<template>
  <div class="sepet-adet-secici" role="group" :aria-label="grupAdi">
    <span v-if="baslik">Adet</span>
    <button type="button" :aria-label="azaltmaEtiketi" :disabled="adet <= enAz" @click="emit('degistir', -1)">−</button>
    <span aria-live="polite">{{ adet }}</span>
    <button type="button" :aria-label="artirmaEtiketi" :disabled="!artirabilir" @click="emit('degistir', 1)">+</button>
  </div>
</template>
