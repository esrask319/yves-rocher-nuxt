<script setup lang="ts">
// Bilgi simgesi ve kısa açıklama kutusu.
</script>

<template>
  <div class="bilgi-kutusu">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 11v6M12 7v.5" /></svg>
    <p><slot /></p>
  </div>
</template>

<style scoped>
.bilgi-kutusu { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border-radius: 4px; background: #f3faf4; font-size: 14px; line-height: 1.4; }
p { margin: 0; }
svg { flex: none; width: 27px; height: 27px; fill: none; stroke: #014e2e; stroke-width: 1.5; stroke-linecap: round; }
path { stroke-width: 2; }
</style>
