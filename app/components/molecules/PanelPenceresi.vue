<script setup lang="ts">
import { onBeforeUnmount, onMounted, useId, useTemplateRef } from 'vue'
import Dugme from '~/components/atoms/Dugme.vue'
import Simge from '~/components/atoms/Simge.vue'

const props = withDefaults(defineProps<{
  baslik: string
  cekmece?: boolean
  mesgul?: boolean
  kapatmaEtiketi?: string
}>(), { kapatmaEtiketi: 'Pencereyi kapat' })
const emit = defineEmits<{ kapat: [] }>()
const pencere = useTemplateRef<HTMLDialogElement>('pencere')
const baslikId = useId()

function kapat() {
  if (!props.mesgul) emit('kapat')
}

onMounted(() => pencere.value?.showModal())
onBeforeUnmount(() => pencere.value?.close())
</script>

<template>
  <dialog ref="pencere" class="magaza-penceresi" :class="{ 'magaza-penceresi--cekmece': cekmece }"
    :aria-labelledby="baslikId" @cancel.prevent="kapat" @click.self="kapat">
    <div class="pencere-govdesi">
      <header class="pencere-basligi">
        <h2 :id="baslikId"><slot name="baslik">{{ baslik }}</slot></h2>
        <Dugme :aria-label="kapatmaEtiketi" :disabled="mesgul" autofocus @click="kapat"><Simge ad="kapat" /></Dugme>
      </header>
      <slot />
    </div>
  </dialog>
</template>

<style scoped>
.magaza-penceresi {
  box-sizing: border-box;
  width: min(92vw, var(--pencere-genisligi, 500px));
  max-height: calc(100dvh - 32px);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 0;
  border: 1px solid #c7d4cb;
  border-radius: 6px;
  background: #fff;
  color: #1d2e24;
}
.magaza-penceresi::backdrop { background: rgb(21 32 25 / 46%); }
.magaza-penceresi--cekmece {
  inset: 0 0 0 auto;
  margin: 0;
  width: min(100vw, var(--pencere-genisligi, 464px));
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  border-radius: 0;
}
.pencere-govdesi { padding: clamp(14px, 4vw, 24px); }
.pencere-basligi { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
.pencere-basligi h2 { margin: 0; font-size: 21px; }
.pencere-basligi button { display: inline-grid; min-width: 40px; min-height: 40px; place-items: center; }
</style>
