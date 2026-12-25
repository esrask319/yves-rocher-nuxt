<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const altFooterUlkeMenusuAcik = ref(false)
const altFooterUlkeSecici = ref<HTMLElement | null>(null)
const altFooterUlkeleri = [
  { ad: 'Türkiye', yol: '/', harici: false },
  { ad: 'Fransa', yol: 'https://www.yves-rocher.fr/', harici: true },
  { ad: 'Almanya', yol: 'https://www.yves-rocher.de/', harici: true },
  { ad: 'İspanya', yol: 'https://www.yves-rocher.es/', harici: true },
  { ad: 'İtalya', yol: 'https://www.yves-rocher.it/', harici: true },
]
const bultenEposta = ref('')
const bultenOnaylandi = ref(false)

function bulteniOnizle() {
  bultenEposta.value = ''
  bultenOnaylandi.value = true
}

function altFooterUlkeDisinaTiklandi(event: PointerEvent) {
  if (!altFooterUlkeSecici.value?.contains(event.target as Node)) {
    altFooterUlkeMenusuAcik.value = false
  }
}

function altFooterUlkeKlavyeKisayolu(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    altFooterUlkeMenusuAcik.value = false
  }
}

onMounted(() => {
  window.addEventListener('pointerdown', altFooterUlkeDisinaTiklandi)
  window.addEventListener('keydown', altFooterUlkeKlavyeKisayolu)
})
onUnmounted(() => {
  window.removeEventListener('pointerdown', altFooterUlkeDisinaTiklandi)
  window.removeEventListener('keydown', altFooterUlkeKlavyeKisayolu)
})

