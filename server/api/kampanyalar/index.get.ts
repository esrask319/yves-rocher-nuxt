import type { KampanyaOzeti, KatalogDizinYaniti } from '../../../app/types/katalog'
import { katalogYanitiniGetir } from '../../utils/katalog'

export default defineEventHandler(event => katalogYanitiniGetir<KatalogDizinYaniti<KampanyaOzeti>>(event, 'kampanyalar'))
