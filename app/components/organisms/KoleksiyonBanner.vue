<script setup lang="ts">
import { useId } from 'vue'
import type { KatalogUrunu } from '~/types/katalog'
import UrunFiltreleme from '~/components/molecules/UrunFiltreleme.vue'
import { useEkranEslesmesi } from '~/composables/useEkranEslesmesi'

defineProps<{ urunler: KatalogUrunu[] }>()

const emit = defineEmits<{
  'filtre-degisti': [urunler: KatalogUrunu[]]
  'filtre-uygulandi': []
}>()

const baslikId = useId()
const banner = useRuntimeConfig().app.baseURL + 'images/yilbasi-koleksiyonu-banner.webp'

const mobil = useEkranEslesmesi('(max-width: 760px)')
</script>

<template>
  <section
    class="koleksiyon-banner"
    :style="{ '--koleksiyon-banner-gorsel': `url('${banner}')` }"
    :aria-labelledby="baslikId"
    lang="tr"
  >
    <div class="koleksiyon-banner-icerik">
      <nav class="koleksiyon-yolu" aria-label="Sayfa yolu">
        <NuxtLink to="/">Anasayfa</NuxtLink>
        <span aria-hidden="true">&gt;</span>
        <span aria-current="page">YILBAŞI ÖZEL KOLEKSİYONU</span>
      </nav>

      <h1 :id="baslikId">YILBAŞI ÖZEL KOLEKSİYONU</h1>

      <div class="koleksiyon-aciklamasi">
        <p class="koleksiyon-giris">Yılbaşı koleksiyonumuzun birbirinden özel kokularını keşfedin.</p>
        <p><strong>Ballı Armut:</strong> Armutun tatlı kokusunu bal ve vanilyanın sıcak notalarıyla buluşturan, kakule dokunuşuyla zenginleşen bir koku.</p>
        <p><strong>Yaban Mersini Ormanı:</strong> Yaban mersini, ahududu ve böğürtlenin canlı kokusunu sandal ağacı ve vanilyayla tamamlayan, meyvemsi ve odunsu bir koku.</p>
        <p><strong>Shea &amp; Kestane:</strong> Shea, kestane ve pamuk çiçeği notalarını bir araya getiren, yumuşak ve rahatlatıcı bir koku.</p>
        <p class="koleksiyon-kampanya">
          Tüm ürünlerde net %40 indirim! Bu kampanya 18 - 31 Aralık tarihleri arasında mağazalarımız, web sitemiz ve mobil uygulamamızda geçerlidir. Bu kampanya stoklarla sınırlıdır. * Paketleme ürünleri, setler ve çantalar kampanyaya dahil değildir.
        </p>
      </div>

      <UrunFiltreleme
        :mobil="mobil"
        class="koleksiyon-banner-filtreleri"
        :urunler="urunler"
        banner
        @filtre-degisti="emit('filtre-degisti', $event)"
        @filtre-uygulandi="emit('filtre-uygulandi')"
      />
    </div>
  </section>
</template>

<style scoped>
.koleksiyon-banner {
  position: relative;
  min-width: 0;
  min-height: 450px;
  box-sizing: border-box;
  background-color: #edc3a9;
  background-image: var(--koleksiyon-banner-gorsel);
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100% 100%;
  color: #000;
  font-family: Montserrat, system-ui, sans-serif;
}

.koleksiyon-banner-icerik {
  display: flex;
  width: 100%;
  max-width: 1600px;
  min-height: inherit;
  box-sizing: border-box;
  margin-inline: auto;
  padding-block: 24px 28px;
  padding-inline: clamp(20px, 4.3vw, 48px);
  flex-direction: column;
  align-items: flex-start;
}

.koleksiyon-yolu {
  display: flex;
  min-height: 16px;
  align-items: center;
  gap: 8px;
  color: #808080;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  white-space: nowrap;
}

.koleksiyon-yolu a {
  color: inherit;
  font-weight: 400;
  text-decoration: none;
}

.koleksiyon-banner h1 {
  max-width: 100%;
  margin: 29px 0 5px;
  color: #014e2e;
  font-family: Montserrat, system-ui, sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.15;
}

.koleksiyon-aciklamasi {
  width: min(740px, 100%);
  color: #000;
  font-size: 14px;
  font-weight: 400;
  line-height: 18px;
}

.koleksiyon-aciklamasi p { margin: 0; }
.koleksiyon-aciklamasi strong { font-weight: 700; }
.koleksiyon-aciklamasi .koleksiyon-kampanya { margin-top: 16px; }

.koleksiyon-banner :deep(.koleksiyon-filtre-alani) {
  z-index: 2;
  width: 100%;
  max-width: 100%;
  margin-top: 34px;
  padding-top: 0;
}

.koleksiyon-banner :deep(.filtre-dugmeleri) { gap: 7px; }
.koleksiyon-banner :deep(.filtre-dugmesi) {
  min-height: 38px;
  padding-inline: 16px;
  border-color: #014e2e;
  font-size: 13px;
}

.koleksiyon-banner :deep(.koleksiyon-sonuc) {
  margin: 20px 0 0;
  padding: 0;
  color: #000;
  font-size: 13px;
  line-height: 18px;
}

.koleksiyon-banner :deep(.koleksiyon-filtre-paneli) { z-index: 40; }

@media (min-width: 761px) and (max-width: 1400px) {
  .koleksiyon-aciklamasi { width: min(500px, calc(50vw - 40px)); }
}

@media (min-width: 1280px) {
  .koleksiyon-banner-icerik {
    width: 82%;
    padding-inline: 24px;
  }
}

@media (max-width: 760px) {
  .koleksiyon-banner {
    min-height: 0;
    background-position: center top;
    background-size: 100% auto;
  }

  .koleksiyon-banner-icerik {
    width: 100%;
    min-height: 0;
    padding-block: 20px 24px;
  }

  .koleksiyon-banner h1 {
    max-width: min(52vw, 210px);
    margin-top: 28px;
    font-size: clamp(24px, 6vw, 28px);
    line-height: 1.15;
  }

  .koleksiyon-banner :deep(.koleksiyon-filtre-alani) { margin-top: 32px; }
  .koleksiyon-banner :deep(.filtre-dugmeleri) { gap: 6px; }
}
</style>
