<template>
  <div class="kimlik-yerlesimi">
    <header>
      <NuxtLink to="/">Mağazaya dön</NuxtLink>
    </header>
    <main>
      <slot />
    </main>
  </div>
</template>

<style scoped>
.kimlik-yerlesimi { max-width: 490px; margin: 36px auto; padding-inline: 20px; }
header { margin-bottom: 28px; }
.kimlik-yerlesimi :deep(.kimlik-baglantilari) { display: flex; flex-wrap: wrap; gap: 8px 18px; }
</style>
