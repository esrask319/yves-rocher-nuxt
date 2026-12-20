<script setup lang="ts">
withDefaults(defineProps<{
  tip?: 'button' | 'submit' | 'reset'
  gorunum?: 'normal' | 'birincil'
}>(), { tip: 'button', gorunum: 'normal' })
</script>

<template>
  <button :type="tip" class="temel-dugme" :class="{ 'temel-dugme--birincil': gorunum === 'birincil' }"><slot /></button>
</template>

<style scoped>
.temel-dugme { padding: 8px 12px; border: 1px solid #6d8476; border-radius: 4px; background: #fff; color: #19372a; font: inherit; cursor: pointer; }
.temel-dugme--birincil { border-color: #244d37; background: #244d37; color: #fff; }
.temel-dugme:disabled { opacity: .6; cursor: default; }
.temel-dugme:focus-visible { outline: 2px solid #244d37; outline-offset: 3px; }
</style>
