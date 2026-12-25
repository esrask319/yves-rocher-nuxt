import { fileURLToPath } from 'node:url'

export default defineNuxtConfig({
  srcDir: 'app/',
  serverDir: './server',
  dir: { public: fileURLToPath(new URL('./public', import.meta.url)) },

  compatibilityDate: '2026-04-01',
  devtools: { enabled: true },
  ssr: true,

  css: ['~/assets/css/kozmetik-magaza.css'],

  modules: ['@pinia/nuxt'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  // Betik ve stil dosyaları sıkıştırılmış olarak da üretilir, sayfa daha az veri indirir.
  nitro: { compressPublicAssets: true },

  runtimeConfig: {
    katalogApiUrl: 'http://127.0.0.1:3001',
    public: {
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        appId: '',
        authEmulatorUrl: '',
        firestoreEmulatorUrl: ''
      }
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/AdventCalendar': { prerender: true },
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    '/islem-rehberi': { prerender: true },
    '/firma-bilgileri': { prerender: true },
    '/yesil-etki': { prerender: true },
    '/bildirimler': { prerender: true },
    '/cilt-analizi': { prerender: true },
    '/markamiz/dermo-botanik': { prerender: true },
    '/markamiz/dogayi-koruma': { prerender: true },
    '/markamiz/kariyer': { prerender: true },
    '/markamiz/topragin-kadinlari': { prerender: true },
    '/yr-club': { prerender: true },
    '/magazalar': { ssr: true },
    '/magazalar/**': { ssr: true },
    '/yilbasi-ozel-koleksiyonu': { ssr: true },
    '/HediyeOnerileri': { ssr: true },
    '/yeni-urunler': { ssr: true },
    '/arama': { ssr: true },
    '/urunler': { ssr: true },
    '/urun/**': { ssr: true },
    '/kategori': { ssr: true },
    '/kategori/**': { ssr: true },
    '/marka': { ssr: true },
    '/marka/**': { ssr: true },
    '/kampanyalar': { ssr: true },
    '/kampanyalar/**': { ssr: true },
    '/sepet': { ssr: false },
    '/sepet-onay': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifre-sifirla': { ssr: false },
    '/hesabim': { ssr: false },
    '/kisisel-bilgilerim': { ssr: false },
    '/puanlarim': { ssr: false },
    '/favorilerim': { ssr: false },
    '/yorumlarim': { ssr: false },
    '/adreslerim': { ssr: false },
    '/odeme': { ssr: false },
    '/siparislerim': { ssr: false },
    '/siparislerim/**': { ssr: false },
    '/siparis-onayi/**': { ssr: false }
  },

  // Geliştirirken gerçek Firebase ayarı yoksa yerel emülatöre bağlanır.
  $development: {
    runtimeConfig: {
      public: {
        firebase: process.env.NUXT_PUBLIC_FIREBASE_API_KEY ? {} : {
          authEmulatorUrl: 'http://127.0.0.1:9099',
          firestoreEmulatorUrl: 'http://127.0.0.1:8080'
        }
      }
    }
  },

  app: {
    pageTransition: { name: 'sayfa', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'Yves Rocher',
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap'
        }
      ]
    }
  }
})
