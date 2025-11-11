<template>
  <div class="min-h-screen flex flex-col">
    <header class="bg-primary-600 text-white shadow-lg">
      <div class="container mx-auto px-4 py-4">
        <nav class="flex items-center justify-between">
          <NuxtLink to="/" class="text-2xl font-bold flex items-center gap-2">
            <span class="text-3xl">🎫</span>
            EventFlow
          </NuxtLink>
          <div class="flex gap-6 items-center">
            <NuxtLink to="/" class="hover:text-primary-200">Accueil</NuxtLink>
            <NuxtLink to="/events" class="hover:text-primary-200">Événements</NuxtLink>
            <NuxtLink to="/tickets" class="hover:text-primary-200">Mes billets</NuxtLink>
            <button @click="toggleDarkMode" class="hover:text-primary-200 text-xl">
              {{ isDark ? '☀️' : '🌙' }}
            </button>
          </div>
        </nav>
      </div>
    </header>

    <main class="flex-1 container mx-auto px-4 py-8">
      <slot />
    </main>

    <footer class="bg-gray-100 dark:bg-gray-800 py-8 mt-12">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 class="font-bold text-lg mb-3 flex items-center gap-2">
              <span class="text-2xl">🎫</span>
              EventFlow
            </h3>
            <p class="text-gray-600 dark:text-gray-400">
              Plateforme de gestion d'événements et de billetterie en ligne
            </p>
          </div>
          <div>
            <h4 class="font-semibold mb-3">Liens rapides</h4>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li><NuxtLink to="/events" class="hover:text-primary-600">Événements</NuxtLink></li>
              <li><NuxtLink to="/events/create" class="hover:text-primary-600">Créer un événement</NuxtLink></li>
              <li><NuxtLink to="/tickets" class="hover:text-primary-600">Mes billets</NuxtLink></li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold mb-3">Support</h4>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li><a href="#" class="hover:text-primary-600">Centre d'aide</a></li>
              <li><a href="#" class="hover:text-primary-600">Contact</a></li>
              <li><a href="#" class="hover:text-primary-600">Conditions d'utilisation</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-200 dark:border-gray-700 pt-6 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2024 EventFlow - Propulsé par Nuxt + Adonis + Capacitor</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')

const toggleDarkMode = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>
