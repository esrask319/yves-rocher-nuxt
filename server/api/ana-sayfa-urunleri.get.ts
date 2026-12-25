import type { AnaSayfaUrunleri } from '../../app/types/katalog'
import { katalogYanitiniGetir } from '../utils/katalog'

export default defineEventHandler(event => katalogYanitiniGetir<AnaSayfaUrunleri>(event, 'ana-sayfa-urunleri'))
