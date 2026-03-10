<template>
  <div
    class="flex items-center gap-4 px-5 py-4 border-b border-ink-800 last:border-0 hover:bg-ink-800/40 transition-colors cursor-pointer group"
    @click="router.push(`/contacts/${contact.id}`)"
  >
    <!-- Avatar -->
    <div
      class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-display font-700 text-sm shrink-0"
      :style="`background: ${contactsStore.getAvatarColor(contact.id)}`"
    >
      {{ contactsStore.getInitials(contact.name) }}
    </div>

    <!-- Name & company -->
    <div class="flex-1 min-w-0 grid grid-cols-4 gap-4 items-center">
      <div class="col-span-1">
        <p class="font-500 text-ink-100 text-sm group-hover:text-coral-400 transition-colors truncate">{{ contact.name }}</p>
        <p class="text-ink-600 text-xs font-mono">@{{ contact.username }}</p>
      </div>
      <p class="text-ink-400 text-sm truncate">{{ contact.email }}</p>
      <p class="text-ink-500 text-sm truncate">{{ contact.company.name }}</p>
      <p class="text-ink-600 text-sm truncate">{{ contact.address.city }}</p>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-2">
      <button
        @click.stop="contactsStore.toggleFavorite(contact.id)"
        class="p-1.5 rounded-lg transition-all duration-200"
        :class="contactsStore.isFavorite(contact.id)
          ? 'text-amber-400'
          : 'text-ink-700 hover:text-amber-400 opacity-0 group-hover:opacity-100'"
      >
        <SvgStarIcon class="w-4 h-4" :filled="contactsStore.isFavorite(contact.id)" />
      </button>
      <SvgArrowRightIcon class="w-4 h-4 text-ink-700 group-hover:text-ink-400 group-hover:translate-x-0.5 transition-all" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useContactsStore } from '@/stores/contacts'
import type { Contact } from '@/types'
import SvgStarIcon from '@/components/ui/SvgStarIcon.vue'
import SvgArrowRightIcon from '@/components/ui/SvgArrowRightIcon.vue'

defineProps<{ contact: Contact }>()
const router = useRouter()
const contactsStore = useContactsStore()
</script>
