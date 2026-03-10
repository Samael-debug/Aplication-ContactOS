<template>
  <div class="p-8 animate-fade-in">
    <div class="mb-8">
      <h1 class="font-display text-3xl font-800 text-white">Favoritos</h1>
      <p class="text-ink-500 text-sm mt-1">{{ favoriteContacts.length }} contactos guardados</p>
    </div>

    <EmptyState
      v-if="favoriteContacts.length === 0"
      title="Sin favoritos aún"
      description="Marca contactos con ★ para verlos aquí"
      icon="star"
    />

    <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <ContactCard
        v-for="(contact, i) in favoriteContacts"
        :key="contact.id"
        :contact="contact"
        :style="{ animationDelay: `${i * 50}ms` }"
        class="animate-slide-up"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useContactsStore } from '@/stores/contacts'
import type { Contact } from '@/types'
import ContactCard from '@/components/contacts/ContactCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const contactsStore = useContactsStore()

const favoriteContacts = computed(() =>
  contactsStore.contacts.filter(c => contactsStore.isFavorite(Number(c.id)))
)
</script>
