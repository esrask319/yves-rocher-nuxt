<script setup lang="ts">
defineProps<{ adet: number }>()
</script>

<template>
  <span v-if="adet > 0" class="adet-rozeti"><slot>{{ adet }}</slot></span>
</template>

<style scoped>
.adet-rozeti { display: inline-grid; place-items: center; font-variant-numeric: tabular-nums; }
</style>
