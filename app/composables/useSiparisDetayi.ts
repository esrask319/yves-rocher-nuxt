import { computed } from 'vue'
import { useSiparisler } from '~/composables/useSiparisler'
import { useKimlikStore } from '~/stores/kimlik'

export function useSiparisDetayi() {
  const route = useRoute()
  const kimlikStore = useKimlikStore()
  const { kullanilabilir, getir } = useSiparisler()
  const id = computed(() => typeof route.params.id === 'string' ? route.params.id : '')
  const anahtar = computed(() => 'siparis-' + (kimlikStore.kullanici?.uid ?? '') + '-' + id.value)

  const { data, status, refresh } = useAsyncData(anahtar, async () => ({
    siparis: kimlikStore.kullanici ? await getir(id.value) : null,
  }), { server: false, lazy: true })

  const siparis = computed(() => kullanilabilir && kimlikStore.oturumAcik ? (data.value?.siparis ?? null) : null)
  return { kullanilabilir, siparis, status, refresh }
}
