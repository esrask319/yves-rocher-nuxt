<script setup lang="ts">
import { onMounted, ref } from 'vue'

const konular = ['Sipariş ve teslimat', 'Hesap ve giriş', 'İade ve değişim', 'Teknik geri bildirim']
const hazir = ref(false)
const konu = ref('')
const mesaj = ref('')
const onizleme = ref<{ konu: string, mesaj: string }>()
const hata = ref('')

onMounted(() => { hazir.value = true })

function onizle() {
  const metin = mesaj.value.trim()
  if (metin.length < 10) {
    hata.value = 'Örnek mesaj en az 10 karakter olmalı.'
    onizleme.value = undefined
    return
  }
  hata.value = ''
  onizleme.value = { konu: konu.value, mesaj: metin }
}
</script>

<template>
  <form class="iletisim-formu" aria-label="Deneme mesajı önizlemesi" @submit.prevent="onizle">
    <label>
      Konu
      <select v-model="konu" name="konu" required>
        <option value="" disabled>Konu seç</option>
        <option v-for="secenek in konular" :key="secenek">{{ secenek }}</option>
      </select>
    </label>
    <label>
      Örnek mesaj
      <textarea v-model="mesaj" name="mesaj" rows="4" minlength="10" maxlength="600" required />
    </label>
    <button type="submit" :disabled="!hazir">Mesajı önizle</button>
  </form>

  <p v-if="hata" role="alert">{{ hata }}</p>
  <div v-if="onizleme" class="mesaj-onizlemesi" role="status">
    <strong>{{ onizleme.konu }}</strong>
    <p>{{ onizleme.mesaj }}</p>
  </div>
</template>

<style scoped>
.iletisim-formu, label { display: grid; gap: 6px; }
.iletisim-formu { max-width: 560px; gap: 18px; }
label { color: #014e2e; font-size: 13px; }
select, textarea { box-sizing: border-box; width: 100%; padding: 12px; border: 1px solid #a9a9a9; border-radius: 4px; background: #fff; color: #000; font: inherit; font-size: 14px; }
select:focus-visible, textarea:focus-visible { border-color: #014e2e; outline: 1px solid #014e2e; }
textarea { min-height: 120px; resize: vertical; }
button { width: min(100%, 320px); min-height: 50px; border: 0; border-radius: 4px; background: #014e2e; color: #fff; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
button:disabled { opacity: .5; cursor: default; }
[role='alert'] { color: #b5124b; }
.mesaj-onizlemesi { max-width: 560px; margin-top: 20px; padding: 16px; border-radius: 4px; background: #f3faf4; overflow-wrap: anywhere; }
.mesaj-onizlemesi p { margin: 6px 0 0; white-space: pre-wrap; }
</style>
