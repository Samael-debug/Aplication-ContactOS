<template>
  <div class="card p-5 hover:border-ink-700 transition-all duration-300 group hover:shadow-card cursor-pointer"
    @click="router.push(`/contacts/${contact.id}`)">
    <!-- Top row -->
    <div class="flex items-start justify-between mb-4">
      <div
        class="w-12 h-12 rounded-xl flex items-center justify-center text-white font-display font-700 text-sm shrink-0"
        :style="`background: ${contactsStore.getAvatarColor(contact.id)}`"
      >
        {{ contactsStore.getInitials(contact.name) }}
      </div>
      <button
        @click.stop="contactsStore.toggleFavorite(contact.id)"
        class="p-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
        :class="contactsStore.isFavorite(contact.id)
          ? '!opacity-100 text-amber-400'
          : 'text-ink-600 hover:text-amber-400'"
      >
        <SvgStarIcon class="w-4 h-4" :filled="contactsStore.isFavorite(contact.id)" />
      </button>
    </div>

    <!-- Info -->
    <h3 class="font-display font-600 text-white text-base leading-tight mb-0.5 group-hover:text-coral-400 transition-colors">
      {{ contact.name }}
    </h3>
    <p class="text-ink-500 text-xs mb-3">@{{ contact.username }}</p>

    <div class="space-y-1.5">
      <div class="flex items-center gap-2 text-ink-400 text-xs">
        <SvgEmailIcon class="w-3.5 h-3.5 shrink-0 text-ink-600" />
        <span class="truncate">{{ contact.email }}</span>
      </div>
      <div class="flex items-center gap-2 text-ink-400 text-xs">
        <SvgBuildingIcon class="w-3.5 h-3.5 shrink-0 text-ink-600" />
        <span class="truncate">{{ contact.company.name }}</span>
      </div>
      <div class="flex items-center gap-2 text-ink-400 text-xs">
        <SvgPhoneIcon class="w-3.5 h-3.5 shrink-0 text-ink-600" />
        <span class="truncate">{{ contact.phone }}</span>
      </div>
    </div>

    <!-- Footer -->
    <div class="mt-4 pt-4 border-t border-ink-800 flex items-center justify-between">
      <span class="badge bg-ink-800 text-ink-500 text-xs font-mono">ID {{ contact.id }}</span>
      <span class="text-ink-600 text-xs flex items-center gap-1">
        {{ contact.address.city }}
        <SvgArrowRightIcon class="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useContactsStore } from '@/stores/contacts'
import type { Contact } from '@/types'
import SvgStarIcon from '@/components/ui/SvgStarIcon.vue'
import SvgEmailIcon from '@/components/ui/SvgEmailIcon.vue'
import SvgPhoneIcon from '@/components/ui/SvgPhoneIcon.vue'
import SvgBuildingIcon from '@/components/ui/SvgBuildingIcon.vue'
import SvgArrowRightIcon from '@/components/ui/SvgArrowRightIcon.vue'

defineProps<{ contact: Contact }>()
const router = useRouter()
const contactsStore = useContactsStore()
</script>
