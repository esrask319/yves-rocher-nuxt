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

const alisverisYardimPaneliAcik = ref(false)
const rehberAdimi = ref<string>('demo')
const rehberDemoKabul = ref(false)
const rehberYasAraligi = ref('')
const rehberCiltTipi = ref('')
const rehberOneriKaynagi = ref('')

const rehberCiltTipleri = computed(() => [
  ...new Set(urunler.flatMap(urun => urun.ciltTipleri ?? [])),
])
const rehberOneriUrunleri = computed(() =>
  urunler.filter(
    urun =>
      (urun.stok ?? 0) > 0 && (urun.ciltTipleri ?? []).includes(rehberCiltTipi.value),
  ),
)

function ciltBakimRehberiniAc() {
  if (alisverisYardimPaneliAcik.value) {
    alisverisYardimPaneliAcik.value = false
    return
  }

  rehberDemoKabul.value = false
  rehberYasAraligi.value = ''
  rehberCiltTipi.value = ''
  rehberOneriKaynagi.value = ''
  rehberAdimi.value = 'demo'
  alisverisYardimPaneliAcik.value = true
}

function ciltBakimRehberiniKapat() {
  alisverisYardimPaneliAcik.value = false
}

function rehberOnayla() {
  if (rehberDemoKabul.value) {
    rehberAdimi.value = 'menu'
  }
}

function rehberSecenekSec(secim: string) {
  if (rehberAdimi.value === 'menu') {
    if (secim === 'Ürün önerisi') {
      rehberOneriKaynagi.value = 'yas'
      rehberAdimi.value = 'yas'
    } else if (secim === 'Cilt tipi') {
      rehberOneriKaynagi.value = 'cilt'
      rehberAdimi.value = 'cilt'
    } else if (secim === 'Bakım rutini') {
      rehberAdimi.value = 'rutin'
    } else if (secim === 'Örnek analiz') {
      rehberAdimi.value = 'analiz'
    }
    return
  }

  if (rehberAdimi.value === 'yas') {
    rehberYasAraligi.value = secim
    rehberAdimi.value = 'onerilen-cilt'
    return
  }

  if (
    rehberAdimi.value === 'cilt' ||
    rehberAdimi.value === 'onerilen-cilt'
  ) {
    rehberCiltTipi.value = secim
    rehberAdimi.value = 'sonuc'
  }
}

function rehberGeri() {
  const harita: Record<string, string> = {
    menu: 'demo',
    yas: 'menu',
    cilt: 'menu',
    'onerilen-cilt': 'yas',
    sonuc: rehberOneriKaynagi.value === 'yas' ? 'onerilen-cilt' : 'cilt',
    rutin: 'menu',
    analiz: 'menu',
  }
  const oncekiAdim = harita[rehberAdimi.value]
  if (oncekiAdim) {
    rehberAdimi.value = oncekiAdim
  }
}

function incele(urun: Urun) {
  ciltBakimRehberiniKapat()
  arayuz.urunuIncele(urun)
}

async function sepeteEkle(urun: Urun) {
  if (sepet.eklenebilir(urun) && await sepet.sepeteEkle(urun)) ciltBakimRehberiniKapat()
}
</script>

