# Foilwick

GitHub reste la référence. Foilwick remplace Moxfield pour la synchronisation. Les outils historiques dans moxfield/ servent encore à extraire les listes. Ne pas réutiliser les associations ni les empreintes distantes Moxfield.

Serveur MCP HTTP https://foilwick.com/api/mcp avec OAuth Base44. Vérifier la configuration avec `codex mcp get foilwick`. Si nécessaire configurer cette URL et utiliser `codex mcp login foilwick --scopes app:mcp` pour la connexion personnelle. Éviter la portée offline par défaut. Ne jamais déposer de secrets ni de liens OAuth dans Git.

1. Après connexion, inspecter les outils MCP et leurs schémas. Vérifier la lecture des decks, les dossiers, les zones et la confidentialité avant toute écriture. Ces capacités restent à confirmer.
2. Inventorier tous les decks accessibles, rapprocher commandants et contenus, contrôler les doublons. Chercher synchro_github avant de créer ce dossier privé si disponible. Ne jamais publier.
3. Exécuter `python3 moxfield/sync.py check` puis `python3 foilwick/refresh.py`. Comparer à blanc avec un relevé frais. Pilote unique 01a Toph. Ne créer un deck manquant qu’après accord. Demander un arbitrage sur tout conflit. Préserver les personnalisations.
4. Relire le deck distant et comparer les quantités, le commandant et le compagnon avant de renseigner la version synchronisée, son empreinte et la date UTC. Garder les liens donnant accès à des données privées hors Git. Étendre aux autres configurations seulement après le pilote réussi.
