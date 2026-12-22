import type { KatalogKarti, KatalogYaniti } from '../../app/types/katalog'
import { katalogYanitiniGetir } from '../utils/katalog'

export default defineEventHandler(event => katalogYanitiniGetir<KatalogYaniti<KatalogKarti>>(event, 'populer-urunler'))
