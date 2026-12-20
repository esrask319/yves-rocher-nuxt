<script setup lang="ts">
const deger = defineModel<string>({ required: true })
</script>

<template>
  <input v-model="deger">
</template>
