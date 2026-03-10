<template>
  <div class="py-16 flex flex-col items-center justify-center gap-4 text-center">
    <div class="w-14 h-14 rounded-2xl bg-coral-500/10 border border-coral-500/20 flex items-center justify-center">
      <SvgAlertIcon class="w-7 h-7 text-coral-400" />
    </div>
    <div>
      <h3 class="font-display text-lg font-600 text-white mb-1">Error al cargar</h3>
      <p class="text-ink-500 text-sm max-w-xs">{{ message }}</p>
    </div>
    <button v-if="$attrs.onRetry" @click="$emit('retry')" class="btn-primary">
      Reintentar
    </button>
  </div>
</template>

<script setup lang="ts">
import SvgAlertIcon from './SvgAlertIcon.vue'
defineProps<{ message: string }>()
defineEmits<{ retry: [] }>()
</script>
