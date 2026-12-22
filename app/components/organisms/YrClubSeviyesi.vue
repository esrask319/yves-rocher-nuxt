<script setup lang="ts">
import { computed } from 'vue'
import { useSiparisGecmisi } from '~/composables/useSiparisGecmisi'
import { useKimlikStore } from '~/stores/kimlik'

const kimlikStore = useKimlikStore()
const { seviye } = useSiparisGecmisi()
const seviyeler = ['STARTER', 'Green Hero', 'Green VIP']
const sonrakiAdim = computed(() => [
  'Green Hero seviyesine ulaşmak için en az 1 alışveriş yapın, ayrıcalıklı alışverişi deneyimleyin.',
  'Green VIP seviyesine ulaşmak için 6 ay içinde 7.500 TL ve üzeri alışveriş yapın.',
  'En yüksek YR Club seviyesindesiniz.',
][seviye.value])
</script>

<template>
  <section v-if="kimlikStore.oturumAcik" class="yr-seviyesi" aria-label="YR Club seviyesi">
    <p class="seviye-etiketi"><strong>YR Club Seviyeniz:</strong> {{ seviyeler[seviye] }}</p>
    <ol>
      <li v-for="(ad, sira) in seviyeler" :key="ad" :class="{ ulasildi: sira <= seviye }" :aria-current="sira === seviye ? 'step' : undefined">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 12.5 3.5 3.5L17 8" /></svg>{{ ad }}
      </li>
    </ol>
    <p class="seviye-notu"><strong>{{ sonrakiAdim }}</strong><br><small>Segment seviyeniz alışverişlerinize göre güncellenmektedir.</small></p>
    <NuxtLink to="/yr-club">Keşfedin</NuxtLink>
  </section>
</template>

<style scoped>
.yr-seviyesi { margin-bottom: 10px; background: #fff; box-shadow: 0 0 12px rgb(0 0 0 / 12%); }
p { margin: 0; }
.seviye-etiketi { width: fit-content; padding: 6px 8px; border-radius: 0 16px 16px 0; background: #7d8246; color: #fff; font-size: 15px; }
ol { display: grid; grid-template-columns: repeat(3, 1fr); margin: 54px 0 44px; padding: 0; list-style: none; }
/* Uçtaki seviyeler kenara yaklaşır, aradaki çizgi simgelerin arkasından geçer. */
li { position: relative; display: grid; justify-items: center; gap: 12px; color: #77793f; font-size: 10px; font-weight: 700; }
li + li::before { position: absolute; top: 6px; right: 50%; width: 100%; height: 9px; background: #edecea; content: ''; }
li + .ulasildi::before { background: #c5c99b; }
li svg { position: relative; z-index: 1; width: 22px; height: 22px; border-radius: 50%; background: #e4e6d0; fill: none; stroke: #fff; stroke-width: 2; }
.ulasildi svg { stroke: #6d7236; }
.seviye-notu { padding-inline: 8px; color: #77793f; font-size: 13px; line-height: 1.2; }
.seviye-notu small { font-size: 11px; }
a { display: block; width: fit-content; margin-left: auto; padding: 6px 32px 16px; color: #000; font-weight: 600; }
</style>
