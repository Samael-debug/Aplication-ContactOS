<template>
  <div :class="small ? 'py-8' : 'py-24'" class="flex flex-col items-center justify-center gap-4">
    <div class="relative">
      <div class="w-10 h-10 rounded-full border-2 border-ink-700"></div>
      <div class="w-10 h-10 rounded-full border-2 border-t-coral-500 absolute inset-0 animate-spin"></div>
    </div>
    <p v-if="!small" class="text-ink-500 text-sm font-mono">Cargando datos...</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{ small?: boolean }>()
</script>
