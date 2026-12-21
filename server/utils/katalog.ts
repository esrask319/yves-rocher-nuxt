import { createError, getQuery, getRouterParam, type H3Event } from 'h3'
import type { KatalogYaniti } from '../../app/types/katalog'

export async function katalogYanitiniGetir<T>(event: H3Event, yol: string, bulunamadi = 'Product not found') {
  const { katalogApiUrl } = useRuntimeConfig(event)
  const apiAdresi = process.env.NUXT_KATALOG_API_URL || katalogApiUrl
  try {
    return await $fetch<T>('/api/' + yol, {
      baseURL: apiAdresi,
      query: getQuery(event),
      timeout: 3500,
      retry: 0,
    })
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'status' in error) {
      if (error.status === 400) {
        throw createError({ statusCode: 400, statusMessage: 'Invalid catalog query' })
      }
      if (error.status === 404) {
        throw createError({ statusCode: 404, statusMessage: bulunamadi })
      }
    }
    throw createError({ statusCode: 503, statusMessage: 'Catalog service unavailable' })
  }
}

const grupHatalari = {
  kategoriler: 'Category not found',
  markalar: 'Brand not found',
  kampanyalar: 'Campaign not found',
}

export function katalogGrubuGetir<T>(event: H3Event, yol: keyof typeof grupHatalari, urunler = false) {
  const slug = getRouterParam(event, 'slug')
  const bulunamadi = grupHatalari[yol]
  if (!slug || slug.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw createError({ statusCode: 404, statusMessage: bulunamadi })
  }
  return katalogYanitiniGetir<T>(event, yol + '/' + slug + (urunler ? '/urunler' : ''), bulunamadi)
}

export async function katalogGetir(event: H3Event, yol: 'yilbasi-ozel-koleksiyonu' | 'hediye-setleri') {
  const yanit = await katalogYanitiniGetir<KatalogYaniti>(event, yol)
  return yanit.urunler
}
