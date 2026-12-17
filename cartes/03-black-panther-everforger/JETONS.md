# Jetons à illustrer — 03-black-panther-everforger

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.3](../../decks/03-black-panther-everforger/v0.3.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Chèvre | 0/1 | blanc | — | 1 | à faire |
| Construction | 6/12 | incolore | Piétinement | 1 | à faire |
| Construction | 0/0 | incolore | Cette créature gagne +1/+1 pour chaque artefact que vous… | 1 | à faire |
| Esprit | 2/2 | incolore | — | 1 | à faire |
| Myr | 1/1 | incolore | — | 1 | à faire |
| Phyrexian et Germe | 0/0 | noir | — | 2 | à faire |
| Phyrexian et Guivre | 3/3 | incolore | Contact mortel | 1 | à faire |
| Phyrexian et Guivre | 3/3 | incolore | Lien de vie | 1 | à faire |
| Lithoforce | — | incolore | {T} : Ajoutez {C}. Ce mana ne peut pas être dépensé pour… | 1 | à faire |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 1 | à faire |
| Vibranium | — | incolore | Indestructible · {T} : Ajoutez {C}. Ce mana ne peut pas ê… | 2 | à faire |

## Chèvre — 0/1

- Clé : `Jeton/w_0_1_goat`
- Ligne de type : Créature-jeton : chèvre (anglais : Token Creature Goat)
- Couleur : blanc
- Créé par : Comptoir de commerce (Trading Post)
  - Comptoir de commerce : « {1}, {T}, payez 1 point de vie : Créez un jeton de créature 0/1 blanche Chèvre. »

## Construction — 6/12

- Clé : `Jeton/c_6_12_a_construct_trample`
- Ligne de type : Créature-artefact-jeton : construction (anglais : Token Artifact Creature Construct)
- Couleur : incolore
- Texte :
  > Piétinement
- Créé par : Ancienne idole de pierre (Ancient Stone Idol)
  - Ancienne idole de pierre : « Quand l'Ancienne idole de pierre meurt, créez un jeton de créature-artefact 6/12 incolore Construction avec le piétinement. »

## Construction — 0/0

- Clé : `Jeton/c_0_0_a_construct_total_artifacts`
- Ligne de type : Créature-artefact-jeton : construction (anglais : Token Artifact Creature Construct)
- Couleur : incolore
- Texte :
  > Cette créature gagne +1/+1 pour chaque artefact que vous contrôlez.
- Créé par : Karn, scion d'Urza (Karn, Scion of Urza)
  - Karn, scion d'Urza : « -2 : Créez un jeton de créature-artefact 0/0 incolore Construction avec « Cette créature gagne +1/+1 pour chaque artefact que vous contrôlez. »

## Esprit — 2/2

- Clé : `Jeton/c_2_2_spirit`
- Ligne de type : Créature-jeton : esprit (anglais : Token Creature Spirit)
- Couleur : incolore
- Créé par : Ugin, l'ineffable (Ugin, the Ineffable)
  - Ugin, l'ineffable : « Créez un jeton de créature 2/2 incolore Esprit. »

## Myr — 1/1

- Clé : `Jeton/c_1_1_a_myr`
- Ligne de type : Créature-artefact-jeton : myr (anglais : Token Artifact Creature Myr)
- Couleur : incolore
- Créé par : Sphère de bataille myr (Myr Battlesphere)
  - Sphère de bataille myr : « Quand la Sphère de bataille myr arrive sur le champ de bataille, créez quatre jetons de créature-artefact 1/1 incolore Myr. »

## Phyrexian et Germe — 0/0

- Clé : `Jeton/b_0_0_phyrexian_germ`
- Ligne de type : Créature-jeton : phyrexian et germe (anglais : Token Creature Phyrexian Germ)
- Couleur : noir
- Créé par : Battecrâne (Batterskull), Urtikyste (Nettlecyst)
  - Urtikyste : « Arme vivante (Quand cet équipement arrive sur le champ de bataille, créez un jeton de créature 0/0 noire Phyrexian et Germe, puis attachez-lui cet équipement.) »

## Phyrexian et Guivre — 3/3

- Clé : `Jeton/c_3_3_a_phyrexian_wurm_deathtouch`
- Ligne de type : Créature-artefact-jeton : phyrexian et guivre (anglais : Token Artifact Creature Phyrexian Wurm)
- Couleur : incolore
- Texte :
  > Contact mortel
- Créé par : Machine guivrétreinte (Wurmcoil Engine)

## Phyrexian et Guivre — 3/3

- Clé : `Jeton/c_3_3_a_phyrexian_wurm_lifelink`
- Ligne de type : Créature-artefact-jeton : phyrexian et guivre (anglais : Token Artifact Creature Phyrexian Wurm)
- Couleur : incolore
- Texte :
  > Lien de vie
- Créé par : Machine guivrétreinte (Wurmcoil Engine)

## Lithoforce

- Clé : `Jeton/c_a_powerstone`
- Ligne de type : Artefact-jeton : lithoforce (anglais : Token Artifact Powerstone)
- Couleur : incolore
- Texte :
  > {T} : Ajoutez {C}. Ce mana ne peut pas être dépensé pour lancer des sorts non-artefact.
- Créé par : Lisseur de métropole (Cityscape Leveler)
  - Lisseur de métropole : « Son contrôleur crée un jeton Lithoforce engagé. »

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Créé par : Salle au trésor (Treasure Vault)
  - Salle au trésor : « {X}{X}, {T}, sacrifiez la Salle au trésor : Créez X jetons Trésor. »

## Vibranium

- Clé : `Jeton/c_a_vibranium`
- Ligne de type : Artefact-jeton : vibranium (anglais : Token Artifact Vibranium)
- Couleur : incolore
- Texte :
  > Indestructible
  > {T} : Ajoutez {C}. Ce mana ne peut pas être dépensé pour lancer des sorts non-artefact.
- Créé par : Machine de Shuri (Shuri's Fabricator), T'Challa, la Panthère Noire (T'Challa, the Black Panther)
  - Machine de Shuri : « Quand cet artefact arrive, créez deux jetons Vibranium engagés. »
  - T'Challa, la Panthère Noire : « À chaque fois que T'Challa arrive ou attaque, créez un jeton Vibranium engagé. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Mirrorworks
