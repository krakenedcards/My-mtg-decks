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

## Jetons

Un jeton est associé à un deck dès qu'au moins une carte de la liste peut le créer, y compris pour un adversaire (Beast Within, Generous Gift…).

```sh
python3 visualiseur/jetons.py
```

Le script lit toutes les versions de `decks/`, cherche chaque carte dans les scripts du projet [Forge](https://github.com/Card-Forge/forge) (jetons créés, investigation, amasser, arme vivante, fabrication…) et reprend les textes français officiels de ses traductions. Il télécharge Forge au premier lancement (clone Git partiel dans `.cache/`, ignoré par Git), puis écrit :

- `jetons.json` : la description de chaque jeton (nom et ligne de type en français, couleurs, force/endurance, texte) et, pour chaque version de deck, les jetons et leurs cartes sources ;
- `cartes/<projet>/JETONS.md` : la fiche des jetons à illustrer pour la liste active, avec la clé à utiliser dans `proxies.json` et les phrases françaises des cartes sources.

Les copies-jetons (Myriad, Mirrorworks, Pack Rat…) sont listées à part : elles utilisent le proxy de la carte copiée.

Un proxy de jeton s'enregistre comme une carte, avec la clé `Jeton/<identifiant>` : `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"` dans la rubrique du projet de `proxies.json`. Dans l'onglet Cartes, la rubrique « Jetons » montre le proxy s'il existe, sinon l'image officielle d'un jeton équivalent sur Scryfall, sinon une fiche texte. L'onglet Statistiques compte les jetons avec proxy, et l'export impression ajoute un exemplaire de chaque jeton qui a un proxy (case à cocher). L'action GitHub relance le recensement à chaque envoi, avant `generer.py`.

Les marqueurs du joueur (énergie, expérience) sont recensés de la même façon : une carte en fait partie dès que son texte Oracle parle de {E}, de marqueur d'énergie ou de marqueur d'expérience. Ils sont listés dans `jetons.json` (`marqueurs` de chaque version) et dans la rubrique « Marqueurs de joueur » de `JETONS.md`. Leur proxy s'enregistre avec le nom du marqueur comme clé, sans « Jeton/ » : `"Énergie": "energie-fma-v02"`, `"Expérience": "experience-v01"`. Le visualiseur les montre avec les jetons (fiche « Proxy à illustrer » tant qu'il n'y a pas d'image), l'export impression en ajoute un exemplaire, et le goldfish affiche le proxy dans la pastille du compteur.

## Images et données

