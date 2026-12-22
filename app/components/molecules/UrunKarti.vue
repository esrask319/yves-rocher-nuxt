<script setup lang="ts">
import { computed } from 'vue'
import { NuxtLink } from '#components'
import FavoriDugmesi from '~/components/atoms/FavoriDugmesi.vue'
import Simge from '~/components/atoms/Simge.vue'
import UrunEtiketi from '~/components/atoms/UrunEtiketi.vue'
import UrunGorseli from '~/components/atoms/UrunGorseli.vue'
import UrunKartiAltBilgisi from './UrunKartiAltBilgisi.vue'

import type { UrunKartiVerisi } from '~/types/urun'

const props = withDefaults(defineProps<{
  urun: UrunKartiVerisi
  baslikEtiketi?: string
  koleksiyonOzel?: boolean
  kompakt?: boolean
  kompaktMiktarGoster?: boolean
  gorselAdresi?: string
  detayAdresi?: string
  favoriGoster?: boolean
  favoride?: boolean
  hizliInceleme?: boolean
  yeniEtiketiGoster?: boolean
  seriGoster?: boolean
  koleksiyonEtiketi?: string
  puanGoster?: boolean
  bakimKarti?: boolean
}>(), { baslikEtiketi: 'h2', yeniEtiketiGoster: true })

const emit = defineEmits<{
  'sepete-ekle': [urun: UrunKartiVerisi]
  'favori-degistir': [urun: UrunKartiVerisi]
  'hizli-incele': [urun: UrunKartiVerisi, detayYolu?: string]
}>()

const bakimSeriRenkleri: Record<string, string> = {
  'AMBRE NOIR': '#014e2e',
  'ANTI-AGE GLOBAL': '#aa7900',
  'BAIN DE NATURE': '#1843ce',
  'BITKISEL AYAK BAKIMI': '#014e2e',
  'BİTKİSEL VÜCUT BAKIMI': '#1843ce',
  'BOIS DE SAUGE': '#db6f71',
  'BOTANİK SAÇ BAKIMI': '#106031',
  'BRIGHT BOTANICAL': '#a35377',
  'COULEURS NATURE': '#05965a',
  'DOĞA İÇİN': '#014e2e',
  'COMME UNE EVIDENCE': '#db6f71',
  'EAUX FRAICHES': '#db6f71',
  'EL BAKIM ÜRÜNLERİ': '#014e2e',
  'GLOW ENERGIE': '#fb8400',
  GROOMING: '#014e2e',
  'GÜNEŞ BAKIMI': '#1843ce',
  HOGGAR: '#db6f71',
  'HYDRA WATER PLUMP': '#3a8fd1',
  'LIFT PRO COLLAGENE': '#d3240e',
  'MAKYAJ AKSESUARLARI': '#05965a',
  'MONOI DE TAHITI': '#1843ce',
  'Moment de Bonheur': '#014e2e',
  NATURELLE: '#014e2e',
  'PLEINES NATURES': '#db6f71',
  'PUR BLEUET': '#3b6db7',
  'PURE ALGUE': '#3a8fd1',
  'PURE MENTHE': '#329c6d',
  'RICHE CREME': '#7e3026',
  'SEBO ACTIVE CLEAR': '#00b377',
  'YILBAŞI ÖZEL KOLEKSİYONU': '#601927',
  'YÜZ TEMİZLEME AKSESUARLARI': '#3a8fd1',
}

const seriGorunur = computed(() => props.seriGoster || props.bakimKarti)

const seriRenkleri: Record<string, string> = {
  'PURE MENTHE': '#329c6d',
  'PURE ALGUE': '#408daf',
  'BRIGHT BOTANICAL': '#9a536e',
  'BOTANİK SAÇ BAKIMI': '#106031',
  'YILBAŞI ÖZEL KOLEKSİYONU': '#724455',
  'BOIS DE SAUGE': '#a44358',
  'COULEURS NATURE': '#176a4b',
  'COMME UNE EVIDENCE': '#a44358',
  'PLEINES NATURES': '#a44358',
  'BAIN DE NATURE': '#1843ce',
}

const kategoriRenkleri: Record<string, string> = {
  'SAÇ BAKIMI': '#106031',
  'VÜCUT VE BANYO': '#724455',
  'MAKYAJ VE PARFÜM': '#a44358',
  'CİLT BAKIMI': '#176a4b',
}

