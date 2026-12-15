# Jetons à illustrer — 12-worzel-nils

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.7](../../decks/12-worzel-nils/v0.7.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Ange | 3/3 | blanc | Vol | 1 | oui |
| Ange | 4/4 | blanc | Vol · Vigilance | 1 | oui |
| Avatar | */* | blanc | La force et l'endurance de cette créature sont chacune ég… | 1 | oui |
| Cadet | 2/2 | incolore | — | 1 | oui |
| Chat | 2/2 | blanc | — | 1 | oui |
| Chat | 1/1 | blanc | {T} : Mettez un marqueur de loyauté sur chaque planeswalk… | 1 | oui |
| Chevalier et Allié | 2/2 | blanc | — | 1 | oui |
| Esprit | 1/1 | blanc | Vol | 1 | oui |
| Farfadets de la scrutaie | 1/1 | vert | Vol | 1 | oui |
| Frère de bande d'Ajani | 2/2 | blanc | À chaque fois que vous gagnez des points de vie, mettez u… | 2 | oui |
| Humain | 1/1 | blanc | — | 2 | oui |
| Kor et Allié | 1/1 | blanc | — | 1 | oui |
| Mur | 0/4 | blanc | Défenseur · Vol | 1 | oui |
| Poisson | 1/1 | bleu | — | 1 | oui |
| Samouraï | 2/2 | blanc | Double initiative | 1 | oui |
| Samouraï | 2/2 | blanc | Vigilance | 1 | oui |
| Sangami | 1/1 | vert, blanc | — | 1 | oui |
| Soldat | 1/1 | blanc | Lien de vie | 1 | oui |
| Soldat | 1/1 | blanc | — | 4 | oui |
| Éléphant | 3/3 | vert | — | 1 | oui |
| Carte | — | incolore | {1}, {T}, sacrifiez cet artefact : Une créature ciblée qu… | 1 | oui |
| Jace | — | bleu | −1 : Surveillez 1. · −3 : Piochez une carte. | 2 | oui |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 1 | oui |

## Ange — 3/3

- Clé : `Jeton/w_3_3_angel_flying`
- Ligne de type : Créature-jeton : ange (anglais : Token Creature Angel)
- Couleur : blanc
- Texte :
  > Vol
- Proxy : `jeton-wn-w-3-3-angel-flying-v01`
- Créé par : Elspeth resplendissante (Elspeth Resplendent)
  - Elspeth resplendissante : « -7 : Créez cinq jetons de créature 3/3 blanche Ange avec le vol. »

## Ange — 4/4

- Clé : `Jeton/w_4_4_angel_flying_vigilance`
- Ligne de type : Créature-jeton : ange (anglais : Token Creature Angel)
- Couleur : blanc
- Texte :
  > Vol
  > Vigilance
- Proxy : `jeton-wn-w-4-4-angel-flying-vigilance-v01`
- Créé par : Serra la bienveillante (Serra the Benevolent)
  - Serra la bienveillante : « -3 : Créez un jeton de créature 4/4 blanche Ange avec le vol et la vigilance. »

## Avatar — */*

- Clé : `Jeton/w_x_x_avatar_life_total`
- Ligne de type : Créature-jeton : avatar (anglais : Token Creature Avatar)
- Couleur : blanc
- Texte :
  > La force et l'endurance de cette créature sont chacune égale à votre total de points de vie.
- Proxy : `jeton-wn-w-x-x-avatar-life-total-v01`
- Créé par : Ajani Crinièredor (Ajani Goldmane)
  - Ajani Crinièredor : « -6 : Mettez en jeu un jeton de créature blanche Avatar avec « La force et l'endurance de cette créature sont chacune égale à votre total de points de vie. »

## Cadet — 2/2

- Clé : `Jeton/cadet`
- Ligne de type : Créature-jeton : sorcier et soldat (anglais : Token Creature Wizard Soldier)
- Couleur : incolore
- Proxy : `jeton-wn-cadet-v01`
- Créé par : Way of the Healer

## Chat — 2/2

- Clé : `Jeton/w_2_2_cat`
- Ligne de type : Créature-jeton : chat (anglais : Token Creature Cat)
- Couleur : blanc
- Proxy : `jeton-wn-w-2-2-cat-v01`
- Créé par : Ajani, meneur de la bande (Ajani, Caller of the Pride)
  - Ajani, meneur de la bande : « Mettez un marqueur +1/+1 sur elle.-3 : La créature ciblée acquiert le vol et la double initiative jusqu'à la fin du tour.-8 : Mettez sur le champ de bataille X jetons de créature 2/2 blanche Chat, X étant votre total de points de vie. »

## Chat — 1/1

- Clé : `Jeton/w_1_1_cat_loyalty`
- Ligne de type : Créature-jeton : chat (anglais : Token Creature Cat)
- Couleur : blanc
- Texte :
  > {T} : Mettez un marqueur de loyauté sur chaque planeswalker que vous contrôlez.
- Proxy : `jeton-wn-w-1-1-cat-loyalty-v01`
- Créé par : Worzel, the Protector

## Chevalier et Allié — 2/2

- Clé : `Jeton/w_2_2_knight_ally`
- Ligne de type : Créature-jeton : chevalier et allié (anglais : Token Creature Knight Ally)
- Couleur : blanc
- Proxy : `jeton-wn-w-2-2-knight-ally-v01`
- Créé par : Gideon, allié de Zendikar (Gideon, Ally of Zendikar)
  - Gideon, allié de Zendikar : « 0 : Mettez sur le champ de bataille un jeton de créature 2/2 blanche Chevalier et Allié. »

## Esprit — 1/1

- Clé : `Jeton/w_1_1_spirit_flying`
- Ligne de type : Créature-jeton : esprit (anglais : Token Creature Spirit)
- Couleur : blanc
- Texte :
  > Vol
- Proxy : `jeton-wn-w-1-1-spirit-flying-v01`
- Créé par : Bâton du conteur (Staff of the Storyteller)
  - Bâton du conteur : « Quand le Bâton du conteur arrive sur le champ de bataille, créez un jeton de créature 1/1 blanche Esprit avec le vol. »

## Farfadets de la scrutaie — 1/1

- Clé : `Jeton/g_1_1_scryb_sprites`
- Ligne de type : Créature-jeton : peuple fée (anglais : Token Creature Faerie)
- Couleur : vert
- Texte :
  > Vol
- Proxy : `jeton-wn-g-1-1-scryb-sprites-v01`
- Créé par : Worzel, the Protector

## Frère de bande d'Ajani — 2/2

- Clé : `Jeton/ajanis_pridemate`
- Ligne de type : Créature-jeton : chat et soldat (anglais : Token Creature Cat Soldier)
- Couleur : blanc
- Texte :
  > À chaque fois que vous gagnez des points de vie, mettez un marqueur +1/+1 sur le Frère de bande d'Ajani.
- Proxy : `jeton-wn-ajanis-pridemate-v01`
- Créé par : Ajani Resolute, Ajani, force de la bande (Ajani, Strength of the Pride)
  - Ajani, force de la bande : « -2 : Créez un jeton de créature 2/2 blanche Chat et Soldat appelé Frère de bande d'Ajani avec « À chaque fois que vous gagnez des points de vie, mettez un marqueur +1/+1 sur le Frère de bande d'Ajani. »

## Humain — 1/1

- Clé : `Jeton/w_1_1_human`
- Ligne de type : Créature-jeton : humain (anglais : Token Creature Human)
- Couleur : blanc
- Proxy : `jeton-wn-w-1-1-human-v01`
- Créé par : Château Ardenval (Castle Ardenvale), Coup de minuit (Stroke of Midnight)
  - Château Ardenval : « {2}{W}{W}, {T} : Créez un jeton de créature 1/1 blanche Humain. »
  - Coup de minuit : « Son contrôleur crée un jeton de créature 1/1 blanche humain. »

## Kor et Allié — 1/1

- Clé : `Jeton/w_1_1_kor_ally`
- Ligne de type : Créature-jeton : kor et allié (anglais : Token Creature Kor Ally)
- Couleur : blanc
- Proxy : `jeton-wn-w-1-1-kor-ally-v01`
- Créé par : Serment de Gideon (Oath of Gideon)
  - Serment de Gideon : « Quand le Serment de Gideon arrive sur le champ de bataille, mettez sur le champ de bataille deux jetons de créature 1/1 blanche Kor et Allié. »

## Mur — 0/4

- Clé : `Jeton/w_0_4_wall_defender_flying`
- Ligne de type : Créature-jeton : mur (anglais : Token Creature Wall)
- Couleur : blanc
- Texte :
  > Défenseur
  > Vol
- Proxy : `jeton-wn-w-0-4-wall-defender-flying-v01`
- Créé par : Teyo, tacticien géométrique (Teyo, Geometric Tactician)
  - Teyo, tacticien géométrique : « Quand Teyo, tacticien géométrique arrive sur le champ de bataille, créez un jeton de créature 0/4 blanche Mur avec le défenseur et le vol. »

## Poisson — 1/1

- Clé : `Jeton/u_1_1_fish`
- Ligne de type : Créature-jeton : poisson (anglais : Token Creature Fish)
- Couleur : bleu
- Proxy : `jeton-wn-u-1-1-fish-v01`
- Créé par : Port-Fontaine (Fountainport)
  - Port-Fontaine : « {3}, {T}, payez 1 point de vie : Créez un jeton de créature 1/1 bleue Poisson. »

## Samouraï — 2/2

- Clé : `Jeton/w_2_2_samurai_double_strike`
- Ligne de type : Créature-jeton : samouraï (anglais : Token Creature Samurai)
- Couleur : blanc
- Texte :
  > Double initiative
- Proxy : `jeton-wn-w-2-2-samurai-double-strike-v01`
- Créé par : L'éternelle Vagabonde (The Eternal Wanderer)
  - L'éternelle Vagabonde : « 0: Créez un jeton de créature 2/2 blanche Samouraï avec la double initiative. »

## Samouraï — 2/2

- Clé : `Jeton/w_2_2_samurai_vigilance`
- Ligne de type : Créature-jeton : samouraï (anglais : Token Creature Samurai)
- Couleur : blanc
- Texte :
  > Vigilance
- Proxy : `jeton-wn-w-2-2-samurai-vigilance-v01`
- Créé par : L'Impératrice Vagabonde (The Wandering Emperor)
  - L'Impératrice Vagabonde : « -1 : Créez un jeton de créature 2/2 blanche Samouraï avec la vigilance. »

## Sangami — 1/1

- Clé : `Jeton/gw_1_1_kithkin`
- Ligne de type : Créature-jeton : sangami (anglais : Token Creature Kithkin)
- Couleur : vert, blanc
- Proxy : `jeton-wn-gw-1-1-kithkin-v01`
- Créé par : Ajani, chaperon de l'horizon (Ajani, Outland Chaperone)
  - Ajani, chaperon de l'horizon : « +1: Créez un jeton de créature 1/1 verte et blanche Sangami. »

## Soldat — 1/1

- Clé : `Jeton/w_1_1_soldier_lifelink`
- Ligne de type : Créature-jeton : soldat (anglais : Token Creature Soldier)
- Couleur : blanc
- Texte :
  > Lien de vie
- Proxy : `jeton-wn-w-1-1-soldier-lifelink-v01`
- Créé par : Elspeth l'archange (Archangel Elspeth)
  - Elspeth l'archange : « +1: Créez un jeton de créature 1/1 blanche Soldat avec le lien de vie. »

## Soldat — 1/1

- Clé : `Jeton/w_1_1_soldier`
- Ligne de type : Créature-jeton : soldat (anglais : Token Creature Soldier)
- Couleur : blanc
- Proxy : `jeton-wn-w-1-1-soldier-v01`
- Créé par : Basri Ket, Elspeth, chevalière errante (Elspeth, Knight-Errant), Elspeth, tueuse de tempêtes (Elspeth, Storm Slayer), Elspeth, championne du Soleil (Elspeth, Sun's Champion)
  - Basri Ket : « -2 : À chaque fois qu'au moins une créature non-jeton attaque ce tour-ci, créez autant de jetons de créature 1/1 blanche Soldat, engagés et attaquants. -6 : Vous gagnez un emblème avec « Au début du combat pendant votre tour, créez un jeton de créature 1/1 blanche Soldat, puis mettez un marqueur +1/+1 sur chaque créature que vous contrôlez. »
  - Elspeth, chevalière errante : « +1 : Mettez en jeu un jeton de créature 1/1 blanche Soldat. »
  - Elspeth, tueuse de tempêtes : « +1: Créez un jeton de créature 1/1 blanche Soldat. »
  - Elspeth, championne du Soleil : « +1 : Mettez sur le champ de bataille trois jetons de créature 1/1 blanche Soldat. »

## Éléphant — 3/3

- Clé : `Jeton/g_3_3_elephant`
- Ligne de type : Créature-jeton : éléphant (anglais : Token Creature Elephant)
- Couleur : vert
- Proxy : `jeton-wn-g-3-3-elephant-v01`
- Créé par : Cadeau généreux (Generous Gift)
  - Cadeau généreux : « Son contrôleur crée un jeton de créature 3/3 verte Éléphant. »

## Carte

- Clé : `Jeton/c_a_map_sac_explore`
- Ligne de type : Artefact-jeton : carte (anglais : Token Artifact Map)
- Couleur : incolore
- Texte :
  > {1}, {T}, sacrifiez cet artefact : Une créature ciblée que vous contrôlez explore. N'activez qu'en tant que rituel.
- Proxy : `jeton-wn-c-a-map-sac-explore-v01`
- Créé par : Sortie explosive (Get Lost)
  - Sortie explosive : « Son contrôleur crée deux jetons Carte. »

## Jace

- Clé : `Jeton/u_empower_jace`
- Ligne de type : Planeswalker-jeton : Jace (anglais : Token Planeswalker Jace)
- Couleur : bleu
- Texte :
  > −1 : Surveillez 1.
  > −3 : Piochez une carte.
- Proxy : `jeton-wn-u-empower-jace-v01`
- Créé par : Way of the Healer, Way of the Mentor

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Proxy : `jeton-wn-c-a-treasure-sac-v01`
- Créé par : Port-Fontaine (Fountainport)
  - Port-Fontaine : « {4}, {T} : Créez un jeton Trésor. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Caretaker's Talent
