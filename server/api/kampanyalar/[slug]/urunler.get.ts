import type { KatalogKarti, KatalogYaniti } from '../../../../app/types/katalog'
import { katalogGrubuGetir } from '../../../utils/katalog'

export default defineEventHandler(event => katalogGrubuGetir<KatalogYaniti<KatalogKarti>>(event, 'kampanyalar', true))
