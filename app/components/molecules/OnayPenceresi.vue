<script setup lang="ts">
import PanelPenceresi from '~/components/molecules/PanelPenceresi.vue'

defineProps<{ baslik: string, metin: string }>()
const emit = defineEmits<{ onayla: [], kapat: [] }>()
</script>

<template>
  <PanelPenceresi class="onay-penceresi" :baslik="baslik" @kapat="emit('kapat')">
    <template #baslik>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 11v6M12 7v.5" /></svg>{{ baslik }}
    </template>
    <div class="onay-icerigi">
      <p>{{ metin }}</p>
      <button type="button" class="evet" @click="emit('onayla')">EVET</button>
      <button type="button" @click="emit('kapat')">HAYIR</button>
    </div>
  </PanelPenceresi>
</template>

<style scoped>
.onay-penceresi { --pencere-genisligi: 480px; border: 0; color: #000; font-family: Montserrat, Arial, sans-serif; }
.onay-penceresi :deep(.pencere-govdesi) { padding: 0; }
.onay-penceresi :deep(.pencere-basligi) { min-height: 75px; margin: 0; padding: 0 16px; background: #f3f3f3; }
.onay-penceresi :deep(.pencere-basligi h2) { display: flex; align-items: center; gap: 20px; font-size: 21px; }
.onay-penceresi :deep(.pencere-basligi button) { border: 0; background: none; color: #000; }
.onay-penceresi :deep(h2 svg) { width: 24px; height: 24px; fill: none; stroke: currentcolor; stroke-width: 1.7; }
.onay-icerigi { display: grid; gap: 12px; padding: 30px 20px 20px; }
.onay-icerigi p { width: min(100%, 370px); margin: 0 auto 16px; font-size: 14px; text-align: center; }
.onay-icerigi button { min-height: 50px; border: 1px solid #000; border-radius: 4px; background: #fff; color: #000; font: inherit; font-size: 15px; font-weight: 600; text-decoration: underline; cursor: pointer; }
.onay-icerigi .evet { border-color: #014e2e; background: #014e2e; color: #fff; font-weight: 700; text-decoration: none; }
</style>
