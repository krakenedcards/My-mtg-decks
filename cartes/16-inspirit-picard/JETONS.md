# Jetons à illustrer — 16-inspirit-picard

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.1](../../decks/16-inspirit-picard/v0.1.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Borg | 1/1 | incolore | — | 2 | oui |
| Eldrazi | 10/10 | incolore | — | 1 | oui |
| Myr | 1/1 | incolore | — | 1 | oui |
| Mécanoptère | 1/1 | incolore | Vol | 2 | oui |
| Mécanoptère | 1/1 | bleu | Vol | 1 | oui |
| Officer | 1/1 | rouge | — | 2 | oui |
| Éléphant | 3/3 | vert | — | 1 | oui |
| Indice | — | incolore | {2}, sacrifiez cet artefact : Piochez une carte. | 2 | oui |

## Borg — 1/1

- Clé : `Jeton/c_1_1_a_borg`
- Ligne de type : Créature-artefact-jeton : borg (anglais : Token Artifact Creature Borg)
- Couleur : incolore
- Proxy : `promethee-094-v01`
- Créé par : Class-4 Tactical Cube, Type-03 Borg Vessel

## Eldrazi — 10/10

- Clé : `Jeton/c_10_10_eldrazi`
- Ligne de type : Créature-jeton : eldrazi (anglais : Token Creature Eldrazi)
- Couleur : incolore
- Proxy : `promethee-100-v01`
- Créé par : Idole de l'oubli (Idol of Oblivion)
  - Idole de l'oubli : « {8}, {T}, sacrifiez l'Idole de l'oubli : Créez un jeton de créature 10/10 incolore Eldrazi. »

## Myr — 1/1

- Clé : `Jeton/c_1_1_a_myr`
- Ligne de type : Créature-artefact-jeton : myr (anglais : Token Artifact Creature Myr)
- Couleur : incolore
- Proxy : `promethee-099-v01`
- Créé par : Sphère de bataille myr (Myr Battlesphere)
  - Sphère de bataille myr : « Quand la Sphère de bataille myr arrive sur le champ de bataille, créez quatre jetons de créature-artefact 1/1 incolore Myr. »

## Mécanoptère — 1/1

- Clé : `Jeton/c_1_1_a_thopter_flying`
- Ligne de type : Créature-artefact-jeton : mécanoptère (anglais : Token Artifact Creature Thopter)
- Couleur : incolore
- Texte :
  > Vol
- Proxy : `promethee-097-v01`
- Créé par : Sai, maître mécanoptériste (Sai, Master Thopterist), Gredine à voltigeurs (Whirler Rogue)
  - Sai, maître mécanoptériste : « À chaque fois que vous lancez un sort d'artefact, créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »
  - Gredine à voltigeurs : « Quand la Gredine à voltigeurs arrive sur le champ de bataille, créez deux jetons de créature-artefact 1/1 incolore Mécanoptère avec le vol. »

## Mécanoptère — 1/1

- Clé : `Jeton/u_1_1_a_thopter_flying`
- Ligne de type : Créature-artefact-jeton : mécanoptère (anglais : Token Artifact Creature Thopter)
- Couleur : bleu
- Texte :
  > Vol
- Proxy : `promethee-098-v01`
- Créé par : Sphinge écailleuse (Sharding Sphinx)
  - Sphinge écailleuse : « À chaque fois qu'une créature-artefact que vous contrôlez inflige des blessures de combat à un joueur, vous pouvez mettre en jeu un jeton de créature-artefact 1/1 bleue Mécanoptère avec le vol. »

## Officer — 1/1

- Clé : `Jeton/r_1_1_officer`
- Ligne de type : Créature-jeton : officer (anglais : Token Creature Officer)
- Couleur : rouge
- Proxy : `promethee-095-v01`
- Créé par : Shuttlecraft Galileo, U.S.S. Enterprise-A, Free Spirit

## Éléphant — 3/3

- Clé : `Jeton/g_3_3_elephant`
- Ligne de type : Créature-jeton : éléphant (anglais : Token Creature Elephant)
- Couleur : vert
- Proxy : `promethee-101-v01`
- Créé par : Cadeau généreux (Generous Gift)
  - Cadeau généreux : « Son contrôleur crée un jeton de créature 3/3 verte Éléphant. »

## Indice

- Clé : `Jeton/c_a_clue_draw`
- Ligne de type : Artefact-jeton : indice (anglais : Token Artifact Clue)
- Couleur : incolore
- Texte :
  > {2}, sacrifiez cet artefact : Piochez une carte.
- Proxy : `promethee-096-v01`
- Créé par : Inspecteur postulant (Novice Inspector), Inspectrice de Thraben (Thraben Inspector)
  - Inspecteur postulant : « (Créez un jeton Indice. »
  - Inspectrice de Thraben : « (Créez un jeton d'artefact incolore Indice avec « {2}, sacrifiez cet artefact : Piochez une carte. »
