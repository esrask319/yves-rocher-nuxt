<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import OnayKutusu from '~/components/atoms/OnayKutusu.vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import AdresFormu from '~/components/molecules/AdresFormu.vue'
import KartFormu from '~/components/molecules/KartFormu.vue'
import OdemeAdimlari from '~/components/molecules/OdemeAdimlari.vue'
import SiparisOzeti from '~/components/molecules/SiparisOzeti.vue'
import SiparisUrunleri from '~/components/molecules/SiparisUrunleri.vue'
import AdresPenceresi from '~/components/organisms/AdresPenceresi.vue'
import { useSepetOzeti } from '~/composables/useSepetOzeti'
import { useSiparisler } from '~/composables/useSiparisler'
import { useTeslimatAdresleri } from '~/composables/useTeslimatAdresleri'
import { useKimlikStore } from '~/stores/kimlik'
import type { AdresBilgileri, KargoKodu, SiparisTaslagi, TeslimatAdresi } from '~/types/siparis'
import { adresMetni } from '~/utils/adres'
import { kargoSecenekleri, kurusuGoster } from '~/utils/siparis'

definePageMeta({ layout: 'odeme', middleware: ['sepet-dolu', 'auth'] })
useHead({ title: 'Ödeme', meta: [{ name: 'robots', content: 'noindex' }] })

const { kullanilabilir, adresler, yukleniyor, listeHatasi, kaydet } = useTeslimatAdresleri()
const { taslakIdOlustur, olustur } = useSiparisler()
const { sepetStore, kalemler, araToplamKurus, standartKargoKurus, toplamKurus } = useSepetOzeti()
const kimlikStore = useKimlikStore()

const kartFormuId = 'kart-formu'
const adim = ref<'teslimat' | 'odeme'>('teslimat')
const adresId = ref('')
const adresSeciliyor = ref(false)
const kargoKodu = ref<KargoKodu>('standart')
const sozlesmeOnayi = ref(false)
const kaydediliyor = ref(false)
const hata = ref('')
const tamamlananId = ref('')
const taslakId = ref('')
const urunAdedi = computed(() => kalemler.value.reduce((toplam, kalem) => toplam + kalem.adet, 0) + ' Ürün')
const seciliAdres = computed(() => adresler.value.find(adres => adres.id === adresId.value))

const adresPenceresiAcik = ref(false)
const duzenlenenAdres = ref<TeslimatAdresi>()
const adresKaydediliyor = ref(false)
const adresHatasi = ref('')

watch(adresler, (liste) => {
  if (!liste.some(adres => adres.id === adresId.value)) {
    adresId.value = liste[0]?.id ?? ''
    adim.value = 'teslimat'
  }
}, { immediate: true })

function adimaGec(yeni: typeof adim.value) {
  if (yeni === 'odeme' && !seciliAdres.value) return
  adim.value = yeni
  hata.value = ''
  window.scrollTo({ top: 0 })
}

function adresPenceresiniAc(adres?: TeslimatAdresi) {
  duzenlenenAdres.value = adres
  adresHatasi.value = ''
  adresPenceresiAcik.value = true
}

async function adresKaydet(adres: AdresBilgileri) {
  if (adresKaydediliyor.value) return
  adresKaydediliyor.value = true
  adresHatasi.value = ''
  try {
    adresId.value = await kaydet(adres, duzenlenenAdres.value?.id)
    adresPenceresiAcik.value = false
    adresSeciliyor.value = false
  } catch {
    adresHatasi.value = 'Adres kaydedilemedi. Bilgileri ve bağlantıyı kontrol edin.'
  } finally {
    adresKaydediliyor.value = false
  }
}