const sosyalMedya = [
  { ad: 'Facebook', adres: 'https://www.facebook.com/YvesRocherTurkey', gorsel: 'facebook' },
  { ad: 'Instagram', adres: 'https://www.instagram.com/yvesrocherturkiye/', gorsel: 'instagram' },
  { ad: 'YouTube', adres: 'https://www.youtube.com/user/YvesRocherTurkiye', gorsel: 'youtube' },
  { ad: 'LinkedIn', adres: 'https://www.linkedin.com/company/yves-rocher/home/', gorsel: 'linkedin' },
  { ad: 'TikTok', adres: 'https://www.tiktok.com/@yvesrocherturkiye', gorsel: 'tiktok' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-ana">
      <div class="site-footer-icerik">
        <nav class="site-footer-menuler" aria-label="Alt menü">
          <div class="site-footer-menu-sutunu">
            <section class="site-footer-menu-grubu">
              <h2>SERVİSLER</h2>
              <ul>
                <li><NuxtLink to="/magazalar">Mağazalarımız</NuxtLink></li>
                <li><NuxtLink to="/urunler">Tüm ürünler</NuxtLink></li>
                <li><NuxtLink to="/kategori">Kategoriler</NuxtLink></li>
                <li><NuxtLink to="/marka">Markalar</NuxtLink></li>
              </ul>
            </section>
            <section class="site-footer-menu-grubu">
              <h2>YVES ROCHER HAKKINDA</h2>
              <ul>
                <li><NuxtLink to="/hakkimizda">Biz Kimiz?</NuxtLink></li>
                <li><NuxtLink to="/markamiz/dogayi-koruma">Ambalaj ve Yeniden Kullanım</NuxtLink></li>
                <li><NuxtLink to="/markamiz/kariyer">Mağaza Ekibi</NuxtLink></li>
                <li><NuxtLink to="/yesil-etki">Yeşil Etki Rehberi</NuxtLink></li>
              </ul>
            </section>
          </div>
          <section class="site-footer-menu-grubu">
            <h2>YARDIM &amp; İLETİŞİM</h2>
            <ul>
              <li><NuxtLink to="/sss">Sıkça Sorulan Sorular</NuxtLink></li>
              <li><NuxtLink to="/iletisim">Bize Ulaşın</NuxtLink></li>
              <li><NuxtLink to="/iade-ve-degisim">İade ve Değişim</NuxtLink></li>
              <li><NuxtLink to="/firma-bilgileri">Firma Bilgileri</NuxtLink></li>
              <li><NuxtLink to="/islem-rehberi">İşlem Rehberi</NuxtLink></li>
            </ul>
          </section>
        </nav>

        <div class="site-footer-paneller">
          <section class="site-footer-panel site-footer-bulten">
            <h2>E-Bülten ve Üyelik</h2>
            <form class="site-footer-bulten-formu" @submit.prevent="bulteniOnizle">
              <input
                v-model="bultenEposta"
                type="email"
                aria-label="E-Posta Adresiniz"
                placeholder="E-Posta Adresiniz"
                autocomplete="email"
                required
              />
              <button type="submit" aria-label="E-bülten deneme formunu gönder">
                <span aria-hidden="true">&gt;</span>
              </button>
            </form>
            <p v-if="bultenOnaylandi" class="bulten-onayi" role="status">Deneme formu tamamlandı.</p>
          </section>

          <section class="site-footer-panel site-footer-iletisim">
            <div class="site-footer-iletisim-basligi">
              <h2>Müşteri İletişim Merkezi</h2>
              <p class="site-footer-telefon">0850 755 19 59</p>
              <p class="site-footer-saatler">
                Her gün 09.00–19.00 saatleri arasında bize ulaşabilirsiniz
              </p>
            </div>

            <div class="site-footer-rozet-sirasi">
              <img loading="lazy"
                class="site-footer-is-yeri"
                src="/images/footer/is-yeri-rozetleri.png"
                alt="Güvenli iş yeri rozetleri"
              />
              <img loading="lazy"
                class="site-footer-trustbuy"
                src="/images/footer/trustbuy-95.png"
                alt="Trustbuy güven rozeti"
              />
              <img loading="lazy"
                class="site-footer-qr"
                src="/images/footer/etbis-qr.png"
                alt="ETBİS kayıt QR kodu"
              />
            </div>

            <div class="site-footer-logo-satiri">
              <div class="site-footer-odeme">
                <h3>Ödeme Yöntemleri</h3>
                <div class="site-footer-odeme-logolari">
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/iyzico.png" alt="iyzico" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/mastercard.png" alt="Mastercard" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/maestro.png" alt="Maestro" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/visa.png" alt="Visa" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/visa-electron.png" alt="Visa Electron" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/american-express.png" alt="American Express" />
                  </span>
                  <span class="site-footer-odeme-karti">
                    <img loading="lazy" src="/images/footer/troy.png" alt="TROY" />
                  </span>
                </div>
              </div>
              <div class="site-footer-uygulamalar">
                <h3>Uygulamamıza Buradan Ulaşabilirsiniz</h3>
                <div class="site-footer-uygulama-logolari">
                  <a href="https://apps.apple.com/tr/app/yves-rocher-beaut%C3%A9-makeup/id485296924">
                    <img loading="lazy" src="/images/footer/app-store.png" alt="App Store’da uygulamayı aç" />
                  </a>
                  <a href="https://play.google.com/store/apps/details?id=com.yvesrocher">
                    <img loading="lazy" src="/images/footer/google-play.png" alt="Google Play’de uygulamayı aç" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <div class="site-footer-sosyal-ulke">
      <div class="site-footer-sosyal-ulke-icerik">
        <div class="site-footer-sosyal">
          <span>TAKİPTE KALIN</span>
          <div class="site-footer-sosyal-ikonlar">
            <a v-for="{ ad, adres, gorsel } in sosyalMedya" :key="ad" :href="adres" target="_blank" rel="noopener noreferrer">
              <img loading="lazy" :src="`/images/footer/${gorsel}.png`" :alt="ad + ' (yeni sekmede açılır)'" />
            </a>
          </div>
        </div>
        <div ref="altFooterUlkeSecici" class="site-footer-ulke">
          <span class="site-footer-ulke-aciklamasi">
            Diğer Yves Rocher ülkelerinin web sitelerini ziyaret edin
          </span>
          <div class="site-footer-ulke-secim-alani">
            <button
              type="button"
              class="site-footer-ulke-dugmesi"
              aria-controls="site-footer-country-options"
              :aria-expanded="altFooterUlkeMenusuAcik"
              @click="altFooterUlkeMenusuAcik = !altFooterUlkeMenusuAcik"
            >
              <span>Ülke seçin</span>
              <span class="site-footer-ulke-ok" aria-hidden="true"></span>
            </button>
            <ul
              v-show="altFooterUlkeMenusuAcik"
              id="site-footer-country-options"
              class="site-footer-ulke-listesi"
              aria-label="Ülke siteleri"
            >
              <li v-for="ulke in altFooterUlkeleri" :key="ulke.yol">
                <NuxtLink
                  :to="ulke.yol"
                  :external="ulke.harici"
                  :target="ulke.harici ? '_blank' : undefined"
                  @click="altFooterUlkeMenusuAcik = false"
                >
                  {{ ulke.ad }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="site-footer-alt">
      <div class="site-footer-alt-icerik">
        <div class="site-footer-yasal-metinler">
          <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
          <NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink>
          <NuxtLink to="/firma-bilgileri">Şirket Bilgileri</NuxtLink>
          <NuxtLink to="/gizlilik-politikasi#tarayici-verileri">Tarayıcı Verileri</NuxtLink>
        </div>
      </div>
      <div class="site-footer-alt-ayirici" aria-hidden="true"></div>
      <div class="site-footer-alt-icerik">
        <div class="site-footer-marka-metni">
          BİTKİSEL KOZMETİK LABORATUVARLARI ®
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer-ulke-listesi a { display: block; padding: 9px 12px; color: #014e2e; text-underline-offset: 3px; }
.site-footer-ulke-listesi a:hover { background: #e8f1e7; }
.bulten-onayi { grid-column: 1 / -1; margin: 8px 0 0; }
</style>
