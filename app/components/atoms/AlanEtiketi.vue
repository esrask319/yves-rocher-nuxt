<script setup lang="ts">
defineProps<{ alan?: string }>()
</script>

<template>
  <label :for="alan"><slot /></label>
</template>
