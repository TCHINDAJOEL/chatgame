# Réinitialiser la base de données

Réinitialise complètement la base de données : rollback des migrations, re-migration et seeding.

## Actions
1. Rollback de toutes les migrations
2. Exécution des migrations
3. Seed de la base de données avec les données de test

## Commande
```bash
cd /workspace/backend && node ace migration:rollback && node ace migration:run && node ace db:seed
```
