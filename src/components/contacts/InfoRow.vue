<template>
  <div class="flex items-start gap-3">
    <div class="w-8 h-8 rounded-lg bg-ink-800 flex items-center justify-center shrink-0 mt-0.5">
      <SvgEmailIcon v-if="icon === 'email'" class="w-4 h-4 text-ink-400" />
      <SvgPhoneIcon v-else-if="icon === 'phone'" class="w-4 h-4 text-ink-400" />
      <SvgWebIcon v-else-if="icon === 'web'" class="w-4 h-4 text-ink-400" />
    </div>
    <div>
      <p class="text-ink-600 text-xs uppercase tracking-widest font-500 mb-0.5">{{ label }}</p>
      <a
        v-if="link"
        :href="link"
        target="_blank"
        class="text-ink-200 text-sm hover:text-coral-400 transition-colors"
        @click.stop
      >{{ value }}</a>
      <p v-else class="text-ink-200 text-sm">{{ value }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import SvgEmailIcon from '@/components/ui/SvgEmailIcon.vue'
import SvgPhoneIcon from '@/components/ui/SvgPhoneIcon.vue'
import SvgWebIcon from '@/components/ui/SvgWebIcon.vue'

defineProps<{
  icon: 'email' | 'phone' | 'web'
  label: string
  value: string
  link?: string
}>()
</script>
