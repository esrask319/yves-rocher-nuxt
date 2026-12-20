<script setup lang="ts">
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'

useSeoMeta({
  title: 'Kampanyalar',
  description: 'Yves Rocher yılbaşı kampanyalarını keşfedin.',
})

const medyaAdresi = 'https://medias.yvesrocher.com.tr/medias/'

const banner = {
  hedef: '/kategori/vucut-banyo',
  alt: 'Tüm vücut ve banyo ürünlerinde yılbaşı kampanyası',
  src: `${medyaAdresi}2026-Aralik-Yilbasi2-Promo-Banyo-Dv3.jpg?context=bWFzdGVyfGltYWdlc3wzNDk4NDN8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oNjQvaDI1LzEwNDQ5MDAxNjc2ODMwLzIwMjYtQXJhbGlrLVlpbGJhc2kyLVByb21vLUJhbnlvLUR2My5qcGd8NjNiYTZlNjk3YTFhMjcxNTQwNzZkYWQ2NTVlODVlNWVkMGNlN2Y2NmQ0Y2RmYWFiZDcwZGFiNzFkMmQ1NDUyZQ`,
}

const kartlar = [
  {
    baslik: 'Tüm Parfüm ve Makyajda',
    hedef: '/kampanyalar/parfum-makyaj',
    alt: 'Tüm parfüm ve makyaj ürünlerinde yılbaşı kampanyası',
    src: `${medyaAdresi}2026-Aralik-Yilbasi2-Promo-MakyajParfum.jpg?context=bWFzdGVyfGltYWdlc3w3NDQ0NHxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2g1ZS9oYWEvMTA0NDcxNDg2NzkxOTgvMjAyNi1BcmFsaWstWWlsYmFzaTItUHJvbW8tTWFreWFqUGFyZnVtLmpwZ3wwY2EwMmEzMzQzMTgzOTRlMWVjMGEwMGJhMTk5MmQ2YWMxYjUxMmU2YTk5MzA2NzBlYzZhNTE3MTJjOThmNDEz`,
  },
  {
    baslik: 'Tüm Cilt Bakımında',
    hedef: '/kategori/cilt-bakimi',
    alt: 'Tüm cilt bakım ürünlerinde yılbaşı kampanyası',
    src: `${medyaAdresi}2026-Aralik-Yilbasi-Promo-Cilt.jpg?context=bWFzdGVyfGltYWdlc3w2OTMyNnxpbWFnZS9qcGVnfHN5c19tYXN0ZXIvaW1hZ2VzL2hjNy9oYTIvMTA0Mzc5NzI0MjY3ODIvMjAyNi1BcmFsaWstWWlsYmFzaS1Qcm9tby1DaWx0LmpwZ3xiZmIyYjMxZmI0Mzg5YzI5MTgzM2UzMzEzNTZhMGVkMjBkNzQwN2RhMmNhNGIyYjE4ZjIyMjNiMWZjMDdjMDk4`,
  },
  {
    baslik: 'Tüm Saç Bakımında',
    hedef: '/kategori/sac',
    alt: 'Tüm saç bakım ürünlerinde yılbaşı kampanyası',
    src: `${medyaAdresi}2026-Aralik-Yilbasi2-Promo-Sac.jpg?context=bWFzdGVyfGltYWdlc3wxMTI4MDR8aW1hZ2UvanBlZ3xzeXNfbWFzdGVyL2ltYWdlcy9oZjYvaGE2LzEwNDQ3MTQ4Nzc3NTAyLzIwMjYtQXJhbGlrLVlpbGJhc2kyLVByb21vLVNhYy5qcGd8ZWFkMWFkMDRiY2M0YzgwNGYxNjM5MWQyMzNjMGY0YTdmMzQ1ZTFjM2NjZWExYTc3OWJkMDRlNTg1M2Q2MTRiNw`,
  },
]

const yildizDokusu = `${medyaAdresi}TR-2026-HP-XMAS-etoiles.png?context=bWFzdGVyfGltYWdlc3w0NzczOXxpbWFnZS9wbmd8c3lzX21hc3Rlci9pbWFnZXMvaGQ4L2g5OS8xMDQyODgxODcxODc1MC9UUi0yMDI2LUhQLVhNQVMtZXRvaWxlcy5wbmd8OTM0NmI1NWIyNTE4ZDY3Y2RjOWYwZWM4NWEwODcwMTgwNTg5NDdlYWMwNzZlNzhiMGE2ODFlODBmMWRmODFmZg`

function responsiveSrcset(src: string) {
  return `${src}&twic=v1/resize=1200/background=white 1x, ${src}&twic=v1/resize=1600/background=white 2x`
}
</script>

