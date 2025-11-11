<template>
  <div>
    <div class="mb-8">
      <NuxtLink to="/events" class="text-primary-600 hover:text-primary-700 mb-4 inline-block">
        ← Retour aux événements
      </NuxtLink>
    </div>

    <div class="max-w-3xl mx-auto">
      <div class="card">
        <h1 class="text-3xl font-bold mb-8">Créer un événement</h1>

        <form @submit.prevent="createEvent" class="space-y-6">
          <div>
            <label class="block text-sm font-medium mb-2">Nom de l'événement</label>
            <input type="text" class="input" placeholder="Ex: Tech Conference 2024" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Description</label>
            <textarea class="input" rows="4" placeholder="Décrivez votre événement..." required></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium mb-2">Date de début</label>
              <input type="datetime-local" class="input" required />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Date de fin</label>
              <input type="datetime-local" class="input" />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Lieu</label>
            <input type="text" class="input" placeholder="Ex: Douala, Cameroon" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Nom du lieu</label>
            <input type="text" class="input" placeholder="Ex: Palais des Congrès" />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Capacité</label>
            <input type="number" class="input" placeholder="500" min="1" required />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Statut</label>
            <select class="input" required>
              <option value="draft">Brouillon</option>
              <option value="published">Publié</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <input type="checkbox" id="isPrivate" class="rounded" />
            <label for="isPrivate" class="text-sm font-medium">Événement privé</label>
          </div>

          <div class="flex gap-4 pt-6">
            <button type="submit" class="btn btn-primary flex-1">
              Créer l'événement
            </button>
            <NuxtLink to="/events" class="btn btn-secondary flex-1">
              Annuler
            </NuxtLink>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Créer un événement - EventFlow',
})

const createEvent = () => {
  // TODO: Implement event creation
  alert('Création d\'événement à implémenter')
}
</script>
