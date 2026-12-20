<script setup lang="ts">
defineProps<{ mesaj: string }>()
</script>

<template>
  <p class="yuklenme" role="status"><span aria-hidden="true" />{{ mesaj }}</p>
</template>

<style scoped>
.yuklenme { display: flex; align-items: center; gap: 8px; }
.yuklenme span { width: 13px; height: 13px; border: 2px solid #c8d7ce; border-top-color: #315c44; border-radius: 50%; animation: don .8s linear infinite; }
@keyframes don { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .yuklenme span { animation: none; } }
</style>
