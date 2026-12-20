import type { KatalogGrubuOzeti } from '../../../../app/types/katalog'
import { katalogGrubuGetir } from '../../../utils/katalog'

export default defineEventHandler(event => katalogGrubuGetir<KatalogGrubuOzeti>(event, 'kategoriler'))
