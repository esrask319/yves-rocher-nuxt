import { computed } from 'vue'
import type { KatalogFiltreleri, KatalogGrubuOzeti, KatalogGrupTuru, KatalogKarti, KatalogSayfaYaniti, KatalogYaniti } from '~/types/katalog'
import { katalogFiltreleriniAl, katalogSorguParametreleri } from '~/utils/katalog-yollari'

const sayfaBoyutu = 12
const grupApiYollari: Record<KatalogGrupTuru, string> = {
  kategori: '/api/kategoriler',
  marka: '/api/markalar',
  kampanya: '/api/kampanyalar',
}

export function useKatalogSayfasi<T extends KatalogGrubuOzeti = KatalogGrubuOzeti>(varsayilanBaslik: string, tur?: KatalogGrupTuru, limit = sayfaBoyutu) {
  const route = useRoute()
  const slug = typeof route.params.slug === 'string' ? route.params.slug : ''
  const grupYolu = tur ? grupApiYollari[tur] + '/' + encodeURIComponent(slug) : ''
  const urunYolu = (grupYolu || '/api') + '/urunler'
  const filtreler = computed(() => katalogFiltreleriniAl(route.query))
  const sayfa = computed(() => {
    const deger = typeof route.query.sayfa === 'string' ? Number(route.query.sayfa) : 1
    return Number.isSafeInteger(deger) && deger > 0 ? deger : 1
  })
  const sorgu = computed(() => ({
    ...katalogSorguParametreleri(filtreler.value),
    sayfa: sayfa.value,
    limit,
  }))

  const istek = useAsyncData<KatalogSayfaYaniti<T>>(
    () => JSON.stringify([urunYolu, sorgu.value]),
    async (_nuxtApp, { signal }) => {
      const [grup, liste] = await Promise.all([
        grupYolu ? $fetch<T>(grupYolu, { signal }) : Promise.resolve(null),
        $fetch<KatalogYaniti<KatalogKarti>>(urunYolu, { query: sorgu.value, signal }),
      ])
      return { grup, liste }
    },
    { lazy: true },
  )

  const baslik = computed(() => istek.data.value?.grup?.ad ?? varsayilanBaslik)
  const aciklama = computed(() => istek.data.value?.grup?.aciklama ??
    'Katalogdaki ürünleri fiyat ve arama metnine göre inceleyin.')
  useSeoMeta({
    title: () => baslik.value,
    description: () => aciklama.value,
    ogTitle: () => baslik.value,
    ogDescription: () => aciklama.value,
  })

  function filtrele(yeniFiltreler: KatalogFiltreleri) {
    return navigateTo({ path: route.path, query: katalogSorguParametreleri(yeniFiltreler) })
  }

  function filtreleriTemizle() {
    return navigateTo(route.path)
  }

  return { istek, baslik, filtreler, filtrele, filtreleriTemizle, listeYolu: route.path }
}
