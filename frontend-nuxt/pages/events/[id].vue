<template>
  <div>
    <div class="mb-8">
      <NuxtLink to="/events" class="text-primary-600 hover:text-primary-700 mb-4 inline-block">
        ← Retour aux événements
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2">
        <div class="card">
          <div class="w-full h-64 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white text-8xl mb-6">
            🎉
          </div>

          <h1 class="text-4xl font-bold mb-4">Tech Conference 2024</h1>

          <div class="flex flex-wrap gap-4 mb-6">
            <span class="px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-sm font-medium">
              Publié
            </span>
            <span class="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm font-medium">
              Public
            </span>
          </div>

          <div class="space-y-4 mb-6">
            <div class="flex items-start gap-3">
              <span class="text-2xl">📅</span>
              <div>
                <p class="font-semibold">Date</p>
                <p class="text-gray-600 dark:text-gray-400">30 Janvier 2025 - 31 Janvier 2025</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-2xl">📍</span>
              <div>
                <p class="font-semibold">Lieu</p>
                <p class="text-gray-600 dark:text-gray-400">Palais des Congrès</p>
                <p class="text-gray-600 dark:text-gray-400">Douala, Cameroon</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="text-2xl">👥</span>
              <div>
                <p class="font-semibold">Capacité</p>
                <p class="text-gray-600 dark:text-gray-400">500 places</p>
              </div>
            </div>
          </div>

          <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
            <h2 class="text-2xl font-semibold mb-4">Description</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              Une conférence technologique majeure avec des speakers internationaux.
              Rejoignez-nous pour deux jours d'apprentissage, de networking et d'innovation
              dans le domaine de la technologie.
            </p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="card sticky top-4">
          <h2 class="text-2xl font-semibold mb-6">Types de billets</h2>

          <div class="space-y-4">
            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div class="flex justify-between items-start mb-2">
                <h3 class="font-semibold">Standard</h3>
                <p class="text-lg font-bold text-primary-600">50 000 XAF</p>
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Accès standard à la conférence
              </p>
              <p class="text-sm text-gray-500 mb-3">
                300 places disponibles
              </p>
              <button class="btn btn-primary w-full">
                Réserver
              </button>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div class="flex justify-between items-start mb-2">
                <h3 class="font-semibold">VIP</h3>
                <p class="text-lg font-bold text-primary-600">150 000 XAF</p>
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Accès VIP avec rencontre avec les speakers
              </p>
              <p class="text-sm text-gray-500 mb-3">
                100 places disponibles
              </p>
              <button class="btn btn-primary w-full">
                Réserver
              </button>
            </div>

            <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div class="flex justify-between items-start mb-2">
                <h3 class="font-semibold">Étudiant</h3>
                <p class="text-lg font-bold text-primary-600">25 000 XAF</p>
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Tarif étudiant (carte étudiante requise)
              </p>
              <p class="text-sm text-gray-500 mb-3">
                100 places disponibles
              </p>
              <button class="btn btn-primary w-full">
                Réserver
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Tech Conference 2024 - EventFlow',
})
</script>