async function siparisiOnayla() {
  const oturumId = kimlikStore.kullanici?.uid
  if (!oturumId || !seciliAdres.value || !sozlesmeOnayi.value || !kalemler.value.length ||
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
  <main class="odeme-akisi" :class="{ 'beyaz-zemin': adim === 'odeme' }">
    <OdemeAdimlari :aktif="adim === 'teslimat' ? 1 : 2" />
    <p v-if="!kullanilabilir" role="status">Teslimat ve sipariş işlemleri için Firestore bağlantısı gerekli.</p>
    <p v-else-if="tamamlananId" role="status">
      Sipariş kaydedildi. <NuxtLink :to="'/siparis-onayi/' + tamamlananId">Sipariş onayını aç</NuxtLink>.
    </p>
    <div v-else class="odeme-duzeni">
      <div v-if="adim === 'teslimat'">
        <NuxtLink class="geri-baglantisi" to="/sepet">Sepete Dön</NuxtLink>
        <Yukleniyor v-if="yukleniyor" mesaj="Adresler yükleniyor…" />
        <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
        <template v-else-if="!adresler.length">
          <h1>Yeni teslimat adresi oluştur</h1>
          <h2>İlk Siparişiniz</h2>
          <div class="odeme-karti">
            <AdresFormu :kaydediliyor="adresKaydediliyor" @kaydet="adresKaydet" />
            <p v-if="adresHatasi" class="odeme-hatasi" role="alert">{{ adresHatasi }}</p>
          </div>
        </template>
        <template v-else>
          <h1 class="kucuk-baslik">Teslimat Seçenekleri</h1>
          <div class="odeme-karti teslimat-karti">
            <label v-for="secenek in kargoSecenekleri" :key="secenek.kod" class="teslimat-secenegi">
              <input v-model="kargoKodu" type="radio" name="kargo" :value="secenek.kod">
              <strong>{{ secenek.ad }}</strong>
              <b>{{ standartKargoKurus ? kurusuGoster(standartKargoKurus) : 'Ücretsiz' }}</b>
            </label>
            <div v-if="!adresSeciliyor && seciliAdres" class="adres-ozeti">
              <p><strong>{{ seciliAdres.alici }}</strong><br>{{ adresMetni(seciliAdres) }}</p>
              <button type="button" class="metin-dugmesi" aria-label="Teslimat adresini değiştir" @click="adresSeciliyor = true">Değiştir</button>
            </div>
            <div v-else class="adres-secimi" role="radiogroup" aria-label="Kayıtlı adres seçin">
              <div v-for="adres in adresler" :key="adres.id" class="adres-ozeti">
                <label>
                  <input v-model="adresId" type="radio" name="adres" :value="adres.id" @click="adresSeciliyor = false">
                  <span><strong>{{ adres.baslik }}</strong><br>{{ adres.alici }}, {{ adresMetni(adres) }}</span>
                </label>
                <button type="button" class="metin-dugmesi" :aria-label="adres.baslik + ' adresini düzenle'" @click="adresPenceresiniAc(adres)">Düzenle</button>
              </div>
              <button type="button" class="metin-dugmesi" @click="adresPenceresiniAc()">+ Yeni adres ekle</button>
            </div>
          </div>
          <section v-if="seciliAdres" class="odeme-karti fatura-karti">
            <h2>Fatura Adresi</h2>
            <p>{{ seciliAdres.alici }}<br>{{ adresMetni(seciliAdres) }}</p>
            <small>Fatura adresi teslimat adresiyle aynıdır.</small>
          </section>
        </template>
      </div>

      <div v-else>
        <button type="button" class="geri-baglantisi" :disabled="kaydediliyor" @click="adimaGec('teslimat')">Teslimat</button>
        <label class="sozlesme-onayi">
          <OnayKutusu v-model="sozlesmeOnayi" name="sozlesme" :disabled="kaydediliyor" />
          <span><NuxtLink to="/kullanim-kosullari" target="_blank">Mesafeli Satış Sözleşmesi’ni</NuxtLink> okudum ve onaylıyorum.</span>
        </label>
        <h1>Ödeme</h1>
        <p v-if="hata" class="odeme-hatasi" role="alert">{{ hata }}</p>
        <div class="odeme-yontemi" :class="{ kapali: !sozlesmeOnayi }">
          <label><input type="radio" name="odeme-yontemi" :checked="sozlesmeOnayi" :disabled="!sozlesmeOnayi"> Kart ile Ödeme</label>
          <hr>
          <p v-if="!sozlesmeOnayi" class="sozlesme-uyarisi" role="status">Lütfen Mesafeli Satış Sözleşmesini onaylayın.</p>
          <div :inert="!sozlesmeOnayi"><KartFormu :form-id="kartFormuId" :mesgul="kaydediliyor" @onayla="siparisiOnayla" /></div>
          <div class="kart-logolari" aria-hidden="true">
            <img v-for="logo in ['visa-electron', 'visa', 'mastercard', 'maestro', 'american-express', 'troy']" :key="logo" :src="'/images/footer/' + logo + '.png'" alt="">
          </div>
        </div>
        <div class="odeme-yontemi odeme-yontemi--ikinci">
          <label><input type="radio" name="odeme-yontemi" disabled> Iyzico ile Ödeme</label>
          <small>Deneme ödemesinde kapalıdır.</small>
        </div>
      </div>

      <SiparisOzeti class="odeme-ozeti" :kalemler="kalemler" :ara-toplam-kurus="araToplamKurus" :kargo-kurus="standartKargoKurus">
        <button class="onay-dugmesi" :type="adim === 'odeme' ? 'submit' : 'button'" :form="adim === 'odeme' ? kartFormuId : undefined"
          :disabled="adim === 'teslimat' ? !seciliAdres || yukleniyor : !sozlesmeOnayi || kaydediliyor || sepetStore.kaydediliyor || !kalemler.length"
          @click="adim === 'teslimat' && ($event.preventDefault(), adimaGec('odeme'))">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10h14v11H5ZM8 10V7a4 4 0 0 1 8 0v3h-2V7a2 2 0 0 0-4 0v3Z" /></svg>
          <span>{{ kaydediliyor ? 'Kaydediliyor…' : 'Sepeti Onayla' }}</span><span>{{ kurusuGoster(toplamKurus) }}</span>
        </button>
      </SiparisOzeti>

      <AcilirBolum v-if="adim === 'odeme' || adresler.length" class="odeme-sepeti" baslik="Sepetim" :alt-baslik="urunAdedi" kapali-basla arti-simge>
        <SiparisUrunleri :kalemler="kalemler" />
      </AcilirBolum>
    </div>

    <AdresPenceresi v-if="adresPenceresiAcik" :adres="duzenlenenAdres" :kaydediliyor="adresKaydediliyor" :hata="adresHatasi"
      @kapat="adresPenceresiAcik = false" @kaydet="adresKaydet" />
  </main>
</template>

<style scoped>
.odeme-duzeni { display: grid; grid-template-columns: minmax(0, 711px) minmax(300px, 367px); align-items: start; justify-content: space-between; gap: 26px 32px; }
.odeme-ozeti { position: sticky; grid-column: 2; grid-row: 1 / span 2; top: 108px; margin-top: 90px; padding-bottom: 32px; }
.odeme-sepeti { --bolum-baslik-boyutu: 20px; grid-column: 1; padding: 20px 10px 8px 0; border-block: 1px solid #d5d5d5; }
.geri-baglantisi { display: inline-flex; align-items: center; gap: 16px; margin-bottom: 24px; padding: 0; border: 0; background: none; color: #000; font: inherit; font-size: 15px; text-decoration: none; cursor: pointer; }
.geri-baglantisi::before { width: 9px; height: 9px; margin-left: 5px; border-bottom: 2px solid; border-left: 2px solid; transform: rotate(45deg); content: ''; }
h1 { margin: 0 0 16px; font-size: 32px; line-height: 1.2; }
h2 { margin: 0 0 14px; font-size: 19px; font-weight: 600; }
.kucuk-baslik { font-size: 23px; }
.odeme-karti { padding: 20px 16px; border-top: 4px solid #ddd; background: #fff; }
.teslimat-karti { padding: 50px 40px; }
.teslimat-secenegi { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; font-size: 16px; }
.teslimat-secenegi strong { flex: 1; font-weight: 600; }
.teslimat-secenegi b { font-size: 13px; font-weight: 600; }
.odeme-akisi input[type='radio'] { flex: none; width: 24px; height: 24px; margin: 0; accent-color: #014e2e; }
.adres-ozeti { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-left: 38px; }
.adres-ozeti p { margin: 0; }
.adres-ozeti p, .adres-ozeti span, .fatura-karti p { line-height: 1.45; overflow-wrap: anywhere; }
.adres-secimi { display: grid; justify-items: start; gap: 16px; padding-left: 38px; }
.adres-secimi .adres-ozeti { width: 100%; padding-left: 0; }
.adres-ozeti label { display: flex; align-items: flex-start; gap: 12px; cursor: pointer; }
.adres-ozeti label input[type='radio'] { width: 18px; height: 18px; }
.metin-dugmesi { flex: none; padding: 0; border: 0; background: none; color: #000; font: inherit; font-size: 13px; text-decoration: underline; cursor: pointer; }
.fatura-karti { margin-top: 20px; padding: 14px 13px; }
.fatura-karti p { margin: 0 0 8px; }
.fatura-karti small { color: #555; }
.sozlesme-onayi { display: flex; align-items: center; gap: 10px; margin: 8px 0 32px; padding: 18px 16px; background: #dfede0; font-size: 13px; }
.sozlesme-onayi input { width: 17px; height: 17px; margin: 0; accent-color: #014e2e; }
.sozlesme-onayi a { color: inherit; }
.odeme-yontemi { position: relative; padding: 16px; border: 2px solid #014e2e; }
.odeme-yontemi > label { display: flex; align-items: center; gap: 24px; font-size: 16px; font-weight: 600; }
.odeme-yontemi hr { margin: 34px 16px 20px; border: 0; border-top: 1px solid #ccc; }
.odeme-yontemi.kapali { border: 1px solid #aaa; background: #ccc; }
.kapali > div { opacity: .35; }
.sozlesme-uyarisi { margin: 0 0 16px; padding: 18px; background: #fff; font-size: 13px; }
.kart-logolari { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 26px; margin: 48px 0 20px; }
.kart-logolari img { width: 56px; height: 40px; object-fit: cover; }
.odeme-yontemi--ikinci { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 16px; padding: 24px 16px; border: 1px solid #ccc; }
.odeme-yontemi--ikinci small { color: #555; }
.odeme-hatasi { margin: 0 0 16px; color: #b5124b; }
.onay-dugmesi { display: flex; align-items: center; justify-content: space-evenly; width: 100%; min-height: 56px; margin-top: 24px; border: 0; border-radius: 4px; background: #014e2e; color: #fff; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
.onay-dugmesi:disabled { opacity: .5; cursor: default; }
.onay-dugmesi svg { width: 20px; height: 20px; fill: currentcolor; }
@media (max-width: 900px) {
  .odeme-duzeni { grid-template-columns: minmax(0, 1fr); }
  .odeme-ozeti { position: static; grid-column: 1; grid-row: auto; order: 2; margin-top: 0; }
  .teslimat-karti { padding: 28px 16px; }
  .adres-ozeti, .adres-secimi { padding-left: 0; }
}
</style>
