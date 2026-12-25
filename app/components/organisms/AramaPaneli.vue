<script setup lang="ts">
import { computed } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import { useArayuzStore } from '~/stores/arayuz'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ arama: string }>()
const emit = defineEmits<{ kapat: [] }>()
const arayuz = useArayuzStore()

const bannerlar = [
  { ad: 'Yılbaşı hediye önerileri', yol: '/HediyeOnerileri', gorsel: 'yilbasi-hediye-onerileri' },
  { ad: 'Yılbaşı koleksiyonu', yol: '/yilbasi-ozel-koleksiyonu', gorsel: 'yilbasi-koleksiyonu' },
  { ad: 'Saç dökülmesine karşı bakım rutini', yol: '/kategori/sac-ihtiyaca-gore-sac-dokulmesine-karsi', gorsel: 'sac-dokulmesine-karsi' },
  { ad: 'Parfümler', yol: '/kategori/parfum', gorsel: 'parfumler' },
]
const populerAramalar = ['Şampuan', 'Nemlendirici', 'Pudra', 'Isı Koruyucu', 'Evidence', 'Krem', 'Yüz Yıkama Jeli', 'Tonik', 'Saç Kremi', 'Allık', 'Vanilya']
const populerKategoriler = [
  { slug: 'cilt-bakimi', ad: 'Cilt Bakımı' }, { slug: 'parfum', ad: 'Parfüm' }, { slug: 'vucut-banyo', ad: 'Vücut & Banyo' },
  { slug: 'sac', ad: 'Saç' }, { slug: 'makyaj', ad: 'Makyaj' },
]

const { data, status } = await useAsyncData('arama-paneli', (_nuxtApp, { signal }) => {
  const aranan = props.arama
  return $fetch<KatalogYaniti<KatalogKarti>>(aranan ? '/api/arama' : '/api/populer-urunler', {
    query: aranan ? { ara: aranan, limit: 12 } : undefined,
    signal,
  }).then(yanit => ({ ...yanit, aranan }))
}, { watch: [() => props.arama], lazy: true, server: false })

const kategoriler = computed(() => data.value?.aranan ? data.value.ilgiliKategoriler ?? [] : populerKategoriler)
</script>

<template>
  <div class="arama-perdesi" @click="emit('kapat')" />
  <section v-bind="$attrs" class="arama-paneli" aria-label="Arama önerileri">
    <button type="button" class="arama-kapat" aria-label="Arama panelini kapat" @click="emit('kapat')"><Simge ad="kapat" /></button>
    <nav class="arama-bannerlari" aria-label="Öne çıkanlar">
      <NuxtLink v-for="banner in bannerlar" :key="banner.gorsel" :to="banner.yol" @click="emit('kapat')">
        <img :src="'/images/arama/' + banner.gorsel + '.webp'" :alt="banner.ad">
      </NuxtLink>
    </nav>
    <div class="arama-onerileri" :aria-busy="status === 'pending'">
      <template v-if="!data?.aranan">
        <h2>Popüler Aramalar</h2>
        <ul class="arama-etiketleri">
          <li v-for="aranan in populerAramalar" :key="aranan">
            <NuxtLink :to="{ path: '/arama', query: { q: aranan } }" @click="emit('kapat')">{{ aranan }}</NuxtLink>
          </li>
        </ul>
      </template>
      <template v-if="kategoriler.length">
        <h2>{{ data?.aranan ? 'İlgili Kategoriler' : 'Kategoriler' }}</h2>
        <ul class="arama-etiketleri">
          <li v-for="kategori in kategoriler" :key="kategori.slug">
            <NuxtLink :to="'/kategori/' + kategori.slug" @click="emit('kapat')">{{ kategori.ad }}</NuxtLink>
          </li>
        </ul>
      </template>
      <h2>{{ data?.aranan ? 'Arama Sonuçları' : 'Popüler Ürünler' }}</h2>
      <p v-if="status === 'error'" role="alert">Ürünler şu anda yüklenemiyor.</p>
      <p v-else-if="data && !data.urunler.length" role="status">“{{ data.aranan }}” için ürün bulunamadı.</p>
      <div v-else class="arama-urunleri">
        <UrunKarti v-for="urun in data?.urunler" :key="urun.id" :urun="urun" baslik-etiketi="h3" kompakt kompakt-miktar-goster puan-goster
          :yeni-etiketi-goster="false" :detay-adresi="urunDetayYolu(urun.id)" @click.capture="($event.target as Element).closest('a') && emit('kapat')"
          @sepete-ekle="arayuz.karttanSepeteEkle" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.arama-perdesi { position: absolute; top: 100%; right: 0; left: 0; height: 100vh; background: rgb(0 0 0 / 30%); }
.arama-paneli { position: absolute; top: calc(100% + 12px); left: 50%; display: grid; grid-template-columns: 305px minmax(0, 1fr); gap: 14px; box-sizing: border-box; width: min(1240px, calc(100% - 48px)); height: min(580px, calc(100dvh - 150px)); padding: 36px 40px 32px; border-radius: 18px; background: #fff; color: #000; transform: translateX(-50%); }
.arama-kapat { position: absolute; top: 18px; right: 18px; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; background: none; color: #000; cursor: pointer; }
.arama-kapat svg { width: 22px; height: 22px; }
.arama-bannerlari { display: grid; grid-template-columns: 1fr 1fr; align-content: start; gap: 14px; padding-right: 14px; border-right: 1px solid #ddd; overflow: hidden; }
.arama-bannerlari img { display: block; width: 100%; height: auto; }
.arama-onerileri { padding-right: 14px; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; }
h2 { margin: 8px 0 14px; font-size: 13px; font-weight: 600; letter-spacing: .6px; text-transform: uppercase; }
.arama-etiketleri { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 30px; padding: 0; list-style: none; }
.arama-etiketleri a { display: block; padding: 7px 13px; border-radius: 2px; background: #f2f2f2; color: #333; font-size: 12px; text-decoration: none; }
.arama-etiketleri a:hover { background: #dfede0; }
p { font-size: 14px; }
.arama-urunleri { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 26px; }
.arama-urunleri :deep(.urun-karti) { --urun-gorsel-orani: 1; --urun-fiyat-rengi: #000; }
.arama-urunleri :deep(.urun-basligi) { min-height: 32px; margin-bottom: 0; font-size: 13px; font-weight: 400; line-height: 16px; }
.arama-urunleri :deep(.urun-alt) { padding-top: 12px; }
.arama-urunleri :deep(.urun-fiyat-notu) { text-transform: uppercase; }
@media (max-width: 900px) {
  .arama-paneli { grid-template-columns: minmax(0, 1fr); width: calc(100% - 16px); padding: 40px 14px 16px; }
  .arama-bannerlari { display: none; }
  .arama-onerileri { padding-right: 4px; }
  .arama-urunleri { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }
}
</style>