const etiketRengi = computed(() => {
  const etiket = props.koleksiyonEtiketi || props.urun.seri || ''
  if (props.bakimKarti) return bakimSeriRenkleri[etiket]
  if (props.koleksiyonOzel) {
    if (etiket === 'COMME UNE EVIDENCE' || etiket === 'PLEINES NATURES') return '#db6f71'
    return '#601927'
  }
  return seriRenkleri[etiket] || kategoriRenkleri[String(props.urun.kategori || '')]
})
</script>

<template>
  <article
    class="urun-karti"
    :class="{
      'urun-karti--koleksiyon': koleksiyonOzel,
      'urun-karti--kompakt': kompakt,
      'urun-karti--bakim': bakimKarti,
    }"
  >
    <component
      :is="detayAdresi ? NuxtLink : 'a'"
      class="urun-baglantisi"
      :to="detayAdresi"
      :href="detayAdresi ? undefined : urun.urunAdresi"
      :target="detayAdresi ? undefined : '_blank'"
      :rel="detayAdresi ? undefined : 'noopener'"
    >
      <div class="urun-gorseli">
        <UrunGorseli :src="gorselAdresi || urun.gorsel" :yedek-src="gorselAdresi ? urun.gorsel : urun.yedekGorsel" :alt="urun.kartAdi || urun.ad" />
        <UrunEtiketi v-if="(urun.yeni || urun.cokSatan) && yeniEtiketiGoster" class="yeni-etiketi" :metin="urun.yeni ? 'YENİ' : 'ÇOK SATAN'" />
      </div>
    </component>

    <div class="urun-karti-icerigi">
      <component
        :is="detayAdresi ? NuxtLink : 'a'"
        class="urun-metni-baglantisi"
        :to="detayAdresi"
        :href="detayAdresi ? undefined : urun.urunAdresi"
        :target="detayAdresi ? undefined : '_blank'"
        :rel="detayAdresi ? undefined : 'noopener'"
      >
        <div class="urun-metni">
          <div
            v-if="(seriGorunur && urun.seri) || koleksiyonOzel"
            class="urun-seri-satiri"
          >
            <p v-if="seriGorunur && (koleksiyonEtiketi || urun.seri)" class="urun-serisi" :title="koleksiyonEtiketi || urun.seri || undefined" :style="{ color: etiketRengi }">
              {{ koleksiyonEtiketi || urun.seri }}
            </p>
            <p v-if="koleksiyonOzel && urun.ciltTipi" class="urun-cilt-tipi">
              {{ urun.ciltTipi }}
            </p>
          </div>
          <component :is="baslikEtiketi" class="urun-basligi">
            <span>{{ urun.kartAdi || urun.ad }}</span>
            <span v-if="!kompakt && urun.kartAciklamasi" class="urun-kart-aciklamasi"> {{ urun.kartAciklamasi }}</span>
          </component>
          <p v-if="urun.kartAltAciklamasi" class="urun-kart-alt-aciklamasi">{{ urun.kartAltAciklamasi }}</p>
        </div>
      </component>

      <UrunKartiAltBilgisi :urun="urun" :miktari-gizle="kompakt && !kompaktMiktarGoster" :puan-goster="puanGoster || bakimKarti" :bakim="bakimKarti" @sepete-ekle="emit('sepete-ekle', urun)" />
    </div>

    <div v-if="hizliInceleme || favoriGoster" class="urun-karti-eylemleri">
      <button v-if="hizliInceleme" type="button" class="hizli-incele-dugmesi" aria-haspopup="dialog"
        title="Hızlı incele" :aria-label="'Hızlı incele · ' + urun.ad" @click="emit('hizli-incele', urun, detayAdresi)">
        <Simge ad="incele" />
      </button>
      <FavoriDugmesi v-if="favoriGoster" class="urun-karti-favorisi" :secili="Boolean(favoride)"
        :urun-adi="urun.ad" @degistir="emit('favori-degistir', urun)" />
    </div>

  </article>
</template>

