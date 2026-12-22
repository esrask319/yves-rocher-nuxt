<script setup lang="ts">
import { useId } from 'vue'
import type { KesifBaglantisi } from '~/types/urun'

withDefaults(defineProps<{
  baglantilar: KesifBaglantisi[]
  kesifGoster?: boolean
  avantajGoster?: boolean
  /** Sekiz bağlantıyı geniş ekranda beş ve üç olarak iki satıra böler. */
  ikiSatir?: boolean
  /** Avantaj yazılarını geniş ekranda tek satırda tutar. */
  tekSatir?: boolean
}>(), {
  kesifGoster: true,
  avantajGoster: true,
})

const baslikId = useId()
const markaAdresi = 'https://www.yvesrocher.com.tr'
const medyaAdresi = 'https://medias.yvesrocher.com.tr'
const yerelKesifYollari: Record<string, string> = {
  '/yilbasi-ozel-koleksiyonu/urun-tipine-gore/c/62000': '/yilbasi-ozel-koleksiyonu#yilbasi-urunler',
  '/yilbasi-ozel-koleksiyonu/koku-ailesine-gore/c/61000': '/kategori/yilbasi-koleksiyonu',
  '/green-impact-index': '/yesil-etki',
}

function kesifYolu(yol: string) {
  const anahtar = yol.startsWith(markaAdresi + '/') ? yol.slice(markaAdresi.length) : yol
  return yerelKesifYollari[anahtar] ?? yol
}

const avantajlar = [
  {
    ad: 'Güvenli Ödeme',
    yol: '/islem-rehberi#odeme',
    ikon: '/medias/TR-Footer-GuvenliOdeme.svg?context=bWFzdGVyfGltYWdlc3wxMzI0fGltYWdlL3N2Zyt4bWx8c3lzX21hc3Rlci9pbWFnZXMvaGRlL2gxMS8xMDQyMDcwMDgwNzE5OC9UUi1Gb290ZXItR3V2ZW5saU9kZW1lLnN2Z3w2NTM0YmI2MWRiODA5ZWFjOWUxMWIxMjkzMDE5NjQwNWRjYTdlMDMzOTNkOTExMjZlMDEyYzBlNGJjMjZjODIz',
  },
  {
    ad: '1500 TL Üzeri Ücretsiz Kargo',
    yol: '/islem-rehberi#teslimat',
    ikon: '/medias/TR-Footer-Kargo.svg?context=bWFzdGVyfGltYWdlc3wxMzY4fGltYWdlL3N2Zyt4bWx8c3lzX21hc3Rlci9pbWFnZXMvaDc4L2gwYi8xMDQyMDcwMDY0MzM1OC9UUi1Gb290ZXItS2FyZ28uc3ZnfDhlZjA3Zjc3MjI4MmNiOGM2ZDM2ZDFiZDkwNjQyMjI2ZWMyMDI0ODBlNzA1NGE5Y2U5MDlmYzNlNWRlYWM5OTc',
  },
  {
    ad: 'Hediyeler ve Avantajlar',
    yol: '/kampanyalar',
    ikon: '/medias/TR-Footer-Hediyeler.svg?context=bWFzdGVyfGltYWdlc3w4NjB8aW1hZ2Uvc3ZnK3htbHxzeXNfbWFzdGVyL2ltYWdlcy9oNDYvaDE1LzEwNDIwNzAwOTA1NTAyL1RSLUZvb3Rlci1IZWRpeWVsZXIuc3ZnfGIwZjM4MTMwMDJmNDU3Y2I3MzVjZjQwZGYwZjA1NzJkOGQ1Y2YxZjY2ZGE2NzcwNDliNmEwNWVkY2IxNGI0NmQ',
  },
  {
    ad: 'Memnuniyet Garantisi',
    yol: '/iade-ve-degisim',
    ikon: '/medias/TR-Footer-MemnuniyetGarantisi.svg?context=bWFzdGVyfGltYWdlc3w2NTZ8aW1hZ2Uvc3ZnK3htbHxzeXNfbWFzdGVyL2ltYWdlcy9oMzcvaDBmLzEwNDIwNzAwNzc0NDMwL1RSLUZvb3Rlci1NZW1udW5peWV0R2FyYW50aXNpLnN2Z3w5ZTNhNWU5M2IzNzJiZTlkMmM1MjZmNTVmYTVlYWY4YTAzNWRlNWFiNmNkOWNlYTA2ZWIxNWUyMGQxMmQ5NmMx',
  },
  {
    ad: 'YR Club & Kart Avantajları',
    ikon: '/medias/TR-Footer-YRClub.svg?context=bWFzdGVyfGltYWdlc3wxNDU4N3xpbWFnZS9zdmcreG1sfHN5c19tYXN0ZXIvaW1hZ2VzL2g3Ni9oMGUvMTA0MjA3MDA3MDg4OTQvVFItRm9vdGVyLVlSQ2x1Yi5zdmd8MGFkN2FkZjQ0NWQyM2Q1ZTFlNzQ1YmQ5MTUxY2E5YzIwYzBhYmUyNWZlMGY3MTczNmM3NTYwNzdhOTAzOTMyNg',
    yol: '/yr-club',
  },
]
</script>

