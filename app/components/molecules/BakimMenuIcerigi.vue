<script setup lang="ts">
import type { BakimMenusu } from '~/types/menu-paneli'

defineProps<{ menu: BakimMenusu }>()
const emit = defineEmits<{ sec: [] }>()

let baslangic: { x: number, kaydirma: number, id: number } | undefined
let suruklendi = false

function basla(olay: PointerEvent) {
  suruklendi = false
  if (olay.pointerType !== 'mouse' || olay.button !== 0) return

  const serit = olay.currentTarget as HTMLElement
  baslangic = { x: olay.clientX, kaydirma: serit.scrollLeft, id: olay.pointerId }
}

function kaydir(olay: PointerEvent) {
  if (baslangic?.id !== olay.pointerId) return

  const serit = olay.currentTarget as HTMLElement
  const fark = olay.clientX - baslangic.x
  if (!suruklendi && Math.abs(fark) < 6) return
  if (!suruklendi) {
    suruklendi = true
    serit.setPointerCapture(olay.pointerId)
  }
  serit.scrollLeft = baslangic.kaydirma - fark
}

function bitir() {
  baslangic = undefined
}

function tiklamayiKontrolEt(olay: MouseEvent) {
  if (!suruklendi || olay.detail === 0) return
  olay.preventDefault()
  olay.stopPropagation()
  suruklendi = false
}
</script>

<template>
  <ul class="bakim-kart-seridi" :aria-label="menu.etiket"
    @pointerdown="basla" @pointermove="kaydir" @pointerup="bitir" @pointercancel="bitir"
    @lostpointercapture="bitir" @pointerleave="bitir" @click.capture="tiklamayiKontrolEt">
    <li v-for="kart in menu.kartlar" :key="kart.gorsel">
      <NuxtLink :to="kart.yol" class="bakim-kart-seridi-baglanti" @click="emit('sec')" @dragstart.prevent>
        <img :src="menu.gorselDizini ? '/images/menu/' + menu.gorselDizini + '/' + kart.gorsel + '.webp' : kart.gorsel" :alt="menu.gorselDizini ? kart.ad : ''" draggable="false" />
        <span v-if="!menu.gorselDizini" class="bakim-kart-basligi">{{ kart.ad }}</span>
      </NuxtLink>
    </li>
  </ul>

  <div class="bakim-gruplari">
    <template v-for="grup in menu.gruplar" :key="grup.ad">
      <NuxtLink v-if="!grup.baglantilar.length" :to="grup.yol" class="bakim-grubu-dogrudan" @click="emit('sec')">{{ grup.ad }}</NuxtLink>
      <details v-else class="bakim-grubu" name="bakim-menu-grubu">
        <summary><span class="bakim-grubu-baslik-metin">{{ grup.ad }}</span></summary>
        <ul>
          <li v-for="baglanti in grup.baglantilar" :key="baglanti.ad">
            <NuxtLink :to="baglanti.yol" @click="emit('sec')">{{ baglanti.ad }}</NuxtLink>
          </li>
          <li v-if="grup.tumu">
            <NuxtLink :to="grup.tumu" class="bakim-grubu-tumu" @click="emit('sec')">Tümünü gör</NuxtLink>
          </li>
        </ul>
      </details>
    </template>
  </div>
</template>

<style scoped>
.bakim-kart-seridi {
  display: flex;
  gap: 10px;
  margin: 0 0 16px;
  padding: 3px 3px 8px;
  min-width: 0;
  flex: none;
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scrollbar-width: none;
  list-style: none;
  user-select: none;
}
.bakim-kart-seridi li { flex: 0 0 calc((100% - 10px) / 2); min-width: 0; }
.bakim-kart-seridi-baglanti { position: relative; display: block; cursor: grab; }
.bakim-kart-basligi { position: absolute; inset: auto auto 10px 9px; padding: 6px 9px; background: #fff; color: #000; font: 400 14px/1.2 Montserrat, Arial, sans-serif; }
.bakim-kart-seridi-baglanti:active { cursor: grabbing; }
.bakim-kart-seridi-baglanti:focus-visible { outline: 2px solid #014e2e; outline-offset: 1px; }
.bakim-kart-seridi img { display: block; width: 100%; aspect-ratio: 7 / 10; object-fit: contain; border-radius: 6px; }

.bakim-gruplari {
  display: flex;
  min-width: 0;
  flex-direction: column;
}
.bakim-grubu { border: 0; }
.bakim-grubu-dogrudan { display: flex; min-height: 64px; padding: 20px 0; align-items: center; color: #000; font: 600 16px/24px Montserrat, Arial, sans-serif; text-decoration: none; text-transform: uppercase; }
.bakim-grubu-dogrudan:hover { text-decoration: underline; text-underline-offset: 3px; }
.bakim-grubu summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
  padding: 20px 0;
  background: transparent;
  color: #000;
  font: 600 16px/24px Montserrat, Arial, sans-serif;
  text-transform: uppercase;
  list-style: none;
  cursor: pointer;
}
.bakim-grubu-baslik-metin { margin: 0 16px 0 0; }
.bakim-grubu summary::-webkit-details-marker { display: none; }
.bakim-grubu summary::after {
  display: block;
  flex: none;
  width: 8px;
  height: 8px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  content: '';
  transform: rotate(45deg);
}
.bakim-grubu[open] > summary::after { transform: rotate(225deg); }
.bakim-grubu > ul { display: none; margin: 0; padding: 6px 12px; list-style: none; }
.bakim-grubu[open] > ul { display: block; }
.bakim-grubu a { display: block; padding: 12px 8px; color: #000; font: 400 16px/24px Montserrat, Arial, sans-serif; text-decoration: none; }
.bakim-grubu a:hover { background: transparent; }
.bakim-grubu .bakim-grubu-tumu { color: #000; text-decoration: underline; text-transform: uppercase; }
.bakim-grubu .bakim-grubu-tumu:hover { text-decoration: none; }
</style>
