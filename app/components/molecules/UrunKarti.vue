<script setup>
import { ref } from 'vue'

defineProps({
  urun: { type: Object, required: true },
  baslikEtiketi: { type: String, default: 'h2' },
  koleksiyonOzel: { type: Boolean, default: false },
  kompakt: { type: Boolean, default: false },
  gorselAdresi: { type: String, default: '' },
  kampanyaMetni: { type: String, default: '' },
})

const emit = defineEmits(['sepete-ekle'])
const gorselHatali = ref(false)

const seriRenkleri = {
  'BOTANİK SAÇ BAKIMI': '#106031',
  'YILBAŞI ÖZEL KOLEKSİYONU': '#60472e',
  'BOIS DE SAUGE': '#db6f71',
  'COULEURS NATURE': '#05965a',
  'COMME UNE EVIDENCE': '#db6f71',
  'PLEINES NATURES': '#db6f71',
  'BAIN DE NATURE': '#1843ce',
}

const fiyatBicimi = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const koleksiyonFiyatBicimi = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const puanBicimi = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})
</script>

<template>
  <article
    class="urun-karti"
    :class="{
      'urun-karti--koleksiyon': koleksiyonOzel,
      'urun-karti--kompakt': kompakt,
    }"
  >
    <a class="urun-baglantisi" :href="urun.urunAdresi" target="_blank" rel="noopener">
      <div class="urun-gorseli">
        <img
          v-if="!gorselHatali"
          :src="gorselAdresi || urun.gorsel"
          :alt="urun.ad"
          loading="lazy"
          decoding="async"
          @error="gorselHatali = true"
        />
        <span v-else>Görsel yüklenemedi</span>
        <span v-if="urun.yeni" class="yeni-etiketi">YENİ</span>
      </div>
      <div class="urun-metni">
        <div
          v-if="urun.seri || (koleksiyonOzel && urun.ciltTipi)"
          class="urun-seri-satiri"
        >
          <p v-if="urun.seri" class="urun-serisi" :style="{ color: seriRenkleri[urun.seri] }">
            {{ urun.seri }}
          </p>
          <p v-if="koleksiyonOzel && urun.ciltTipi" class="urun-cilt-tipi">
            {{ urun.ciltTipi }}
          </p>
        </div>
        <component :is="baslikEtiketi" class="urun-basligi">
          <span>{{ urun.ad }}</span>
        </component>
      </div>
    </a>

    <div class="urun-alt">
      <div class="urun-fiyat-bilgisi">
        <p v-if="!kompakt && urun.miktar" class="urun-ek-bilgi">{{ urun.miktar }}</p>
        <p v-if="!kompakt && urun.puan != null" class="urun-puani">
          <span class="urun-puan-yildizlari" aria-hidden="true">
            ☆☆☆☆☆
            <span :style="{ width: (Number(urun.puan) || 0) * 20 + '%' }">★★★★★</span>
          </span>
          <span v-if="urun.puan != null">
            {{ puanBicimi.format(Number(urun.puan)) }} ({{ urun.yorumAdedi }})
          </span>
        </p>
        <strong v-if="urun.fiyat != null" class="urun-fiyati">
          {{ fiyatBicimi.format(urun.fiyat) }} TL
        </strong>
        <p v-else class="urun-ek-bilgi">Fiyat bilgisi yok</p>
        <template v-if="koleksiyonOzel && urun.koleksiyonKampanyasi">
          <p v-if="urun.koleksiyonKampanyasi.birimFiyat != null" class="koleksiyon-kampanya-fiyati">
            2 adet ve üzeri: {{ koleksiyonFiyatBicimi.format(urun.koleksiyonKampanyasi.birimFiyat) }} TL
          </p>
          <p
            class="koleksiyon-kampanya-bandi"
            :class="{ 'koleksiyon-kampanya-bandi--ozel': urun.koleksiyonKampanyasi.ozel }"
          >
            {{ urun.koleksiyonKampanyasi.metin }}
          </p>
        </template>
        <p v-else-if="kampanyaMetni" class="koleksiyon-kampanya-bandi">
          {{ kampanyaMetni }}
        </p>
        <p v-else-if="urun.fiyatEtiketi" class="fiyat-etiketi">{{ urun.fiyatEtiketi }}</p>
        <p v-else-if="urun.kampanya" class="urun-ek-bilgi">
          {{ urun.kampanya.enAzAdet }} ve üzeri {{ fiyatBicimi.format(urun.kampanya.birimFiyat) }} TL
        </p>
      </div>
      <button
        type="button"
        :aria-label="urun.stokta ? 'Sepete ekle' : 'Tükendi'"
        :disabled="!urun.stokta"
        @click="emit('sepete-ekle', urun)"
      >
        <svg v-if="urun.stokta" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M8 10h16a1.5 1.5 0 0 1 1.5 1.3l2 15A1.5 1.5 0 0 1 26 28H6a1.5 1.5 0 0 1-1.5-1.7l2-15A1.5 1.5 0 0 1 8 10Z M12 14V8a4 4 0 0 1 8 0v6"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span v-else>Tükendi</span>
      </button>
    </div>
  </article>
