<script setup lang="ts">
import { computed, ref } from 'vue'
import AsistanUrunKarti from '~/components/molecules/AsistanUrunKarti.vue'
import { yuzTemizlemeUrunleri as urunler } from '~/data/yuz-temizleme-urunleri'
import { useArayuzStore } from '~/stores/arayuz'
import { useSepetStore } from '~/stores/sepet'
import type { Urun } from '~/types/urun'

const route = useRoute()
const arayuz = useArayuzStore()
const sepet = useSepetStore()
const sayfaIci = computed(() => route.path === '/yilbasi-ozel-koleksiyonu')

const modalGorselleri = [
  { src: '/images/slider/banyo-vucut.jpeg', alt: 'Banyo ve vücut ürünleri' },
  { src: '/images/slider/parfum-makyaj.jpeg', alt: 'Parfüm ve makyaj ürünleri' },
  { src: '/images/slider/yilbasi-koleksiyonu.jpeg', alt: 'Yılbaşı koleksiyonu' },
]

const hediyeAsistaniAcik = ref(false)
const hediyeModalAcik = ref(false)
const hediyeAdimlari = ref<string[]>(['kisi'])
const hediyeCevaplari = ref({
  kisi: '',
  kategori: '',
  altKategori: '',
  rutin: '',
  ilgi: '',
})

const aktifHediyeAdimi = computed<string>(
  () => hediyeAdimlari.value[hediyeAdimlari.value.length - 1] ?? 'kisi',
)
const hediyeSorusu = computed(() => {
  const sorular: Record<string, string> = {
    kisi: 'Kim için?',
    kategori: 'Kategori?',
    altKategori: 'Kişisel bakım kategorisi?',
    rutin: 'Cilt bakım rutini nasıl?',
    ilgi: 'Bakım ilgisi?',
    sonuc: 'Hediye önerileri',
  }
  return sorular[aktifHediyeAdimi.value] ?? 'Kim için?'
})
const hediyeSecenekleri = computed(() => {
  const secenekler: Record<string, string[]> = {
    kisi: ['Kadın', 'Erkek'],
    kategori: ['Kararsızım', 'Parfüm', 'Makyaj', 'Kişisel bakım', 'Saç bakımı'],
    altKategori: ['Cilt bakımı', 'Vücut bakımı / Hijyen'],
    rutin: ['Düzenli', 'Bazen', 'Hayır'],
    ilgi: [
      'Akne ve sivilce',
      'Yağlanma',
      'Kuruluk',
      'Hassasiyet',
      'Yaşlanma belirtileri',
      'Güneş hassasiyeti',
      'Yorgun görünüm',
    ],
  }
  return secenekler[aktifHediyeAdimi.value] ?? []
})
const hediyeIlerleme = computed(() =>
  aktifHediyeAdimi.value === 'sonuc'
    ? 100
    : Math.min(Math.round((hediyeAdimlari.value.length / 5) * 100), 100),
)
const hediyeOneriUrunleri = computed(() => {
  const stoktaOlanlar = urunler.filter(urun => (urun.stok ?? 0) > 0)
  const { kategori, altKategori, ilgi } = hediyeCevaplari.value

  if (kategori === 'Kararsızım') {
    return stoktaOlanlar
  }

  if (kategori !== 'Kişisel bakım' || altKategori !== 'Cilt bakımı' || !ilgi) {
    return []
  }

  const ilgiyleEslesir: Record<string, (urun: Urun) => boolean> = {
    'Akne ve sivilce': (urun) => (urun.ciltTipleri ?? []).includes('Akneye eğilimli'),
    Yağlanma: (urun) => (urun.ciltTipleri ?? []).includes('Yağlı'),
    Kuruluk: (urun) => (urun.ciltTipleri ?? []).includes('Kuru'),
    Hassasiyet: (urun) => (urun.ciltTipleri ?? []).includes('Hassas'),
    'Yaşlanma belirtileri': (urun) =>
      urun.ad.toLocaleLowerCase('tr-TR').includes('antioksidan'),
    'Güneş hassasiyeti': (urun) => (urun.ciltTipleri ?? []).includes('Hassas'),
    'Yorgun görünüm': (urun) =>
      urun.ad.toLocaleLowerCase('tr-TR').includes('canlandırıcı'),
  }

  const kosul = ilgiyleEslesir[ilgi]
  return kosul ? stoktaOlanlar.filter(kosul) : []
})

function hediyeCevaplariniSifirla() {
  hediyeCevaplari.value = {
    kisi: '',
    kategori: '',
    altKategori: '',
    rutin: '',
    ilgi: '',
  }
  hediyeAdimlari.value = ['kisi']
}

function hediyeAdiminaGit(adim: string) {
  hediyeAdimlari.value = [...hediyeAdimlari.value, adim]
}

function hediyeSecenekSec(secim: string) {
  const adim = aktifHediyeAdimi.value

  if (adim === 'kisi') {
    hediyeCevaplari.value.kisi = secim
    hediyeAdiminaGit('kategori')
    return
  }

  if (adim === 'kategori') {
    hediyeCevaplari.value.kategori = secim
    hediyeCevaplari.value.altKategori = ''
    hediyeCevaplari.value.rutin = ''
    hediyeCevaplari.value.ilgi = ''
    hediyeAdiminaGit(secim === 'Kişisel bakım' ? 'altKategori' : 'sonuc')
    return
  }

  if (adim === 'altKategori') {
    hediyeCevaplari.value.altKategori = secim
    hediyeCevaplari.value.rutin = ''
    hediyeCevaplari.value.ilgi = ''
    hediyeAdiminaGit(secim === 'Cilt bakımı' ? 'rutin' : 'sonuc')
    return
  }

  if (adim === 'rutin') {
    hediyeCevaplari.value.rutin = secim
    hediyeAdiminaGit('ilgi')
    return
  }

  if (adim === 'ilgi') {
    hediyeCevaplari.value.ilgi = secim
    hediyeAdiminaGit('sonuc')
  }
}

