<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <!-- Background decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-coral-500/5 blur-3xl"></div>
      <div class="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-mint-500/5 blur-3xl"></div>
    </div>

    <div class="w-full max-w-md animate-scale-in">
      <!-- Logo -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-coral-500 mb-4 shadow-glow relative">
          <SvgContactIcon class="w-8 h-8 text-white" />
        </div>
        <h1 class="font-display text-3xl font-800 text-white">ContactOS</h1>
        <p class="text-ink-400 mt-1 font-body text-sm">Gestión inteligente de contactos</p>
      </div>

      <!-- Form card -->
      <div class="card p-8 shadow-card">
        <h2 class="font-display text-xl font-600 text-white mb-1">Iniciar sesión</h2>
        <p class="text-ink-500 text-sm mb-6">Usa cualquier email y contraseña (4+ chars)</p>

        <div class="space-y-4">
          <div>
            <label class="block text-ink-400 text-xs font-500 uppercase tracking-widest mb-2">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="usuario@ejemplo.com"
              class="input-field"
              @keyup.enter="handleLogin"
            />
          </div>
          <div>
            <label class="block text-ink-400 text-xs font-500 uppercase tracking-widest mb-2">Contraseña</label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="input-field"
              @keyup.enter="handleLogin"
            />
          </div>

          <!-- Error -->
          <Transition name="fade">
            <div v-if="authStore.error" class="flex items-start gap-3 bg-coral-500/10 border border-coral-500/30 rounded-xl p-4">
              <SvgAlertIcon class="w-4 h-4 text-coral-400 mt-0.5 shrink-0" />
              <p class="text-coral-400 text-sm">{{ authStore.error }}</p>
            </div>
          </Transition>

          <button
            @click="handleLogin"
            :disabled="authStore.isLoading"
            class="btn-primary w-full justify-center mt-2"
          >
            <SvgSpinnerIcon v-if="authStore.isLoading" class="w-4 h-4 animate-spin" />
            <span>{{ authStore.isLoading ? 'Iniciando...' : 'Entrar al sistema' }}</span>
          </button>
        </div>

        <!-- Demo hint -->
        <div class="mt-6 pt-6 border-t border-ink-800">
          <p class="text-ink-600 text-xs text-center">
            Demo: <span class="text-ink-400 font-mono">admin@demo.com</span> / <span class="text-ink-400 font-mono">demo123</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import SvgContactIcon from '@/components/ui/SvgContactIcon.vue'
import SvgAlertIcon from '@/components/ui/SvgAlertIcon.vue'
import SvgSpinnerIcon from '@/components/ui/SvgSpinnerIcon.vue'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('admin@demo.com')
const password = ref('demo123')

async function handleLogin() {
  authStore.clearError()
  const success = await authStore.login(email.value, password.value)
  if (success) {
    router.push({ name: 'contacts' })
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: all 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(-4px); }
</style>
