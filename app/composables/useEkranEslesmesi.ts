import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useEkranEslesmesi(sorgu: string) {
  const eslesiyor = ref(false)
  let ekran: MediaQueryList | undefined

  function guncelle() {
    eslesiyor.value = ekran?.matches ?? false
  }

  onMounted(() => {
    ekran = window.matchMedia(sorgu)
    ekran.addEventListener('change', guncelle)
    guncelle()
  })
  onBeforeUnmount(() => ekran?.removeEventListener('change', guncelle))
  return eslesiyor
}
