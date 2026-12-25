<script setup lang="ts">
import { computed, ref } from 'vue'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import UrunFiltreleme from '~/components/molecules/UrunFiltreleme.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useSepetStore } from '~/stores/sepet'
import type { KatalogKarti, KatalogYaniti } from '~/types/katalog'
import { urunDetayYolu } from '~/utils/katalog-yollari'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'

useSeoMeta({
  title: 'Yeni Ürünler',
  description: 'Mağazanın yeni ürünlerini inceleyin.',
  ogTitle: 'Yeni Ürünler',
  ogDescription: 'Mağazanın yeni ürünlerini inceleyin.',
})

const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const { data, status, refresh } = await useFetch<KatalogYaniti<KatalogKarti>>('/api/yeni-urunler', { lazy: true })
const kartUrunleri = computed(() => data.value?.urunler ?? [])
const filtrelenmisUrunler = ref<KatalogKarti[] | null>(null)
const gorunenUrunler = computed(() => filtrelenmisUrunler.value ?? kartUrunleri.value)

function urunFiltrele(urunler: KatalogKarti[]) {
  filtrelenmisUrunler.value = urunler
}

const kesifBaglantilari = [
  { ad: 'VÜCUT VE BANYO', yol: '/kategori/vucut-banyo' },
  { ad: 'SETLER', yol: '/kategori/setler' },
  { ad: 'MAKYAJ VE PARFÜM', yol: '/kategori/makyaj' },
  { ad: 'SAÇ BAKIMI', yol: '/kategori/sac' },
  { ad: 'CİLT BAKIMI', yol: '/kategori/cilt-bakimi' },
  { ad: 'MAKYAJ VE PARFÜM', yol: '/kategori/parfum' },
  { ad: 'AYIN ÜRÜNÜ', yol: '/kampanyalar' },
  { ad: 'GÜNEŞ BAKIMI', yol: '/kategori/gunes-monoi' },
]

const mobil = useEkranEslesmesi('(max-width: 760px)')
</script>

<template>
  <main class="yeni-urunler-sayfasi" aria-labelledby="yeni-urunler-baslik" lang="tr">
    <div class="yeni-urunler-ic">
      <nav class="yr-breadcrumb" aria-label="Sayfa yolu">
        <ol class="yr-breadcrumb__list">
          <li><a href="/">Anasayfa</a></li>
          <li aria-current="page"><span aria-hidden="true">&gt;</span> YENİ ÜRÜNLER</li>
        </ol>
      </nav>

      <header class="yeni-urunler-baslik-alani">
        <h1 id="yeni-urunler-baslik" class="yr-title yr-brand-banner__title">
          <span>YENİ ÜRÜNLER</span>
        </h1>
        <div class="yr-brand-banner__description">
          Yenilikleri ilk deneyimleyenlerden biri olmak ister misiniz? İlgilendiğiniz yeni
          ürünlerin detaylarını inceleyin, yorumları okuyun, favorilerinizi sepete eklemeyi
          unutmayın!
        </div>
      </header>

      <Yukleniyor v-if="status === 'idle' || status === 'pending'" mesaj="Ürünler yükleniyor…" />
      <div v-else-if="status === 'error'" role="alert">
        <p>Yeni ürünler şu anda yüklenemiyor.</p>
        <button type="button" @click="refresh()">Tekrar dene</button>
      </div>
      <template v-else>
        <UrunFiltreleme
          :mobil="mobil"
          v-if="kartUrunleri.length"
          :urunler="kartUrunleri"
          @filtre-degisti="urunFiltrele"
        />

        <div v-if="gorunenUrunler.length" class="yeni-urunler-grid">
          <UrunKarti
            v-for="(kart, index) in gorunenUrunler"
            :key="kart.id"
            :urun="kart"
            baslik-etiketi="h3"
            :detay-adresi="urunDetayYolu(kart.id)"
            :yeni-etiketi-goster="index < 6"
            :hizli-inceleme="false"
          favori-goster :favoride="favoriler.favoriIdleri.has(String(kart.id))"
            @favori-degistir="favoriler.favoriyiDegistir"
            koleksiyon-ozel
            @sepete-ekle="sepetStore.sepeteEkle"
          />
        </div>
        <p v-else class="yeni-urunler-sonuc-yok">
          Seçtiğiniz filtrelere uygun ürün bulunamadı.
        </p>
      </template>
    </div>

    <KesifVeAvantajlar class="yeni-urunler-kesif" :baglantilar="kesifBaglantilari">
      <section class="yeni-urunler-aciklamasi" aria-labelledby="yeni-urunler-aciklamasi-baslik">
        <h2 id="yeni-urunler-aciklamasi-baslik">YENİ ÜRÜNLER</h2>
        <p>En yeni ürünlerde avantajlı fiyatları kaçırmayın!</p>
      </section>
    </KesifVeAvantajlar>
  </main>
