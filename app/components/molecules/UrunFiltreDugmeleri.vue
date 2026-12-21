<script setup lang="ts">
import AdetRozeti from '~/components/atoms/AdetRozeti.vue'

withDefaults(defineProps<{
  acikFiltre?: string
  panelId: string
  fiyatSecili?: boolean
  kategoriSecili?: boolean
  kategoriAdedi?: number
  banner?: boolean
  ekDugmeler?: { id: string, ad: string, secili: boolean }[]
}>(), { acikFiltre: '', kategoriAdedi: 0 })

const emit = defineEmits<{
  sec: [panel: 'tumu' | 'fiyat' | 'kategori', event: MouseEvent]
  'grup-sec': [panel: string]
}>()
</script>

<template>
  <div class="filtre-dugmeleri" :class="{ 'filtre-dugmeleri--banner': banner }" role="group" aria-label="Ürün filtreleri">
    <button
      type="button"
      class="filtre-dugmesi"
      :aria-expanded="acikFiltre === 'tumu'"
      :aria-controls="panelId"
      @click="emit('sec', 'tumu', $event)"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M1.5 3.5h3m3 0h7m-13 4.5h7m3 0h3m-13 4.5h4m3 0h6"
          stroke="currentColor"
          stroke-width="1.2"
          stroke-linecap="round"
        />
        <circle cx="6" cy="3.5" r="1.5" stroke="currentColor" stroke-width="1.2" />
        <circle cx="10" cy="8" r="1.5" stroke="currentColor" stroke-width="1.2" />
        <circle cx="7" cy="12.5" r="1.5" stroke="currentColor" stroke-width="1.2" />
      </svg>
      Filtrele ve Sırala
      <AdetRozeti :adet="kategoriAdedi" class="filtre-adedi" :aria-label="kategoriAdedi + ' kategori seçili'" />
    </button>
    <button
      type="button"
      class="filtre-dugmesi"
      :class="{ 'filtre-dugmesi--secili': fiyatSecili }"
      :aria-expanded="acikFiltre === 'fiyat'"
      :aria-controls="panelId"
      @click="emit('sec', 'fiyat', $event)"
    >
      Fiyat
      <svg class="filtre-oku" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="m3 6 5 5 5-5"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <button
      type="button"
      class="filtre-dugmesi"
      v-if="!ekDugmeler"
      :class="{ 'filtre-dugmesi--secili': kategoriSecili }"
      :aria-expanded="acikFiltre === 'kategori'"
      :aria-controls="panelId"
      @click="emit('sec', 'kategori', $event)"
    >
      Kategori
      <AdetRozeti :adet="kategoriAdedi" class="filtre-adedi" :aria-label="kategoriAdedi + ' kategori seçili'" />
      <svg class="filtre-oku" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="m3 6 5 5 5-5"
          stroke="currentColor"
          stroke-width="1.3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <button v-for="dugme in ekDugmeler" :key="dugme.id" type="button" class="filtre-dugmesi"
      :class="{ 'filtre-dugmesi--secili': dugme.secili }" :aria-expanded="acikFiltre === dugme.id"
      :aria-controls="panelId" @click="emit('grup-sec', dugme.id)">
      {{ dugme.ad }}
      <svg class="filtre-oku" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.filtre-dugmeleri {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filtre-dugmesi {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 34px;
  padding: 6px 16px;
  border: 1px solid var(--urun-filtre-yesil, #014e2e);
  border-radius: 999px;
  background: #fff;
  color: var(--urun-filtre-yesil, #014e2e);
  font: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 18px;
  text-transform: none;
  cursor: pointer;
}

.filtre-dugmesi svg {
  flex: none;
  width: 16px;
  height: 16px;
  color: #000;
}

.filtre-adedi {
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding-inline: 2px;
  border-radius: 999px;
  background: var(--urun-filtre-yesil, #014e2e);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}

.filtre-dugmesi:is(:hover, [aria-expanded='true'], .filtre-dugmesi--secili) {
  box-shadow: inset 0 0 0 1px currentColor;
}

.filtre-dugmesi[aria-expanded='true'] .filtre-oku {
  transform: rotate(180deg);
}

.filtre-dugmeleri--banner .filtre-dugmesi {
  min-height: 38px;
  background: transparent;
}

.filtre-dugmeleri--banner .filtre-dugmesi:first-child {
  background: #fff;
}

.filtre-dugmeleri--banner .filtre-dugmesi:is(:hover, :focus-visible, [aria-expanded='true'], .filtre-dugmesi--secili) {
  background: #dfede0;
  box-shadow: none;
}

.filtre-dugmesi:focus-visible {
  outline: 2px solid var(--urun-filtre-yesil, #014e2e);
  outline-offset: 2px;
}
</style>
