<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ enAz: number, enCok: number, seciliEnAz: string, seciliEnCok: string }>()
const emit = defineEmits<{ sec: [enAz: string, enCok: string] }>()

const sinirla = (deger: number) => Math.min(props.enCok, Math.max(props.enAz, deger))
const alt = ref(0)
const ust = ref(0)
watch(props, () => {
  alt.value = props.seciliEnAz ? sinirla(Number(props.seciliEnAz)) : props.enAz
  ust.value = props.seciliEnCok ? sinirla(Number(props.seciliEnCok)) : props.enCok
}, { immediate: true })

const yuzde = (deger: number) => (deger - props.enAz) / Math.max(1, props.enCok - props.enAz) * 100
const cizgi = computed(() => ({ '--sol': yuzde(alt.value) + '%', '--sag': 100 - yuzde(ust.value) + '%' }))

/** Tutamaçlar birbirini geçemez. */
function kaydir(olay: Event, uc: 'alt' | 'ust') {
  const girdi = olay.target as HTMLInputElement
  if (uc === 'alt') alt.value = Math.min(Number(girdi.value), ust.value)
  else ust.value = Math.max(Number(girdi.value), alt.value)
  girdi.value = String(uc === 'alt' ? alt.value : ust.value)
}

function bildir() {
  emit('sec', alt.value > props.enAz ? String(alt.value) : '', ust.value < props.enCok ? String(ust.value) : '')
}
</script>

<template>
  <div class="fiyat-araligi" role="group" aria-label="Fiyat aralığı" :style="cizgi">
    <div class="surgu">
      <input type="range" :min="enAz" :max="enCok" :value="alt" aria-label="En düşük fiyat" @input="kaydir($event, 'alt')" @change="bildir">
      <input type="range" :min="enAz" :max="enCok" :value="ust" aria-label="En yüksek fiyat" @input="kaydir($event, 'ust')" @change="bildir">
    </div>
    <p><span>{{ alt }} TL</span><span>{{ ust }} TL</span></p>
  </div>
</template>

<style scoped>
.surgu { position: relative; height: 20px; }
.surgu::before { position: absolute; top: 8px; right: 0; left: 0; height: 4px; border-radius: 2px; background: #ddd; content: ''; }
.surgu::after { position: absolute; top: 8px; right: var(--sag); left: var(--sol); height: 4px; background: #014e2e; content: ''; }
input { position: absolute; z-index: 1; inset: 0; width: 100%; height: 20px; margin: 0; background: none; appearance: none; pointer-events: none; }
input::-webkit-slider-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: #014e2e; appearance: none; pointer-events: auto; cursor: pointer; }
input::-moz-range-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: #014e2e; pointer-events: auto; cursor: pointer; }
input::-moz-range-track { background: none; }
input:focus-visible { outline: 2px solid #014e2e; outline-offset: 2px; }
p { display: flex; justify-content: space-between; margin: 10px 10px 0; font-size: 13px; }
</style>
