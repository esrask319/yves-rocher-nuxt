<script setup lang="ts">
defineProps<{ tutar: number }>()
const birim = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
</script>

<template>
  <span class="tutar">{{ birim.format(tutar) }}</span>
</template>

<style scoped>
.tutar { font-variant-numeric: tabular-nums; white-space: nowrap; }
</style>
