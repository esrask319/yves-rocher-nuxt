import type { KampanyaOzeti } from '../../../../app/types/katalog'
import { katalogGrubuGetir } from '../../../utils/katalog'

export default defineEventHandler(event => katalogGrubuGetir<KampanyaOzeti>(event, 'kampanyalar'))
