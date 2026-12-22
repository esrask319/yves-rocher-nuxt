<script setup lang="ts">
import { useArayuzStore } from '~/stores/arayuz'

const arayuz = useArayuzStore()
</script>

<template>
  <p v-if="arayuz.bildirim" class="bolum-mesaji" role="status">
    {{ arayuz.bildirim }}
  </p>
</template>
