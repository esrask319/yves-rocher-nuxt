import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { OturumDurumu, OturumKullanicisi } from '~/types/kimlik'

export const useKimlikStore = defineStore('kimlik', () => {
  const kullanici = ref<OturumKullanicisi | null>(null)
  const durum = ref<OturumDurumu>('bekleniyor')
  const oturumAcik = computed(() => kullanici.value !== null)

  function oturumuAyarla(oturum: OturumKullanicisi | null) {
    kullanici.value = oturum
    durum.value = 'hazir'
  }

  function baglantiYok() {
    kullanici.value = null
    durum.value = 'baglanti-yok'
  }

  return { kullanici, durum, oturumAcik, oturumuAyarla, baglantiYok }
})
