<script setup lang="ts">
defineProps<{ saatler?: string[] }>()

const gunler = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']
const bugun = useState('bugunun-adi', () => new Intl.DateTimeFormat('tr-TR', { weekday: 'long', timeZone: 'Europe/Istanbul' }).format(new Date()))
</script>

<template>
  <section class="calisma-saatleri">
    <h3>Çalışma Saatleri</h3>
    <dl v-if="saatler">
      <div v-for="(gun, sira) in gunler" :key="gun" :class="{ bugun: gun === bugun }">
        <dt>{{ gun }}</dt>
        <dd>{{ saatler[sira] }}</dd>
      </div>
    </dl>
    <p v-else>Çalışma saatlerini mağazayı arayarak öğrenebilirsiniz.</p>
  </section>
</template>

<style scoped>
.calisma-saatleri { color: #000; font: 300 15px/1.3 Montserrat, Arial, sans-serif; }
h3 { margin: 0; padding-block-end: 25px; border-block-end: 1px solid #ddd; font-size: 16px; font-weight: 700; }
dl { display: grid; gap: 8px; margin: 20px 0 0; }
dl div { display: grid; grid-template-columns: 1fr 1fr; }
dd { margin: 0; }
.bugun { font-weight: 700; }
p { margin: 20px 0 0; }
</style>
