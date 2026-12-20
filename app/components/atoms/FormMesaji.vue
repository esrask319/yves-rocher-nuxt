<script setup lang="ts">
defineProps<{ metin: string, hata?: boolean }>()
</script>

<template>
  <p v-if="metin" :role="hata ? 'alert' : 'status'" :class="{ 'form-mesaji--hata': hata }">{{ metin }}</p>
</template>

<style scoped>
.form-mesaji--hata { color: #8a2626; }
</style>
