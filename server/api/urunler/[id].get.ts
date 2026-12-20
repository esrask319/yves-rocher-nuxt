import { createError, getRouterParam } from 'h3'
import type { UrunDetayYaniti } from '../../../app/types/katalog'
import { katalogYanitiniGetir } from '../../utils/katalog'

export default defineEventHandler((event) => {
  const id = getRouterParam(event, 'id')
  if (!id || !/^[a-zA-Z0-9_-]{1,64}$/.test(id)) {
    throw createError({ statusCode: 404, statusMessage: 'Product not found' })
  }
  return katalogYanitiniGetir<UrunDetayYaniti>(event, 'urunler/' + id)
})
