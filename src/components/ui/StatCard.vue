<template>
  <div class="card p-6">
    <p class="text-ink-500 text-xs uppercase tracking-widest font-500 mb-3">{{ stat.label }}</p>
    <p
      class="font-display text-4xl font-800"
      :class="{
        'text-gradient': stat.color === 'coral',
        'text-amber-400': stat.color === 'amber',
        'text-gradient-mint': stat.color === 'mint',
        'text-indigo-400': stat.color === 'purple',
      }"
    >
      {{ stat.value }}<span v-if="stat.suffix" class="text-2xl">{{ stat.suffix }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  stat: {
    label: string
    value: number
    color: string
    suffix: string
  }
}>()
</script>
