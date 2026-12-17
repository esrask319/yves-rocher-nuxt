export default defineNuxtConfig({
  compatibilityDate: '2026-04-01',
  devtools: { enabled: true },
  ssr: true,

  css: ['~/assets/css/kozmetik-magaza.css'],

  modules: ['@pinia/nuxt'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  nitro: {
    prerender: {
      routes: [
        '/',
        '/AdventCalendar',
        '/HediyeOnerileri',
        '/yilbasi-ozel-koleksiyonu'
      ]
    }
  },

  app: {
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