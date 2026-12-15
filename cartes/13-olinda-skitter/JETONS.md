# Jetons à illustrer — 13-olinda-skitter

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/13-olinda-skitter/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Mercenaire | 1/1 | rouge | {T} : Une créature ciblée que vous contrôlez gagne +1/+0… | 1 | à faire |
| Rat | 1/1 | noir | — | 6 | à faire |
| Rat | 1/1 | noir | Cette créature ne peut pas bloquer. | 5 | à faire |
| Zombie et Gredin | 2/2 | bleu, noir | — | 1 | à faire |
| Maléfique | — | incolore | Enchanter : créature · La créature enchantée gagne +1/+1.… | 2 | à faire |

## Mercenaire — 1/1

- Clé : `Jeton/r_1_1_mercenary_tappump`
- Ligne de type : Créature-jeton : mercenaire (anglais : Token Creature Mercenary)
- Couleur : rouge
- Texte :
  > {T} : Une créature ciblée que vous contrôlez gagne +1/+0 jusqu'à la fin du tour.
- Créé par : Brisechaîne nezumi (Nezumi Linkbreaker)
  - Brisechaîne nezumi : « Quand le Brisechaîne nezumi meurt, créez un jeton de créature 1/1 rouge Mercenaire avec « {T} : Une créature ciblée que vous contrôlez gagne +1/+0 jusqu'à la fin du tour. »

## Rat — 1/1

- Clé : `Jeton/b_1_1_rat`
- Ligne de type : Créature-jeton : rat (anglais : Token Creature Rat)
- Couleur : noir
- Créé par : Envoûteuse bruyante (Chittering Witch), Ronge-moelle (Marrow-Gnawer), Seigneur ogre de quartier insalubre (Ogre Slumlord), Flûteur de rats (Piper of the Swarm), Roi des rats, joueur de flûte pâle (Rat King, Pale Piper), Roi des rats, verministre (Rat King, Verminister)
  - Envoûteuse bruyante : « Quand l'Envoûteuse bruyante arrive sur le champ de bataille, créez un nombre de jetons de créature 1/1 noire Rat égal au nombre d'adversaires que vous avez. »
  - Ronge-moelle : « {T}, Sacrifiez un rat : Mettez en jeu X jetons de créature 1/1 noire Rat, X étant le nombre de rats que vous contrôlez. »
  - Seigneur ogre de quartier insalubre : « À chaque fois qu'une autre créature non-jeton meurt, vous pouvez créer un jeton de créature 1/1 noire Rat. »
  - Flûteur de rats : « {1}{B}, {T} : Créez un jeton de créature 1/1 noire Rat. »
  - Roi des rats, joueur de flûte pâle : « À chaque fois que le Roi des rats ou qu'une autre créature non-jeton que vous contrôlez quitte le champ de bataille, créez un jeton de créature 1/1 noire Rat. »
  - Roi des rats, verministre : « Volatilisation - Au début de votre étape de fin, si un permanent a quitté le champ de bataille sous votre contrôle ce tour-ci, créez un jeton de créature 1/1 noire Rat et mettez un marqueur +1/+1 sur le Roi des rats. »

## Rat — 1/1

- Clé : `Jeton/b_1_1_rat_noblock`
- Ligne de type : Créature-jeton : rat (anglais : Token Creature Rat)
- Couleur : noir
- Texte :
  > Cette créature ne peut pas bloquer.
- Créé par : Boucher de Seigneur Grouilleur (Lord Skitter's Butcher), Seigneur Grouilleur, roi des égouts (Lord Skitter, Sewer King), Colonie emmêlée (Tangled Colony), Envoûteuse des égouts corrompue (Twisted Sewer-Witch), Vermine vorace (Voracious Vermin)
  - Boucher de Seigneur Grouilleur : « • Créez un jeton de créature 1/1 noire Rat avec « Cette créature ne peut pas bloquer. »
  - Seigneur Grouilleur, roi des égouts : « Au début du combat pendant votre tour, créez un jeton de créature 1/1 noire Rat avec « Cette créature ne peut pas bloquer. »
  - Colonie emmêlée : « Quand la Colonie emmêlée meurt, créez X jetons de créature 1/1 noire Rat avec « Cette créature ne peut pas bloquer », X étant la quantité de blessures qu'elle a subies ce tour-ci. »
  - Envoûteuse des égouts corrompue : « Quand l'Envoûteuse des égouts corrompue arrive sur le champ de bataille, créez un jeton de créature 1/1 noire Rat avec « Cette créature ne peut pas bloquer. »
  - Vermine vorace : « Quand la Vermine vorace arrive sur le champ de bataille, créez un jeton de créature 1/1 noire Rat avec « Cette créature ne peut pas bloquer. »

## Zombie et Gredin — 2/2

- Clé : `Jeton/ub_2_2_zombie_rogue`
- Ligne de type : Créature-jeton : zombie et gredin (anglais : Token Creature Zombie Rogue)
- Couleur : bleu, noir
- Créé par : Gisa, la fauteuse de troubles (Gisa, the Hellraiser)
  - Gisa, la fauteuse de troubles : « À chaque fois que vous commettez un crime, créez deux jetons de créature 2/2 bleue et noire Zombie et Gredin engagés. »

## Maléfique

- Clé : `Jeton/role_wicked`
- Ligne de type : Enchantement-jeton : aura et rôle (anglais : Token Enchantment Aura Role)
- Couleur : incolore
- Texte :
  > Enchanter : créature
  > La créature enchantée gagne +1/+1.
  > Quand ce jeton est mis dans un cimetière, chaque adversaire perd 1 point de vie.
- Créé par : Bénédiction de Seigneur Grouilleur (Lord Skitter's Blessing), Envoûteuse des égouts corrompue (Twisted Sewer-Witch)
  - Bénédiction de Seigneur Grouilleur : « Quand la Bénédiction de Seigneur Grouilleur arrive sur le champ de bataille, créez un jeton de rôle Maléfique attaché à une créature ciblée que vous contrôlez. »
  - Envoûteuse des égouts corrompue : « Puis, pour chaque rat que vous contrôlez, créez un jeton de rôle Maléfique attaché à ce rat. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Pack Rat
