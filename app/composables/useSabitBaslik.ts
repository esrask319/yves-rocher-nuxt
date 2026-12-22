import { computed, onBeforeUnmount, onMounted, reactive, ref, type Ref } from 'vue'

/**
 * Sayfa aşağı kaydırılırken başlığı tek satıra indirir, yukarı kaydırılınca menü satırını geri getirir.
 * Ölçüler CSS değişkeni olarak verilir; yapışkan filtre satırı `--baslik-alti` değerini kullanır.
 */
export function useSabitBaslik(satir: Ref<HTMLElement | null>, menu: Ref<HTMLElement | null>) {
  const kucuk = ref(false)
  const olculer = reactive({ satir: 64, menu: 54 })
  let sonKonum = 0
  let gozlemci: ResizeObserver | undefined

  function olc() {
    olculer.satir = satir.value?.offsetHeight ?? olculer.satir
    olculer.menu = menu.value?.offsetHeight ?? olculer.menu
  }

  function kaydirildi() {
    const konum = window.scrollY
    if (konum < 160) kucuk.value = false
    else if (Math.abs(konum - sonKonum) < 4) return
    else kucuk.value = konum > sonKonum
    sonKonum = konum
  }

  onMounted(() => {
    sonKonum = window.scrollY
    olc()
    window.addEventListener('scroll', kaydirildi, { passive: true })
    if (typeof ResizeObserver !== 'function') return
    gozlemci = new ResizeObserver(olc)
    for (const alan of [satir.value, menu.value]) if (alan) gozlemci.observe(alan)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', kaydirildi)
    gozlemci?.disconnect()
  })

  const stil = computed(() => ({
    '--baslik-satiri': olculer.satir + 'px',
    '--baslik-menusu': olculer.menu + 'px',
  }))
  return { kucuk, stil }
}
