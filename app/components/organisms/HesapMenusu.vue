<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import Simge from '~/components/atoms/Simge.vue'
import { kimlikHataMesaji, useKimlik } from '~/composables/useKimlik'

const route = useRoute()
const { kimlikStore, cikisYap } = useKimlik()
const menuId = useId()
/** Hesabım sayfası menü kapalı açılır, diğer hesap sayfalarında menü görünür. */
const acik = ref(route.path !== '/hesabim')
const ad = computed(() => kimlikStore.kullanici?.ad?.split(' ')[0])
const cikisHatasi = ref('')
const cikisYapiliyor = ref(false)

const baglantilar = [
  { yol: '/hesabim', baslik: 'Hesap Bilgilerim', aciklama: 'Hesabınıza ait bütün detayları bu alandan keşfedebilirsiniz.', simge: 'pano' },
  { yol: '/kisisel-bilgilerim', baslik: 'Kişisel Bilgilerim', aciklama: 'Tüm kişisel bilgilerinize ve şifrenize ulaşabilir ve düzenleme yapabilirsiniz', simge: 'kisi' },
  { yol: '/siparislerim', baslik: 'Siparişlerim', aciklama: 'Siparişlerinizi ve teslimat bilgilerini görebilirsiniz', simge: 'kamyon' },
  { yol: '/adreslerim', baslik: 'Adreslerim', aciklama: 'Teslimat ve fatura adreslerinizi görebilir ve düzenleme yapabilirsiniz', simge: 'zarf' },
  { yol: '/yorumlarim', baslik: 'Yorumlarım', aciklama: 'Ürünlere yazdığınız yorumları görebilir ve silebilirsiniz', simge: 'yildiz' },
  { yol: '/sss', baslik: 'Sıkça Sorulan Sorular', aciklama: 'FAQ', simge: 'soru' },
] as const

function secili(yol: string) {
  return route.path === yol || route.path.startsWith(yol + '/')
}

watch(() => kimlikStore.oturumAcik, (oturum) => {
  if (!oturum && kimlikStore.durum === 'hazir' && route.path !== '/favorilerim') void navigateTo('/giris', { replace: true })
})

async function oturumuKapat() {
  if (cikisYapiliyor.value) return
  cikisHatasi.value = ''
  cikisYapiliyor.value = true
  try {
    await cikisYap()
  } catch (error) {
    cikisHatasi.value = kimlikHataMesaji(error)
  } finally {
    cikisYapiliyor.value = false
  }
}
</script>

<template>
  <nav class="hesap-menusu" aria-label="Hesap işlemleri">
    <p class="karsilama">Merhaba{{ ad ? ' ' : '' }}<strong>{{ ad }}!</strong></p>
    <button type="button" class="menu-anahtari" :aria-expanded="acik" :aria-controls="menuId" @click="acik = !acik">
      HESAP BİLGİLERİM <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 7 7 7 7-7" /></svg>
    </button>
    <div v-show="acik" :id="menuId">
      <ul>
        <li v-for="baglanti in baglantilar" :key="baglanti.yol">
          <NuxtLink :to="baglanti.yol" :aria-current="secili(baglanti.yol) ? 'page' : undefined">
            <Simge :ad="baglanti.simge" />
            <span><strong>{{ baglanti.baslik }}</strong>{{ baglanti.aciklama }}</span>
          </NuxtLink>
        </li>
      </ul>
      <button v-if="kimlikStore.oturumAcik" type="button" class="cikis" :disabled="cikisYapiliyor" @click="oturumuKapat">ÇIKIŞ YAP</button>
      <NuxtLink v-else class="cikis" to="/giris">GİRİŞ YAP</NuxtLink>
      <p v-if="cikisHatasi" role="alert">{{ cikisHatasi }}</p>
    </div>
  </nav>
</template>

<style scoped>
.hesap-menusu { border-radius: 9px; background: #fff; box-shadow: 0 2px 10px rgb(0 0 0 / 18%); text-align: center; }
p { margin: 0; }
.karsilama { padding: 18px 12px 30px; font-size: 25px; font-weight: 600; overflow-wrap: anywhere; }
button { border: 0; background: none; color: #000; font: inherit; cursor: pointer; }
.menu-anahtari { display: inline-flex; align-items: center; gap: 18px; padding: 8px; margin-bottom: 14px; font-size: 13px; }
.menu-anahtari:hover { text-decoration: underline; }
.menu-anahtari svg { width: 16px; height: 16px; fill: none; stroke: currentcolor; stroke-width: 1.8; }
.menu-anahtari[aria-expanded='true'] svg { transform: rotate(180deg); }
ul { margin: 0; padding: 0; list-style: none; text-align: left; }
li a { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 18px; min-height: 88px; box-sizing: border-box; padding: 10px 18px 10px 31px; border-bottom: 1px solid #ddd; color: #000; font-size: 13px; font-weight: 300; line-height: 1.2; text-decoration: none; }
li a:hover, li a[aria-current] { background: #f3faf4; }
li svg { width: 26px; height: 26px; color: #014e2e; }
li strong { display: block; margin-bottom: 4px; font-size: 16px; font-weight: 700; }
.cikis { display: inline-block; padding: 26px 12px 32px; color: #000; font-size: 14px; text-decoration: underline; text-underline-offset: 3px; }
</style>
