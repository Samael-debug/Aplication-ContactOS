import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  role: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)

  function login(email: string, password: string): Promise<boolean> {
    isLoading.value = true
    error.value = null

    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulated auth — any email/password works in demo
        if (email && password.length >= 4) {
          user.value = {
            id: '1',
            name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            email,
            role: 'Admin'
          }
          isLoading.value = false
          resolve(true)
        } else {
          error.value = 'Credenciales inválidas. Usa cualquier email y contraseña de 4+ caracteres.'
          isLoading.value = false
          resolve(false)
        }
      }, 1200)
    })
  }

  function logout() {
    user.value = null
    error.value = null
  }

  function clearError() {
    error.value = null
  }

  return { user, isLoading, error, isAuthenticated, login, logout, clearError }
})