<template>
  <div class="magaza-alt-bolum">
    <section v-if="kesifGoster" class="magaza-kesif" :aria-labelledby="baslikId">
      <h2 :id="baslikId">Daha Fazlasını Keşfedin!</h2>
      <ul class="kesif-baglantilari" :class="{ 'kesif-baglantilari--iki-satir': ikiSatir && baglantilar.length === 8 }">
        <template v-for="(baglanti, index) in baglantilar" :key="baglanti.ad">
          <li v-if="index === 5" class="kesif-satir-sonu" aria-hidden="true" />
          <li>
            <NuxtLink :to="kesifYolu(baglanti.yol)" :target="kesifYolu(baglanti.yol).startsWith('https://') ? '_blank' : undefined">
              {{ baglanti.ad }}
            </NuxtLink>
          </li>
        </template>
      </ul>
    </section>

    <slot />

    <div v-if="avantajGoster" class="avantaj-alani" :class="{ 'avantaj-alani--tek-satir': tekSatir }">
      <ul class="avantajlar" aria-label="Alışveriş avantajları">
        <li v-for="avantaj in avantajlar" :key="avantaj.ad">
          <img
            :src="medyaAdresi + avantaj.ikon"
            alt=""
            width="28"
            height="28"
            loading="lazy"
            decoding="async"
          />
          <NuxtLink :to="avantaj.yol">
            {{ avantaj.ad }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.magaza-kesif {
  box-sizing: border-box;
  width: var(--kesif-genisligi, min(1120px, calc(100% - 40px)));
  margin-inline: auto;
  padding: 32px 20px 44px;
  border-block: 1px solid var(--kesif-ayirici, #ccd7cf);
  border-block-end-width: var(--kesif-alt-cizgisi, 1px);
  background: #fff;
}

.magaza-kesif h2 {
  margin: 0 0 20px;
  color: #014e2e;
  font-size: clamp(22px, 2.6vw, 26px);
  font-weight: 400;
  line-height: 1.2;
  text-align: center;
}

.kesif-baglantilari {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.kesif-baglantilari a {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 55px;
  padding: 0 16px;
  border: 1px solid #000;
  border-radius: 0;
  background: #fff;
  color: #000;
  font-size: 16px;
  font-weight: 400;
  line-height: 1.15;
  text-align: center;
  text-decoration: none;
}

.kesif-baglantilari li:first-child a {
  color: var(--kesif-ilk-renk, #480819);
}

.kesif-baglantilari a:hover {
  background: #dfede0;
}

.avantaj-alani {
  font-family: Montserrat, Arial, sans-serif;
  background: #dfede0;
}

.avantajlar {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  justify-items: center;
  gap: 22px 16px;
  box-sizing: border-box;
  width: 100%;
  max-width: none;
  margin-block: 0;
  padding-block: 16px;
  padding-inline: clamp(12px, 1.5vw, 28px);
  color: #000;
  font-size: 13px;
  font-weight: 400;
  line-height: 16px;
  list-style: none;
}

.avantajlar li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: min(100%, 100px);
  min-height: 76px;
  text-align: center;
}

.avantajlar img {
  display: block;
  flex: none;
  width: 28px;
  height: 28px;
  object-fit: contain;
}

.avantajlar a {
  color: inherit;
  text-decoration: none;
  text-underline-offset: 3px;
}

.avantajlar a:hover {
  text-decoration: underline;
}

.magaza-alt-bolum a:focus-visible {
  outline: 2px solid #196547;
  outline-offset: 2px;
}

.kesif-satir-sonu { display: none; }

@media (min-width: 1280px) {
  .magaza-kesif:has(.kesif-baglantilari--iki-satir) { padding-inline: 0; }
  .kesif-baglantilari--iki-satir { gap: 8px clamp(8px, .9vw, 16px); }
  .kesif-baglantilari--iki-satir .kesif-satir-sonu { display: block; flex-basis: 100%; }
  .kesif-baglantilari--iki-satir a { padding-inline: clamp(8px, .9vw, 16px); font-size: clamp(12.5px, .94vw, 16px); }

  .avantaj-alani--tek-satir .avantajlar {
    display: flex;
    justify-content: space-around;
    gap: 24px;
    padding-inline: 38px;
  }

  .avantaj-alani--tek-satir .avantajlar li { width: auto; min-height: 60px; white-space: nowrap; }
}

@media (max-width: 727px) {
  .avantajlar {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .magaza-kesif {
    padding-inline: 8px;
  }

  .avantajlar {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
