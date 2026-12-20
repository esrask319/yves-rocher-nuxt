import { useKimlik } from '~/composables/useKimlik'
import { kimlikDevamYolu } from '~/utils/kimlik-yollari'

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const { kimlikStore, oturumuBekle } = useKimlik()
  await oturumuBekle()
  if (kimlikStore.oturumAcik) return
  const hedef = to.path.slice(1)
  return navigateTo({
    path: '/giris',
    query: kimlikDevamYolu(hedef) ? { devam: hedef } : {},
  }, { replace: true })
})
