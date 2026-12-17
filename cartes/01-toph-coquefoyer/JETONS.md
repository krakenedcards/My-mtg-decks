# Jetons à illustrer — 01-toph-coquefoyer

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.9](../../decks/01-toph-coquefoyer/v0.9.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Bête | 3/3 | vert | — | 1 | oui |
| Bête | 4/4 | vert | — | 1 | oui |
| Forêt et Dryade | 1/1 | vert | ({T} : Ajoutez {G}.) | 1 | oui |
| Forêt et Tentacule | 3/3 | vert | (Ce jeton a « {T} : Ajoutez {G}. » Il est affecté par le… | 1 | oui |
| Héros | 1/1 | incolore | — | 1 | oui |
| Ours | 4/4 | vert | — | 1 | oui |
| Plante | 0/1 | vert | — | 1 | oui |
| Élémental | */* | vert | — | 1 | oui |
| Élémental | 5/3 | vert | — | 1 | oui |
| Indice | — | incolore | {2}, sacrifiez cet artefact : Piochez une carte. | 1 | oui |

## Bête — 3/3

- Clé : `Jeton/g_3_3_beast`
- Ligne de type : Créature-jeton : bête (anglais : Token Creature Beast)
- Couleur : vert
- Proxy : `jeton-toph-g-3-3-beast-v01`
- Créé par : Réveiller la bête (Beast Within)
  - Réveiller la bête : « Son contrôleur crée un jeton de créature 3/3 verte Bête. »

## Bête — 4/4

- Clé : `Jeton/g_4_4_beast`
- Ligne de type : Créature-jeton : bête (anglais : Token Creature Beast)
- Couleur : vert
- Proxy : `jeton-toph-g-4-4-beast-v01`
- Créé par : Baloths déchaînés (Rampaging Baloths)
  - Baloths déchaînés : « PiétinementToucheterre — À chaque fois qu'un terrain arrive sur le champ de bataille sous votre contrôle, vous pouvez mettre sur le champ de bataille un jeton de créature 4/4 verte Bête. »

## Forêt et Dryade — 1/1

- Clé : `Jeton/g_1_1_forest_dryad`
- Ligne de type : Créature-terrain-jeton : forêt et dryade (anglais : Token Land Creature Forest Dryad)
- Couleur : vert
- Texte :
  > ({T} : Ajoutez {G}.)
- Proxy : `jeton-toph-g-1-1-forest-dryad-v01`
- Créé par : Éveil des bois (Awaken the Woods)
  - Éveil des bois : « Créez X jetons de créature-terrain 1/1 verte Forêt et Dryade. »

## Forêt et Tentacule — 3/3

- Clé : `Jeton/g_3_3_forest_tentacle`
- Ligne de type : Créature-terrain-jeton : forêt et tentacule (anglais : Token Land Creature Forest Tentacle)
- Couleur : vert
- Texte :
  > (Ce jeton a « {T} : Ajoutez {G}. » Il est affecté par le mal d'invocation jusqu'à votre prochain tour.)
- Proxy : `jeton-toph-g-3-3-forest-tentacle-v01`
- Créé par : Verdant Kraken

## Héros — 1/1

- Clé : `Jeton/c_1_1_hero`
- Ligne de type : Créature-jeton : héros (anglais : Token Creature Hero)
- Couleur : incolore
- Proxy : `jeton-toph-c-1-1-hero-v01`
- Créé par : Zanarkand, Ancient Metropolis // Lasting Fayth

## Ours — 4/4

- Clé : `Jeton/g_4_4_bear`
- Ligne de type : Créature-jeton : ours (anglais : Token Creature Bear)
- Couleur : vert
- Proxy : `jeton-toph-g-4-4-bear-v01`
- Créé par : Le Roi de la Terre (The Earth King)
  - Le Roi de la Terre : « Quand Le Roi de la Terre arrive, créez un jeton de créature 4/4 verte Ours. »

## Plante — 0/1

- Clé : `Jeton/g_0_1_plant`
- Ligne de type : Créature-jeton : plante (anglais : Token Creature Plant)
- Couleur : vert
- Proxy : `jeton-toph-g-0-1-plant-v01`
- Créé par : Vengeur de Zendikar (Avenger of Zendikar)
  - Vengeur de Zendikar : « Quand le Vengeur de Zendikar arrive sur le champ de bataille, créez un jeton de créature 0/1 verte Plante pour chaque terrain que vous contrôlez. »

## Élémental — */*

- Clé : `Jeton/g_x_x_elemental`
- Ligne de type : Créature-jeton : élémental (anglais : Token Creature Elemental)
- Couleur : vert
- Proxy : `jeton-toph-g-x-x-elemental-v01`
- Créé par : Budoka Gardener // Dokai, Weaver of Life

## Élémental — 5/3

- Clé : `Jeton/g_5_3_elemental`
- Ligne de type : Créature-jeton : élémental (anglais : Token Creature Elemental)
- Couleur : vert
- Proxy : `jeton-toph-g-5-3-elemental-v01`
- Créé par : Titania, protectrice d'Argoth (Titania, Protector of Argoth)
  - Titania, protectrice d'Argoth : « À chaque fois qu'un terrain que vous contrôlez est mis dans un cimetière depuis le champ de bataille, créez un jeton de créature 5/3 verte Élémental. »

## Indice

- Clé : `Jeton/c_a_clue_draw`
- Ligne de type : Artefact-jeton : indice (anglais : Token Artifact Clue)
- Couleur : incolore
- Texte :
  > {2}, sacrifiez cet artefact : Piochez une carte.
- Proxy : `jeton-toph-c-a-clue-draw-v01`
- Créé par : Traqueuse infatigable (Tireless Tracker)
  - Traqueuse infatigable : « (Mettez sur le champ de bataille un jeton d'artefact incolore Indice avec « {2}, sacrifiez cet artefact : Piochez une carte. À chaque fois que vous sacrifiez un indice, mettez un marqueur +1/+1 sur la Traqueuse infatigable. »

## Marqueurs de joueur

Le joueur possède ces marqueurs (ils ne sont pas sur un permanent). Un proxy par deck suffit, avec le nombre écrit à côté ou des dés. Clé dans `visualiseur/proxies.json` : le nom du marqueur, sans « Jeton/ » (par exemple `"Énergie": "energie-v01"`).

| Marqueur | Clé | Cartes qui l’utilisent | Proxy |
|---|---|---|---|
| Expérience | `Expérience` | 1 | oui |

### Expérience

- Clé : `Expérience`
- Rôle : Marqueur expérience. Le joueur le reçoit et ne le perd pas ; seules les cartes qui comptent l’expérience l’utilisent.
- Illustration : symbole du marqueur bien lisible (éclair pour l’énergie, étoile ou insigne pour l’expérience), dans la direction artistique du deck ; pas de ligne de type ni de force/endurance.
- Proxy : `experience-v01`
- Utilisé par : Toph, Earthbending Master
