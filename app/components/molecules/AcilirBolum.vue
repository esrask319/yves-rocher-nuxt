<script setup lang="ts">
import { ref, useId } from 'vue'

const props = defineProps<{
  baslik: string
  altBaslik?: string
  kapaliBasla?: boolean
  /** Ok yerine artı/eksi gösterir. */
  artiSimge?: boolean
}>()
const acik = ref(!props.kapaliBasla)
const icerikId = useId()
</script>

<template>
  <section class="acilir-bolum">
    <h2>
      <button type="button" :aria-expanded="acik" :aria-controls="icerikId" @click="acik = !acik">
        <span>{{ baslik }}<small v-if="altBaslik">{{ altBaslik }}</small></span>
        <svg v-if="artiSimge" viewBox="0 0 20 20" aria-hidden="true"><path :d="acik ? 'M3 10h14' : 'M3 10h14M10 3v14'" /></svg>
        <svg v-else viewBox="0 0 20 20" aria-hidden="true" :class="{ kapali: !acik }"><path d="m4 13 6-6 6 6" /></svg>
      </button>
    </h2>
    <div v-show="acik" :id="icerikId"><slot /></div>
  </section>
</template>

<style scoped>
h2 { margin: 0 0 14px; font-size: inherit; }
button { display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 0; border: 0; background: none; color: #000; font: inherit; font-size: var(--bolum-baslik-boyutu, 24px); font-weight: var(--bolum-baslik-agirligi, 700); text-align: left; cursor: pointer; }
button:focus-visible { outline: 2px solid #014e2e; outline-offset: 4px; }
small { display: block; margin-top: 10px; font-size: 15px; font-weight: 400; }
svg { flex: none; width: 20px; height: 20px; fill: none; stroke: currentcolor; stroke-width: 1.6; }
.kapali { transform: rotate(180deg); }
</style>
