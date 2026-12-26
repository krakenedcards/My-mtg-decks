# Jetons à illustrer — 05-killian-eriette

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/05-killian-eriette/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Encrelin | 2/1 | blanc, noir | Vol | 1 | oui |
| Pégase | 2/2 | blanc | Vol | 1 | oui |
| Contrat | — | blanc | Enchanter : créature · À chaque fois que la créature ench… | 1 | oui |

## Encrelin — 2/1

- Clé : `Jeton/wb_2_1_inkling_flying`
- Ligne de type : Créature-jeton : encrelin (anglais : Token Creature Inkling)
- Couleur : blanc, noir
- Texte :
  > Vol
- Proxy : `conte-jeton-wb-2-1-inkling-flying-v01`
- Créé par : Obstruction du forum (Forum Filibuster)
  - Obstruction du forum : « Au début de votre entretien, créez un jeton de créature 2/1 blanche et noire Encrelin avec le vol. »

## Pégase — 2/2

- Clé : `Jeton/w_2_2_pegasus_flying`
- Ligne de type : Créature-jeton : pégase (anglais : Token Creature Pegasus)
- Couleur : blanc
- Texte :
  > Vol
- Proxy : `conte-jeton-w-2-2-pegasus-flying-v01`
- Créé par : Archonte de la grâce solaire (Archon of Sun's Grace)
  - Archonte de la grâce solaire : « Constellation — À chaque fois qu'un enchantement arrive sur le champ de bataille sous votre contrôle, créez un jeton de créature 2/2 blanche Pégase avec le vol. »

## Contrat

- Clé : `Jeton/contract`
- Ligne de type : Enchantement-jeton : aura (anglais : Token Enchantment Aura)
- Couleur : blanc
- Texte :
  > Enchanter : créature
  > À chaque fois que la créature enchantée attaque, elle gagne +2/+0 jusqu'à la fin du tour si elle attaque un de vos adversaires. Sinon, son contrôleur perd 2 points de vie.
- Proxy : `conte-jeton-contract-v01`
- Créé par : Scriv, l'obligateur (Scriv, the Obligator)
  - Scriv, l'obligateur : « À chaque fois que Scriv arrive ou attaque, créez un jeton d'enchantement blanc Aura appelé Contrat attaché à une créature ciblée qu'un adversaire contrôle. »
