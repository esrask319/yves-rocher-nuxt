<script setup lang="ts">
const route = useRoute()

const baglantilar = [
  { yol: '/hesabim', baslik: 'Profilim' },
  { yol: '/siparislerim', baslik: 'Siparişlerim' },
  { yol: '/adreslerim', baslik: 'Adreslerim' },
  { yol: '/favorilerim', baslik: 'Favorilerim' },
  { yol: '/yorumlarim', baslik: 'Yorumlarım' },
]

function secili(yol: string) {
  return route.path === yol || route.path.startsWith(yol + '/')
}
</script>

<template>
  <NuxtLayout name="default">
    <div class="hesap-yerlesimi">
      <nav class="hesap-menu" aria-label="Hesap işlemleri">
        <ul>
          <li v-for="baglanti in baglantilar" :key="baglanti.yol">
            <NuxtLink :to="baglanti.yol" :aria-current="secili(baglanti.yol) ? 'page' : undefined">
              {{ baglanti.baslik }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="hesap-icerigi"><slot /></div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.hesap-yerlesimi {
  display: grid;
  grid-template-columns: minmax(155px, 220px) minmax(0, 1fr);
  align-items: start;
  gap: clamp(16px, 4vw, 48px);
  width: min(1180px, calc(100% - 32px));
  margin: 28px auto;
}
.hesap-menu { padding: 10px; border: 1px solid #d0dcd2; background: #fff; }
.hesap-menu ul { display: flex; flex-direction: column; gap: 5px; margin: 0; padding: 0; list-style: none; }
.hesap-menu a { display: block; padding: 9px 12px; color: #244d37; text-decoration: none; overflow-wrap: anywhere; }
.hesap-menu a:hover { text-decoration: underline; }
.hesap-menu a[aria-current='page'] { background: #e6efe7; font-weight: 700; }
.hesap-icerigi { min-width: 0; }
.hesap-icerigi :deep(main.icerik) { width: 100%; max-width: none; margin: 0; padding: 0; }
@media (max-width: 760px) {
  .hesap-yerlesimi { grid-template-columns: minmax(0, 1fr); }
  .hesap-menu ul { flex-direction: row; flex-wrap: wrap; }
}
</style>
