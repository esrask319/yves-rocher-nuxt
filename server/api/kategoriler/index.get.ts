import type { KatalogDizinYaniti } from '../../../app/types/katalog'
import { katalogYanitiniGetir } from '../../utils/katalog'

export default defineEventHandler(event => katalogYanitiniGetir<KatalogDizinYaniti>(event, 'kategoriler'))
