<script setup lang="ts">
import { bilgiSayfalari } from '~/data/bilgi-sayfalari'
import type { BilgiSayfasiIcerigi } from '~/types/bilgi'

defineProps<{ sayfa: BilgiSayfasiIcerigi }>()
</script>

<template>
  <main class="icerik bilgi-sayfasi">
    <nav class="bilgi-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">Anasayfa</NuxtLink><span aria-current="page">{{ sayfa.baslik }}</span>
    </nav>

    <div class="bilgi-duzeni">
      <nav class="bilgi-menusu" aria-label="Bilgilendirme sayfaları">
        <ul>
          <li v-for="baglanti in bilgiSayfalari" :key="baglanti.yol">
            <NuxtLink :to="baglanti.yol"
              :aria-current="baglanti.yol === sayfa.yol ? 'page' : undefined">
              {{ baglanti.baslik }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <article class="bilgi-icerigi">
        <h1>{{ sayfa.baslik }}</h1>
        <p class="bilgi-aciklamasi">{{ sayfa.aciklama }}</p>
        <slot />
      </article>
    </div>
  </main>
</template>

<style scoped>
:global(body:has(.bilgi-sayfasi)) { background-color: #fff; }
.bilgi-sayfasi { width: min(1130px, calc(100% - 32px)); max-width: none; margin: 0 auto 60px; padding: 0; color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.bilgi-yolu { display: flex; gap: 5px; padding: 12px 0 18px; }
.bilgi-yolu a { color: inherit; text-decoration: none; }
.bilgi-yolu a::after { margin-left: 5px; content: '>'; }
.bilgi-duzeni { display: grid; grid-template-columns: 250px minmax(0, 1fr); align-items: start; gap: 48px; }
.bilgi-menusu ul { margin: 0; padding: 0; border: 1px solid #e2e2e2; list-style: none; }
.bilgi-menusu li + li { border-top: 1px solid #e2e2e2; }
.bilgi-menusu a { display: block; padding: 13px 16px; color: #000; text-decoration: none; }
.bilgi-menusu a:hover { color: #014e2e; }
.bilgi-menusu a[aria-current='page'] { box-shadow: inset 4px 0 #014e2e; color: #014e2e; font-weight: 700; }
.bilgi-icerigi { min-width: 0; line-height: 1.7; }
.bilgi-icerigi h1 { margin: 0 0 14px; font-size: 23px; line-height: 1.3; }
.bilgi-icerigi h1::before { display: block; width: 31px; height: 6px; margin-bottom: 10px; background: #014e2e; content: ''; }
.bilgi-aciklamasi { margin: 0 0 26px; }
.bilgi-icerigi :deep(h2) { margin: 28px 0 8px; font-size: 17px; line-height: 1.3; }
.bilgi-icerigi :deep(a) { color: #014e2e; text-underline-offset: 3px; }
@media (max-width: 720px) {
  .bilgi-duzeni { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .bilgi-icerigi { order: -1; }
}
</style>
