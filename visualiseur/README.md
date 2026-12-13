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
