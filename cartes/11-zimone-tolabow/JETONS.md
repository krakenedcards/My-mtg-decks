# Jetons à illustrer — 11-zimone-tolabow

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/11-zimone-tolabow/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Bête | 3/3 | vert | — | 1 | à faire |
| Drakôn | 2/2 | bleu | Vol | 1 | à faire |
| Forêt et Dryade | 1/1 | vert | ({T} : Ajoutez {G}.) | 1 | à faire |
| Fractale | 0/0 | vert, bleu | — | 1 | à faire |
| Grand singe | 3/3 | vert | — | 1 | à faire |
| Limon | */* | vert | — | 1 | à faire |
| Loutre | 1/1 | bleu, rouge | Prouesse | 1 | à faire |
| Mécanoptère | 1/1 | incolore | Vol | 1 | à faire |
| Parasite | 1/1 | noir, vert | Quand cette créature meurt, vous gagnez 1 point de vie. | 1 | à faire |

## Bête — 3/3

- Clé : `Jeton/g_3_3_beast`
- Ligne de type : Créature-jeton : bête (anglais : Token Creature Beast)
- Couleur : vert
- Créé par : Réveiller la bête (Beast Within)
  - Réveiller la bête : « Son contrôleur crée un jeton de créature 3/3 verte Bête. »

## Drakôn — 2/2

- Clé : `Jeton/u_2_2_drake_flying`
- Ligne de type : Créature-jeton : drakôn (anglais : Token Creature Drake)
- Couleur : bleu
- Texte :
  > Vol
- Créé par : Talrand, invocateur céleste (Talrand, Sky Summoner)
  - Talrand, invocateur céleste : « À chaque fois que vous lancez un sort d'éphémère ou de rituel, créez un jeton de créature 2/2 bleue Drakôn avec le vol. »

## Forêt et Dryade — 1/1

- Clé : `Jeton/g_1_1_forest_dryad`
- Ligne de type : Créature-terrain-jeton : forêt et dryade (anglais : Token Land Creature Forest Dryad)
- Couleur : vert
- Texte :
  > ({T} : Ajoutez {G}.)
- Créé par : Éveil des bois (Awaken the Woods)
  - Éveil des bois : « Créez X jetons de créature-terrain 1/1 verte Forêt et Dryade. »

## Fractale — 0/0

- Clé : `Jeton/gu_0_0_fractal`
- Ligne de type : Créature-jeton : fractale (anglais : Token Creature Fractal)
- Couleur : vert, bleu
- Créé par : Deekah, théoricienne fractale (Deekah, Fractal Theorist)
  - Deekah, théoricienne fractale : « Sorcellerie — À chaque fois que vous lancez ou copiez un sort d'éphémère ou de rituel, créez un jeton de créature 0/0 verte et bleue Fractale. »

## Grand singe — 3/3

- Clé : `Jeton/g_3_3_ape`
- Ligne de type : Créature-jeton : grand singe (anglais : Token Creature Ape)
- Couleur : vert
- Créé par : Pongidification (Pongify)
  - Pongidification : « Le contrôleur de cette créature met en jeu un jeton de créature 3/3 verte Grand singe. »

## Limon — */*

- Clé : `Jeton/g_x_x_ooze`
- Ligne de type : Créature-jeton : limon (anglais : Token Creature Ooze)
- Couleur : vert
- Créé par : Genèse gélatineuse (Gelatinous Genesis)
  - Genèse gélatineuse : « Créez X jetons de créature X/X verte Limon. »

## Loutre — 1/1

- Clé : `Jeton/ur_1_1_otter_prowess`
- Ligne de type : Créature-jeton : loutre (anglais : Token Creature Otter)
- Couleur : bleu, rouge
- Texte :
  > Prouesse
- Créé par : Tolabow, Loch Rascal

## Mécanoptère — 1/1

- Clé : `Jeton/c_1_1_a_thopter_flying`
- Ligne de type : Créature-artefact-jeton : mécanoptère (anglais : Token Artifact Creature Thopter)
- Couleur : incolore
- Texte :
  > Vol
- Créé par : Marcheur porte-hangars (Hangarback Walker)
  - Marcheur porte-hangars : « Le Marcheur porte-hangars arrive sur le champ de bataille avec X marqueurs +1/+1 sur lui.Quand le Marcheur porte-hangars meurt, mettez sur le champ de bataille un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol pour chaque marqueur +1/+1 sur le Marcheur porte-hangars.{1}, {T} : Mettez un marqueur +1/+1 sur le Marcheur porte-hangars. »

## Parasite — 1/1

- Clé : `Jeton/bg_1_1_pest_lifegain`
- Ligne de type : Créature-jeton : parasite (anglais : Token Creature Pest)
- Couleur : noir, vert
- Texte :
  > Quand cette créature meurt, vous gagnez 1 point de vie.
- Créé par : Infestation de parasites (Pest Infestation)
  - Infestation de parasites : « Créez deux fois X jetons de créature 1/1 noire et verte Parasite avec « Quand cette créature meurt, vous gagnez 1 point de vie. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Blue Sun's Twilight, Doppelgang
