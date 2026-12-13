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

## Mise à jour automatique

L'action GitHub [Visualiseur](../.github/workflows/visualiseur.yml) tourne à chaque envoi sur `main` qui touche `decks/`, `cartes/`, `foilwick/registry.json` ou `visualiseur/`. On peut aussi la lancer à la main depuis l'onglet Actions.

1. `visualiseur/verifier.py` contrôle les proxies. L'action échoue si `proxies.json` cite un aperçu absent. Elle affiche un avertissement pour chaque aperçu du catalogue `cartes/*/README.md` qui n'est associé à aucune carte.
2. `visualiseur/generer.py` régénère `donnees.json` et les miniatures manquantes.
3. Si quelque chose a changé, l'action l'enregistre dans `main` puis relance GitHub Pages.

Une nouvelle liste de deck apparaît donc toute seule. Un nouveau proxy doit toujours être associé à sa carte dans `proxies.json` : l'avertissement signale l'oubli. Les miniatures ne sont créées qu'une fois par aperçu, puisque chaque version d'aperçu porte un nouveau nom.

## Page Simulations

`simulations.html` (https://krakenedcards.github.io/My-mtg-decks/visualiseur/simulations.html) affiche les résultats du dossier `simulation/` : parties Forge (classement avec intervalle de confiance à 95 %, face-à-face, durée des parties, versions jouées), modèle heuristique (classement, notes, matrices) et comparaison des deux. Onglets accessibles par `#tiers` (tier list S à D, d'après Forge ou le modèle), `#forge`, `#modele` et `#comparaison`.

```sh
python3 visualiseur/simulations.py
```

Le script lit `simulation/profils.json`, `resultats.md`, les deux CSV et les résumés JSON de `simulation/forge/*/logs/`, puis écrit `visualiseur/simulations.json`. L'objet `resume` de ce fichier donne, par configuration (`01a`, `01b`…), les chiffres du modèle et les victoires Forge en duel et à quatre, pour les autres pages. L'action GitHub le relance à chaque envoi qui touche `simulation/`.

## Export impression

Dans l'onglet Cartes d'un deck qui a des proxies, le bouton « Export impression » produit un ZIP prêt pour les imprimeurs de cartes personnalisées :

- une image par face de proxy, rendue depuis l'assemblage SVG à 300 dpi avec les polices Liberation embarquées (`polices/`, licence OFL), ou depuis l'aperçu PNG si le SVG manque ;
- taille de coupe 750 × 1050 px (63,5 × 88,9 mm) et fond perdu en miroir : 822 × 1122 px pour MakePlayingCards / PrinterStudio, 825 × 1125 px pour DriveThruCards ;
- par défaut, le cadre et le texte sont réduits autour du centre (souvent de 5 à 10 %) pour tenir dans la zone de sécurité, 3 mm à l'intérieur de la coupe ; l'illustration de fond et les bandes qui vont d'un bord à l'autre restent à pleine taille. La case « Ramener les cadres dans la zone de sécurité » rend les cadres d'origine. Les SVG du dépôt ne sont pas modifiés ;
- la quantité à commander en tête de chaque nom de fichier, `quantites.csv`, `sans-proxy.txt` et `LISEZMOI.txt`.

Les deux commandants et, pour Toph et Coquefoyer, une seule carte Plaine / Marais sont inclus. Les dos de cartes ne le sont pas. Tout se fait dans le navigateur ; JSZip est chargé depuis cdnjs au premier export.
