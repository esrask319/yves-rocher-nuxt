import { computed, onBeforeUnmount, onMounted, reactive, ref, toValue, type MaybeRefOrGetter } from 'vue'

type Alan = MaybeRefOrGetter<HTMLElement | null | undefined>

/**
 * Sayfa aşağı kaydırılırken başlığı tek satıra indirir, yukarı kaydırılınca menü satırını geri getirir.
 * Ölçüler CSS değişkeni olarak verilir; yapışkan filtre satırı `--baslik-alti` değerini kullanır.
 */
export function useSabitBaslik(satir: Alan, menu: Alan) {
  const kucuk = ref(false)
  const olculer = reactive({ satir: 64, menu: 54 })
  let sonKonum = 0
  let gozlemci: ResizeObserver | undefined

  function olc() {
    olculer.satir = toValue(satir)?.offsetHeight ?? olculer.satir
    olculer.menu = toValue(menu)?.offsetHeight ?? olculer.menu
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
    for (const alan of [toValue(satir), toValue(menu)]) if (alan) gozlemci.observe(alan)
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
