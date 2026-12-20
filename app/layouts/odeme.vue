<template>
  <div class="odeme-yerlesimi">
    <header>
      <NuxtLink to="/sepet">Sepete dön</NuxtLink>
    </header>
    <slot />
  </div>
</template>

<style scoped>
.odeme-yerlesimi { width: min(900px, calc(100% - 32px)); margin: 28px auto; }
header { padding-block: 8px 14px; border-bottom: 1px solid #c9d9ce; }
</style>
