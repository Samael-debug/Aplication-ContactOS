<template>
  <div class="p-8 animate-fade-in">
    <!-- Back button -->
    <RouterLink to="/contacts" class="inline-flex items-center gap-2 text-ink-500 hover:text-ink-200 text-sm mb-6 transition-colors group">
      <SvgArrowLeftIcon class="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      Volver a contactos
    </RouterLink>

    <LoadingState v-if="isLoading" />
    <ErrorState v-else-if="error" :message="error" @retry="loadData" />

    <template v-else-if="contact">
      <!-- Profile header -->
      <div class="card p-8 mb-6 relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-10" :style="`background: ${avatarColor}`"></div>

        <div class="flex items-start gap-6 relative">
          <div
            class="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-display font-700 shrink-0"
            :style="`background: ${avatarColor}`"
          >
            {{ contactsStore.getInitials(contact.name) }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-3 flex-wrap">
              <h1 class="font-display text-2xl font-800 text-white">{{ contact.name }}</h1>
              <span class="badge bg-ink-800 text-ink-400 font-mono">@{{ contact.username }}</span>
            </div>
            <p class="text-ink-400 mt-1">{{ contact.company.name }}</p>
            <p class="text-ink-600 text-sm italic mt-0.5">"{{ contact.company.catchPhrase }}"</p>
          </div>
          <button
            @click="contactsStore.toggleFavorite(contact.id)"
            class="p-2.5 rounded-xl border transition-all duration-200"
            :class="contactsStore.isFavorite(contact.id)
              ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
              : 'bg-ink-800 border-ink-700 text-ink-500 hover:text-amber-400'"
          >
            <SvgStarIcon class="w-5 h-5" :filled="contactsStore.isFavorite(contact.id)" />
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Contact info -->
        <div class="card p-6">
          <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest mb-4">Información de contacto</h2>
          <div class="space-y-4">
            <InfoRow icon="email" label="Email" :value="contact.email" :link="`mailto:${contact.email}`" />
            <InfoRow icon="phone" label="Teléfono" :value="contact.phone" :link="`tel:${contact.phone}`" />
            <InfoRow icon="web" label="Website" :value="contact.website" :link="`https://${contact.website}`" />
          </div>
        </div>

        <!-- Address -->
        <div class="card p-6">
          <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest mb-4">Dirección</h2>
          <div class="space-y-3">
            <p class="text-ink-200">{{ contact.address.street }}, {{ contact.address.suite }}</p>
            <p class="text-ink-200">{{ contact.address.city }}</p>
            <p class="text-ink-400 font-mono text-sm">{{ contact.address.zipcode }}</p>
            <div class="flex items-center gap-2 mt-4 pt-4 border-t border-ink-800">
              <span class="badge bg-mint-500/10 text-mint-400 font-mono text-xs">
                {{ contact.address.geo.lat }}, {{ contact.address.geo.lng }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Posts -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-display text-sm font-600 text-ink-400 uppercase tracking-widest">
            Publicaciones
          </h2>
          <span class="badge bg-ink-800 text-ink-400 font-mono">{{ posts.length }}</span>
        </div>
        <LoadingState v-if="postsLoading" small />
        <div v-else class="space-y-4">
          <div
            v-for="post in (posts as Post[]).slice(0, 5)"
            :key="post.id"
            class="p-4 bg-ink-800/50 rounded-xl border border-ink-800 hover:border-ink-700 transition-colors"
          >
            <p class="text-ink-200 font-500 text-sm capitalize mb-1">{{ post.title }}</p>
            <p class="text-ink-500 text-sm line-clamp-2">{{ post.body }}</p>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useContactsStore } from '@/stores/contacts'
import { contactsService } from '@/services/api'
import type { Contact, Post } from '@/types'
import LoadingState from '@/components/ui/LoadingState.vue'
import ErrorState from '@/components/ui/ErrorState.vue'
import InfoRow from '@/components/contacts/InfoRow.vue'
import SvgArrowLeftIcon from '@/components/ui/SvgArrowLeftIcon.vue'
import SvgStarIcon from '@/components/ui/SvgStarIcon.vue'

const props = defineProps<{ id: string }>()
const contactsStore = useContactsStore()

const contact = ref<Contact | null>(null)
const posts = ref<Post[]>([])
const isLoading = ref(false)
const postsLoading = ref(false)
const error = ref<string | null>(null)

const avatarColor = computed(() =>
  contact.value ? contactsStore.getAvatarColor(contact.value.id) : '#ff5c4a'
)

async function loadData() {
  const numId = parseInt(props.id)
  isLoading.value = true
  error.value = null

  // Try store first
  const cached = contactsStore.getContactById(numId)
  if (cached) {
    contact.value = cached
    isLoading.value = false
  } else {
    try {
      contact.value = await contactsService.getById(numId)
    } catch (err: any) {
      error.value = err.message || 'Contacto no encontrado'
    } finally {
      isLoading.value = false
    }
  }

  // Load posts
  if (contact.value) {
    postsLoading.value = true
    try {
      posts.value = await contactsService.getPostsByUser(numId)
    } catch {
      posts.value = []
    } finally {
      postsLoading.value = false
    }
  }
}

onMounted(loadData)
</script>