</template>

<style scoped>
.yeni-urunler-sayfasi {
  box-sizing: border-box;
  min-width: 0;
  color: #1a2a23;
  font-family: Montserrat, sans-serif;
}

.yeni-urunler-ic { width: min(84%, 1520px); margin-inline: auto; }

.yr-breadcrumb__list {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px 8px;
  min-width: 0;
  margin: 0;
  padding: 0;
  overflow: hidden;
  color: #686868;
  font-size: 12px;
  line-height: 1.4;
  list-style: none;
}

.yr-breadcrumb__list li {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 8px;
  list-style: none;
}

.yr-breadcrumb__list a {
  color: inherit;
  text-decoration: none;
}

.yr-breadcrumb__list a:hover {
  text-decoration: underline;
}

.yr-title {
  margin: 0;
  padding-top: 34px;
  color: #014e2e;
  font-family: Montserrat, sans-serif;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.15;
}

.yr-title > span {
  color: inherit;
  font: inherit;
}

.yr-brand-banner__description {
  max-width: 720px;
  margin: 0;
  padding: 8px 0 0;
  color: #000;
  font-family: Montserrat, sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
}

.yeni-urunler-sonuc-yok {
  padding: 32px 0;
  color: #55665e;
}

.yeni-urunler-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 48px 24px;
  margin-top: 112px;
}

.yeni-urunler-grid :deep(.urun-karti) { height: 100%; }
.yeni-urunler-grid :deep(.urun-karti-icerigi) { padding-top: 10px; }
.yeni-urunler-grid :deep(.urun-metni) { display: flex; flex-direction: column; min-height: 0; padding: 0; }
.yeni-urunler-grid :deep(.urun-seri-satiri) { margin-bottom: 10px; }
.yeni-urunler-grid :deep(.urun-alt) { --urun-sepet-boyutu: 64px; grid-template-rows: 20px 22px minmax(80px, auto); padding-block-start: 54px; }
.yeni-urunler-grid :deep(.urun-puani) { margin-block-end: 0; }
.yeni-urunler-grid :deep(.urun-fiyat-satiri) { flex-wrap: nowrap; }
.yeni-urunler-grid :deep(.urun-fiyati) { white-space: nowrap; overflow-wrap: normal; }

.yeni-urunler-kesif { --kesif-genisligi: min(84%, 1520px); --kesif-ayirici: #ddd; }
.yeni-urunler-kesif :deep(.magaza-kesif) { padding: 24px 0; }
.yeni-urunler-kesif :deep(.magaza-kesif h2) { margin-bottom: 20px; font-size: 26px; }
.yeni-urunler-kesif :deep(.kesif-baglantilari) { gap: 16px; }
.yeni-urunler-kesif :deep(.kesif-baglantilari a) { min-height: 55px; padding-inline: 16px; border-radius: 0; color: #000; font-size: 16px; text-transform: uppercase; }
.yeni-urunler-kesif :deep(.kesif-baglantilari li:first-child a) { color: #000; }
.yeni-urunler-kesif :deep(.kesif-baglantilari li:nth-child(8)) { display: flex; flex: 0 0 100%; justify-content: center; }

.yeni-urunler-aciklamasi { width: min(84%, 1520px); margin-inline: auto; padding: 30px 0 16px; color: #000; text-align: center; }
.yeni-urunler-aciklamasi h2 { margin: 0 0 18px; color: #014e2e; font-size: 26px; font-weight: 400; line-height: 1.2; }
.yeni-urunler-aciklamasi p { margin: 0 0 16px; color: #000; font-size: 13px; line-height: 1.5; text-align: left; }

@media (max-width: 1024px) {
  .yeni-urunler-ic { width: calc(100% - 48px); }
  .yeni-urunler-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 24px; margin-top: 84px; }
}

@media (max-width: 640px) {
  .yeni-urunler-ic { width: calc(100% - 32px); }
  .yeni-urunler-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; margin-top: 56px; }
  .yeni-urunler-grid :deep(.urun-alt) { --urun-sepet-boyutu: 50px; padding-block-start: 32px; }
  .yeni-urunler-grid :deep(.urun-sepet-dugmesi) { width: 50px; min-height: 50px; }
  .yeni-urunler-kesif { --kesif-genisligi: calc(100% - 32px); }
  .yeni-urunler-aciklamasi { width: calc(100% - 32px); }
}
</style>
