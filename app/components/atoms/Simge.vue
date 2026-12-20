<script setup lang="ts">
defineProps<{ ad: 'kapat' | 'filtre' | 'incele' }>()
const cizgiler = {
  kapat: 'M6 6l12 12M18 6 6 18',
  filtre: 'M4 6h16M7 12h10m-7 6h4',
  incele: 'M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6-10-6-10-6Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
}
</script>

<template>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path :d="cizgiler[ad]" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
