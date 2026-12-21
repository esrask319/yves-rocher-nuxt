<script setup lang="ts">
const emit = defineEmits<{ sec: [] }>()

const koleksiyon = '/yilbasi-ozel-koleksiyonu'
const gorselDizini = '/images/menu/yilbasi'
const kartlar = [
  { ad: 'Yılbaşı Özel Koleksiyonu', yol: koleksiyon, gorsel: 'yilbasi-ozel-koleksiyonu' },
  { ad: 'Advent Calendar', yol: '/AdventCalendar', gorsel: 'advent-calendar' },
  { ad: 'Yaban Mersini Ormanı', yol: { path: koleksiyon, query: { seri: 'yaban-mersini-ormani' } }, gorsel: 'yaban-mersini-ormani' },
  { ad: 'Ballı Armut', yol: { path: koleksiyon, query: { seri: 'balli-armut' } }, gorsel: 'balli-armut' },
  { ad: 'Shea & Kestane', yol: { path: koleksiyon, query: { seri: 'shea-kestane' } }, gorsel: 'shea-kestane' },
  { ad: 'Hediye Setleri', yol: { path: koleksiyon, query: { seri: 'hediye-setleri' } }, gorsel: 'hediye-setleri' },
]
</script>

<template>
  <ul class="yilbasi-menu-kartlari">
    <li v-for="kart in kartlar" :key="kart.gorsel">
      <NuxtLink :to="kart.yol" class="yilbasi-menu-karti" @click="emit('sec')">
        <img :src="`${gorselDizini}/${kart.gorsel}.webp`" alt="" width="120" height="85" decoding="async" />
        <span class="yilbasi-menu-karti-baslik">{{ kart.ad }}</span>
        <span class="yilbasi-menu-karti-oku" aria-hidden="true">›</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.yilbasi-menu-kartlari {
  display: grid;
  gap: 16px;
  margin: 0;
  padding: 0 0 16px;
  list-style: none;
}

.yilbasi-menu-karti {
  display: grid;
  grid-template-columns: 129px minmax(0, 1fr) 24px;
  align-items: center;
  gap: 16px;
  min-width: 0;
  padding: 0 12px 0 0;
  border: none;
  border-radius: 0;
  background-color: #dfede0;
  color: #000;
  text-decoration: none;
}

.yilbasi-menu-karti img {
  display: block;
  width: 129px;
  height: 91px;
  object-fit: cover;
  border-radius: 4px;
}

.yilbasi-menu-karti-baslik {
  min-width: 0;
  overflow: hidden;
  color: #000;
  font: 700 14px/1.25 Montserrat, Arial, sans-serif;
  text-transform: uppercase;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.yilbasi-menu-karti-oku { color: #014e2e; font-size: 24px; font-weight: 300; line-height: 1; }
.yilbasi-menu-karti:hover { background-color: #d0e1d6; }
.yilbasi-menu-karti:focus-visible { outline: 2px solid #30634e; outline-offset: 2px; }

@media (max-width: 520px) {
  .yilbasi-menu-karti { grid-template-columns: minmax(0, 34vw) minmax(0, 1fr) 20px; gap: 12px; }
  .yilbasi-menu-karti img { width: 100%; height: 91px; }
}
</style>
