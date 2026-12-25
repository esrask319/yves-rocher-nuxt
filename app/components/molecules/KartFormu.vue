<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'
import type { DenemeKarti } from '~/types/siparis'
import { bosKart, cvvBicimle, denemeKartNumarasi, kartHatalari, kartNumarasiniBicimle, sonKullanmayiBicimle } from '~/utils/kart'

const props = defineProps<{ formId: string, mesgul: boolean }>()
// Kart bilgisi bu bileşenin dışına çıkmaz, yalnızca doğrulamanın geçtiği bildirilir.
const emit = defineEmits<{ onayla: [] }>()

const kart = reactive(bosKart())
const hatalar = ref<Partial<Record<keyof DenemeKarti, string>>>({})

const alanlar: ReadonlyArray<{ ad: keyof DenemeKarti, etiket: string, simge: string, sayisal?: boolean, bicimle: (deger: string) => string }> = [
  { ad: 'adSoyad', etiket: 'Kart Üzerindeki Ad Soyad', simge: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20c0-4 3-6 7-6s7 2 7 6Z', bicimle: deger => deger.slice(0, 60) },
  { ad: 'numara', etiket: 'Kart Numarası', simge: 'M3 6h18v12H3ZM3 10h18M6 15h4', sayisal: true, bicimle: kartNumarasiniBicimle },
  { ad: 'sonKullanma', etiket: 'Ay / Yıl', simge: 'M4 6h16v14H4ZM4 10h16M8 4v4M16 4v4', sayisal: true, bicimle: sonKullanmayiBicimle },
  { ad: 'cvv', etiket: 'CVC', simge: 'M9 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12l8 7M17 16l-2 2', sayisal: true, bicimle: cvvBicimle },
]
const hataListesi = computed(() => alanlar.flatMap(({ ad }) => hatalar.value[ad] ? [{ ad, metin: hatalar.value[ad] }] : []))

function yaz(alan: typeof alanlar[number], olay: Event) {
  const girdi = olay.target as HTMLInputElement
  kart[alan.ad] = alan.bicimle(girdi.value)
  girdi.value = kart[alan.ad]
  if (hatalar.value[alan.ad]) hatalar.value = { ...hatalar.value, [alan.ad]: undefined }
}

function denemeKartiniDoldur() {
  const yil = String((new Date().getFullYear() + 2) % 100).padStart(2, '0')
  Object.assign(kart, { adSoyad: 'Deneme Kullanıcısı', numara: denemeKartNumarasi, sonKullanma: '12/' + yil, cvv: '123' })
  hatalar.value = {}
}

function gonder(olay: Event) {
  if (props.mesgul) return
  hatalar.value = kartHatalari(kart)
  const hatali = hataListesi.value[0]
  if (!hatali) return emit('onayla')
  const girdi = (olay.currentTarget as HTMLFormElement).elements.namedItem(hatali.ad)
  if (girdi instanceof HTMLElement) girdi.focus()
}
</script>

<template>
  <form :id="formId" class="kart-formu" novalidate autocomplete="off" @submit.prevent="gonder">
    <div class="kart-bilgisi">
      <p>Bu bir deneme ödemesidir, para çekilmez. Gerçek kart bilgisi girmeyin.<br>Deneme kartı: <strong>{{ denemeKartNumarasi }}</strong></p>
      <button type="button" :disabled="mesgul" @click="denemeKartiniDoldur">Deneme kartını doldur</button>
    </div>
    <div class="kart-alanlari">
      <label v-for="alan in alanlar" :key="alan.ad" :class="['kart-alani--' + alan.ad, { hatali: hatalar[alan.ad] }]">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="alan.simge" /></svg>
        <input :name="alan.ad" :value="kart[alan.ad]" type="text" :placeholder="alan.etiket" :aria-label="alan.etiket"
          :inputmode="alan.sayisal ? 'numeric' : 'text'" autocomplete="off" :disabled="mesgul"
          :aria-invalid="Boolean(hatalar[alan.ad])"
          :aria-describedby="hatalar[alan.ad] ? formId + '-' + alan.ad + '-hata' : undefined" @input="yaz(alan, $event)">
      </label>
    </div>
    <FormMesaji v-for="hata in hataListesi" :id="formId + '-' + hata.ad + '-hata'" :key="hata.ad" class="kart-hatasi" :metin="hata.metin ?? ''" hata />
    <div class="kart-secenekleri">
      <label><input type="checkbox" disabled> 3D Secure ile ödemek istiyorum</label>
      <label><input type="checkbox" disabled> Kartımı saklamak istiyorum</label>
      <small>Deneme ödemesinde bu seçenekler kapalıdır.</small>
    </div>
  </form>
</template>

<style scoped>
.kart-formu { width: min(510px, 100%); margin-inline: auto; }
.kart-bilgisi { display: grid; justify-items: start; gap: 10px; margin-bottom: 18px; padding: 12px 14px; border-radius: 4px; background: #f3faf4; font-size: 13px; line-height: 1.6; }
.kart-bilgisi p { margin: 0; }
.kart-bilgisi button { min-height: 34px; padding: 0 12px; border: 1px solid #014e2e; border-radius: 4px; background: #fff; color: #014e2e; font: inherit; font-weight: 600; cursor: pointer; }
.kart-alanlari { display: grid; grid-template-columns: 60fr 40fr; overflow: hidden; border: 1px solid #ddd; border-radius: 16px 0; }
.kart-alanlari label { display: flex; align-items: center; min-width: 0; height: 47px; border-bottom: 1px solid #ddd; }
.kart-alani--adSoyad, .kart-alani--numara { grid-column: 1 / -1; }
.kart-alanlari .kart-alani--sonKullanma, .kart-alanlari .kart-alani--cvv { border-bottom: 0; }
.kart-alanlari .kart-alani--cvv { border-left: 1px solid #ddd; }
.kart-alanlari svg { flex: none; box-sizing: border-box; width: 46px; height: 30px; padding: 5px 13px; border-right: 1px solid #ddd; fill: none; stroke: #999; stroke-width: 1.8; }
.kart-alanlari input { flex: 1; min-width: 0; height: 100%; padding: 0 13px; border: 0; background: none; font: inherit; }
.kart-alanlari label:focus-within { box-shadow: inset 0 0 0 2px #014e2e; }
.kart-alanlari input:focus-visible { outline: none; }
.kart-alanlari .hatali { background: #fdf1f5; box-shadow: inset 0 0 0 1px #b5124b; }
p.kart-hatasi { margin: 8px 0 0; color: #b5124b; font-size: 13px; }
.kart-secenekleri { display: grid; gap: 14px; margin-top: 14px; padding: 14px; border: 1px solid #ddd; }
.kart-secenekleri label { display: flex; align-items: center; gap: 16px; color: #555; }
.kart-secenekleri input { width: 19px; height: 19px; margin: 0; }
.kart-secenekleri small { color: #555; }
</style>