Les images, coûts et types viennent de [Scryfall](https://scryfall.com), chargés par le navigateur puis gardés en cache 30 jours. L'impression française la plus récente est utilisée quand elle existe, sinon l'image anglaise. Le proxy personnel passe avant les deux ; la fiche d'une carte permet de voir l'image officielle.

## Mise à jour automatique

L'action GitHub [Visualiseur](../.github/workflows/visualiseur.yml) tourne à chaque envoi sur `main` qui touche `decks/`, `cartes/`, `foilwick/registry.json` ou `visualiseur/`. On peut aussi la lancer à la main depuis l'onglet Actions.

1. `visualiseur/verifier.py` contrôle les proxies. L'action échoue si `proxies.json` cite un aperçu absent. Elle affiche un avertissement pour chaque aperçu du catalogue `cartes/*/README.md` qui n'est associé à aucune carte.
2. `visualiseur/generer.py` régénère `donnees.json` et les miniatures manquantes.
3. Si quelque chose a changé, l'action l'enregistre dans `main` puis relance GitHub Pages.

Une nouvelle liste de deck apparaît donc toute seule. Un nouveau proxy doit toujours être associé à sa carte dans `proxies.json` : l'avertissement signale l'oubli. Elle crée aussi `versions.json` (toutes les versions d'aperçu de chaque carte, pour la page Versions) et les miniatures de toutes ces versions. Une miniature est recréée dès que son aperçu PNG change, même réexporté sous le même nom : `miniatures/sources.json` garde l'empreinte de chaque aperçu, et l'adresse de la miniature change pour vider le cache du navigateur.

## Page Simulations

`simulations.html` (https://krakenedcards.github.io/My-mtg-decks/visualiseur/simulations.html) affiche les résultats du dossier `simulation/` : parties Forge (classement avec intervalle de confiance à 95 %, face-à-face, durée des parties, versions jouées), modèle heuristique (classement, notes, matrices) et comparaison des deux. Onglets accessibles par `#tiers` (tier list S à D, d'après Forge ou le modèle), `#forge`, `#modele` et `#comparaison`.

```sh
python3 visualiseur/simulations.py
```

Le script lit `simulation/profils.json`, `resultats.md`, les deux CSV et les résumés JSON de `simulation/forge/*/logs/`, puis écrit `visualiseur/simulations.json`. L'objet `resume` de ce fichier donne, par configuration (`01a`, `01b`…), les chiffres du modèle et les victoires Forge en duel et à quatre, pour les autres pages. L'action GitHub le relance à chaque envoi qui touche `simulation/`.

## Duels de proxies

`duels.html` (https://krakenedcards.github.io/My-mtg-decks/visualiseur/duels.html) classe les proxies par duels. Le bouton « Nouveau duel aléatoire » tire deux proxies (tous les decks ou un seul) ; on clique sur le préféré (ou ← / →, ↓ pour égalité, Espace pour passer). Les proxies sont rangés en tier list S à D selon un modèle de Bradley-Terry calculé sur tous les duels : S = 10 % du haut, A = 20 %, B = 40 %, C = 20 %, D = 10 % du bas, parmi ceux qui ont au moins un duel. Le tirage favorise les proxies qui ont peu de duels et les adversaires de niveau proche.

`generer.py` écrit `duels.json` : un élément par image de proxy (recto et verso éventuel), avec une empreinte SHA-1 des PNG. Chaque duel enregistre les empreintes des deux proxies. Quand un proxy est régénéré (nouvelle version dans `proxies.json` ou PNG retouché), son empreinte change et la page efface ses duels : il repart de zéro. La section « Mon avis » range les proxies à la main en quatre catégories : Bravo (le design plaît, on tient quelque chose), Chemin (le design plaît, bonne voie), Mouais (pas horrible mais à revoir) et Non (pas possible). On choisit sous chaque carte du duel ou dans la fiche d'un proxy ; un second clic retire la catégorie. Un proxy régénéré perd aussi sa catégorie. Duels et catégories restent dans le navigateur (localStorage) ; « Exporter mes duels » et « Importer des duels » permettent de passer d'un appareil à l'autre.

## Export impression

Dans l'onglet Cartes d'un deck qui a des proxies, le bouton « Export impression » produit un ZIP prêt pour les imprimeurs de cartes personnalisées :

- une image par face de proxy, rendue depuis l'assemblage SVG à 300 dpi avec les polices Liberation embarquées (`polices/`, licence OFL), ou depuis l'aperçu PNG si le SVG manque ;
- taille de coupe 750 × 1050 px (63,5 × 88,9 mm) et fond perdu en miroir : 822 × 1122 px pour MakePlayingCards / PrinterStudio, 825 × 1125 px pour DriveThruCards ;
- par défaut, le cadre et le texte sont réduits autour du centre (souvent de 5 à 10 %) pour tenir dans la zone de sécurité, 3 mm à l'intérieur de la coupe ; l'illustration de fond et les bandes qui vont d'un bord à l'autre restent à pleine taille. La case « Ramener les cadres dans la zone de sécurité » rend les cadres d'origine. Les SVG du dépôt ne sont pas modifiés ;
- la quantité à commander en tête de chaque nom de fichier, `quantites.csv`, `sans-proxy.txt` et `LISEZMOI.txt`.

Les deux commandants et, pour Toph et Coquefoyer, une seule carte Plaine / Marais sont inclus. Les dos de cartes ne le sont pas. Tout se fait dans le navigateur ; JSZip est chargé depuis cdnjs au premier export.

## Page Versions : choisir le proxy

`versions.html` montre toutes les versions d'aperçu de chaque carte. Le bouton « Choisir comme proxy » modifie `visualiseur/proxies.json` sur `main` par l'API GitHub (un commit par choix), ce qui relance la régénération. Il faut un jeton fine-grained limité à ce dépôt avec la permission « Contents » en lecture et écriture ; la page le demande au premier choix et le garde dans le navigateur (localStorage).

Les pages lisent aussi `visualiseur/proxies.json` en direct sur GitHub (`direct.js`, API GitHub, branche `main`) à chaque ouverture : un changement de version choisi depuis la page Versions s'affiche tout de suite, sans attendre la régénération ni GitHub Pages. Les images viennent de `versions.json`, qui contient toutes les versions publiées. Si GitHub ne répond pas, ou si un fichier n'est pas encore publié, les pages gardent les données générées.

## Goldfish (tester un deck seul)

`goldfish.html` (+ `goldfish.js`, `goldfish.css`) : table de jeu pensée pour le téléphone, pour tester un deck sans adversaire avec ses proxies (image Scryfall française à défaut). Adresse : https://krakenedcards.github.io/My-mtg-decks/visualiseur/goldfish.html (`#01/1` ouvre directement le deck 01 avec son deuxième commandant).

Automatismes : mélange et main de 7, mulligan de Londres (premier gratuit, cartes à mettre dessous présélectionnées), dégagement et pioche à chaque tour, un terrain par tour, terrains qui arrivent engagés (fastlands, slowlands, checklands, shocklands gérés), fetchlands (meilleur terrain choisi selon les couleurs demandées par la main), paiement automatique du mana avec les sources dégagées (Trésors en dernier), coûts X, taxe de commandant, commandant renvoyé en zone de commandement, compagnon (mise en main pour {3}), rappels des capacités déclenchées (entretien, fin de tour, atterrissage, lancement, attaque, arrivée), jetons du deck proposés quand leur carte source arrive, attaque avec calcul des dégâts (vigilance, double initiative, blessures de commandant), victoire au tour N, annulation illimitée, partie reprise après fermeture de la page.

Les règles des cartes viennent de Scryfall (texte Oracle, mana produit) et sont lues dans le navigateur ; les choix de proxies sont lus en direct comme dans le visualiseur (`direct.js`). Statistiques par commandant (tour moyen de victoire, tour du commandant, mana au tour 4, mulligans) et simulation de 10 000 mains de départ, gardées dans le navigateur (`localStorage`).

Textes en français : `textes-fr.json`, produit par `python3 visualiseur/textes_fr.py` (relancé par l'action GitHub après `generer.py`). Il reprend les traductions officielles de Forge et, pour les cartes sans version française (Worzel, Ajani résolu, Voies de Jace, Rulebreakers…), les traductions faites à la main dans `textes-fr-manuels.json` (à compléter si une nouvelle carte sort sans traduction : le script liste les faces sans texte français). Ordre d'affichage : traduction manuelle, texte imprimé français de Scryfall, Forge, puis Oracle anglais.
