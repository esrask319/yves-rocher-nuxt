<script setup lang="ts">
import { computed } from 'vue'
import HesapMenusu from '~/components/organisms/HesapMenusu.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import YrClubSeviyesi from '~/components/organisms/YrClubSeviyesi.vue'

const route = useRoute()
const adlar: Record<string, string> = {
  'kisisel-bilgilerim': 'Kişisel Bilgilerim', siparislerim: 'Siparişlerim', puanlarim: 'Puanlarım',
  adreslerim: 'Adreslerim', yorumlarim: 'Yorumlarım', favorilerim: 'Favorilerim',
}
const sayfa = computed(() => route.path.split('/')[1] ?? '')
const seviyeGoster = computed(() => ['hesabim', 'siparislerim', 'puanlarim'].includes(sayfa.value))
</script>

<template>
  <NuxtLayout name="default">
    <div class="hesap-yerlesimi">
      <nav class="hesap-yolu" aria-label="Sayfa yolu">
        <NuxtLink to="/">Anasayfa</NuxtLink>
        <NuxtLink v-if="sayfa !== 'favorilerim'" to="/hesabim">Hesap Bilgilerim</NuxtLink>
        <span aria-current="page">{{ adlar[sayfa] ?? 'Hesabım' }}</span>
      </nav>
      <YrClubSeviyesi v-if="seviyeGoster" />
      <div class="hesap-duzeni">
        <HesapMenusu />
        <div class="hesap-icerigi"><slot /></div>
      </div>
    </div>
    <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" tek-satir />
  </NuxtLayout>
</template>

<style scoped>
:global(body:has(.hesap-yerlesimi)) { background-color: #fff; }
.hesap-yerlesimi { width: min(1140px, calc(100% - 32px)); margin: 0 auto 32px; color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.hesap-yolu { display: flex; flex-wrap: wrap; gap: 5px; padding: 12px 12px 18px; }
.hesap-yolu a { color: inherit; text-decoration: none; }
.hesap-yolu a::after { margin-left: 5px; content: '>'; }
.hesap-yolu a:hover { text-decoration: underline; }
.hesap-duzeni { display: grid; grid-template-columns: 353px minmax(0, 1fr); align-items: start; gap: 53px; padding-inline: 5px; }
.hesap-icerigi { min-width: 0; padding-top: 6px; line-height: 1.5; }
/* Hesap sayfalarının ortak öğeleri */
.hesap-icerigi :deep(h1) { display: flex; align-items: center; gap: 16px; margin: 10px 0 28px; font-size: 18px; }
.hesap-icerigi :deep(h1 a) { width: 10px; height: 10px; margin-left: 4px; border-bottom: 2px solid #000; border-left: 2px solid #000; transform: rotate(45deg); }
.hesap-icerigi :deep(h2) { margin: 0 0 8px; font-size: 16px; }
.hesap-icerigi :deep(p) { overflow-wrap: anywhere; }
.hesap-icerigi :deep(.hesap-kartlari) { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
.hesap-icerigi :deep(.hesap-karti) { padding: 18px 20px; border: 1px solid #ddd; border-radius: 9px; }
.hesap-icerigi :deep(.hesap-karti p) { margin: 0 0 6px; }
.hesap-icerigi :deep(.hesap-dugmesi) { display: inline-block; min-height: 44px; box-sizing: border-box; padding: 11px 26px; border: 0; border-radius: 4px; background: #014e2e; color: #fff; font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; }
.hesap-icerigi :deep(.hesap-dugmesi:disabled) { opacity: .5; cursor: default; }
.hesap-icerigi :deep(.hesap-islemi) { margin-right: 18px; padding: 4px 0; border: 0; background: none; color: #000; font: inherit; font-size: 13px; text-decoration: underline; cursor: pointer; }
@media (max-width: 900px) {
  .hesap-duzeni { grid-template-columns: minmax(0, 1fr); gap: 20px; padding-inline: 0; }
}
</style>
