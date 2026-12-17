# Jetons à illustrer — 02-saheeli-rashmi

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/02-saheeli-rashmi/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Bête | 3/3 | vert | — | 1 | oui |
| Construction | 4/4 | incolore | — | 1 | oui |
| Mécanoptère | 1/1 | incolore | Vol | 4 | oui |
| Samouraï | 2/2 | blanc | Vigilance | 1 | oui |
| Servo | 1/1 | incolore | — | 2 | oui |
| Soldat | 1/1 | incolore | — | 1 | oui |
| Indice | — | incolore | {2}, sacrifiez cet artefact : Piochez une carte. | 2 | oui |
| Nourriture | — | incolore | {2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points d… | 4 | oui |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 4 | oui |

## Bête — 3/3

- Clé : `Jeton/g_3_3_beast`
- Ligne de type : Créature-jeton : bête (anglais : Token Creature Beast)
- Couleur : vert
- Proxy : `jeton-g-3-3-beast-fma-v02`
- Créé par : Réveiller la bête (Beast Within)
  - Réveiller la bête : « Son contrôleur crée un jeton de créature 3/3 verte Bête. »

## Construction — 4/4

- Clé : `Jeton/c_4_4_a_construct`
- Ligne de type : Créature-artefact-jeton : construction (anglais : Token Artifact Creature Construct)
- Couleur : incolore
- Proxy : `jeton-c-4-4-a-construct-fma-v02`
- Créé par : Fonderie de modernisation (Retrofitter Foundry)
  - Fonderie de modernisation : « {T}, sacrifiez un mécanoptère : Créez un jeton de créature-artefact 4/4 incolore Construction. »

## Mécanoptère — 1/1

- Clé : `Jeton/c_1_1_a_thopter_flying`
- Ligne de type : Créature-artefact-jeton : mécanoptère (anglais : Token Artifact Creature Thopter)
- Couleur : incolore
- Texte :
  > Vol
- Proxy : `jeton-c-1-1-a-thopter-flying-fma-v02`
- Créé par : Fonderie de modernisation (Retrofitter Foundry), Sai, maître mécanoptériste (Sai, Master Thopterist), Réseau de mécanoptères espions (Thopter Spy Network), Virtuose des voltigeurs (Whirler Virtuoso)
  - Fonderie de modernisation : « {1}, {T}, sacrifiez un servo : Créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »
  - Sai, maître mécanoptériste : « À chaque fois que vous lancez un sort d'artefact, créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »
  - Réseau de mécanoptères espions : « Au début de votre entretien, si vous contrôlez un artefact, créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »
  - Virtuose des voltigeurs : « Payez {E}{E}{E} : Créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »

## Samouraï — 2/2

- Clé : `Jeton/w_2_2_samurai_vigilance`
- Ligne de type : Créature-jeton : samouraï (anglais : Token Creature Samurai)
- Couleur : blanc
- Texte :
  > Vigilance
- Proxy : `jeton-w-2-2-samurai-vigilance-fma-v02`
- Créé par : Synthétiseur expérimental (Experimental Synthesizer)
  - Synthétiseur expérimental : « {2}{R}, sacrifiez le Synthétiseur expérimental : Créez un jeton de créature 2/2 blanche Samouraï avec la vigilance. »

## Servo — 1/1

- Clé : `Jeton/c_1_1_a_servo`
- Ligne de type : Créature-artefact-jeton : servo (anglais : Token Artifact Creature Servo)
- Couleur : incolore
- Proxy : `jeton-c-1-1-a-servo-fma-v02`
- Créé par : Fonderie de modernisation (Retrofitter Foundry), Saheeli, sublime artificière (Saheeli, Sublime Artificer)
  - Fonderie de modernisation : « {2}, {T} : Créez un jeton de créature-artefact 1/1 incolore Servo. {1}, {T}, sacrifiez un servo : Créez un jeton de créature-artefact 1/1 incolore Mécanoptère avec le vol. »
  - Saheeli, sublime artificière : « À chaque fois que vous lancez un sort non-créature, créez un jeton de créature-artefact 1/1 incolore Servo. »

## Soldat — 1/1

- Clé : `Jeton/c_1_1_a_soldier`
- Ligne de type : Créature-artefact-jeton : soldat (anglais : Token Artifact Creature Soldier)
- Couleur : incolore
- Proxy : `jeton-c-1-1-a-soldier-fma-v02`
- Créé par : Iconoclaste de la Troisième Voie (Third Path Iconoclast)
  - Iconoclaste de la Troisième Voie : « À chaque fois que vous lancez un sort non-créature, créez un jeton de créature-artefact 1/1 incolore Soldat. »

## Indice

- Clé : `Jeton/c_a_clue_draw`
- Ligne de type : Artefact-jeton : indice (anglais : Token Artifact Clue)
- Couleur : incolore
- Texte :
  > {2}, sacrifiez cet artefact : Piochez une carte.
- Proxy : `jeton-c-a-clue-draw-fma-v02`
- Créé par : Fabricateur de l'académie (Academy Manufactor), Gadgeteuse légiste (Forensic Gadgeteer)
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »
  - Gadgeteuse légiste : « (Créez un jeton Indice. »

## Nourriture

- Clé : `Jeton/c_a_food_sac`
- Ligne de type : Artefact-jeton : nourriture (anglais : Token Artifact Food)
- Couleur : incolore
- Texte :
  > {2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points de vie.
- Proxy : `jeton-c-a-food-sac-fma-v02`
- Créé par : Fabricateur de l'académie (Academy Manufactor), Oie d'or (Gilded Goose), Peregrin Touque (Peregrin Took), Approvisionneuse infatigable (Tireless Provisioner)
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »
  - Oie d'or : « Quand l'Oie d'or arrive sur le champ de bataille, créez un jeton Nourriture. {1}{G}, {T} : Créez un jeton Nourriture. {T}, sacrifiez une nourriture : Ajoutez un mana de la couleur de votre choix. »
  - Peregrin Touque : « Si au moins un jeton devait être créé sous votre contrôle, ces jetons plus un jeton Nourriture supplémentaire sont créés à la place. Sacrifiez trois nourritures : Piochez une carte. »
  - Approvisionneuse infatigable : « Toucheterre — À chaque fois qu'un terrain arrive sur le champ de bataille sous votre contrôle, créez un jeton Nourriture ou un jeton Trésor. (Nourriture est un artefact avec « {2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points de vie ». »

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Proxy : `jeton-c-a-treasure-sac-fma-v02`
- Créé par : Fabricateur de l'académie (Academy Manufactor), Rashmi et Ragavan (Rashmi and Ragavan), Approvisionneuse infatigable (Tireless Provisioner), Salle au trésor (Treasure Vault)
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »
  - Rashmi et Ragavan : « À chaque fois que vous lancez votre premier sort pendant chacun de vos tours, exilez la carte du dessus de la bibliothèque d'un adversaire ciblé et créez un jeton Trésor. »
  - Approvisionneuse infatigable : « Toucheterre — À chaque fois qu'un terrain arrive sur le champ de bataille sous votre contrôle, créez un jeton Nourriture ou un jeton Trésor. Trésor est un artefact avec « {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix. »
  - Salle au trésor : « {X}{X}, {T}, sacrifiez la Salle au trésor : Créez X jetons Trésor. »

## Marqueurs de joueur

Le joueur possède ces marqueurs (ils ne sont pas sur un permanent). Un proxy par deck suffit, avec le nombre écrit à côté ou des dés. Clé dans `visualiseur/proxies.json` : le nom du marqueur, sans « Jeton/ » (par exemple `"Énergie": "energie-v01"`).

| Marqueur | Clé | Cartes qui l’utilisent | Proxy |
|---|---|---|---|
| Énergie | `Énergie` | 7 | oui |

### Énergie

- Clé : `Énergie`
- Rôle : Marqueur énergie. Le joueur le reçoit avec {E} et le paie avec {E} ; il reste d’un tour à l’autre.
- Illustration : symbole du marqueur bien lisible (éclair pour l’énergie, étoile ou insigne pour l’expérience), dans la direction artistique du deck ; pas de ligne de type ni de force/endurance.
- Proxy : `energie-fma-v02`
- Utilisé par : Decoction Module, Galvanic Discharge, Izzet Generatorium, Saheeli, Radiant Creator, Solar Transformer, Unstable Amulet, Whirler Virtuoso

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Esoteric Duplicator, Saheeli, Radiant Creator
