# Jetons à illustrer — 06-smaug-prosper

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.3](../../decks/06-smaug-prosper/v0.3.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Gobelin | 1/1 | rouge | — | 1 | oui |
| Servo | 1/1 | incolore | — | 1 | oui |
| Indice | — | incolore | {2}, sacrifiez cet artefact : Piochez une carte. | 1 | oui |
| Nourriture | — | incolore | {2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points d… | 1 | oui |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 23 | oui |

## Gobelin — 1/1

- Clé : `Jeton/r_1_1_goblin`
- Ligne de type : Créature-jeton : gobelin (anglais : Token Creature Goblin)
- Couleur : rouge
- Proxy : `erebor-jeton-r-1-1-goblin-v01`
- Créé par : Tanière du gobelours (Den of the Bugbear)
  - Tanière du gobelours : « {3}{R} : Jusqu'à la fin du tour, la Tanière du gobelours devient une créature 3/2 rouge Gobelin avec « À chaque fois que cette créature attaque, créez un jeton de créature 1/1 rouge Gobelin qui est engagé et attaquant ». »

## Servo — 1/1

- Clé : `Jeton/c_1_1_a_servo`
- Ligne de type : Créature-artefact-jeton : servo (anglais : Token Artifact Creature Servo)
- Couleur : incolore
- Proxy : `erebor-jeton-c-1-1-a-servo-v01`
- Créé par : Maîtresse des marionnettes (Marionette Master)
  - Maîtresse des marionnettes : « Fabrication 3 (Quand cette créature arrive sur le champ de bataille, mettez trois marqueurs +1/+1 sur elle ou créez trois jetons de créature-artefact 1/1 incolore Servo.) »

## Indice

- Clé : `Jeton/c_a_clue_draw`
- Ligne de type : Artefact-jeton : indice (anglais : Token Artifact Clue)
- Couleur : incolore
- Texte :
  > {2}, sacrifiez cet artefact : Piochez une carte.
- Proxy : `erebor-jeton-c-a-clue-draw-v01`
- Créé par : Fabricateur de l'académie (Academy Manufactor)
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »

## Nourriture

- Clé : `Jeton/c_a_food_sac`
- Ligne de type : Artefact-jeton : nourriture (anglais : Token Artifact Food)
- Couleur : incolore
- Texte :
  > {2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points de vie.
- Proxy : `erebor-jeton-c-a-food-sac-v01`
- Créé par : Fabricateur de l'académie (Academy Manufactor)
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Proxy : `erebor-jeton-c-a-treasure-sac-v01`
- Créé par : Fabricateur de l'académie (Academy Manufactor), Le pactole (Big Score), Capitaine Lanneray Tempeste (Captain Lannery Storm), Dispute mortelle (Deadly Dispute), Dragon d'Orpont (Goldspan Dragon), Employée sinistre (Grim Hireling), Bricolage inspiré (Inspired Tinkering), Mahadi, maître du bazar errant (Mahadi, Emporium Master), Pillage de pirate (Pirate's Pillage), Casseuse de figure professionnelle (Professional Face-Breaker), Prosper, lié au grimoire (Prosper, Tome-Bound), Pluie de richesses (Rain of Riches), Jouissance des richesses (Revel in Riches), S'emparer du butin (Seize the Spoils), Smaug the Impenetrable, Smaug the Magnificent, Smaug, Wicked Worm, Banditisme malveillant (Spiteful Banditry), Artiste au four à tempête (Storm-Kiln Artist), Faire fortune (Strike It Rich), Salle au trésor (Treasure Vault), Aubaine inattendue (Unexpected Windfall), Xorn
  - Fabricateur de l'académie : « Si vous deviez créer un jeton Indice, Nourriture ou Trésor, à la place créez un jeton de chaque. »
  - Le pactole : « Piochez deux cartes et créez deux jetons Trésor. »
  - Capitaine Lanneray Tempeste : « À chaque fois que la Capitaine Lanneray Tempeste attaque, créez un jeton d'artefact incolore Trésor avec « {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix à votre réserve ». À chaque fois que vous sacrifiez un trésor, la Capitaine Lanneray Tempeste gagne +1/+0 jusqu'à la fin du tour. »
  - Dispute mortelle : « Piochez deux cartes et créez un jeton Trésor. »
  - Dragon d'Orpont : « À chaque fois que le Dragon d'Orpont attaque ou devient la cible d'un sort, créez un jeton Trésor. Les trésors que vous contrôlez ont « {T}, sacrifiez cet artefact : Ajoutez deux manas d'une seule couleur de votre choix. »
  - Employée sinistre : « À chaque fois qu'au moins une créature que vous contrôlez inflige des blessures de combat à un joueur, créez deux jetons Trésor. {B}, sacrifiez X trésors : Une créature ciblée gagne -X/-X jusqu'à la fin du tour. »
  - Bricolage inspiré : « Créez trois jetons Trésor. »
  - Mahadi, maître du bazar errant : « Au début de votre étape de fin, créez un jeton Trésor pour chaque créature qui est morte ce tour-ci. »
  - Pillage de pirate : « Piochez deux cartes et créez deux jetons Trésor. »
  - Casseuse de figure professionnelle : « À chaque fois qu'au moins une créature que vous contrôlez inflige des blessures de combat à un joueur, créez un jeton Trésor. Sacrifiez un trésor : Exilez la carte du dessus de votre bibliothèque. »
  - Prosper, lié au grimoire : « Faveur de pacte — À chaque fois que vous jouez une carte depuis l'exil, créez un jeton Trésor. »
  - Pluie de richesses : « Quand la Pluie de richesses arrive sur le champ de bataille, créez deux jetons Trésor. »
  - Jouissance des richesses : « À chaque fois qu'une créature qu'un adversaire contrôle meurt, créez un jeton d'artefact incolore Trésor avec « {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix à votre réserve ». Au début de votre entretien, si vous contrôlez au moins dix trésors, vous gagnez la partie. »
  - S'emparer du butin : « Piochez deux cartes et créez un jeton Trésor. »
  - Banditisme malveillant : « À chaque fois qu'au moins une créature que vos adversaires contrôlent meurt, vous créez un jeton Trésor. »
  - Artiste au four à tempête : « Sorcellerie — À chaque fois que vous lancez ou copiez un sort d'éphémère ou de rituel, créez un jeton Trésor. »
  - Faire fortune : « Créez un jeton Trésor. »
  - Salle au trésor : « {X}{X}, {T}, sacrifiez la Salle au trésor : Créez X jetons Trésor. »
  - Aubaine inattendue : « Piochez deux cartes et créez deux jetons Trésor. »
  - Xorn : « Si vous deviez créer au moins un jeton Trésor, à la place créez ces jetons plus un jeton Trésor supplémentaire. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Fathom Fleet Swordjack
