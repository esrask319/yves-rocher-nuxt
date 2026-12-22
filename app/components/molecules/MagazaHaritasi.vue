<script setup lang="ts">
import type { MagazaKaydi } from '~/types/magaza'
import { haritaAdresi } from '~/utils/magaza'

defineProps<{ magaza: MagazaKaydi }>()
</script>

<template>
  <iframe :key="magaza.slug" class="magaza-haritasi" :src="haritaAdresi(magaza)" :title="magaza.ad + ' haritası'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" />
</template>

<style scoped>
.magaza-haritasi { display: block; width: 100%; height: 100%; border: 0; background: #eef0ee; }
</style>