<style scoped>
.urun-karti {
  --urun-metni-dolgu: var(--ana-sayfa-urun-metin-dolgusu, 12px 0 0);
  --urun-baslik-boyutu: var(--ana-sayfa-urun-baslik-boyutu, 16px);
  --urun-baslik-agirligi: var(--ana-sayfa-urun-baslik-agirligi, 600);
  --urun-baslik-satir-yuksekligi: var(--ana-sayfa-urun-baslik-satir-yuksekligi, 19.2px);
  --urun-sepet-boyutu: var(--ana-sayfa-urun-sepet-boyutu, clamp(48px, 5vw, 60px));
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: #223128;
}

.urun-karti-eylemleri {
  position: absolute;
  inset-block-start: 2px;
  inset-inline-end: 2px;
  display: flex;
  gap: 3px;
}

.urun-baglantisi {
  display: block;
  flex: none;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.urun-karti-icerigi {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.urun-metni-baglantisi {
  display: block;
  flex: none;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.urun-metni-baglantisi:is(:hover, :focus-visible) .urun-basligi span {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-decoration-skip-ink: auto;
  text-underline-offset: 2px;
}

.urun-gorseli {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  height: var(--urun-gorsel-yuksekligi, auto);
  max-height: 380px;
  aspect-ratio: var(--urun-gorsel-orani, 1 / 1.06);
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
  min-height: var(--urun-metni-yuksekligi, 0px);
  padding: var(--urun-metni-dolgu);
}

.urun-seri-satiri {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 3px 8px;
  margin-bottom: 5px;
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
  color: #56665c;
  font-size: 12px;
  font-weight: 400;
  line-height: 15.2px;
}

.yeni-etiketi {
  position: absolute;
  inset: 7px auto auto 0;
  padding: 4px 6px;
  background: #fff;
  color: #35594a;
  font-size: .67rem;
  font-weight: 600;
  line-height: 1.15;
}

.urun-kart-alt-aciklamasi {
  margin: 4px 0 0;
  color: #000;
  font-size: 12px;
  line-height: 1.3;
}

.urun-basligi {
  display: -webkit-box;
  min-height: 0;
  margin: 0 0 16px;
  overflow: hidden;
  color: #000000;
  font-family: Montserrat, Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 19.2px;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}

.urun-kart-aciklamasi { font-weight: 400; }

.hizli-incele-dugmesi, .urun-karti-favorisi {
  display: inline-grid;
  place-items: center;
  min-width: 36px;
  min-height: 36px;
  padding: 5px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  color: #235742;
  cursor: pointer;
}

.urun-karti-eylemleri button:hover { background: #e9f0eb; }
.hizli-incele-dugmesi svg { width: 18px; height: 18px; }

.urun-karti :focus-visible {
  outline: 2px solid #014e2e;
  outline-offset: 3px;
}

.urun-karti--kompakt {
  --urun-fiyat-boyutu: 1rem;
  --urun-sepet-boyutu: 44px;
  height: 100%;
}

.urun-karti--kompakt .urun-metni {
  padding-block-start: 8px;
}

.urun-karti--kompakt .urun-basligi {
  min-height: 2.4em;
  font-size: 14px;
  line-height: 1.2;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.urun-karti--kompakt .urun-metni > .urun-seri-satiri {
  display: none;
}

.urun-karti--bakim {
  --urun-gorsel-orani: 1 / 1.24;
  --urun-metni-dolgu: 10px 0 0;
  --urun-sepet-boyutu: 64px;
  --urun-fiyat-boyutu: 20px;
  --urun-fiyat-rengi: #000;
  font-family: Montserrat, Arial, sans-serif;
}

.urun-karti--bakim .urun-gorseli { max-height: none; }
.urun-karti--bakim .urun-seri-satiri { gap: 0 4px; margin-bottom: 13px; }
.urun-karti--bakim .urun-serisi { line-height: 15px; text-transform: uppercase; }
.urun-karti--bakim .urun-cilt-tipi { color: #000; font-weight: 300; line-height: 15px; }
.urun-karti--bakim .urun-kart-aciklamasi { display: block; }
.urun-karti--bakim .urun-basligi { margin-bottom: 0; min-height: 57.6px; }

@media (max-width: 760px) {
  .urun-karti--bakim {
    --urun-gorsel-orani: 1 / 1.286;
    --urun-sepet-boyutu: 48px;
  }
}

</style>
