<template>
  <div>
    <h1 class="text-4xl font-bold mb-8">Mes billets</h1>

    <div class="space-y-4">
      <div class="card">
        <div class="flex flex-col md:flex-row gap-6">
          <div class="flex-shrink-0">
            <div class="w-32 h-32 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white text-4xl">
              🎫
            </div>
          </div>
          <div class="flex-1">
            <div class="flex items-start justify-between mb-2">
              <h3 class="text-xl font-semibold">Tech Conference 2024</h3>
              <span class="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm font-medium">
                Payé
              </span>
            </div>
            <p class="text-gray-600 dark:text-gray-400 mb-4">Billet Standard</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <p class="text-gray-500">Date</p>
                <p class="font-medium">30 Janvier 2025</p>
              </div>
              <div>
                <p class="text-gray-500">Lieu</p>
                <p class="font-medium">Palais des Congrès, Douala</p>
              </div>
              <div>
                <p class="text-gray-500">Prix payé</p>
                <p class="font-medium">50 000 XAF</p>
              </div>
              <div>
                <p class="text-gray-500">Référence</p>
                <p class="font-medium">#TKT-2024-0001</p>
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <button class="btn btn-primary">
              Voir le QR Code
            </button>
            <button class="btn btn-secondary">
              Télécharger
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="card text-center py-12 mt-8">
      <p class="text-gray-600 dark:text-gray-400 mb-4">
        Vous n'avez pas encore de billets
      </p>
      <NuxtLink to="/events" class="btn btn-primary">
        Découvrir les événements
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Mes billets - EventFlow',
})
</script>
