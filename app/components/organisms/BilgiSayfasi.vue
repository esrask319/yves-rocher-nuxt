<script setup lang="ts">
import { bilgiSayfalari } from '~/data/bilgi-sayfalari'
import type { BilgiSayfasiIcerigi } from '~/types/bilgi'

defineProps<{ sayfa: BilgiSayfasiIcerigi }>()
</script>

<template>
  <main class="icerik bilgi-sayfasi">
    <nav class="bilgi-yolu" aria-label="Sayfa yolu">
      <NuxtLink to="/">Ana sayfa</NuxtLink>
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
.bilgi-sayfasi { max-width: 1180px; }
.bilgi-yolu { margin-bottom: 18px; }
.bilgi-duzeni { display: grid; grid-template-columns: minmax(180px, 1fr) minmax(0, 3fr); align-items: start; gap: 26px; }
.bilgi-menusu ul { display: grid; gap: 4px; margin: 0; padding: 0; list-style: none; }
.bilgi-menusu a { display: block; padding: 8px 12px; }
.bilgi-menusu a[aria-current='page'] { background: #e3eee5; font-weight: 700; }
.bilgi-icerigi { min-width: 0; padding: clamp(16px, 3vw, 30px); border: 1px solid #d1ddd3; background: #fff; line-height: 1.6; }
.bilgi-icerigi h1 { margin: 0 0 8px; line-height: 1.2; }
.bilgi-aciklamasi { margin: 0 0 26px; }
.bilgi-icerigi :deep(h2) { margin: 22px 0 6px; font-size: 20px; line-height: 1.3; }
.bilgi-icerigi :deep(a), nav a { color: #014e2e; text-underline-offset: 3px; }
@media (max-width: 720px) {
  .bilgi-duzeni { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .bilgi-menusu ul { display: flex; flex-wrap: wrap; }
}
</style>
