<script setup lang="ts">
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import type { SiparisKalemi } from '~/types/siparis'
import { kurusuGoster } from '~/utils/siparis'

defineProps<{ kalemler: SiparisKalemi[] }>()
</script>

<template>
  <ul class="siparis-urunleri">
    <li v-for="kalem in kalemler" :key="kalem.urunId">
      <UrunGorseli :src="kalem.gorsel" alt="" />
      <div>
        <NuxtLink :to="'/urun/' + kalem.urunId">{{ kalem.ad }}</NuxtLink>
        <small v-if="kalem.miktar">{{ kalem.miktar }}</small>
        <small>Adet : {{ kalem.adet }}</small>
      </div>
      <p>
        <del v-if="kalem.oncekiBirimKurus && kalem.oncekiBirimKurus > kalem.birimKurus">{{ kurusuGoster(kalem.oncekiBirimKurus * kalem.adet) }}</del>
        <strong>{{ kurusuGoster(kalem.birimKurus * kalem.adet) }}</strong>
      </p>
    </li>
  </ul>
</template>

<style scoped>
.siparis-urunleri { margin: 0; padding: 0 20px; border-radius: 6px; background: #fff; box-shadow: 0 2px 8px rgb(0 0 0 / 14%); color: #000; font-family: Montserrat, Arial, sans-serif; list-style: none; }
li { display: grid; grid-template-columns: 66px minmax(0, 1fr) auto; align-items: center; gap: 14px; padding: 14px 0; }
li + li { border-top: 1px solid #ccc; }
li > :deep(img), li > :deep(.urun-gorsel-yedegi) { width: 66px; height: 66px; object-fit: contain; font-size: 10px; }
a { color: inherit; font-size: 15px; line-height: 1.35; overflow-wrap: anywhere; text-decoration: none; }
a:hover { text-decoration: underline; }
small { display: block; margin-top: 3px; color: #777; font-size: 12px; }
p { margin: 0; text-align: right; }
del { display: block; margin-bottom: 6px; color: #666; font-size: 11px; }
strong { color: #014e2e; font-size: 17px; white-space: nowrap; }
</style>
