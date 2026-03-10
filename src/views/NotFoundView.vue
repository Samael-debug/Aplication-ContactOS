<template>
  <div class="min-h-screen flex items-center justify-center p-8">
    <div class="text-center animate-scale-in">
      <p class="font-mono text-8xl font-800 text-gradient mb-4">404</p>
      <h1 class="font-display text-2xl font-700 text-white mb-2">Página no encontrada</h1>
      <p class="text-ink-500 mb-8">Esta ruta no existe en el sistema</p>
      <RouterLink to="/contacts" class="btn-primary">
        Volver al inicio
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
