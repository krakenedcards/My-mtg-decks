# Jetons à illustrer — 07-azula-tasha

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/07-azula-tasha/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Démon | 3/3 | noir | — | 1 | à faire |
| Maléfique | — | incolore | Enchanter : créature · La créature enchantée gagne +1/+1.… | 1 | à faire |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 1 | à faire |

## Démon — 3/3

- Clé : `Jeton/b_3_3_demon`
- Ligne de type : Créature-jeton : démon (anglais : Token Creature Demon)
- Couleur : noir
- Créé par : Tasha, la reine sorcière (Tasha, the Witch Queen)
  - Tasha, la reine sorcière : « À chaque fois que vous lancez un sort que vous ne possédez pas, créez un jeton de créature 3/3 noire Démon. »

## Maléfique

- Clé : `Jeton/role_wicked`
- Ligne de type : Enchantement-jeton : aura et rôle (anglais : Token Enchantment Aura Role)
- Couleur : incolore
- Texte :
  > Enchanter : créature
  > La créature enchantée gagne +1/+1.
  > Quand ce jeton est mis dans un cimetière, chaque adversaire perd 1 point de vie.
- Créé par : Même pas morte (Not Dead After All)
  - Même pas morte : « Jusqu'à la fin du tour, une créature ciblée que vous contrôlez acquiert « Quand cette créature meurt, renvoyez-la sur le champ de bataille engagée sous le contrôle de son propriétaire, puis créez un jeton de rôle Maléfique qui lui est attaché. »

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Créé par : Gonti, ministre de la Nuit (Gonti, Night Minister)
  - Gonti, ministre de la Nuit : « À chaque fois qu'un joueur lance un sort qu'il ne possède pas, ce joueur crée un jeton Trésor. »
