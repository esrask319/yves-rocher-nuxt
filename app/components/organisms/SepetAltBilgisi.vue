<script setup lang="ts">
import KesifVeAvantajlar from '~/components/organisms/KesifVeAvantajlar.vue'

defineProps<{ yasalBaglantilar?: boolean }>()

const odemeLogolari = [
  { dosya: 'iyzico', ad: 'iyzico' }, { dosya: 'mastercard', ad: 'Mastercard' }, { dosya: 'maestro', ad: 'Maestro' },
  { dosya: 'visa', ad: 'Visa' }, { dosya: 'visa-electron', ad: 'Visa Electron' },
  { dosya: 'american-express', ad: 'American Express' }, { dosya: 'troy', ad: 'TROY' },
]
</script>

<template>
  <div>
    <KesifVeAvantajlar class="sepet-avantajlari" :baglantilar="[]" :kesif-goster="false" />
    <footer>
      <div class="sepet-alt-bilgi">
        <div>
          <h2>Müşteri İletişim Merkezi</h2>
          <p class="telefon">0850 755 19 59</p>
          <p>(Her gün 09.00-19.00 saatleri arasında bize ulaşabilirsiniz)</p>
        </div>
        <div class="satir">
          <h2>Ödeme Yöntemleri</h2>
          <span class="odeme-logolari">
            <span v-for="logo in odemeLogolari" :key="logo.dosya"><img :src="'/images/footer/' + logo.dosya + '.png'" :alt="logo.ad"></span>
          </span>
        </div>
        <div class="satir">
          <h2>Uygulamamıza Buradan Ulaşabilirsiniz</h2>
          <span class="uygulama-logolari">
            <a href="https://apps.apple.com/tr/app/yves-rocher-beaut%C3%A9-makeup/id485296924"><img src="/images/footer/app-store.png" alt="App Store’da uygulamayı aç"></a>
            <a href="https://play.google.com/store/apps/details?id=com.yvesrocher"><img src="/images/footer/google-play.png" alt="Google Play’de uygulamayı aç"></a>
          </span>
        </div>
        <nav v-if="yasalBaglantilar" aria-label="Yasal bağlantılar">
          <NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink>
          <NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink>
          <NuxtLink to="/firma-bilgileri">Firma Bilgileri</NuxtLink>
        </nav>
      </div>
      <p class="marka-metni">BİTKİSEL KOZMETİK LABORATUVARLARI ®</p>
    </footer>
  </div>
</template>

<style scoped>
.sepet-avantajlari :deep(.avantaj-alani) { background: #f3faf4; }
.sepet-avantajlari :deep(.avantajlar) { box-sizing: border-box; max-width: 1240px; margin-inline: auto; padding-block: 20px; font-size: 14px; font-weight: 600; }
.sepet-avantajlari :deep(.avantajlar li) { width: min(100%, 130px); }
.sepet-avantajlari :deep(.avantajlar img) { width: 46px; height: 46px; }
footer { background: #f3f3f3; }
.sepet-alt-bilgi { width: min(1208px, calc(100% - 32px)); margin-inline: auto; padding: 22px 0 56px; }
.sepet-alt-bilgi h2 { margin: 0; font-size: 13px; }
.sepet-alt-bilgi p { margin: 4px 0 0; font-size: 11px; }
.sepet-alt-bilgi .telefon { font-size: 24px; }
.satir { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px; padding-top: 14px; border-top: 1px solid #ccc; }
.odeme-logolari, .uygulama-logolari { display: flex; flex-wrap: wrap; gap: 8px; }
.odeme-logolari span { box-sizing: border-box; display: grid; width: 38px; height: 34px; overflow: hidden; place-items: center; border: 1px solid #000; border-radius: 4px; background: #fff; }
.odeme-logolari img { width: 36px; height: 36px; object-fit: contain; transform: scale(1.5); }
.uygulama-logolari { gap: 16px; }
.uygulama-logolari img { display: block; width: 125px; height: 37px; object-fit: contain; }
.marka-metni { margin: 0; padding: 20px; background: #fff; font-size: 11px; letter-spacing: 3px; text-align: center; }
.sepet-alt-bilgi nav { display: flex; flex-wrap: wrap; gap: 8px 22px; margin: 34px 22px -24px; }
.sepet-alt-bilgi nav a { color: #333; font-size: 11px; text-decoration: none; }
.sepet-alt-bilgi nav a:hover { text-decoration: underline; }
@media (max-width: 900px) {
  .sepet-avantajlari :deep(.avantajlar) { grid-template-columns: repeat(3, minmax(0, 1fr)); font-size: 11.5px; }
}
</style>
