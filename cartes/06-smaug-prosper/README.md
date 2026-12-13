# Le Trésor du dragon · cadre v01 (maquette)

Cadre pleine illustration sans bordure pour [Smaug / Prosper](../../decks/06-smaug-prosper/v0.1.md), deck rouge-noir des Trésors. Même gabarit que les autres proxies du dépôt : 630 × 880 (63 × 88 mm), illustration sur toute la carte, cartouche de titre et coût de mana en haut, ligne de type et boîte de texte en bas.

Les illustrations actuelles sont **provisoires** (fonds générés pour juger le cadre) : rien n'est encore à imprimer, et ces cartes ne figurent pas dans le visualiseur.

| Carte | Assemblage | Aperçu |
|---|---|---|
| Cadre seul | [SVG](cadres/tresor-v01.svg) | [PNG](apercus/cadre-tresor-v01.png) |
| Prosper, lié au grimoire | [SVG](cartes/prosper-v01.svg) | [PNG](apercus/prosper-v01.png) |
| Jeton Trésor | [SVG](cartes/jeton-tresor-v01.svg) | [PNG](apercus/jeton-tresor-v01.png) |

## Éléments du cadre

- **Titre** : lingot d'obsidienne biseauté, filet d'or et liseré braise, pièce frappée d'un œil de dragon à gauche, nom en or, coût de mana à droite.
- **Ligne de type** : lingot d'or massif, texte brun gravé.
- **Boîte de texte** : obsidienne translucide (90 %), double filet or et braise, pièce-rivet au centre du bas, petite pile de pièces au coin gauche.
- **Force / endurance** : grand doublon crénelé en bas à droite.
- Hauteur de la boîte réglable par carte (paramètre `haut` de `outils/cadre.py`) : 520 pour un texte long, 600 pour un texte court.

Couleurs : or `#f4c862` → `#7d4b10`, obsidienne `#2b0f0b` → `#0a0303`, braise `#e2521d`. Police Liberation Serif, comme les autres projets.

## Consignes pour les illustrations

- Format portrait 1260 × 1760 (ou plus, même rapport 5:7), pleine carte, sans texte ni cadre.
- Zones couvertes : bande du haut (0 à 80 px sur 880) et tout le bas à partir de 520 à 600 px. Garder visages et sujet principal entre 90 et 500 px de haut.
- Ambiance commune : antre de dragon, or et pièces qui débordent, lumière chaude de braise dans l'obscurité, rouge et noir. Chaque carte doit montrer au moins un trésor (pièces, coffre, lingot, joyau) pour garder le fil du deck.
- Le bas de l'image peut être un tas d'or : il apparaît sur les bords de la boîte de texte.

## Régénérer

```sh
python3 outils/cadre.py            # SVG
node outils/rendu.cjs "$PWD/cartes/prosper-v01.svg" "$PWD/apercus/prosper-v01.png"
```

Textes français adaptés de l'Oracle de Prosper, Tome-Bound ; à vérifier sur Scryfall avant impression.
