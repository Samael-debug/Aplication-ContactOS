<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <aside class="w-64 shrink-0 bg-ink-900 border-r border-ink-800 flex flex-col">
      <!-- Logo -->
      <div class="p-6 border-b border-ink-800">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-xl bg-coral-500 flex items-center justify-center shrink-0 shadow-glow">
            <SvgContactIcon class="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 class="font-display text-base font-700 text-white leading-none">ContactOS</h1>
            <p class="text-ink-600 text-xs mt-0.5">v2.0</p>
          </div>
        </div>
      </div>

      <!-- Nav -->
      <nav class="flex-1 p-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group"
          :class="isActive(item.to)
            ? 'bg-coral-500/15 text-coral-400 border border-coral-500/20'
            : 'text-ink-400 hover:text-ink-200 hover:bg-ink-800'"
        >
          <component :is="item.icon" class="w-4 h-4 shrink-0" />
          <span class="font-display text-sm font-500">{{ item.label }}</span>
          <span
            v-if="item.badge"
            class="ml-auto badge font-mono text-xs"
            :class="isActive(item.to) ? 'bg-coral-500/20 text-coral-400' : 'bg-ink-800 text-ink-500'"
          >{{ item.badge }}</span>
        </RouterLink>
      </nav>

      <!-- User -->
      <div class="p-4 border-t border-ink-800">
        <div class="flex items-center gap-3 p-3 rounded-xl bg-ink-800/50">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-coral-500 to-coral-600 flex items-center justify-center text-white text-xs font-display font-700">
            {{ initials }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-ink-200 text-sm font-500 truncate">{{ authStore.user?.name }}</p>
            <p class="text-ink-600 text-xs truncate">{{ authStore.user?.role }}</p>
          </div>
          <button @click="handleLogout" class="text-ink-600 hover:text-coral-400 transition-colors" title="Cerrar sesión">
            <SvgLogoutIcon class="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <main class="flex-1 overflow-y-auto">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useContactsStore } from '@/stores/contacts'
import SvgContactIcon from '@/components/ui/SvgContactIcon.vue'
import SvgGridIcon from '@/components/ui/SvgGridIcon.vue'
import SvgStarIcon from '@/components/ui/SvgStarIcon.vue'
import SvgChartIcon from '@/components/ui/SvgChartIcon.vue'
import SvgLogoutIcon from '@/components/ui/SvgLogoutIcon.vue'

interface NavItem {
  name: string
  to: string
  label: string
  icon: any
  badge: number | null
}

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const contactsStore = useContactsStore()

const initials = computed(() => {
  const name = authStore.user?.name || ''
  return name.split(' ').map((n: string) => n[0]).slice(0, 2).join('').toUpperCase()
})

const navItems = computed((): NavItem[] => [
  { name: 'contacts', to: '/contacts', label: 'Contactos', icon: SvgContactIcon, badge: contactsStore.totalCount || null },
  { name: 'favorites', to: '/favorites', label: 'Favoritos', icon: SvgStarIcon, badge: contactsStore.favoritesCount || null },
  { name: 'dashboard', to: '/dashboard', label: 'Dashboard', icon: SvgChartIcon, badge: null },
])

function isActive(path: string) {
  return route.path === path || route.path.indexOf(path + '/') === 0
}

function handleLogout() {
  authStore.logout()
  router.push({ name: 'login' })
}
</script>

<style scoped>
.page-enter-active, .page-leave-active { transition: all 0.25s ease; }
.page-enter-from { opacity: 0; transform: translateX(8px); }
.page-leave-to { opacity: 0; transform: translateX(-8px); }
</style>
