<script setup lang="ts">
const deger = defineModel<string>({ required: true })
</script>

<template>
  <textarea v-model="deger" />
</template>
