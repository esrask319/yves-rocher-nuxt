<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import AlisverisPencereleri from '~/components/organisms/AlisverisPencereleri.vue'
import CiltAsistani from '~/components/organisms/CiltAsistani.vue'
import SiteAltBilgisi from '~/components/organisms/SiteAltBilgisi.vue'
import SiteBasligi from '~/components/organisms/SiteBasligi.vue'
import SiteBildirimi from '~/components/organisms/SiteBildirimi.vue'
import UrunDanismani from '~/components/organisms/UrunDanismani.vue'
import { useSabitBaslik } from '~/composables/useSabitBaslik'

const route = useRoute()
const baslik = useTemplateRef<InstanceType<typeof SiteBasligi>>('baslik')
const { kucuk, stil } = useSabitBaslik(() => baslik.value?.satir, () => baslik.value?.menu)
const sepetSayfasi = computed(() => ['/sepet', '/sepet-onay'].includes(route.path))
const magazaAramaSayfasi = computed(() => route.path.replace(/\/$/, '') === '/magazalar')
</script>

<template>
  <div class="site-kabugu" :class="{ 'baslik-kucuk': kucuk }" :style="stil">
    <SiteBasligi ref="baslik" :kucuk="kucuk" />
    <SiteBildirimi />

    <slot />

    <SiteAltBilgisi v-if="!sepetSayfasi" />
    <AlisverisPencereleri :sepet-sayfasi="sepetSayfasi" />
    <UrunDanismani v-if="!magazaAramaSayfasi" />
    <CiltAsistani :yalniz-whatsapp="magazaAramaSayfasi" />
  </div>
</template>
