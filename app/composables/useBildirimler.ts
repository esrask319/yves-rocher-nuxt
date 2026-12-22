import { computed } from 'vue'
import { bildirimler } from '~/data/bildirimler'

/** Okunan bildirimler sayfa yenilenene kadar hatırlanır. */
export function useBildirimler() {
  const okunanlar = useState<string[]>('okunan-bildirimler', () => [])
  const okunmamislar = computed(() => bildirimler.filter(bildirim => !okunanlar.value.includes(bildirim.id)))

  function oku(id: string) {
    if (!okunanlar.value.includes(id)) okunanlar.value = [...okunanlar.value, id]
  }

  return { okunmamislar, oku }
}
