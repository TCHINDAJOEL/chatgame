<template>
  <div>
    <div class="mb-12 text-center">
      <h1 class="text-5xl font-bold mb-4">EventFlow</h1>
      <p class="text-xl text-gray-600 dark:text-gray-400">
        Créez, gérez et participez à des événements exceptionnels
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
      <div class="card">
        <div class="text-4xl mb-4">🎫</div>
        <h2 class="text-2xl font-semibold mb-4">Découvrir les événements</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Parcourez et réservez des billets pour des événements incroyables
        </p>
        <NuxtLink to="/events" class="btn btn-primary">
          Voir les événements
        </NuxtLink>
      </div>

      <div class="card">
        <div class="text-4xl mb-4">📝</div>
        <h2 class="text-2xl font-semibold mb-4">Créer un événement</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Organisez votre propre événement et gérez les inscriptions
        </p>
        <NuxtLink to="/events/create" class="btn btn-primary">
          Créer un événement
        </NuxtLink>
      </div>

      <div class="card">
        <div class="text-4xl mb-4">🎟️</div>
        <h2 class="text-2xl font-semibold mb-4">Mes billets</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-4">
          Consultez et gérez vos billets d'événements
        </p>
        <NuxtLink to="/tickets" class="btn btn-primary">
          Mes billets
        </NuxtLink>
      </div>
    </div>

    <div class="card">
      <h2 class="text-2xl font-semibold mb-4">✨ Fonctionnalités</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-400">
        <div>
          <h3 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">Pour les organisateurs</h3>
          <ul class="space-y-2">
            <li>✅ Création et gestion d'événements</li>
            <li>✅ Gestion des types de billets et tarification</li>
            <li>✅ Champs personnalisés pour les formulaires</li>
            <li>✅ Scan de QR codes pour la validation</li>
            <li>✅ Statistiques et rapports détaillés</li>
          </ul>
        </div>
        <div>
          <h3 class="font-semibold text-gray-900 dark:text-gray-100 mb-2">Pour les participants</h3>
          <ul class="space-y-2">
            <li>✅ Découverte d'événements</li>
            <li>✅ Réservation de billets en ligne</li>
            <li>✅ Paiement mobile (MTN, Orange Money)</li>
            <li>✅ Billets électroniques avec QR code</li>
            <li>✅ Application mobile native (iOS & Android)</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="mt-12 card">
      <h2 class="text-2xl font-semibold mb-4">🚀 Stack Technique</h2>
      <ul class="space-y-2 text-gray-600 dark:text-gray-400">
        <li>✅ <strong>NuxtJS 3</strong> - Framework frontend moderne avec Vue 3</li>
        <li>✅ <strong>AdonisJS 6</strong> - Framework backend robuste avec TypeScript</li>
        <li>✅ <strong>CapacitorJS</strong> - Pour créer des applications mobiles natives</li>
        <li>✅ <strong>PostgreSQL</strong> - Base de données relationnelle performante</li>
        <li>✅ <strong>Dev Container</strong> - Environnement de développement reproductible</li>
        <li>✅ <strong>pgAdmin</strong> - Interface de gestion de la base de données</li>
        <li>✅ <strong>Flutterwave & CinetPay</strong> - Intégration des paiements mobiles</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Accueil - EventFlow',
})
</script>
