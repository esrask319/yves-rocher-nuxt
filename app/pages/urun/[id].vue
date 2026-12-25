<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import FavoriDugmesi from '~/components/atoms/FavoriDugmesi.vue'
import YildizPuani from '~/components/atoms/YildizPuani.vue'
import AcilirBolum from '~/components/molecules/AcilirBolum.vue'
import DegerlendirmeFormu from '~/components/molecules/DegerlendirmeFormu.vue'
import UrunGorselGalerisi from '~/components/molecules/UrunGorselGalerisi.vue'
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'
import KoleksiyonOneCikanlar from '~/components/organisms/KoleksiyonOneCikanlar.vue'
import { useDegerlendirmeler } from '~/composables/useDegerlendirmeler'
import ornekUrunYorumlari from '~/data/ornek-urun-yorumlari.json'
import type { DegerlendirmeFormu as FormBilgileri } from '~/types/hesap-verileri'
import type { KatalogKarti, KatalogYaniti, UrunDetayYaniti } from '~/types/katalog'
import { useArayuzStore } from '~/stores/arayuz'
import { useFavorilerStore } from '~/stores/favoriler'
import { useKimlikStore } from '~/stores/kimlik'
import { useSepetStore } from '~/stores/sepet'
import { urunDetayYolu } from '~/utils/katalog-yollari'
import { kurusuGoster } from '~/utils/siparis'

definePageMeta({ key: route => route.path })

const route = useRoute()
const kod = typeof route.params.id === 'string' ? route.params.id : ''
const { data, error, status, refresh } = await useFetch<UrunDetayYaniti>('/api/urunler/' + encodeURIComponent(kod), { lazy: true })
if (import.meta.server && error.value) {
  setResponseStatus(error.value.statusCode === 404 ? 404 : 503)
}

const urun = computed(() => data.value?.urun)
const galeri = computed(() => {
  if (urun.value?.galeri?.length) return urun.value.galeri
  return urun.value?.gorsel ? [{ src: urun.value.gorsel, alt: urun.value.ad }] : []
})

useSeoMeta({
  title: () => urun.value?.ad ?? 'Ürün detayı',
  description: () => urun.value
    ? urun.value.ad + ' ürününün fiyatını, stok durumunu ve seçeneklerini inceleyin.'
    : 'Katalogdaki ürünün fiyatını, stok durumunu ve seçeneklerini inceleyin.',
  ogTitle: () => urun.value?.ad ?? 'Ürün detayı',
  ogDescription: 'Ürün fiyatı, stok durumu ve benzer ürünler.',
})

const sepetStore = useSepetStore()
const favoriler = useFavorilerStore()
const arayuz = useArayuzStore()
const kimlik = useKimlikStore()
const { yorumlar, yukleniyor, gonderiliyor, listeHatasi, islemHatasi, kullanilabilir, kaydet } = useDegerlendirmeler()
const ornekler: Partial<Record<string, FormBilgileri[]>> = ornekUrunYorumlari
const mevcutYorum = computed(() => yorumlar.value.find(yorum => yorum.urunId === kod))
const yorumAcik = ref(false)
const yorumKaydedildi = ref(false)

const ilkRenkAdedi = 7
const tumRenkler = ref(false)
const renkler = computed(() => data.value?.renkler ?? [])
const seciliRenk = computed(() => renkler.value.find(renk => renk.id === (urun.value?.urunKodu ?? urun.value?.id)))
const gorunenRenkler = computed(() => tumRenkler.value ? renkler.value
  : renkler.value.filter((renk, sira) => sira < ilkRenkAdedi || renk === seciliRenk.value))
const tamAd = computed(() => [urun.value?.kartAdi ?? urun.value?.ad, seciliRenk.value?.ad].filter(Boolean).join(' '))

