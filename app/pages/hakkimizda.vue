<script setup lang="ts">
import MarkaSayfasi from '~/components/organisms/MarkaSayfasi.vue'
import { useBilgiSayfasi } from '~/composables/useBilgiSayfasi'
import markaSayfalari from '~/data/marka-sayfalari.json'

useBilgiSayfasi('hakkimizda')
</script>

<template>
  <MarkaSayfasi :sayfa="markaSayfalari.hakkimizda" />
</template>