<template>
  <div class="alisveris-yardimcisi"
    :class="{ 'alisveris-yardimcisi-sayfa-ici': sayfaIci }">
    <section
      v-if="alisverisYardimPaneliAcik"
      class="alisveris-yardim-paneli"
      aria-label="Cilt Bakım Rehberi"
    >
      <header class="rehber-paneli-ust">
        <h2>Cilt Bakım Rehberi</h2>
        <button
          type="button"
          class="yardim-paneli-kapat"
          aria-label="Rehberi kapat"
          @click="ciltBakimRehberiniKapat"
        >
          ×
        </button>
      </header>

      <div class="rehber-paneli-icerik">
        <template v-if="rehberAdimi === 'demo'">
          <h3>Demo</h3>
          <label class="rehber-onay-kutusu">
            <input v-model="rehberDemoKabul" type="checkbox" />
            <span>Örnek akışa devam etmek istiyorum</span>
          </label>
          <button
            type="button"
            class="rehber-kabul-dugmesi"
            :class="{ 'is-enabled': rehberDemoKabul }"
            :disabled="!rehberDemoKabul"
            @click="rehberOnayla"
          >
            Kabul Ediyorum
          </button>
        </template>

        <template v-else-if="rehberAdimi === 'menu'">
          <h3>Nasıl yardımcı olalım?</h3>
          <div class="rehber-secenekleri">
            <button
              v-for="secenek in [
                'Ürün önerisi',
                'Cilt tipi',
                'Bakım rutini',
                'Örnek analiz',
              ]"
              :key="secenek"
              type="button"
              @click="rehberSecenekSec(secenek)"
            >
              {{ secenek }}
            </button>
          </div>
        </template>

        <template v-else-if="rehberAdimi === 'yas'">
          <h3>Yaş aralığını seç</h3>
          <div class="rehber-secenekleri">
            <button
              v-for="yas in ['18-24', '25-34', '35-44', '45+']"
              :key="yas"
              type="button"
              @click="rehberSecenekSec(yas)"
            >
              {{ yas }}
            </button>
          </div>
        </template>

        <template
          v-else-if="
            rehberAdimi === 'cilt' || rehberAdimi === 'onerilen-cilt'
          "
        >
          <h3>Cilt tipini seç</h3>
          <p v-if="rehberAdimi === 'onerilen-cilt'">
            Yaş aralığı: {{ rehberYasAraligi }}
          </p>
          <div class="rehber-secenekleri">
            <button
              v-for="ciltTipi in rehberCiltTipleri"
              :key="ciltTipi"
              type="button"
              @click="rehberSecenekSec(ciltTipi)"
            >
              {{ ciltTipi }}
            </button>
          </div>
        </template>

        <template v-else-if="rehberAdimi === 'sonuc'">
          <h3>{{ rehberCiltTipi }} cilt tipi için ürün önerileri</h3>
          <div v-if="rehberOneriUrunleri.length" class="asistan-urunleri">
            <AsistanUrunKarti v-for="urun in rehberOneriUrunleri" :key="urun.id" :urun="urun"
              :eklenebilir="sepet.eklenebilir(urun)" @incele="incele" @sepete-ekle="sepeteEkle" />
          </div>
          <p v-else>Bu cilt tipi için şu anda stokta ürün bulunmuyor.</p>
        </template>

        <template v-else-if="rehberAdimi === 'rutin'">
          <h3>Basit bakım rutini</h3>
          <ol class="rehber-rutini">
            <li>Sabah ve akşam cildi nazikçe temizle.</li>
            <li>Cilt tipine uygun nemlendirici kullan.</li>
            <li>Gündüz rutinine güneş koruyucu ekle.</li>
          </ol>
        </template>

        <template v-else-if="rehberAdimi === 'analiz'">
          <article class="rehber-demo-karti">
            <span>ÖRNEK ANALİZ</span>
            <h3>Karma cilt için demo</h3>
            <p>Örnek ihtiyaç: T bölgesinde yağlanma ve nazik arındırma.</p>
            <p>Örnek rutin: Temizle, nemlendir ve gündüz güneş koruyucu kullan.</p>
          </article>
        </template>

        <button
          v-if="rehberAdimi !== 'demo' && rehberAdimi !== 'menu'"
          type="button"
          class="rehber-geri-dugmesi"
          @click="rehberGeri"
        >
          Geri
        </button>
      </div>
    </section>

    <div class="rehber-whatsapp-dugmeleri">
      <button
        type="button"
        class="yuvarlak-rehber-dugmesi"
        aria-label="Cilt Bakım Rehberi"
        title="Cilt Bakım Rehberi"
        :aria-expanded="alisverisYardimPaneliAcik"
        @click="ciltBakimRehberiniAc"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 5.2 16.3L21 20l-.9-3.8A9 9 0 0 0 12 3Z" />
          <path d="M8.5 9.2c.4 2.8 2.2 4.7 5 5.5l1-1.3 2 1c-.2 1.4-1.2 2.1-2.5 2-3.8-.4-7.3-3.9-7.6-7.5-.1-1.2.6-2.2 1.9-2.5l1.1 2-1 1.1" />
        </svg>
      </button>
      <a
        class="yuvarlak-whatsapp-dugmesi"
        href="https://wa.me/908507551959"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp ile iletişim kur"
        title="WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3Z" />
          <path d="M9 8.2c.3-.5.6-.5.9-.5.2 0 .4 0 .6.5l.8 1.8c.1.3.1.5-.1.7l-.6.7c.5 1 1.3 1.8 2.3 2.3l.7-.6c.2-.2.5-.2.7-.1l1.8.8c.4.2.5.3.5.6 0 .3-.1.8-.5 1.1-.4.4-1 .6-1.6.5-1.1-.2-2.7-.9-4.1-2.3-1.4-1.4-2.1-3-2.3-4.1-.1-.6.1-1.1.5-1.4Z" />
        </svg>
      </a>
    </div>
  </div>
</template>