const fiyatGoster = (fiyat: number) => kurusuGoster(Math.round(fiyat * 100))
const puanBicimi = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const oncekiFiyat = computed(() => {
  const onceki = urun.value?.fiyatKarsilastirmasi?.oncekiFiyat ?? 0
  return urun.value?.fiyat && onceki > urun.value.fiyat ? onceki : undefined
})
const indirimOrani = computed(() => oncekiFiyat.value ? Math.round((1 - (urun.value?.fiyat ?? 0) / oncekiFiyat.value) * 100) : 0)
const satista = computed(() => Boolean(urun.value?.stokta && urun.value.fiyat !== null))
const sepeteEklenir = computed(() => Boolean(urun.value && sepetStore.eklenebilir(urun.value, 1)) && !sepetStore.kaydediliyor)

/** Detay bölümünde yalnızca katalogda kayıtlı bilgiler gösterilir. */
const ozellikler = computed(() => {
  const bilgi = urun.value
  if (!bilgi) return []
  const satirlar: [string, string | null | undefined][] = [
    ['Seri', bilgi.seri], ['Cilt / saç tipi', bilgi.ciltTipi], ['Renk', seciliRenk.value?.ad], ['Miktar', bilgi.miktar],
    ['Ürün kodu', bilgi.urunKodu ?? bilgi.id],
  ]
  return satirlar.flatMap(([ad, deger]) => deger ? [{ ad, deger }] : [])
})
const kategoriYollari = computed(() => (urun.value?.katalogKategorileri ?? []).map(({ ad, slug }) => ({ ad, yol: '/kategori/' + slug })))

const { data: populer } = useFetch<KatalogYaniti<KatalogKarti>>('/api/populer-urunler', { lazy: true, server: false })
const beraberAlinanlar = computed(() => populer.value?.urunler.filter(aday => aday.id !== urun.value?.id) ?? [])

