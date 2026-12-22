<script setup lang="ts">
import Simge from '~/components/atoms/Simge.vue'
import type { Bildirim } from '~/types/bildirim'

defineProps<{ bildirimler: Bildirim[] }>()
const emit = defineEmits<{ sec: [id: string] }>()
</script>

<template>
  <ul v-if="bildirimler.length" class="bildirim-listesi">
    <li v-for="bildirim in bildirimler" :key="bildirim.id">
      <NuxtLink :to="bildirim.yol" class="bildirim" @click="emit('sec', bildirim.id)">
        <span class="bildirim-gorseli">
          <img v-if="bildirim.gorsel" :src="bildirim.gorsel" alt="" width="38" height="38" />
          <Simge v-else-if="bildirim.simge" :ad="bildirim.simge" :class="'simge-' + bildirim.simge" />
        </span>
        <span class="bildirim-metni">
          <small v-if="bildirim.tur">{{ bildirim.tur }}</small>
          <strong>{{ bildirim.baslik }}</strong>
          <span v-if="bildirim.aciklama">{{ bildirim.aciklama }}</span>
        </span>
        <i aria-hidden="true" />
        <Simge ad="ileri" class="bildirim-oku" />
      </NuxtLink>
    </li>
  </ul>
  <p v-else class="bildirim-yok">Yeni bildirimin yok.</p>
</template>

<style scoped>
.bildirim-listesi { display: grid; gap: 6px; margin: 0; padding: 0; list-style: none; }
.bildirim { display: flex; align-items: center; gap: 14px; min-height: 60px; box-sizing: border-box; padding: 9px 13px 9px 10px; border-radius: 10px; background: #f4f9f4; color: #000; font: 700 13px/1.35 Montserrat, Arial, sans-serif; text-decoration: none; }
.bildirim:hover { background: #fff; }
.bildirim-gorseli { display: grid; flex: 0 0 40px; height: 40px; place-items: center; overflow: hidden; border-radius: 10px; background: #fff; }
.bildirim-gorseli img { object-fit: contain; }
.bildirim-metni { display: grid; flex: 1; gap: 1px; }
.bildirim-metni small { color: #8a6a1c; font-size: 10px; letter-spacing: .06em; text-transform: uppercase; }
.bildirim-metni strong { font-weight: 700; }
.bildirim-metni span { color: #014e2e; font-size: 12px; font-weight: 600; }
.bildirim i { flex: 0 0 8px; height: 8px; border-radius: 50%; background: #c8102e; }
.bildirim svg { width: 24px; height: 24px; color: #014e2e; }
.bildirim .bildirim-oku { width: 14px; height: 14px; }
.bildirim :is(.simge-bilet, .simge-teslimat) { fill: currentColor; fill-rule: evenodd; stroke-width: 0; }
.bildirim .simge-teslimat { color: #87983a; }
.bildirim-yok { margin: 0; padding: 8px 10px; color: #000; font: 400 13px/1.4 Montserrat, Arial, sans-serif; }
</style>
