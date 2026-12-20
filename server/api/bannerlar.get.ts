import type { BannerYaniti } from '../../app/types/katalog'
import { katalogYanitiniGetir } from '../utils/katalog'

export default defineEventHandler(event => katalogYanitiniGetir<BannerYaniti>(event, 'bannerlar'))
