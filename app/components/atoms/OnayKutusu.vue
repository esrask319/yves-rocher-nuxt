<script setup lang="ts">
const secili = defineModel<boolean>({ required: true })
</script>

<template>
  <input v-model="secili" type="checkbox">
</template>