<template>
  <main class="kampanya-sayfasi">
    <nav class="kampanya-ekmek" aria-label="Sayfa yolu">
      <NuxtLink to="/">Anasayfa</NuxtLink>
      <span aria-hidden="true">&gt;</span>
      <span aria-current="page">Kampanyalar</span>
    </nav>

    <section class="kampanya-alani" :style="{ '--kampanya-yildiz-dokusu': `url('${yildizDokusu}')` }" aria-label="Yılbaşı kampanyaları">
      <NuxtLink class="kampanya-banner" :to="banner.hedef" :aria-label="banner.alt">
        <img :src="banner.src" :srcset="responsiveSrcset(banner.src)" sizes="(max-width: 760px) calc(100vw - 32px), min(1200px, calc(100vw - 64px))" :alt="banner.alt">
      </NuxtLink>

      <div class="kampanya-kartlari">
        <article v-for="kart in kartlar" :key="kart.hedef" class="kampanya-karti">
          <NuxtLink class="kampanya-karti-baglantisi" :to="kart.hedef">
            <img :src="kart.src" :srcset="responsiveSrcset(kart.src)" sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1100px) 30vw, 24vw" :alt="kart.alt">
            <span class="kampanya-karti-baslik">{{ kart.baslik }}</span>
            <span class="kampanya-karti-indirim">%40 İndirim!</span>
          </NuxtLink>
        </article>
      </div>

      <div class="kampanya-kosullari">
        <p>
          *Belirtilen genel kampanyalar
          <span class="kampanya-tarih">18 Aralık 2026 - 31 Aralık 2026</span>
          tarihleri arasında internet sitemiz ve mobil uygulamamızda geçerlidir.
        </p>
        <p class="kampanya-dahil-degil">**Paketleme ürünleri, çantalar ve setler kampanyaya dahil değildir.</p>
        <p>***Kişiye özel kampanyalar, giriş yapıldıktan sonra <strong>sepet sayfasının 2. adımında</strong> gösterilmektedir.</p>
        <p>Hediyeler stoklarla sınırlıdır. İnternet sitemiz ve mobil uygulamamızda geçerli olan kampanyalara ait hediyelerde değişiklik yapma hakkını saklı tutarız.</p>
      </div>
    </section>
  </main>

  <KesifVeAvantajlar :baglantilar="[]" :kesif-goster="false" />
</template>

<style scoped>
.kampanya-sayfasi {
  width: 100%;
  background: #fff;
}

.kampanya-ekmek {
  display: flex;
  width: min(1200px, calc(100% - 32px));
  margin-inline: auto;
  padding: 16px 0;
  align-items: center;
  gap: 8px;
  color: #262b25;
  font-size: 14px;
}

.kampanya-ekmek a {
  color: #014e2e;
  text-decoration: none;
}

.kampanya-alani {
  box-sizing: border-box;
  width: 100%;
  padding: clamp(20px, 4vw, 56px) 16px 40px;
  background-color: #581323;
  background-image: var(--kampanya-yildiz-dokusu), linear-gradient(180deg, #42041B 0%, #530C1C 49.52%, #64141C 55.49%, #581323 88.94%, #581323 100%);
  background-position: center top, center;
  background-repeat: repeat, no-repeat;
  background-size: 480px auto, 100% 100%;
}

.kampanya-banner {
  display: block;
  width: min(1200px, 100%);
  margin-inline: auto;
  padding: 5px;
  border: 1px solid #CB8E40;
  outline: 1px solid #FAE1B0;
  outline-offset: 3px;
}

.kampanya-banner img,
.kampanya-karti img {
  display: block;
  width: 100%;
  height: auto;
}

.kampanya-kartlari {
  display: grid;
  width: min(1200px, 100%);
  margin: clamp(28px, 5vw, 64px) auto 0;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 3vw, 40px);
}

.kampanya-karti-baglantisi {
  display: block;
  padding: 4px;
  border: 1px solid #CB8E40;
  outline: 1px solid #FAE1B0;
  outline-offset: 3px;
  color: inherit;
  text-decoration: none;
}

.kampanya-karti-baglantisi:focus-visible,
.kampanya-banner:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 5px;
}

.kampanya-karti-baslik,
.kampanya-karti-indirim {
  display: block;
  text-align: left;
  font-family: Montserrat, Arial, sans-serif;
  font-weight: 700;
}

.kampanya-karti-baslik {
  margin-top: 12px;
  color: #FAE1B0;
  font-size: 15px;
  line-height: 1.35;
}

.kampanya-karti-indirim {
  margin-top: 4px;
  color: #fff;
  font-size: 20px;
  line-height: 1.25;
}

.kampanya-kosullari {
  width: min(1200px, 100%);
  margin: clamp(28px, 5vw, 56px) auto 0;
  color: #fff;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.7;
  text-align: center;
}

.kampanya-kosullari p { margin: 0; }

.kampanya-tarih {
  display: inline;
  margin-inline: 3px;
  padding: 1px 8px;
  background: linear-gradient(90deg, #CB8E40 0%, #FAE1B0 100%);
  color: #6F1415;
  font-weight: 700;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.kampanya-dahil-degil,
.kampanya-kosullari strong {
  color: #FAE1B0;
  font-weight: 700;
}

@media (max-width: 760px) {
  .kampanya-ekmek { padding-block: 12px; }
  .kampanya-alani { padding: 24px 16px 32px; }
  .kampanya-banner { padding: 3px; }
  .kampanya-kartlari {
    width: calc(100% - 8px);
    margin-top: 32px;
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .kampanya-kosullari { margin-top: 36px; }
}
</style>
