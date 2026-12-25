<script setup lang="ts">
// Giriş, kayıt ve şifre sayfalarının sade yerleşimi.
</script>

<template>
  <div class="kimlik-yerlesimi">
    <div class="kimlik-karti">
      <header>
        <NuxtLink class="magaza-adi" to="/" aria-label="Yves Rocher ana sayfa">
          <span>YVES ROCHER</span>
          <span class="marka-france">FRANCE</span>
        </NuxtLink>
      </header>
      <main><slot /></main>
    </div>
  </div>
</template>

<style scoped>
.kimlik-yerlesimi { box-sizing: border-box; min-height: 100vh; padding: 75px 16px; background: #014e2e; color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.kimlik-karti { box-sizing: border-box; width: min(823px, 100%); margin: 0 auto; padding: 36px clamp(20px, 11%, 90px) 56px; background: #fff; }
.kimlik-karti .magaza-adi { width: fit-content; margin: 0 auto 72px; font-size: clamp(28px, 5vw, 38px); }
.kimlik-karti .marka-france { font-size: .58em; }
.kimlik-karti :deep(h1), .kimlik-karti :deep(h2) { display: flex; align-items: center; gap: 15px; margin: 0 0 26px; font-size: 20px; font-weight: 700; text-align: center; }
.kimlik-karti :deep(h1::before), .kimlik-karti :deep(h1::after), .kimlik-karti :deep(h2::before), .kimlik-karti :deep(h2::after) { flex: 1; height: 1px; background: #000; content: ''; }
.kimlik-karti :deep(section + section) { margin-top: 48px; }
.kimlik-karti :deep(section > p) { margin: 12px 0; font-size: 15px; line-height: 1.35; }
.kimlik-karti :deep([role='alert']) { color: #a52a2a; }
.kimlik-karti :deep(.kimlik-baglantilari) { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 18px; }
.kimlik-karti :deep(.kimlik-baglantilari a) { color: #014e2e; }
.kimlik-karti :deep(.kimlik-dugmesi) { display: grid; place-items: center; width: min(100%, 321px); min-height: 50px; margin: 22px auto 0; border-radius: 4px; background: #014e2e; color: #fff; font-size: 16px; font-weight: 700; text-decoration: none; }
/* Dar ekranda orijinaldeki gibi yeşil çerçeve kalkar, kutu ekranı doldurur. */
@media (max-width: 900px) {
  .kimlik-yerlesimi { padding: 0; background: #fff; }
  .kimlik-karti { width: 100%; padding: 24px 24px 48px; }
  .kimlik-karti .magaza-adi { margin-bottom: 40px; font-size: 22px; }
  .kimlik-karti :deep(:is(.kimlik-dugmesi, form button[type='submit'])) { width: 100%; }
}
</style>
