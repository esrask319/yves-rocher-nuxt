<script setup lang="ts">
import { ref } from 'vue'
import FormMesaji from '~/components/atoms/FormMesaji.vue'

const kod = ref('')
const mesaj = ref('')

/** Projede tanımlı kupon yok, girilen kod yalnızca doğrulama mesajı gösterir. */
function uygula() {
  mesaj.value = kod.value.trim() ? 'Bu kupon kodu geçerli değil.' : 'Kupon kodunu girin.'
}
</script>

<template>
  <form class="kupon-formu" novalidate @submit.prevent="uygula">
    <label for="kupon-kodu">Kupon kodunuz var mı ?</label>
    <div>
      <input id="kupon-kodu" v-model="kod" type="text" placeholder="Kupon Kodunu Giriniz" autocomplete="off" maxlength="30" @input="mesaj = ''">
      <button type="submit">Uygula</button>
    </div>
    <FormMesaji :metin="mesaj" hata />
  </form>
</template>

<style scoped>
.kupon-formu { padding: 14px 0 28px; border-bottom: 1px solid #d0d0d0; }
label { display: block; margin-bottom: 14px; font-size: 17px; font-weight: 600; }
div { display: flex; }
input { flex: 1; min-width: 0; height: 46px; padding: 0 12px; border: 1px solid #aaa; border-right: 0; border-radius: 4px 0 0 4px; font: inherit; }
button { width: 128px; border: 0; border-radius: 0 4px 4px 0; background: #2b2b2b; color: #fff; font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
p { margin: 10px 0 0; }
</style>
