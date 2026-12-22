<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import AlisverisPencereleri from '~/components/organisms/AlisverisPencereleri.vue'
import CiltBakimRehberi from '~/components/organisms/CiltBakimRehberi.vue'
import HediyeAsistani from '~/components/organisms/HediyeAsistani.vue'
import SacDanismani from '~/components/organisms/SacDanismani.vue'
import SiteAltBilgisi from '~/components/organisms/SiteAltBilgisi.vue'
import SiteBasligi from '~/components/organisms/SiteBasligi.vue'
import SiteBildirimi from '~/components/organisms/SiteBildirimi.vue'
import { useSabitBaslik } from '~/composables/useSabitBaslik'
import { sacDanismaniSayfalari } from '~/data/sac-danismani'

const route = useRoute()
const baslik = useTemplateRef<InstanceType<typeof SiteBasligi>>('baslik')
const { kucuk, stil } = useSabitBaslik(() => baslik.value?.satir, () => baslik.value?.menu)
const sepetSayfasi = computed(() => ['/sepet', '/sepet-onay'].includes(route.path))
const sacSayfasi = computed(() => sacDanismaniSayfalari.has(route.path.replace(/\/$/, '')))
</script>

<template>
  <div class="site-kabugu" :class="{ 'baslik-kucuk': kucuk }" :style="stil">
    <SiteBasligi ref="baslik" :kucuk="kucuk" />
    <SiteBildirimi />

    <slot />

    <SiteAltBilgisi v-if="!sepetSayfasi" />
    <AlisverisPencereleri :sepet-sayfasi="sepetSayfasi" />
    <SacDanismani v-if="sacSayfasi" />
    <HediyeAsistani v-else />
    <CiltBakimRehberi />
  </div>
</template>
