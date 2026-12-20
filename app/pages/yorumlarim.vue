<script setup lang="ts">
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
  <main class="icerik">
    <NuxtLink to="/hesabim">Hesabım</NuxtLink>
    <h1>Yorumlarım</h1>
    <p v-if="!kullanilabilir" role="status">Değerlendirmeler için Firestore bağlantısı gerekli.</p>
    <p v-else-if="yukleniyor" role="status">Değerlendirmeler yükleniyor…</p>
    <p v-else-if="listeHatasi" role="alert">{{ listeHatasi }}</p>
    <p v-else-if="!yorumlar.length">Henüz kaydedilmiş bir değerlendirmen yok. <NuxtLink to="/urunler">Ürünleri incele</NuxtLink>.</p>
    <ul v-else class="yorum-listesi">
      <li v-for="yorum in yorumlar" :key="yorum.urunId">
        <h2><NuxtLink :to="urunDetayYolu(yorum.urunId)">{{ yorum.urunAdi }}</NuxtLink></h2>
        <p>{{ yorum.puan }} / 5<span v-if="yorum.guncellenme"> · {{ tarih.format(yorum.guncellenme) }}</span></p>
        <p class="yorum-metni">{{ yorum.metin }}</p>
        <NuxtLink :to="urunDetayYolu(yorum.urunId) + '#degerlendirmeler'">Yorumu düzenle</NuxtLink>
        <button type="button" :disabled="gonderiliyor" @click="yorumuSil(yorum.urunId)">Sil</button>
      </li>
    </ul>
    <p v-if="islemHatasi" role="alert">{{ islemHatasi }}</p>
  </main>
</template>

<style scoped>
.yorum-listesi { display: grid; gap: 12px; padding: 0; list-style: none; }
.yorum-listesi li { padding: 14px; border: 1px solid #d1ddd3; }
h2 { margin: 0; font-size: 18px; }
.yorum-metni { white-space: pre-wrap; overflow-wrap: anywhere; }
button { margin-left: 16px; padding: 6px; font: inherit; cursor: pointer; }
</style>