</template>

<style scoped>
.urun-karti {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: #000;
}

.urun-baglantisi {
  display: block;
  flex: 1;
  color: inherit;
  text-decoration: none;
}

.urun-baglantisi:is(:hover, :focus-visible) .urun-basligi span {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-decoration-skip-ink: auto;
  text-underline-offset: 2px;
}

.urun-gorseli {
  position: relative;
  display: grid;
  place-items: center;
  height: var(--urun-gorsel-yuksekligi, clamp(210px, 36vw, 341px));
  aspect-ratio: var(--urun-gorsel-orani, auto);
  color: #55665e;
  font-size: 13px;
}

.urun-gorseli img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 0;
  object-fit: contain;
}

.urun-metni {
  box-sizing: border-box;
  min-height: var(--urun-metni-yuksekligi, 160px);
  padding: var(--urun-metni-dolgu, 10px 0 24px);
}

.urun-seri-satiri {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 8px;
  margin-bottom: 6px;
}

.urun-serisi {
  margin: 0;
  color: var(--urun-karti-yesili, #014e2e);
  font-size: 12px;
  font-weight: 700;
  line-height: 15.2px;
}

.urun-cilt-tipi {
  margin: 0;
  color: #000;
  font-size: 12px;
  font-weight: 400;
  line-height: 15.2px;
}

.yeni-etiketi {
  position: absolute;
  inset: 8px auto auto 0;
  padding: 5px 10px;
  background: #fff;
  color: #000;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.15;
}

.urun-basligi {
  display: -webkit-box;
  min-height: 3.6em;
  margin: 0;
  overflow: hidden;
  color: #000;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}

.urun-alt {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 64px;
  align-items: end;
}

.urun-fiyat-bilgisi {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 4px;
}

.urun-fiyati {
  color: #000;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.1;
  white-space: nowrap;
}

.fiyat-etiketi {
  margin: 0;
  padding: 5px;
  background: #d1ffd5;
  color: #000;
  font-size: 12px;
  font-weight: 400;
  line-height: 15.2px;
}

.koleksiyon-kampanya-bandi {
  margin: 0;
  padding: 5px;
  background: #d1ffd5;
  color: #000;
  font-size: 12px;
  font-weight: 600;
  line-height: 15.2px;
}

.koleksiyon-kampanya-bandi--ozel {
  max-width: 210px;
}

.koleksiyon-kampanya-fiyati {
  margin: 0;
  color: #000;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
}

.urun-alt button {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 64px;
  height: 64px;
  padding: 0 16px;
  border: 0;
  border-radius: 0;
  background: var(--urun-karti-yesili, #014e2e);
  color: #fff;
  font: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.urun-alt button svg {
  width: 32px;
  height: 32px;
}

.urun-alt button:hover:not(:disabled) {
  background: #103c2a;
}

.urun-alt button:disabled {
  padding-inline: 4px;
  background: #dfe9e1;
  color: #40564b;
  cursor: default;
}

.urun-ek-bilgi,
.urun-puani {
  margin: 0;
  color: #55665e;
  font-size: 12px;
  line-height: 1.3;
}

.urun-puani {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
}

.urun-puan-yildizlari {
  position: relative;
  color: #398052;
  font-size: 17px;
  line-height: 1;
  white-space: nowrap;
}

.urun-puan-yildizlari > span {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  color: var(--urun-karti-yesili, #014e2e);
  white-space: nowrap;
}

.urun-karti :focus-visible {
  outline: 2px solid #014e2e;
  outline-offset: 3px;
}

.urun-karti--koleksiyon .urun-ek-bilgi,
.urun-karti--koleksiyon .koleksiyon-kampanya-fiyati,
.urun-karti--koleksiyon .koleksiyon-kampanya-bandi {
  font-family: Montserrat, sans-serif;
  font-size: 12px;
}

.urun-karti--koleksiyon .urun-alt button {
  background: #014e2e;
  color: #fff;
}

.urun-karti--koleksiyon .urun-alt button svg {
  color: #fff;
}

.urun-karti--kompakt {
  height: 100%;
  background: #fff;
}

.urun-karti--kompakt .urun-gorseli {
  height: 150px;
  background: #fff;
}

.urun-karti--kompakt .urun-metni {
  min-height: 70px;
  padding: 8px 12px 10px;
}

.urun-karti--kompakt .urun-basligi {
  min-height: 2.4em;
  font-size: 14px;
  line-height: 1.2;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.urun-karti--kompakt .urun-alt {
  grid-template-columns: minmax(0, 1fr) 44px;
  gap: 8px;
  padding: 0 12px 12px;
}

.urun-karti--kompakt .urun-fiyati {
  font-size: 16px;
}

.urun-karti--kompakt .urun-alt button {
  width: 44px;
  height: 44px;
  padding: 4px;
}

.urun-karti--kompakt .urun-alt button svg {
  width: 24px;
  height: 24px;
}

.urun-karti--kompakt .urun-metni > .urun-seri-satiri {
  display: none;
}

@media (max-width: 520px) {
  .urun-metni {
    min-height: var(--urun-metni-yuksekligi, 128px);
  }
}
</style>
