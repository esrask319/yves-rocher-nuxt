<script setup lang="ts">
import OnayKutusu from '~/components/atoms/OnayKutusu.vue'
import { computed, ref, watch } from 'vue'
import { useSiparisler } from '~/composables/useSiparisler'
import { useTeslimatAdresleri } from '~/composables/useTeslimatAdresleri'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import type { KargoKodu, SiparisTaslagi } from '~/types/siparis'
import { kargoKurus, kargoSecenekleri, kurusuGoster, siparisAraToplamKurus, siparisKalemleri } from '~/utils/siparis'

definePageMeta({ layout: 'odeme', middleware: ['sepet-dolu', 'auth'] })
useHead({ title: 'Ödeme', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, adresler, yukleniyor, listeHatasi } = useTeslimatAdresleri()
const { taslakIdOlustur, olustur } = useSiparisler()
const sepetStore = useSepetStore()
const kimlikStore = useKimlikStore()

const adimlar = ['Adres', 'Kargo', 'Ödeme'] as const
const adim = ref(0)
const adresId = ref('')
const kargoKodu = ref<KargoKodu>('standart')
const demoOnayi = ref(false)
const kaydediliyor = ref(false)
const hata = ref('')
const tamamlananId = ref('')
const taslakId = ref('')
const kalemler = computed(() => siparisKalemleri(sepetStore.sepet))
const araToplamKurus = computed(() => siparisAraToplamKurus(kalemler.value))
const seciliAdres = computed(() => adresler.value.find(adres => adres.id === adresId.value))
const seciliKargoKurus = computed(() => kargoKurus(kargoKodu.value, araToplamKurus.value))
const toplamKurus = computed(() => araToplamKurus.value + seciliKargoKurus.value)

watch(adresler, (liste) => {
  if (!liste.some(adres => adres.id === adresId.value)) {
    adresId.value = liste[0]?.id ?? ''
    adim.value = 0
  }
}, { immediate: true })

function ilerle() {
  if (seciliAdres.value && adim.value < 2) adim.value++
}

async function siparisiOnayla() {
  const oturumId = kimlikStore.kullanici?.uid
  if (!oturumId || !seciliAdres.value || !demoOnayi.value || !kalemler.value.length ||
      kaydediliyor.value || sepetStore.kaydediliyor || tamamlananId.value) return

  hata.value = ''
  kaydediliyor.value = true
  try {
    if (!taslakId.value) taslakId.value = taslakIdOlustur()
    const taslak: SiparisTaslagi = {
      id: taslakId.value,
      adresId: seciliAdres.value.id,
      kargoKodu: kargoKodu.value,
      kalemler: kalemler.value,
    }
    const siparis = await olustur(taslak)
    if (kimlikStore.kullanici?.uid !== oturumId) return

    tamamlananId.value = siparis.id
    await navigateTo('/siparis-onayi/' + siparis.id, { replace: true })
  } catch {
    if (!tamamlananId.value) {
      hata.value = 'Sipariş kaydedilemedi. Sepeti, adresi ve bağlantıyı kontrol edip tekrar deneyin.'
    }
  } finally {
    kaydediliyor.value = false
  }
}
</script>

<template>
  <main class="odeme-akisi">
    <h1>Ödeme</h1>
    <p v-if="!kullanilabilir" role="status">Teslimat ve sipariş işlemleri için Firestore bağlantısı gerekli.</p>
    <p v-else-if="tamamlananId" role="status">
      Sipariş kaydedildi. <NuxtLink :to="'/siparis-onayi/' + tamamlananId">Sipariş onayını aç</NuxtLink>.
    </p>
    <template v-else>
      <ol class="odeme-adimlari" aria-label="Ödeme adımları">
        <li v-for="(ad, sira) in adimlar" :key="ad" :aria-current="sira === adim ? 'step' : undefined">{{ ad }}</li>
      </ol>

      <section v-if="adim === 0">
        <h2>Teslimat adresi</h2>
        <p v-if="yukleniyor" role="status">Adresler yükleniyor…</p>
        <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
        <p v-else-if="!adresler.length">Önce bir teslimat adresi ekleyin.</p>
        <fieldset v-else>
          <legend>Kayıtlı adres seçin</legend>
          <label v-for="adres in adresler" :key="adres.id" class="odeme-secim">
            <input v-model="adresId" type="radio" name="adres" :value="adres.id">
            <span><strong>{{ adres.baslik }}</strong> · {{ adres.alici }} · {{ adres.acikAdres }} · {{ adres.ilce }} / {{ adres.il }}</span>
          </label>
        </fieldset>
        <p><NuxtLink to="/adreslerim?devam=odeme">Adres ekle veya düzenle</NuxtLink></p>
        <button type="button" :disabled="!seciliAdres || yukleniyor" @click="ilerle">Kargo adımına geç</button>
      </section>

      <section v-else-if="adim === 1">
        <h2>Kargo</h2>
        <fieldset>
          <legend>Kargo yöntemi seçin</legend>
          <label v-for="secenek in kargoSecenekleri" :key="secenek.kod" class="odeme-secim">
            <input v-model="kargoKodu" type="radio" name="kargo" :value="secenek.kod">
            <span>{{ secenek.ad }} · {{ secenek.sure }} · {{ kurusuGoster(kargoKurus(secenek.kod, araToplamKurus)) }}</span>
          </label>
        </fieldset>
        <div class="odeme-islemleri">
          <button type="button" @click="adim--">Geri</button>
          <button type="button" @click="ilerle">Ödeme adımına geç</button>
        </div>
      </section>

      <form v-else class="odeme-formu" @submit.prevent="siparisiOnayla">
        <h2>Deneme ödemesi</h2>
        <p>Teslimat adresi {{ seciliAdres?.baslik }} · {{ seciliAdres?.ilce }} / {{ seciliAdres?.il }}</p>
        <p>Kargo {{ kargoSecenekleri.find(secenek => secenek.kod === kargoKodu)?.ad }}</p>
        <label class="odeme-secim">
          <OnayKutusu v-model="demoOnayi" name="demo-onayi" :disabled="kaydediliyor" required />
          Deneme siparişini onaylıyorum.
        </label>
        <div class="odeme-islemleri">
          <button type="button" :disabled="kaydediliyor" @click="adim--">Geri</button>
          <button type="submit" :disabled="!demoOnayi || kaydediliyor || sepetStore.kaydediliyor || !kalemler.length">
            {{ kaydediliyor ? 'Sipariş kaydediliyor…' : 'Deneme siparişi ver' }}
          </button>
        </div>
        <p v-if="hata" role="alert">{{ hata }}</p>
      </form>

      <dl class="odeme-toplamlari" aria-label="Sipariş özeti">
        <dt>Ara toplam</dt><dd>{{ kurusuGoster(araToplamKurus) }}</dd>
        <dt>Kargo</dt><dd>{{ kurusuGoster(seciliKargoKurus) }}</dd>
        <dt>Toplam</dt><dd><strong>{{ kurusuGoster(toplamKurus) }}</strong></dd>
      </dl>
    </template>
  </main>
</template>

<style scoped>
.odeme-adimlari, .odeme-islemleri { display: flex; flex-wrap: wrap; gap: 12px; }
.odeme-adimlari { padding-inline-start: 20px; column-gap: 36px; margin-block: 20px; }
[aria-current='step'] { font-weight: 700; }
.odeme-akisi fieldset { border: 1px solid #c2d2c6; padding: 12px; }
.odeme-secim { display: flex; align-items: baseline; gap: 8px; padding-block: 8px; }
.odeme-islemleri { margin-top: 12px; }
.odeme-akisi button { padding: 8px 14px; font: inherit; cursor: pointer; }
.odeme-akisi button:disabled { cursor: default; }
.odeme-toplamlari { display: grid; grid-template-columns: 1fr auto; gap: 9px 16px; margin: 28px 0; padding: 12px; max-width: 380px; background: #eff5ef; }
.odeme-toplamlari dd { margin: 0; text-align: right; }
</style>
