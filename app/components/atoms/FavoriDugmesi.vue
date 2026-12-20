<script setup lang="ts">
defineProps<{ secili: boolean, urunAdi?: string }>()
const emit = defineEmits<{ degistir: [] }>()
</script>

<template>
  <button type="button" class="favori-dugmesi" :aria-pressed="secili"
    :aria-label="(secili ? 'Favorilerden çıkar' : 'Favorilere ekle') + (urunAdi ? ' · ' + urunAdi : '')"
    @click="emit('degistir')">
    <svg viewBox="0 0 24 24" aria-hidden="true" :fill="secili ? 'currentColor' : 'none'">
      <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z"
        stroke="currentColor" stroke-width="1.3" />
    </svg>
  </button>
</template>

<style scoped>
.favori-dugmesi { display: inline-grid; place-items: center; width: 38px; height: 38px; padding: 5px; border: 0; border-radius: 50%; color: #014e2e; background: #fff; cursor: pointer; }
svg { width: 24px; height: 24px; }
</style>
