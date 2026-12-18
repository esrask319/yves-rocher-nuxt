<script setup>
import { useId } from 'vue'
import UrunFiltreleme from '../molecules/UrunFiltreleme.vue'

const props = defineProps({
  urunler: { type: Array, required: true },
})
const emit = defineEmits(['filtre-degisti'])
const baslikId = useId()
const banner = '/images/yilbasi-koleksiyonu-banner.webp'
const kategoriBasliklari = [
  'YILBAŞI HEDİYE SETLERİ',
  'Happy Friday İndirimleri',
  'Happy Friday Vücut Bakımı İndirimleri',
  'VÜCUT & BANYO',
  'Vücut Bakım Setleri',
  'PARFÜM',
  'Makyaj Setleri',
  'MAKYAJ',
  'Happy Friday Parfüm İndirimleri',
  'Cilt Bakım Setleri',
  'Eau de Parfum - EDP',
  'Kadın Parfüm Setleri',
  'PARFÜM SERİSİNE GÖRE',
  'Comme une Evidence',
  'KOKU AİLESİNE GÖRE',
  'Çiçeksi Kokular',
  'ERKEK PARFÜM',
  'Eau de Toilette - EDT',
  'Erkek Parfüm Seti',
  'ERKEK',
  'Erkek Parfümler',
  'Erkek Vücut Bakımı',
  'Vücut Peelingleri ve Yağları',
  'Konsantre Duş Jelleri',
  'Monoi',
  'Happy Friday Makyaj İndirimleri',
]
</script>

<template>
  <section class="koleksiyon-banner" :aria-labelledby="baslikId">
    <div class="koleksiyon-icerik">
      <header class="koleksiyon-yazi">
        <nav class="koleksiyon-yolu" aria-label="Sayfa yolu">
          <ol>
            <li><a href="/">Anasayfa</a></li>
            <li aria-current="page">
              <span aria-hidden="true">/</span>
              YILBAŞI ÖZEL KOLEKSİYONU
            </li>
          </ol>
        </nav>
        <h1 :id="baslikId">Yılbaşı Özel Koleksiyonu</h1>
        <p>
          Yılbaşı koleksiyonumuzun birbirinden özel kokularını keşfedin.<br />
          <strong>Ballı Armut:</strong> Armutun tatlı kokusunu bal ve vanilyanın sıcak notalarıyla buluşturan, kakule dokunuşuyla zenginleşen bir koku.<br />
          <strong>Yaban Mersini Ormanı:</strong> Yaban mersini, ahududu ve böğürtlenin canlı kokusunu sandal ağacı ve vanilyayla tamamlayan, meyvemsi ve odunsu bir koku.<br />
          <strong>Shea &amp; Kestane:</strong> Shea, kestane ve pamuk çiçeği notalarını bir araya getiren, yumuşak ve rahatlatıcı bir koku.
        </p>
        <p>
          Tüm yılbaşı koleksiyonunda 2 adet ve üzeri %30 indirim! İndirim, belirtilen kategoriden 2 adet ve üzeri ürün alımlarında sepet sayfasında uygulanmaktadır.<br />
          Bu kampanya 3 - 31 Aralık tarihleri arasında mağazalarımız, web sitemiz ve mobil uygulamamızda geçerlidir. Bu kampanya stoklarla sınırlıdır.
        </p>
      </header>

      <UrunFiltreleme
        :urunler="props.urunler"
        :kategori-basliklari="kategoriBasliklari"
        banner
        @filtre-degisti="emit('filtre-degisti', $event)"
      />
    </div>
    <img class="koleksiyon-banner-gorseli" :src="banner" alt="" aria-hidden="true" />
  </section>
</template>

<style scoped>
.koleksiyon-banner {
  position: relative;
  isolation: isolate;
  --urun-filtre-yesil: #014e2e;
  background-color: #edc8b5;
  color: #24201c;
  font-family: Montserrat, sans-serif;
}

.koleksiyon-banner::before {
  position: absolute;
  z-index: 1;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 234, 221, 0.28), transparent 52%);
  content: '';
  pointer-events: none;
}

.koleksiyon-banner-gorseli {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 0;
  object-fit: cover;
  object-position: center;
}

.koleksiyon-icerik {
  position: relative;
  z-index: 2;
  width: min(100% - 2 * clamp(20px, 6vw, 116px), 1500px);
  margin-inline: auto;
  padding-block: 24px;
}

.koleksiyon-yazi {
  width: min(48%, 620px);
}

.koleksiyon-yolu ol {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin: 0 0 16px;
  padding: 0;
  list-style: none;
  color: #686868;
  font-size: 12px;
  line-height: 1.4;
  text-transform: none;
}

.koleksiyon-yolu li {
  display: flex;
  gap: 8px;
}

.koleksiyon-yolu a {
  color: inherit;
  text-decoration: none;
}

.koleksiyon-yolu a:hover {
  text-decoration: underline;
}

.koleksiyon-yazi h1 {
  margin: 0 0 10px;
  color: #014e2e;
  font-size: clamp(26px, 2.4vw, 34px);
  font-weight: 700;
  line-height: 1.14;
}

.koleksiyon-yazi p {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.5;
}

.koleksiyon-yazi strong {
  font-weight: 700;
}

.koleksiyon-banner :focus-visible {
  outline: 2px solid var(--urun-filtre-yesil);
  outline-offset: 3px;
}

@media (max-width: 1050px) {
  .koleksiyon-banner::before {
    background: linear-gradient(90deg, #edc8b5 4%, #edc8b5f7 43%, #edc8b500 64%);
  }

  .koleksiyon-banner-gorseli {
    object-position: 57% center;
  }

  .koleksiyon-yazi {
    width: 54%;
  }
}

@media (max-width: 680px) {
  .koleksiyon-banner {
    display: flex;
    flex-direction: column;
    overflow-x: clip;
  }

  .koleksiyon-banner::before {
    display: none;
  }

  .koleksiyon-icerik {
    order: 1;
    padding-block: 24px;
  }

  .koleksiyon-yazi {
    width: auto;
  }

  .koleksiyon-banner-gorseli {
    position: static;
    order: 2;
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }

}
</style>
