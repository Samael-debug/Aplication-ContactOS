<template>
  <div class="p-8 animate-fade-in">
    <div class="mb-8">
      <h1 class="font-display text-3xl font-800 text-white">Dashboard</h1>
      <p class="text-ink-500 text-sm mt-1">Resumen de tu agenda</p>
    </div>

    <LoadingState v-if="contactsStore.isLoading" />

    <template v-else>
      <!-- Stats grid -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          v-for="stat in stats"
          :key="stat.label"
          :stat="stat"
        />
      </div>

      <!-- Two column layout -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Top companies -->
        <div class="card p-6">
          <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest mb-4">Empresas</h2>
          <div class="space-y-3">
            <div
              v-for="(company, i) in topCompanies"
              :key="company.name"
              class="flex items-center gap-3"
            >
              <span class="text-ink-600 font-mono text-xs w-4">{{ i + 1 }}</span>
              <div class="flex-1">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-ink-200 text-sm font-500">{{ company.name }}</span>
                  <span class="text-ink-500 text-xs font-mono">{{ company.count }}</span>
                </div>
                <div class="h-1.5 bg-ink-800 rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-700"
                    :style="`width: ${(company.count / contactsStore.totalCount) * 100}%; background: ${barColors[i]}`"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- City distribution -->
        <div class="card p-6">
          <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest mb-4">Ciudades</h2>
          <div class="space-y-3">
            <div
              v-for="(city, i) in citiesData"
              :key="city.name"
              class="flex items-center justify-between p-3 bg-ink-800/50 rounded-xl"
            >
              <div class="flex items-center gap-3">
                <div class="w-2 h-2 rounded-full" :style="`background: ${barColors[i]}`"></div>
                <span class="text-ink-200 text-sm">{{ city.name }}</span>
              </div>
              <span class="badge bg-ink-800 text-ink-400 font-mono">{{ city.count }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent contacts -->
      <div class="card p-6 mt-6">
        <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest mb-4">Contactos recientes</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <RouterLink
            v-for="contact in recentContacts"
            :key="contact.id"
            :to="`/contacts/${contact.id}`"
            class="flex items-center gap-3 p-3 bg-ink-800/50 rounded-xl hover:bg-ink-800 transition-colors"
          >
            <div
              class="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-display font-700 shrink-0"
              :style="`background: ${contactsStore.getAvatarColor(contact.id)}`"
            >
              {{ contactsStore.getInitials(contact.name) }}
            </div>
            <div class="min-w-0">
              <p class="text-ink-200 text-sm font-500 truncate">{{ contact.name.split(' ')[0] }}</p>
              <p class="text-ink-500 text-xs truncate">{{ contact.company.name }}</p>
            </div>
          </RouterLink>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useContactsStore } from '@/stores/contacts'
import LoadingState from '@/components/ui/LoadingState.vue'
import StatCard from '@/components/ui/StatCard.vue'

const contactsStore = useContactsStore()

const barColors = ['#ff5c4a', '#22d9a8', '#fbbf24', '#818cf8', '#fb7185', '#34d399']

interface Stat {
  label: string
  value: number
  color: string
  suffix: string
}

const stats = computed<Stat[]>(() => [
  { label: 'Total contactos', value: contactsStore.totalCount, color: 'coral', suffix: '' },
  { label: 'Favoritos', value: contactsStore.favoritesCount, color: 'amber', suffix: '' },
  { label: 'Empresas', value: topCompanies.value.length, color: 'mint', suffix: '' },
  { label: 'Ciudades', value: citiesData.value.length, color: 'purple', suffix: '' },
])

const topCompanies = computed(() => {
  const map = new Map<string, number>()
  contactsStore.contacts.forEach(c => {
    map.set(c.company.name, (map.get(c.company.name) || 0) + 1)
  })
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 5)
})

const citiesData = computed(() => {
  const map = new Map<string, number>()
  contactsStore.contacts.forEach(c => {
    map.set(c.address.city, (map.get(c.address.city) || 0) + 1)
  })
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count).slice(0, 6)
})

const recentContacts = computed(() => contactsStore.contacts.slice(0, 8))
</script>
