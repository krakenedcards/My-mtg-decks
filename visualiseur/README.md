# Visualiseur de decks

Page web qui affiche chaque deck en images : commandants, cartes par rubrique, statistiques, comparaison entre versions et proxies français de `cartes/`.

- Adresse (après activation de GitHub Pages sur `main`, dossier racine) : https://krakenedcards.github.io/My-mtg-decks/visualiseur/
- En local, depuis la racine du dépôt : `python3 -m http.server`, puis ouvrir http://localhost:8000/visualiseur/

## Mise à jour après une nouvelle version de liste

```sh
python3 visualiseur/generer.py
```

Le script lit `decks/*/v*.md` et `foilwick/registry.json` (version active, commandants, compagnon) et réécrit `visualiseur/donnees.json`. Il ne modifie aucune liste. Avec Pillow, il crée aussi des miniatures WebP légères des proxies dans `visualiseur/miniatures/`.

## Proxies

`proxies.json` associe le nom Oracle anglais de chaque carte à son aperçu PNG dans `cartes/<projet>/apercus/`. Une carte modale peut avoir deux fichiers (recto, verso). Ajouter une ligne à chaque nouveau proxy, puis relancer le script.

## Images et données

Les images, coûts et types viennent de [Scryfall](https://scryfall.com), chargés par le navigateur puis gardés en cache 30 jours. L'impression française la plus récente est utilisée quand elle existe, sinon l'image anglaise. Le proxy personnel passe avant les deux ; la fiche d'une carte permet de voir l'image officielle.

## Atelier des cartes illustrées

Ouvrir [atelier.html](atelier.html) pour parcourir les créations personnelles sans requête à Scryfall. Le sélecteur reprend tous les projets actifs. Un projet sans visuel affiche un état vide. Les exemplaires identiques sont regroupés par défaut. La fiche permet de parcourir les cartes avec les flèches et de changer de face avec R. Le Jardinier budoka est une carte à inversion, représentée par deux vues. Les deux terrains modaux ont chacun un recto et un verso.

Après ajout des SVG, des aperçus PNG et des associations dans proxies.json, exécuter `python3 visualiseur/generer.py` depuis la racine avec Python 3.10+ et Pillow. Conserver album.js avec la page. Pour exporter une page autonome avec miniatures intégrées, exécuter `python3 visualiseur/atelier.py /tmp/Atelier-Commander.html`. La version du dépôt utilise les PNG en vue agrandie. La version autonome agrandit les miniatures pour limiter le poids sur téléphone.

## Mise à jour automatique

L'action GitHub [Visualiseur](../.github/workflows/visualiseur.yml) tourne à chaque envoi sur `main` qui touche `decks/`, `cartes/`, `foilwick/registry.json` ou `visualiseur/`. On peut aussi la lancer à la main depuis l'onglet Actions.

1. `visualiseur/verifier.py` contrôle les proxies. L'action échoue si `proxies.json` cite un aperçu absent. Elle affiche un avertissement pour chaque aperçu du catalogue `cartes/*/README.md` qui n'est associé à aucune carte.
2. `visualiseur/generer.py` régénère `donnees.json`, `album.js` et les miniatures manquantes.
3. Si quelque chose a changé, l'action l'enregistre dans `main` puis relance GitHub Pages.

Une nouvelle liste de deck apparaît donc toute seule. Un nouveau proxy doit toujours être associé à sa carte dans `proxies.json` : l'avertissement signale l'oubli. Les miniatures ne sont créées qu'une fois par aperçu, puisque chaque version d'aperçu porte un nouveau nom.
