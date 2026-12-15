# Jetons à illustrer — 09-abrise-breena

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/09-abrise-breena/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Chat et Bête | 2/2 | blanc | — | 1 | à faire |
| Chat et Soldat | 1/1 | blanc | Vigilance | 1 | à faire |
| Chevalier | 2/2 | blanc | Vigilance | 1 | à faire |
| Soldat | 1/1 | blanc | — | 1 | à faire |

## Chat et Bête — 2/2

- Clé : `Jeton/w_2_2_cat_beast`
- Ligne de type : Créature-jeton : chat et bête (anglais : Token Creature Cat Beast)
- Couleur : blanc
- Créé par : Refuge félidar (Felidar Retreat)
  - Refuge félidar : « • Créez un jeton de créature 2/2 blanche Chat et Bête. »

## Chat et Soldat — 1/1

- Clé : `Jeton/w_1_1_cat_soldier_vigilance`
- Ligne de type : Créature-jeton : chat et soldat (anglais : Token Creature Cat Soldier)
- Couleur : blanc
- Texte :
  > Vigilance
- Créé par : Avant-garde de Brimaz (Vanguard of Brimaz)
  - Avant-garde de Brimaz : « Héroïque — À chaque fois que vous lancez un sort qui cible l'Avant-garde de Brimaz, mettez sur le champ de bataille un jeton de créature 1/1 blanche Chat et Soldat avec la vigilance. »

## Chevalier — 2/2

- Clé : `Jeton/w_2_2_knight_vigilance`
- Ligne de type : Créature-jeton : chevalier (anglais : Token Creature Knight)
- Couleur : blanc
- Texte :
  > Vigilance
- Créé par : Lieutenant de Basri (Basri's Lieutenant)
  - Lieutenant de Basri : « À chaque fois que le Lieutenant de Basri ou une autre créature que vous contrôlez meurt, si elle avait un marqueur +1/+1 sur elle, créez un jeton de créature 2/2 blanche Chevalier avec la vigilance. »

## Soldat — 1/1

- Clé : `Jeton/w_1_1_soldier`
- Ligne de type : Créature-jeton : soldat (anglais : Token Creature Soldier)
- Couleur : blanc
- Créé par : Déployer la flotte (Launch the Fleet)
  - Déployer la flotte : « Jusqu'à la fin du tour, n'importe quel nombre de créatures ciblées gagnent chacune « À chaque fois que cette créature attaque, mettez sur le champ de bataille, engagé et attaquant, un jeton de créature 1/1 blanche Soldat. »
