<script setup lang="ts">
import { computed } from 'vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { aramaMetniniAl, urunDetayYolu } from '~/utils/katalog-yollari'

const route = useRoute()
const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const arama = computed(() => aramaMetniniAl(route.query.q))
const siralama = computed(() => route.query.sira === 'artan' || route.query.sira === 'azalan' ? route.query.sira : '')
const sayfa = computed(() => {
  const deger = typeof route.query.sayfa === 'string' ? Number(route.query.sayfa) : 1
  return Number.isSafeInteger(deger) && deger > 0 ? deger : 1
})
const sayfaBoyutu = 12
const anahtar = computed(() => JSON.stringify(['arama', arama.value, siralama.value, sayfa.value]))

const { data, status, refresh } = await useAsyncData<KatalogYaniti<KatalogKarti>>(anahtar, (_nuxtApp, { signal }) => {
  if (!arama.value) {
    return Promise.resolve({ urunler: [], toplam: 0, sayfa: 1, limit: sayfaBoyutu })
  }
  return $fetch('/api/arama', {
    query: {
      ara: arama.value,
      siralama: siralama.value || undefined,
      sayfa: sayfa.value,
      limit: sayfaBoyutu,
    },
    signal,
  })
}, { lazy: true })

const toplam = computed(() => data.value?.toplam ?? 0)
const sayfaSayisi = computed(() => Math.ceil(toplam.value / sayfaBoyutu))

useSeoMeta({
  title: () => arama.value ? arama.value + ' · Arama sonuçları' : 'Ürün ara',
  description: 'Mağaza kataloğunda ürün adı, seri veya ürün koduyla arama yapın.',
  ogTitle: 'Ürün arama',
  ogDescription: 'Mağaza kataloğunda ürün adı, seri veya ürün koduyla arama yapın.',
})

function aramaYolu(numara: number, yon = siralama.value) {
  return {
    path: '/arama',
    query: {
      q: arama.value,
      ...(yon ? { sira: yon } : {}),
      ...(numara > 1 ? { sayfa: numara } : {}),
    },
  }
}

function siralamayiDegistir(event: Event) {
  const deger = (event.target as HTMLSelectElement).value
  return navigateTo(aramaYolu(1, deger === 'artan' || deger === 'azalan' ? deger : ''))
}
</script>

<template>
  <main class="icerik arama-sayfasi">
    <h1>Arama sonuçları</h1>

    <p v-if="!arama">Ürün adı, seri veya ürün kodu aramak için üstteki arama alanını kullanın.</p>
    <p v-else-if="status === 'pending' || status === 'idle'" role="status">Ürünler aranıyor…</p>
    <div v-else-if="status === 'error'" role="alert">
      <p>Arama sonuçları şu anda yüklenemiyor.</p>
      <button type="button" class="arama-kontrolu" @click="refresh()">Tekrar dene</button>
    </div>
    <p v-else-if="!toplam" role="status">“{{ arama }}” için ürün bulunamadı.</p>

    <template v-else>
      <div class="arama-ozeti">
        <p role="status">“{{ arama }}” için {{ toplam }} ürün bulundu.</p>
        <label>
          Sırala
          <select class="arama-kontrolu" :value="siralama" @change="siralamayiDegistir">
            <option value="">Varsayılan</option>
            <option value="artan">Fiyat artan</option>
            <option value="azalan">Fiyat azalan</option>
          </select>
        </label>
      </div>

      <div v-if="data?.urunler.length" class="arama-urunleri" aria-label="Bulunan ürünler">
        <UrunKarti v-for="urun in data.urunler" :key="urun.id" :urun="urun"
          :detay-adresi="urunDetayYolu(urun.id)"
          hizli-inceleme @hizli-incele="arayuz.urunuIncele"
          favori-goster :favoride="favoriler.favoriIdleri.has(String(urun.id))"
          @favori-degistir="favoriler.favoriyiDegistir" koleksiyon-ozel @sepete-ekle="sepetStore.sepeteEkle" />
      </div>
      <p v-else>Bu sayfada ürün kalmadı. <NuxtLink :to="aramaYolu(1)">İlk sayfaya dön</NuxtLink>.</p>

      <nav v-if="sayfaSayisi > 1 && sayfa <= sayfaSayisi" class="arama-sayfalama" aria-label="Arama sayfaları">
        <NuxtLink v-if="sayfa > 1" class="arama-kontrolu" :to="aramaYolu(sayfa - 1)">Önceki sayfa</NuxtLink>
        <span>Sayfa {{ sayfa }} / {{ sayfaSayisi }}</span>
        <NuxtLink v-if="sayfa < sayfaSayisi" class="arama-kontrolu" :to="aramaYolu(sayfa + 1)">Sonraki sayfa</NuxtLink>
      </nav>
    </template>
  </main>
</template>

<style scoped>
.arama-sayfasi { max-width: 1370px; }
.arama-ozeti { display: flex; flex-wrap: wrap; gap: 12px 20px; justify-content: space-between; align-items: center; margin-bottom: 18px; }
.arama-kontrolu { margin: 0; padding: 8px 12px; border: 1px solid #b3c7bc; border-radius: 4px; background: #fff; color: #123c27; font: inherit; }
.arama-ozeti select { margin-left: 6px; }
.arama-urunleri { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px 16px; }
.arama-sayfalama { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; align-items: center; margin-top: 36px; }
@media (max-width: 950px) { .arama-urunleri { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 690px) { .arama-urunleri { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 8px; } }
</style>
