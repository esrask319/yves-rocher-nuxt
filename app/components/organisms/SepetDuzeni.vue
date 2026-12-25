<script setup lang="ts">
import SepetAltBilgisi from '~/components/organisms/SepetAltBilgisi.vue'

defineProps<{ baslik: string }>()
</script>

<template>
  <div class="sepet-sayfasi">
    <main>
      <h1>{{ baslik }}</h1>
      <slot />
    </main>
    <SepetAltBilgisi />
  </div>
</template>

<style scoped>
:global(body:has(.sepet-sayfasi)) { background-color: #fff; }
.sepet-sayfasi { color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
main { width: min(1116px, calc(100% - 32px)); margin: 36px auto 60px; }
h1 { margin: 0 0 12px; font-size: clamp(26px, 3vw, 32px); }
main :deep(.sepet-duzeni) { display: grid; grid-template-columns: minmax(0, 668px) minmax(300px, 367px); align-items: start; justify-content: space-between; gap: 32px; }
main :deep(.siparis-ozeti) { position: sticky; top: 110px; }
main :deep(.sepet-bolumu) { margin-top: 48px; }
main :deep(.sepet-dugmesi) { display: flex; align-items: center; justify-content: center; gap: 48px; box-sizing: border-box; width: 100%; min-height: 50px; margin-top: 18px; padding: 0 16px; border: 1px solid #014e2e; border-radius: 4px; background: #014e2e; color: #fff; font: inherit; font-size: 16px; font-weight: 700; text-decoration: none; cursor: pointer; }
main :deep(.sepet-dugmesi:hover) { background: #013a22; }
main :deep(.sepet-dugmesi--acik) { margin-top: 6px; background: #fff; color: #014e2e; }
main :deep(.sepet-dugmesi--acik:hover) { background: #f3faf4; }
@media (max-width: 900px) {
  main :deep(.sepet-duzeni) { grid-template-columns: minmax(0, 1fr); }
  main :deep(.siparis-ozeti) { position: static; box-shadow: none; }
  main :deep(.sepet-dugmesi:has(span + span)) { justify-content: space-around; }
}
</style>
