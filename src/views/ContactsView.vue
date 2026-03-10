<template>
  <div class="p-8 animate-fade-in">
    <!-- Header -->
    <div class="flex items-start justify-between mb-8">
      <div>
        <h1 class="font-display text-3xl font-800 text-white">Contactos</h1>
        <p class="text-ink-500 text-sm mt-1">
          {{ contactsStore.filteredContacts.length }} de {{ contactsStore.totalCount }} contactos
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="contactsStore.setViewMode('grid')"
          class="p-2 rounded-lg transition-all duration-200"
          :class="contactsStore.viewMode === 'grid' ? 'bg-coral-500/20 text-coral-400' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'"
        >
          <SvgGridIcon class="w-5 h-5" />
        </button>
        <button
          @click="contactsStore.setViewMode('list')"
          class="p-2 rounded-lg transition-all duration-200"
          :class="contactsStore.viewMode === 'list' ? 'bg-coral-500/20 text-coral-400' : 'text-ink-500 hover:text-ink-300 hover:bg-ink-800'"
        >
          <SvgListIcon class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Filters -->
    <div class="flex gap-3 mb-6 flex-wrap">
      <div class="relative flex-1 min-w-64">
        <SvgSearchIcon class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar por nombre, email, empresa..."
          class="input-field pl-10"
          @input="onSearch"
        />
      </div>
      <select
        v-model="sortField"
        class="input-field w-auto min-w-36"
        @change="onSort"
      >
        <option value="name">Nombre</option>
        <option value="email">Email</option>
        <option value="company">Empresa</option>
      </select>
      <button
        @click="contactsStore.toggleFavoritesFilter()"
        class="px-4 py-2.5 rounded-xl border transition-all duration-200 flex items-center gap-2 text-sm font-500"
        :class="contactsStore.filters.favoritesOnly
          ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
          : 'bg-ink-800 border-ink-700 text-ink-400 hover:text-ink-200'"
      >
        <SvgStarIcon class="w-4 h-4" />
        Solo favoritos
      </button>
    </div>

    <!-- Error -->
    <ErrorState v-if="contactsStore.error" :message="contactsStore.error" @retry="contactsStore.fetchContacts()" />

    <!-- Loading -->
    <LoadingState v-else-if="contactsStore.isLoading" />

    <!-- Empty -->
    <EmptyState
      v-else-if="contactsStore.filteredContacts.length === 0 && !contactsStore.isLoading"
      title="Sin resultados"
      description="Intenta con otros términos de búsqueda"
    />

    <!-- Grid view -->
    <div
      v-else-if="contactsStore.viewMode === 'grid'"
      class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
    >
      <ContactCard
        v-for="(contact, i) in contactsStore.filteredContacts as Contact[]"
        :key="contact.id"
        :contact="contact"
        :style="{ animationDelay: `${i * 40}ms` }"
        class="animate-slide-up"
      />
    </div>

    <!-- List view -->
    <div v-else class="card overflow-hidden">
      <ContactRow
        v-for="(contact, i) in contactsStore.filteredContacts as Contact[]"
        :key="contact.id"
        :contact="contact"
        :style="{ animationDelay: `${i * 30}ms` }"
        class="animate-slide-up"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useContactsStore } from '@/stores/contacts'
import type { SortField, Contact } from '@/types'
import ContactCard from '@/components/contacts/ContactCard.vue'
import ContactRow from '@/components/contacts/ContactRow.vue'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import SvgSearchIcon from '@/components/ui/SvgSearchIcon.vue'
import SvgGridIcon from '@/components/ui/SvgGridIcon.vue'
import SvgListIcon from '@/components/ui/SvgListIcon.vue'
import SvgStarIcon from '@/components/ui/SvgStarIcon.vue'

const contactsStore = useContactsStore()
const searchQuery = ref(contactsStore.filters.search)
const sortField = ref<SortField>(contactsStore.filters.sort)

function onSearch() {
  contactsStore.setSearch(searchQuery.value)
}

function onSort() {
  contactsStore.setSort(sortField.value)
}

onMounted(() => {
  if (contactsStore.contacts.length === 0) {
    contactsStore.fetchContacts()
  }
})
</script>