// Ana düğme ekranın üstünde kalınca sepete ekleme satırı alta sabitlenir.
const sepetSatiri = ref<HTMLElement | null>(null)
const altSatirAcik = ref(false)
function altSatiriGuncelle() {
  altSatirAcik.value = Boolean(sepetSatiri.value && sepetSatiri.value.getBoundingClientRect().bottom < 60)
}
onMounted(() => window.addEventListener('scroll', altSatiriGuncelle, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', altSatiriGuncelle))

function sepeteEkle() {
  if (urun.value && sepeteEklenir.value) void sepetStore.sepeteEkle(urun.value)
}

async function yorumKaydet(bilgiler: FormBilgileri) {
  if (!urun.value) return
  yorumKaydedildi.value = await kaydet(kod, urun.value.ad, bilgiler)
}
</script>

<template>
  <main class="urun-detay-sayfasi">
    <Yukleniyor v-if="status === 'pending' || status === 'idle'" class="urun-detay-durumu" mesaj="Ürün yükleniyor…" />
    <section v-else-if="error?.statusCode === 404" class="urun-detay-durumu" role="alert">
      <h1>Ürün bulunamadı</h1>
      <NuxtLink to="/arama">Katalogda başka bir ürün ara</NuxtLink>
    </section>
    <section v-else-if="status === 'error'" class="urun-detay-durumu" role="alert">
      <h1>Ürün bilgileri yüklenemedi</h1>
      <button type="button" class="urun-detay-dugmesi" @click="refresh()">Tekrar dene</button>
    </section>

    <template v-else-if="urun">
      <div class="urun-detay-ust">
        <div class="urun-detay-galeri">
          <UrunGorselGalerisi :gorseller="galeri" />
          <a v-if="data?.benzerUrunler.length" class="benzerleri-incele" href="#benzer-urunler">BENZER ÜRÜNLERİ İNCELE</a>
        </div>

        <section class="urun-detay-bilgi" aria-labelledby="urun-detay-baslik">
          <nav class="urun-detay-yolu" aria-label="Sayfa yolu">
            <NuxtLink to="/">Anasayfa</NuxtLink>
            <NuxtLink v-for="kategori in kategoriYollari.slice(0, 3)" :key="kategori.yol" :to="kategori.yol">{{ kategori.ad }}</NuxtLink>
            <span aria-current="page">{{ urun.kartAdi ?? urun.ad }}</span>
          </nav>
          <FavoriDugmesi class="urun-detay-favorisi" :urun-adi="urun.ad" :secili="favoriler.favoriIdleri.has(kod)"
            @degistir="favoriler.favoriyiDegistir(urun)" />
          <p v-if="urun.seri" class="urun-detay-seri">{{ urun.seri }}</p>
          <h1 id="urun-detay-baslik">{{ urun.kartAdi ?? urun.ad }} <span v-if="seciliRenk">{{ seciliRenk.ad }}</span></h1>
          <p class="urun-detay-puani">
            <YildizPuani :puan="urun.puan ?? 0" />
            <span v-if="urun.puan && urun.yorumAdedi">{{ puanBicimi.format(urun.puan) }}</span>
            <a href="#degerlendirmeler">({{ urun.yorumAdedi ?? 0 }})</a>
            <a href="#degerlendirmeler" @click="yorumAcik = true">Yorum Ekle</a>
          </p>

          <div v-if="renkler.length" class="urun-detay-secenekler">
            <p>Renk Seçin : <strong>{{ seciliRenk?.ad }}</strong></p>
            <ul class="renk-listesi">
              <li v-for="renk in gorunenRenkler" :key="renk.id">
                <NuxtLink :to="urunDetayYolu(renk.id)" :style="{ '--renk': renk.renk }" :title="renk.ad" :aria-label="renk.ad"
                  :aria-current="renk === seciliRenk ? 'true' : undefined" />
              </li>
              <li v-if="gorunenRenkler.length < renkler.length">
                <button type="button" class="tum-renkler" aria-label="Bütün renkleri göster" @click="tumRenkler = true">+</button>
              </li>
            </ul>
          </div>
          <div v-if="data?.secenekler.length" class="urun-detay-secenekler">
            <p>Boyut Seçin : <strong>{{ urun.miktar }}</strong></p>
            <div class="boyut-listesi">
              <NuxtLink v-for="secenek in data.secenekler" :key="secenek.id" class="urun-detay-dugmesi"
                :to="urunDetayYolu(secenek.id)" :aria-current="urun.id === secenek.id ? 'page' : undefined">{{ secenek.miktar }}</NuxtLink>
            </div>
          </div>

          <div ref="sepetSatiri" class="urun-detay-sepeti">
            <button v-if="satista" type="button" class="sepet-satiri-dugmesi" :disabled="!sepeteEklenir" @click="sepeteEkle">
              <span>Sepete Ekle</span>
              <span><strong>{{ fiyatGoster(urun.fiyat!) }}</strong> <del v-if="oncekiFiyat">{{ fiyatGoster(oncekiFiyat) }}</del></span>
            </button>
            <p v-else>Bu ürün şu anda sepete eklenemiyor.</p>
          </div>

          <p v-if="urun.fiyat !== null" class="urun-detay-fiyat">
            <strong>{{ fiyatGoster(urun.fiyat) }}</strong>
            <template v-if="oncekiFiyat"><span>-{{ indirimOrani }}%</span><del>{{ fiyatGoster(oncekiFiyat) }}</del></template>
          </p>
          <p v-if="oncekiFiyat && urun.fiyatKarsilastirmasi?.not" class="urun-detay-notu">{{ urun.fiyatKarsilastirmasi.not.toLocaleUpperCase('tr-TR') }}</p>
          <p v-if="urun.koleksiyonKampanyasi" class="urun-detay-notu">
            {{ urun.koleksiyonKampanyasi.metin }}
            <template v-if="urun.koleksiyonKampanyasi.birimFiyat != null">· Ürün başına {{ fiyatGoster(urun.koleksiyonKampanyasi.birimFiyat) }}</template>
          </p>
          <p v-else-if="urun.fiyatEtiketi" class="urun-detay-notu">{{ urun.fiyatEtiketi }}</p>
          <p v-if="urun.miktar" class="urun-detay-notu">{{ urun.miktar }}</p>
          <p v-if="urun.id === '18722'"><NuxtLink to="/AdventCalendar">Takvimin içeriğini ve yorumları incele</NuxtLink></p>

          <div class="urun-detay-guvence">
            <p>
              Güvenli Ödeme
              <span aria-hidden="true"><img v-for="logo in ['visa', 'mastercard', 'maestro', 'american-express', 'troy']" :key="logo" :src="'/images/footer/' + logo + '.png'" alt=""></span>
            </p>
            <p>1.500TL ve üzeri alışverişlerde ücretsiz kargo</p>
          </div>
          <p class="urun-detay-sozlesme">Satış Sözleşmesi<br><NuxtLink to="/kullanim-kosullari">Görüntüleyin</NuxtLink></p>

          <AcilirBolum class="urun-detay-bolumu" baslik="Detay" kapali-basla>
            <dl>
              <div v-for="ozellik in ozellikler" :key="ozellik.ad"><dt>{{ ozellik.ad }}</dt><dd>{{ ozellik.deger }}</dd></div>
              <div v-if="urun.marka"><dt>Marka</dt><dd><NuxtLink :to="'/marka/' + urun.marka.slug">{{ urun.marka.ad }}</NuxtLink></dd></div>
            </dl>
          </AcilirBolum>
        </section>
      </div>

      <section id="degerlendirmeler" class="urun-detay-yorumlari" aria-labelledby="degerlendirme-basligi">
        <h2 id="degerlendirme-basligi">Yorumlar</h2>
        <button type="button" class="yorum-yaz" :aria-expanded="yorumAcik" @click="yorumAcik = !yorumAcik">Yorum yazın</button>
        <div v-if="yorumAcik" class="yorum-alani">
          <p v-if="!kimlik.oturumAcik">
            Yorum yazmak için <button type="button" class="giris-ac" aria-haspopup="dialog" @click="arayuz.pencereyiAc({ tur: 'giris' })">giriş yap</button>.
          </p>
          <p v-else-if="!kullanilabilir" role="status">Yorum kaydetmek için Firestore bağlantısı gerekli.</p>
          <Yukleniyor v-else-if="yukleniyor" mesaj="Yorumun yükleniyor…" />
          <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
          <template v-else>
            <DegerlendirmeFormu :mevcut="mevcutYorum" :kaydediliyor="gonderiliyor" @kaydet="yorumKaydet" />
            <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
            <p v-else-if="yorumKaydedildi" role="status">Yorumun kaydedildi. <NuxtLink to="/yorumlarim">Yorumlarım</NuxtLink></p>
          </template>
        </div>
        <ul v-if="mevcutYorum || ornekler[kod]?.length">
          <li v-if="mevcutYorum"><YildizPuani :puan="mevcutYorum.puan" /> <small>Senin yorumun</small><br>{{ mevcutYorum.metin }}</li>
          <li v-for="yorum in ornekler[kod]" :key="yorum.metin"><YildizPuani :puan="yorum.puan" /> <small>Örnek yorum</small><br>{{ yorum.metin }}</li>
        </ul>
        <p v-else-if="!urun.yorumAdedi" class="yorum-yok">Henüz hiç yorum gönderilmedi.<small>Ne düşündüğünü bize bildir</small></p>
        <p v-else class="yorum-yok">Bu ürün için gösterilecek örnek yorum yok.<small>İlk yorumu sen yazabilirsin</small></p>
      </section>

      <div id="benzer-urunler">
        <template v-for="sira in [{ baslik: 'Benzer Ürünler', urunler: data?.benzerUrunler ?? [] }, { baslik: 'Beraber Alınan Ürünler', urunler: beraberAlinanlar }]" :key="sira.baslik">
          <KoleksiyonOneCikanlar v-if="sira.urunler.length" class="urun-detay-onerileri" :baslik="sira.baslik" :kartlar="sira.urunler"
            miktar-goster yesil-tema :favori-idleri="favoriler.favoriIdleri" @sepete-ekle="arayuz.karttanSepeteEkle"
            @favori-degistir="favoriler.favoriyiDegistir" @hizli-incele="arayuz.urunuIncele" />
        </template>
      </div>
      <KesifVeAvantajlar class="urun-detay-kesfi" :baglantilar="kategoriYollari.slice(0, 7)" :kesif-goster="kategoriYollari.length > 0" tek-satir />

      <div v-if="altSatirAcik && satista" class="urun-detay-alt-satiri">
        <strong>{{ tamAd }}</strong>
        <button type="button" class="sepet-satiri-dugmesi" :disabled="!sepeteEklenir" @click="sepeteEkle">
          <span>Sepete Ekle</span>
          <span><strong>{{ fiyatGoster(urun.fiyat!) }}</strong> <del v-if="oncekiFiyat">{{ fiyatGoster(oncekiFiyat) }}</del></span>
        </button>
      </div>
    </template>
  </main>
</template>

<style scoped>
:global(body:has(.urun-detay-sayfasi)) { background-color: #fff; }
.urun-detay-sayfasi { color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.urun-detay-sayfasi a { color: inherit; }
.urun-detay-durumu { padding: 40px 5%; }
.urun-detay-ust { display: grid; grid-template-columns: 30.5% minmax(0, 62%); align-items: start; gap: 2.7%; padding-block: 24px 60px; }
.urun-detay-galeri { position: sticky; top: calc(var(--baslik-alti, 0px) + 16px); }
.urun-detay-galeri :deep(.gorsel-alani) { border: 0; border-radius: 0; }
.urun-detay-galeri :deep(.kucuk-gorseller) { padding-inline: 16px; }
.benzerleri-incele { position: absolute; right: 0; bottom: 0; padding: 10px 16px; border-radius: 6px; background: #014e2e; font-size: 13px; font-weight: 500; text-decoration: none; }
.urun-detay-sayfasi .benzerleri-incele { color: #fff; }
.urun-detay-galeri:has(.kucuk-gorseller) .benzerleri-incele { position: static; display: inline-block; margin: 14px 16px 0; }
.urun-detay-bilgi { position: relative; }
.urun-detay-yolu { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 38px; color: #666; font-size: 12px; }
.urun-detay-yolu a { text-decoration: none; }
.urun-detay-yolu a::after { margin-left: 5px; content: '>'; }
.urun-detay-favorisi { position: absolute; top: 24px; right: 0; width: 32px; height: 32px; border: 1px solid #014e2e; }
.urun-detay-seri { margin: 0 0 6px; color: #047e4b; font-size: 12px; font-weight: 700; text-transform: uppercase; }
h1 { margin: 0 0 18px; font-size: 26px; line-height: 1.22; overflow-wrap: anywhere; }
h1 span { margin-left: 8px; font-weight: 400; }
.urun-detay-puani { display: flex; align-items: center; gap: 8px; margin: 0 0 26px; --yildiz-bos: #014e2e; }
.urun-detay-secenekler { margin-bottom: 18px; }
.urun-detay-secenekler p { margin: 0 0 20px; font-size: 13px; }
.renk-listesi { display: flex; flex-wrap: wrap; align-items: center; gap: 11px; margin: 0; padding: 0; list-style: none; }
.renk-listesi a { display: block; width: 64px; height: 64px; border: 1px solid #ddd; border-radius: 50%; background: var(--renk); box-sizing: border-box; }
.renk-listesi a[aria-current] { margin: 0 4px; border: 2px solid #fff; outline: 2px solid #014e2e; }
.renk-listesi a:hover { outline: 1px solid #014e2e; }
.renk-listesi a[aria-current]:hover { outline-width: 2px; }
.tum-renkler { display: grid; place-items: center; width: 25px; height: 25px; padding: 0 0 2px; border: 1px solid #014e2e; border-radius: 50%; background: #fff; color: #014e2e; font-size: 20px; line-height: 1; cursor: pointer; }
.boyut-listesi { display: flex; flex-wrap: wrap; gap: 10px; }
.urun-detay-dugmesi { padding: 10px 18px; border: 1px solid #999; background: #fff; color: #000; font: inherit; text-decoration: none; cursor: pointer; }
.urun-detay-dugmesi[aria-current] { border: 2px solid #014e2e; padding: 9px 17px; font-weight: 700; }
.urun-detay-sepeti { padding: 17px 0; border-top: 1px solid #ccc; }
.sepet-satiri-dugmesi { display: flex; align-items: center; justify-content: space-between; gap: 12px; width: 100%; min-height: 55px; padding: 0 16px; border: 0; background: #014e2e; color: #fff; font: inherit; font-size: 16px; cursor: pointer; }
.sepet-satiri-dugmesi:hover:not(:disabled) { background: #013a22; }
.sepet-satiri-dugmesi:disabled { opacity: .55; cursor: default; }
.sepet-satiri-dugmesi del { font-size: 12px; }
.urun-detay-fiyat { display: flex; flex-wrap: wrap; align-items: center; gap: 11px; margin: 0 0 6px; }
.urun-detay-fiyat strong { font-size: 23px; }
.urun-detay-fiyat span { padding: 7px 12px; background: #d1ffd5; font-size: 16px; font-weight: 700; }
.urun-detay-fiyat del { color: #555; font-size: 16px; }
.urun-detay-notu { margin: 0 0 9px; font-size: 12px; font-weight: 700; }
.urun-detay-guvence { margin-top: 26px; padding: 4px 34px; border: 1px solid #ccc; box-shadow: 0 -17px 0 #fff, 0 -18px 0 #ccc; font-size: 13px; }
.urun-detay-guvence p { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; min-height: 48px; margin: 0; }
.urun-detay-guvence p + p { border-top: 1px solid #ccc; }
.urun-detay-guvence span { display: flex; gap: 10px; }
.urun-detay-guvence img { width: 38px; height: 27px; object-fit: cover; }
.urun-detay-sozlesme { margin: 12px 0 26px; font-size: 12px; line-height: 1.3; }
.urun-detay-bolumu { --bolum-baslik-boyutu: 16px; padding: 18px 16px 4px; border-bottom: 1px solid #ccc; }
.urun-detay-bolumu dl { margin: 0 0 14px; }
.urun-detay-bolumu dl div { display: grid; grid-template-columns: 150px 1fr; padding: 6px 0; }
.urun-detay-bolumu dd { margin: 0; font-weight: 600; }
.urun-detay-yorumlari { display: grid; justify-items: center; gap: 20px; padding: 0 16px 50px; scroll-margin-top: 130px; text-align: center; }
.urun-detay-yorumlari h2 { margin: 0; color: #014e2e; font-size: 25px; font-weight: 400; }
.urun-detay-yorumlari p { margin: 0; }
.yorum-yaz { width: 300px; min-height: 55px; border: 0; background: #014e2e; color: #fff; font: inherit; font-size: 16px; cursor: pointer; }
.yorum-alani { width: min(520px, 100%); text-align: left; }
.urun-detay-yorumlari ul { width: min(700px, 100%); margin: 0; padding: 0; list-style: none; text-align: left; }
.urun-detay-yorumlari li { padding: 16px 0; border-bottom: 1px solid #ddd; line-height: 1.6; }
.yorum-yok { color: #014e2e; font-size: 20px; }
.yorum-yok small { display: block; margin-top: 22px; color: #000; font-size: 16px; }
#benzer-urunler { scroll-margin-top: 130px; }
.urun-detay-onerileri { --kart-sayisi: 4; width: min(1142px, calc(100% - 32px)); margin-bottom: 40px; background: none; }
.urun-detay-kesfi { --kesif-alt-cizgisi: 0; --kesif-ilk-renk: #000; }
.urun-detay-alt-satiri { position: fixed; z-index: 10; right: 0; bottom: 0; left: 0; display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 16px; padding: 12px 16px; background: #fff; }
.urun-detay-alt-satiri > strong { max-width: 420px; font-size: 14px; font-weight: 600; line-height: 1.2; }
@media (max-width: 800px) {
  .urun-detay-ust { grid-template-columns: minmax(0, 1fr); gap: 20px; padding-inline: 16px; }
  .urun-detay-galeri { position: relative; top: 0; }
  h1 { font-size: 21px; }
  .urun-detay-favorisi { position: static; float: right; }
  .urun-detay-yolu { margin-bottom: 18px; }
  .renk-listesi a { width: 46px; height: 46px; }
  .urun-detay-guvence { padding-inline: 12px; }
  .urun-detay-onerileri { --kart-sayisi: 2; }
  .urun-detay-alt-satiri { grid-template-columns: 1fr; }
  .urun-detay-alt-satiri > strong { display: none; }
}
.giris-ac { padding: 0; border: 0; background: none; color: #014e2e; font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; }
</style>
