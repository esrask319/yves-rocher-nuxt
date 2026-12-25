<script setup lang="ts">
import Yukleniyor from '~/components/atoms/Yukleniyor.vue'
import YildizPuani from '~/components/atoms/YildizPuani.vue'
import { useDegerlendirmeler } from '~/composables/useDegerlendirmeler'
import { urunDetayYolu } from '~/utils/katalog-yollari'

definePageMeta({ layout: 'hesap', middleware: 'auth' })
useSeoMeta({ title: 'Yorumlarım', robots: 'noindex' })

const { yorumlar, yukleniyor, gonderiliyor, listeHatasi, islemHatasi, kullanilabilir, sil } = useDegerlendirmeler()
const tarih = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium' })

function yorumuSil(urunId: string) {
  if (window.confirm('Bu değerlendirme silinsin mi?')) return sil(urunId)
}
</script>

<template>
  <main>
    <h1><NuxtLink to="/hesabim" aria-label="Hesabıma dön" />Yorumlarım</h1>
    <p v-if="!kullanilabilir" role="status">Değerlendirmeler için Firestore bağlantısı gerekli.</p>
    <Yukleniyor v-else-if="yukleniyor" mesaj="Değerlendirmeler yükleniyor…" />
    <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
    <p v-else-if="!yorumlar.length">Henüz kaydedilmiş bir değerlendirmen yok. <NuxtLink to="/urunler">Ürünleri incele</NuxtLink>.</p>
    <ul v-else class="hesap-kartlari">
      <li v-for="yorum in yorumlar" :key="yorum.urunId" class="hesap-karti">
        <h2><NuxtLink :to="urunDetayYolu(yorum.urunId)">{{ yorum.urunAdi }}</NuxtLink></h2>
        <p><YildizPuani :puan="yorum.puan" /><span v-if="yorum.guncellenme"> · {{ tarih.format(yorum.guncellenme) }}</span></p>
        <p class="yorum-metni">{{ yorum.metin }}</p>
        <NuxtLink class="hesap-islemi" :to="urunDetayYolu(yorum.urunId) + '#degerlendirmeler'">Yorumu düzenle</NuxtLink>
        <button type="button" class="hesap-islemi" :disabled="gonderiliyor" @click="yorumuSil(yorum.urunId)">Sil</button>
      </li>
    </ul>
    <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
  </main>
</template>

<style scoped>
h2 a { color: inherit; }
.yorum-metni { white-space: pre-wrap; }
</style>
