import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { contactsService } from '@/services/api'
import type { Contact, FilterState, SortField, ViewMode } from '@/types'

const AVATAR_COLORS = [
  '#ff5c4a', '#22d9a8', '#fbbf24', '#818cf8', '#fb7185',
  '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#2dd4bf'
]

export const useContactsStore = defineStore('contacts', () => {
  const contacts = ref<Contact[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  const viewMode = ref<ViewMode>('grid')
  const filters = ref<FilterState>({
    search: '',
    sort: 'name',
    favoritesOnly: false,
  })

  const favorites = ref<Set<number>>(new Set())

  const filteredContacts = computed(() => {
    let result = [...contacts.value]

    if (filters.value.favoritesOnly) {
      result = result.filter(c => favorites.value.has(c.id))
    }

    if (filters.value.search.trim()) {
      const q = filters.value.search.toLowerCase()
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.company.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
      )
    }

    result.sort((a, b) => {
      switch (filters.value.sort) {
        case 'email': return a.email.localeCompare(b.email)
        case 'company': return a.company.name.localeCompare(b.company.name)
        default: return a.name.localeCompare(b.name)
      }
    })

    return result
  })

  const totalCount = computed(() => contacts.value.length)
  const favoritesCount = computed(() => favorites.value.size)

  function getAvatarColor(id: number): string {
    return AVATAR_COLORS[id % AVATAR_COLORS.length]
  }

  function getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
  }

  function isFavorite(id: number): boolean {
    return favorites.value.has(id)
  }

  function toggleFavorite(id: number) {
    if (favorites.value.has(id)) {
      favorites.value.delete(id)
    } else {
      favorites.value.add(id)
    }
  }

  function setViewMode(mode: ViewMode) {
    viewMode.value = mode
  }

  function setSearch(query: string) {
    filters.value.search = query
  }

  function setSort(sort: SortField) {
    filters.value.sort = sort
  }

  function toggleFavoritesFilter() {
    filters.value.favoritesOnly = !filters.value.favoritesOnly
  }

  async function fetchContacts() {
    isLoading.value = true
    error.value = null
    try {
      contacts.value = await contactsService.getAll()
    } catch (err: any) {
      error.value = err.message || 'Error al cargar contactos'
    } finally {
      isLoading.value = false
    }
  }

  function getContactById(id: number): Contact | undefined {
    return contacts.value.find(c => c.id === id)
  }

  return {
    contacts,
    isLoading,
    error,
    viewMode,
    filters,
    favorites,
    filteredContacts,
    totalCount,
    favoritesCount,
    getAvatarColor,
    getInitials,
    isFavorite,
    toggleFavorite,
    setViewMode,
    setSearch,
    setSort,
    toggleFavoritesFilter,
    fetchContacts,
    getContactById,
  }
})
