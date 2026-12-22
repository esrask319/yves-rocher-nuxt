<script setup lang="ts">
defineProps<{ aktif: 1 | 2 | 3 }>()
const adimlar = ['TESLİMAT', 'ÖDEME', 'ONAYLA']
</script>

<template>
  <ol class="odeme-adimlari" aria-label="Sipariş adımları">
    <li v-for="(ad, sira) in adimlar" :key="ad" :class="{ tamam: sira < aktif }" :aria-current="sira + 1 === aktif ? 'step' : undefined">{{ ad }}</li>
  </ol>
</template>

<style scoped>
.odeme-adimlari { display: grid; grid-template-columns: repeat(3, 1fr); width: min(640px, 100%); margin: 0 auto 38px; padding: 0; list-style: none; }
li { position: relative; padding-top: 32px; color: #aaa; font-size: 13px; font-weight: 600; text-align: center; }
li::before { position: absolute; z-index: 1; top: 0; left: calc(50% - 11px); width: 22px; height: 22px; border-radius: 50%; background: #ddd; content: ''; }
li + li::after { position: absolute; top: 10px; right: 50%; width: 100%; height: 2px; background: #ddd; content: ''; }
.tamam { color: #000; }
.tamam::before, li + .tamam::after { background: #014e2e; }
</style>
