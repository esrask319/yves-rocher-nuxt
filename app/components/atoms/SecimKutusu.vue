<script setup lang="ts" generic="T extends string | number">
const deger = defineModel<T>({ required: true })
</script>

<template>
  <select v-model="deger"><slot /></select>
</template>
