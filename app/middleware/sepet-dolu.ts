import { useKimlik } from '~/composables/useKimlik'
import { useSepetStore } from '~/stores/sepet'

export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const { oturumuBekle } = useKimlik()
  const sepet = useSepetStore()
  await oturumuBekle()
  await sepet.kaydiBekle()
  if (sepet.durum === 'hata' || !sepet.sepetAdetToplami) {
    return navigateTo('/sepet', { replace: true })
  }
})
