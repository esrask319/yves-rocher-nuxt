<script setup lang="ts">
import { computed } from 'vue'
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'
import magazaVerisi from '~/data/ornek-magazalar.json'
import type { MagazaKaydi } from '~/types/magaza'

const sayfa = useBilgiSayfasi('magazalar')
const route = useRoute()
const magazalar: MagazaKaydi[] = magazaVerisi
const sehirler = [...new Set(magazalar.map(magaza => magaza.sehir))]
  .sort((a, b) => a.localeCompare(b, 'tr'))

const seciliSehir = computed({
  get() {
    const sehir = route.query.sehir
    return typeof sehir === 'string' && sehirler.includes(sehir) ? sehir : ''
  },
  set(sehir: string) {
    void navigateTo({ path: '/magazalar', query: sehir ? { sehir } : {} }, { replace: true })
  },
})

const gorunenMagazalar = computed(() => seciliSehir.value
  ? magazalar.filter(magaza => magaza.sehir === seciliSehir.value)
  : magazalar)
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <p>Mağaza adları, adresler ve çalışma saatleri ders projesi için hazırlanmış örnek verilerdir.</p>
    <label class="magaza-filtresi">
      <span>Şehir</span>
      <select v-model="seciliSehir">
        <option value="">Tüm şehirler</option>
        <option v-for="sehir in sehirler" :key="sehir" :value="sehir">{{ sehir }}</option>
      </select>
    </label>
    <p role="status">{{ gorunenMagazalar.length }} örnek mağaza</p>
    <ul class="magaza-listesi">
      <li v-for="magaza in gorunenMagazalar" :key="magaza.slug">
        <h2><NuxtLink :to="'/magazalar/' + magaza.slug">{{ magaza.ad }}</NuxtLink></h2>
        <p>{{ magaza.ilce }}, {{ magaza.sehir }}</p>
        <p>{{ magaza.calismaSaatleri }}</p>
      </li>
    </ul>
  </BilgiSayfasi>
</template>

<style scoped>
.magaza-filtresi { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-block: 20px; }
select { max-width: 100%; padding: 8px 12px; border: 1px solid #afc7b7; border-radius: 6px; background: #fff; font: inherit; }
.magaza-listesi { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 205px), 1fr)); gap: 12px; padding: 0; list-style: none; }
.magaza-listesi li { padding: 14px; border: 1px solid #d5e0d8; border-radius: 8px; }
.magaza-listesi h2 { margin: 0 0 6px; font-size: 17px; }
.magaza-listesi p { margin: 0 0 4px; }
</style>
