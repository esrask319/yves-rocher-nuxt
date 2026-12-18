<script setup lang="ts">
import { ref } from 'vue'
import { products, type ProductItem } from '~/data/products'
import UrunFiltreleme from '~/components/molecules/UrunFiltreleme.vue'
import UrunKarti from '~/components/molecules/UrunKarti.vue'

interface YeniUrunKarti {
  id: string
  ad: string
  kategori?: string
  seri?: string
  miktar: string
  fiyat: number | null
  gorsel: string
  urunAdresi: string
  yeni: boolean
  stokta: boolean
  puan: number | null
  yorumAdedi: number
  kampanyaMetni: string
}

const kategoriAdlari: Record<string, string> = {
  'cilt bakimi': 'CİLT BAKIMI',
  makyaj: 'MAKYAJ',
  parfum: 'PARFÜM',
  sac: 'SAÇ',
  setler: 'SETLER',
}

const kartUrunleri: YeniUrunKarti[] = products.map((product: ProductItem) => ({
  id: product.id,
  ad: product.name ?? `Ürün #${product.code}`,
  ...(product.category
    ? { kategori: kategoriAdlari[product.category] ?? product.category }
    : {}),
  seri: product.lineName,
  miktar: product.volume || '',
  fiyat: product.price,
  gorsel: product.imageUrl,
  urunAdresi: '#',
  yeni: true,
  stokta: product.price !== null,
  puan: product.rating ?? null,
  yorumAdedi: product.reviewCount ?? 0,
  kampanyaMetni: product.promotion ?? '',
}))

const gorunenUrunler = ref<YeniUrunKarti[]>(kartUrunleri)

function urunFiltrele(urunler: YeniUrunKarti[]) {
  gorunenUrunler.value = urunler
}

function sepeteEkle(urun: YeniUrunKarti) {
  console.log('Sepete eklendi:', urun)
}
</script>

<template>
  <section class="yeni-urunler-sayfasi" aria-labelledby="yeni-urunler-baslik" lang="tr">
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

      <UrunFiltreleme
        :urunler="kartUrunleri"
        @filtre-degisti="urunFiltrele"
      />

      <div v-if="gorunenUrunler.length" class="yeni-urunler-grid">
        <UrunKarti
          v-for="kart in gorunenUrunler"
          :key="kart.id"
          :urun="kart"
          baslik-etiketi="h3"
          :kampanya-metni="kart.kampanyaMetni"
          koleksiyon-ozel
          @sepete-ekle="sepeteEkle"
        />
      </div>
      <p v-else class="yeni-urunler-sonuc-yok">
        Seçtiğiniz filtrelere uygun ürün bulunamadı.
      </p>
    </div>
  </section>
</template>

<style scoped>
.yeni-urunler-sayfasi {
  box-sizing: border-box;
  min-width: 0;
  color: #1a2a23;
  font-family: Montserrat, sans-serif;
}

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
</style>
