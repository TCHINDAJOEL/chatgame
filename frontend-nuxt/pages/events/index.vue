<template>
  <div>
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-4xl font-bold">Événements</h1>
      <NuxtLink to="/events/create" class="btn btn-primary">
        Créer un événement
      </NuxtLink>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="event in sampleEvents" :key="event.id" class="card hover:shadow-lg transition-shadow">
        <div class="mb-4">
          <div class="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center text-white text-6xl">
            🎉
          </div>
        </div>
        <h3 class="text-xl font-semibold mb-2">{{ event.name }}</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {{ event.description }}
        </p>
        <div class="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
          <div class="flex items-center gap-2">
            <span>📅</span>
            <span>{{ event.date }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span>📍</span>
            <span>{{ event.location }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span>👥</span>
            <span>{{ event.capacity }} places</span>
          </div>
        </div>
        <NuxtLink :to="`/events/${event.id}`" class="btn btn-primary w-full">
          Voir les détails
        </NuxtLink>
      </div>
    </div>

    <div v-if="sampleEvents.length === 0" class="card text-center py-12">
      <p class="text-gray-600 dark:text-gray-400 mb-4">
        Aucun événement disponible pour le moment
      </p>
      <NuxtLink to="/events/create" class="btn btn-primary">
        Créer le premier événement
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Événements - EventFlow',
})

const sampleEvents = [
  {
    id: '1',
    name: 'Tech Conference 2024',
    description: 'Une conférence technologique majeure avec des speakers internationaux',
    date: '30 Janvier 2025',
    location: 'Douala, Cameroon',
    capacity: 500,
  },
  {
    id: '2',
    name: 'Music Festival 2024',
    description: 'Le plus grand festival de musique de l\'année',
    date: '15 Février 2025',
    location: 'Yaoundé, Cameroon',
    capacity: 2000,
  },
]
</script>
