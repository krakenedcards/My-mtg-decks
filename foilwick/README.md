# Foilwick

GitHub reste la référence. Foilwick remplace Moxfield pour la synchronisation. Les outils historiques dans moxfield/ servent encore à extraire les listes. Ne pas réutiliser les associations ni les empreintes distantes Moxfield.

Serveur MCP HTTP https://foilwick.com/api/mcp avec OAuth Base44. Vérifier la configuration avec `codex mcp get foilwick`. Si nécessaire configurer cette URL et utiliser `codex mcp login foilwick --scopes app:mcp` pour la connexion personnelle. Éviter la portée offline par défaut. Ne jamais déposer de secrets ni de liens OAuth dans Git.

1. Après connexion, inspecter les outils MCP et leurs schémas. Vérifier la lecture des decks, les dossiers, les zones et la confidentialité avant toute écriture. Ces capacités restent à confirmer.
2. Inventorier tous les decks accessibles, rapprocher commandants et contenus, contrôler les doublons. Chercher synchro_github avant de créer ce dossier privé si disponible. Ne jamais publier.
3. Exécuter `python3 moxfield/sync.py check` puis `python3 foilwick/refresh.py`. Comparer à blanc avec un relevé frais. Pilote unique 01a Toph. Ne créer un deck manquant qu’après accord. Demander un arbitrage sur tout conflit. Préserver les personnalisations.
4. Relire le deck distant et comparer les quantités, le commandant et le compagnon avant de renseigner la version synchronisée, son empreinte et la date UTC. Garder les liens donnant accès à des données privées hors Git. Étendre aux autres configurations seulement après le pilote réussi.

## Pilote du 12 décembre 2026

Le propriétaire a autorisé la gestion par navigateur et la création privée du seul pilote 01a. La connexion MCP reste non confirmée. Bibliothèque vide avant import, puis un seul deck après rechargement. Les 24 absences sont un constat à cette date. Refaire l’inventaire et obtenir l’accord avant toute nouvelle création.

- Générer avec `python3 moxfield/sync.py generate 01a`. Dans My Library → Import, renseigner le nom, puis les sections Commander et Deck séparées par une ligne vide. La première ligne du fichier va sous Commander, les 99 cartes restantes sous Deck. Vérifier le nombre de decks en attente avant validation.
- Dossier créé via New folder après le premier import, puis Deck options → Move to folder → synchro_github. Vérifier le statut Private et le dossier après rechargement. Ne jamais utiliser Share ni Make public. L’URL du registre privé est celle de l’éditeur authentifié.
- Contrôle dans le constructeur après réouverture de 01A - Toph - v0.5 en Commander. Toph, the First Metalbender seul en zone de commandement, 100 exemplaires, 80 noms distincts. Foilwick développe Studious First-Year en Studious First-Year // Rampant Growth. Après normalisation de cette seule notation, aucune différence de noms ni de quantités. Empreinte calculée selon la convention GitHub de moxfield/sync.py. Ne pas réimporter ce deck.

## Import groupé du 12 décembre 2026 après le pilote

Accord du propriétaire pour les 24 autres configurations privées, propositions comprises, sans validation supplémentaire de leur composition. Les 25 decks sont dans [synchro_github](https://foilwick.com/?folder=6b1d1fc80cea759043cda249). Le registre courant remplace l’inventaire initial. Ne pas réimporter les decks existants.

Après actualisation du registre et inventaire distant, utiliser Python 3.10+ avec `python3 foilwick/prepare.py /tmp/imports-foilwick` dans un dossier vide. Seules les configurations missing sans ID produisent des fichiers. Les empreintes de contrôle affichées (24 caractères de SHA-256) portent sur les lignes quantité et nom anglais de première face, triées et séparées par LF sans saut final. Vérifier séparément le commandant, le format, les zones et la visibilité. Le champ syncedHash conserve la référence GitHub de la composition rapprochée. Les éventuelles différences de zone figurent dans differences. La préparation locale ne crée aucun deck. Obtenir l’accord avant chaque nouveau lot.

Les 24 fichiers ont été chargés via Import → Add files. Contrôle après réouverture de chaque liste, puis déplacement via Deck options → Move to folder. Les quantités et noms de première face concordent pour les 24 listes. Les 24 commandants sont dans leur zone. Après rechargement, 25 decks privés dans le dossier, zéro dans Unfiled.

Pour 10A, le fichier contient une section Companion. Foilwick la convertit en Sideboard. Main contient bien 200 cartes dont Whtz et Side contient uniquement Yorion. Le statut verified_with_limitation signale que le rôle de compagnon n’est pas confirmé en playtest. Ne pas le déplacer dans le deck principal.

## Mise à jour par MCP du 13 décembre 2026

Connecteur MCP Foilwick confirmé (OAuth, lecture et écriture). Outils utilisés : `me`, `list_folders`, `search_decks` (dossier synchro_github), `export_deck` (style text), `remove_cards` et `add_cards` (zone mainboard, request_id unique), `rename_deck`. Aucune création, suppression ni changement de visibilité.

Decks modifiés sur place : 01A/01B en v0.9, 03A/03B en v0.3, 07A/07B en v0.2. Constat avant modification : 01A contenait déjà Ba Sing Se à la place de Command Tower (échange v0.6), malgré son nom en v0.5. Après relecture, commandant seul en zone de commandement, 99 cartes en mainboard, noms et quantités identiques à GitHub (seule normalisation : Studious First-Year // Rampant Growth). Les 25 decks restent privés dans synchro_github.

## Mise à jour par MCP du 13 décembre 2026 (Whtz)

10A mis à jour sur place de v0.3 à v0.5 (thème Avatar) : 15 lignes retirées (2 Island, 1 Plains et 13 cartes) et 16 cartes ajoutées, puis renommé « 10A - Whtz - v0.5 ». Après relecture : Whtz seul en zone de commandement, 199 cartes en mainboard, Yorion seul en Sideboard. Noms et quantités identiques à GitHub (Foilwick écrit les deux faces d'Aang, Swift Savior // Aang and La, Ocean's Fury). Le doublon 6b1d288f… (v0.2, statut unknown) n'a pas été touché.
