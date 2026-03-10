<template>
  <div class="py-20 flex flex-col items-center justify-center gap-3 text-center">
    <div class="w-14 h-14 rounded-2xl bg-ink-800 flex items-center justify-center mb-2">
      <SvgStarIcon v-if="icon === 'star'" class="w-7 h-7 text-ink-600" />
      <SvgSearchIcon v-else class="w-7 h-7 text-ink-600" />
    </div>
    <h3 class="font-display text-lg font-600 text-ink-300">{{ title }}</h3>
    <p class="text-ink-600 text-sm max-w-xs">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
import SvgStarIcon from './SvgStarIcon.vue'
import SvgSearchIcon from './SvgSearchIcon.vue'

withDefaults(defineProps<{
  title: string
  description: string
  icon?: 'search' | 'star'
}>(), { icon: 'search' })
</script>