function hediyeGeri() {
  if (hediyeAdimlari.value.length > 1) {
    hediyeAdimlari.value = hediyeAdimlari.value.slice(0, -1)
  }
}

function hediyeAsistaniHoverAc() {
  if (window.matchMedia('(hover: hover)').matches) {
    hediyeAsistaniAcik.value = true
  }
}

function hediyeAsistaniHoverKapat() {
  if (window.matchMedia('(hover: hover)').matches) {
    hediyeAsistaniAcik.value = false
  }
}

function hediyeSekmesineBas() {
  if (window.matchMedia('(hover: none)').matches) {
    hediyeAsistaniAcik.value = !hediyeAsistaniAcik.value
  }
}

function hediyeModaliniAc() {
  hediyeAsistaniAcik.value = false
  hediyeCevaplariniSifirla()
  hediyeModalAcik.value = true
}

function hediyeModaliniKapat() {
  hediyeModalAcik.value = false
}

function incele(urun: Urun) {
  hediyeModaliniKapat()
  arayuz.urunuIncele(urun)
}

async function sepeteEkle(urun: Urun) {
  if (sepet.eklenebilir(urun) && await sepet.sepeteEkle(urun)) hediyeModaliniKapat()
}
</script>

<template>
  <aside
    class="hediye-asistani-sabit"
    :class="{ 'is-open': hediyeAsistaniAcik, 'hediye-asistani-sayfa-ici': sayfaIci }"
    @mouseenter="hediyeAsistaniHoverAc"
    @mouseleave="hediyeAsistaniHoverKapat"
  >
    <button
      type="button"
      class="hediye-asistani-sekmesi"
      :aria-expanded="hediyeAsistaniAcik"
      aria-controls="hediye-asistani-karti"
      @click="hediyeSekmesineBas"
    >
      Yılbaşı Hediye Asistanı
    </button>
    <section
      id="hediye-asistani-karti"
      class="hediye-asistani-karti"
      :aria-hidden="!hediyeAsistaniAcik"
    >
      <img
        src="/images/slider/yilbasi-koleksiyonu.jpeg"
        alt="Yılbaşı koleksiyonu"
      />
      <div class="hediye-asistani-karti-icerik">
        <h2>Yılbaşı Hediye Asistanı</h2>
        <button type="button" @click="hediyeModaliniAc">
          Hemen Başla
        </button>
      </div>
    </section>
  </aside>

  <div
    v-if="hediyeModalAcik"
    class="hediye-modal-arkaplan"
    @click.self="hediyeModaliniKapat"
  >
    <section
      class="hediye-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hediye-modal-baslik"
    >
      <div class="hediye-gorsel-seridi" aria-hidden="true">
        <img
          v-for="slayt in modalGorselleri"
          :key="slayt.src"
          :src="slayt.src"
          :alt="slayt.alt"
        />
      </div>
      <header class="hediye-modal-ust">
        <div>
          <p>Yılbaşı Hediye Asistanı</p>
          <h2 id="hediye-modal-baslik">{{ hediyeSorusu }}</h2>
        </div>
        <div class="hediye-modal-aksiyonlari">
          <button
            v-if="hediyeAdimlari.length > 1"
            type="button"
            class="modal-geri"
            @click="hediyeGeri"
          >
            Geri
          </button>
          <button
            type="button"
            class="modal-kapat"
            aria-label="Hediye asistanını kapat"
            @click="hediyeModaliniKapat"
          >
            ×
          </button>
        </div>
      </header>
      <div
        class="hediye-ilerleme"
        role="progressbar"
        aria-label="Hediye asistanı ilerlemesi"
        :aria-valuenow="hediyeIlerleme"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <span :style="{ width: `${hediyeIlerleme}%` }"></span>
      </div>

      <div class="hediye-modal-icerik">
        <div
          v-if="aktifHediyeAdimi !== 'sonuc'"
          class="hediye-secenekleri"
        >
          <button
            v-for="secenek in hediyeSecenekleri"
            :key="secenek"
            type="button"
            @click="hediyeSecenekSec(secenek)"
          >
            {{ secenek }}
          </button>
        </div>

        <div
          v-else-if="hediyeOneriUrunleri.length"
          class="asistan-urunleri"
        >
          <AsistanUrunKarti v-for="urun in hediyeOneriUrunleri" :key="urun.id" :urun="urun"
            :eklenebilir="sepet.eklenebilir(urun)" @incele="incele" @sepete-ekle="sepeteEkle" />
          <button
            type="button"
            class="asistan-basa-don"
            @click="hediyeCevaplariniSifirla"
          >
            Başa Dön
          </button>
        </div>

        <div v-else class="asistan-eslesme-yok">
          <p>
            Bu seçimle eşleşen, stokta bulunan bir ürün bulamadık. Başka bir
            kategori veya bakım ilgisi seçebilirsin.
          </p>
          <button type="button" @click="hediyeGeri">Geri</button>
          <button
            type="button"
            class="asistan-basa-don"
            @click="hediyeCevaplariniSifirla"
          >
            Başa Dön
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
