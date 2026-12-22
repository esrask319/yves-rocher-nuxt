<script setup lang="ts">
import SepetAltBilgisi from '~/components/organisms/SepetAltBilgisi.vue'
</script>

<template>
  <div class="odeme-yerlesimi">
    <header>
      <NuxtLink class="magaza-adi" to="/" aria-label="Yves Rocher ana sayfa">
        <span>YVES ROCHER</span>
        <span class="marka-france">FRANCE</span>
      </NuxtLink>
    </header>
    <div class="odeme-icerigi"><slot /></div>
    <SepetAltBilgisi yasal-baglantilar />
  </div>
</template>

<style scoped>
.odeme-yerlesimi { background: #f8f8f8; color: #000; font-family: Montserrat, Arial, sans-serif; font-size: 14px; }
.odeme-yerlesimi:has(.beyaz-zemin) { background: #fff; }
header { position: sticky; z-index: 5; top: 0; display: grid; place-items: center; height: 100px; background: #fff; }
.magaza-adi { font-size: 30px; }
.magaza-adi .marka-france { font-size: 17px; }
.odeme-icerigi { box-sizing: border-box; width: min(1180px, calc(100% - 32px)); min-height: 60vh; margin-inline: auto; padding-block: 24px 40px; }
</style>
