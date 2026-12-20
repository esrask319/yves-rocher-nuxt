<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ puan: number }>()
const genislik = computed(() => Math.min(5, Math.max(0, Number(props.puan) || 0)) * 20 + '%')
</script>

<template>
  <span class="urun-puan-yildizlari" aria-hidden="true">
    &#9734;&#9734;&#9734;&#9734;&#9734;
    <span :style="{ width: genislik }">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
  </span>
</template>

<style scoped>
.urun-puan-yildizlari { position: relative; color: var(--yildiz-bos, #398052); font-size: 17px; line-height: 1; white-space: nowrap; }
.urun-puan-yildizlari span { position: absolute; inset: 0 auto 0 0; overflow: hidden; color: var(--yildiz-dolu, var(--urun-karti-yesili, #014e2e)); white-space: nowrap; }
</style>
