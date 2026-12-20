import { useKimlik } from '~/composables/useKimlik'
import { kimlikDevamYolu } from '~/utils/kimlik-yollari'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const { kimlikStore, oturumuBekle } = useKimlik()
  await oturumuBekle()
  if (kimlikStore.oturumAcik) return navigateTo(kimlikDevamYolu(to.query.devam) ?? '/hesabim', { replace: true })
})
