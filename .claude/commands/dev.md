# Démarrer l'environnement de développement

Lance le serveur de développement frontend (Nuxt) et backend (Adonis) en mode concurrentiel.

## Actions
1. Vérifie que PostgreSQL est accessible
2. Lance le serveur Adonis sur le port 3333
3. Lance le serveur Nuxt sur le port 3000
4. Affiche les URLs d'accès

## Commandes
```bash
cd /workspace/backend && npm run dev &
cd /workspace/frontend && npm run dev &
echo "✅ Frontend: http://localhost:3000"
echo "✅ Backend: http://localhost:3333"
echo "✅ pgAdmin: http://localhost:5050 (admin@chatgame.local / admin)"
```
