<script setup lang="ts">
import BilgiSayfasi from '~/components/organisms/BilgiSayfasi.vue'

definePageMeta({ key: route => route.path })

const sayfalar = [
  {
    slug: 'dermo-botanik',
    yol: '/markamiz/dermo-botanik',
    baslik: 'Bitkisel Bakım Rehberi',
    aciklama: 'Bakım ürünlerini kullanım amacına ve içerik açıklamasına göre karşılaştır.',
    metin: 'Ürün seçerken önce kullanım adımını belirle. Temizleyici, nemlendirici ve serumları katalogdaki açıklamalar ve ürün boyutları üzerinden inceleyebilirsin.',
    baglanti: { yol: '/kategori/cilt-bakimi', ad: 'Cilt bakımı kategorisini aç' },
  },
  {
    slug: 'dogayi-koruma',
    yol: '/markamiz/dogayi-koruma',
    baslik: 'Ambalaj ve Yeniden Kullanım',
    aciklama: 'Ambalajların kullanım ömrünü uzatmak için örnek seçimleri keşfet.',
    metin: 'Bir ürünü bitirdikten sonra ambalajının malzeme işaretlerini kontrol et. Yeniden doldurulabilen kaplarda, aynı kaba uygun yedek seçeneğini inceleyebilirsin.',
    baglanti: { yol: '/yesil-etki', ad: 'Yeşil Etki Rehberi’ni aç' },
  },
  {
    slug: 'kariyer',
    yol: '/markamiz/kariyer',
    baslik: 'Mağaza Ekibi',
    aciklama: 'Örnek bir kozmetik mağazasındaki çalışma alanlarını tanı.',
    metin: 'Mağaza ekibi ürünleri düzenler, müşterilere katalogda yol gösterir ve örnek teslimat işlemlerini takip eder. Bu sayfa ders projesindeki mağaza görevlerini tanıtır.',
    baglanti: { yol: '/magazalar', ad: 'Örnek mağazaları incele' },
  },
]

const slug = useRoute().params.slug
const sayfa = sayfalar.find(kayit => kayit.slug === slug)
if (!sayfa) throw createError({ statusCode: 404, statusMessage: 'Marka sayfasi bulunamadi' })

useSeoMeta({
  title: sayfa.baslik,
  description: sayfa.aciklama,
  ogTitle: sayfa.baslik,
  ogDescription: sayfa.aciklama,
})
</script>

<template>
  <BilgiSayfasi :sayfa="sayfa">
    <p>{{ sayfa.metin }}</p>
    <p><NuxtLink :to="sayfa.baglanti.yol">{{ sayfa.baglanti.ad }}</NuxtLink></p>
  </BilgiSayfasi>
</template>
