# Jetons à illustrer — 08-quintorius-kayla

Fichier généré par `visualiseur/jetons.py` pour la liste active [v0.2](../../decks/08-quintorius-kayla/v0.2.md). Ne pas modifier à la main : relancer le script après un changement de liste.

Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.

Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée (par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).

| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |
|---|---|---|---|---|---|
| Esprit | 3/2 | rouge, blanc | — | 3 | oui |
| Gobelin et Shamane | 2/2 | rouge | À chaque fois que cette créature attaque, créez un jeton… | 1 | oui |
| Gredin | 2/2 | noir | — | 1 | oui |
| Illusion | */* | bleu | — | 1 | oui |
| Élémental | 1/1 | rouge | — | 1 | oui |
| Éléphant | 3/3 | vert | — | 1 | oui |
| Trésor | — | incolore | {T}, sacrifiez cet artefact : Ajoutez un mana de la coule… | 2 | oui |

## Esprit — 3/2

- Clé : `Jeton/rw_3_2_spirit`
- Ligne de type : Créature-jeton : esprit (anglais : Token Creature Spirit)
- Couleur : rouge, blanc
- Proxy : `marbre-jeton-rw-3-2-spirit-v01`
- Créé par : Quintorius, historien de terrain (Quintorius, Field Historian), Quintorius, chasseur d'histoire (Quintorius, History Chaser), Quintorius, maître docte (Quintorius, Loremaster)
  - Quintorius, historien de terrain : « À chaque fois qu'au moins une carte quitte votre cimetière, créez un jeton de créature 3/2 rouge et blanche Esprit. »
  - Quintorius, chasseur d'histoire : « À chaque fois qu'au moins une carte quitte votre cimetière, créez un jeton de créature 3/2 rouge et blanche Esprit. »
  - Quintorius, maître docte : « Créez un jeton de créature 3/2 rouge et blanche Esprit. »

## Gobelin et Shamane — 2/2

- Clé : `Jeton/r_2_2_goblin_shaman_treasure`
- Ligne de type : Créature-jeton : gobelin et shamane (anglais : Token Creature Goblin Shaman)
- Couleur : rouge
- Texte :
  > À chaque fois que cette créature attaque, créez un jeton Trésor.
- Proxy : `marbre-jeton-r-2-2-goblin-shaman-treasure-v01`
- Créé par : Fable of the Mirror-Breaker // Reflection of Kiki-Jiki
  - Fable of the Mirror-Breaker // Reflection of Kiki-Jiki : « I — Créez un jeton de créature 2/2 rouge Gobelin et Shamane avec « À chaque fois que cette créature attaque, créez un jeton Trésor. »

## Gredin — 2/2

- Clé : `Jeton/b_2_2_rogue`
- Ligne de type : Créature-jeton : gredin (anglais : Token Creature Rogue)
- Couleur : noir
- Proxy : `marbre-jeton-b-2-2-rogue-v01`
- Créé par : Convertisseur de devises (Currency Converter)
  - Convertisseur de devises : « Si c'est une carte non-terrain, créez un jeton de créature 2/2 noire Gredin. »

## Illusion — */*

- Clé : `Jeton/u_x_x_illusion`
- Ligne de type : Créature-jeton : illusion (anglais : Token Creature Illusion)
- Couleur : bleu
- Proxy : `marbre-jeton-u-x-x-illusion-v01`
- Créé par : Apparition du fort céleste (Skyclave Apparition)
  - Apparition du fort céleste : « Quand l'Apparition du fort céleste quitte le champ de bataille, le propriétaire de la carte exilée crée un jeton de créature X/X bleue Illusion, X étant le coût converti de mana de la carte exilée. »

## Élémental — 1/1

- Clé : `Jeton/r_1_1_elemental`
- Ligne de type : Créature-jeton : élémental (anglais : Token Creature Elemental)
- Couleur : rouge
- Proxy : `marbre-jeton-r-1-1-elemental-v01`
- Créé par : Pyromancien aguerri (Seasoned Pyromancer)
  - Pyromancien aguerri : « Pour chaque carte non-terrain défaussée de cette manière, créez un jeton de créature 1/1 rouge Élémental. {3}{R}{R}, exilez le Pyromancien aguerri depuis votre cimetière : Créez deux jetons de créature 1/1 rouge Élémental. »

## Éléphant — 3/3

- Clé : `Jeton/g_3_3_elephant`
- Ligne de type : Créature-jeton : éléphant (anglais : Token Creature Elephant)
- Couleur : vert
- Proxy : `marbre-jeton-g-3-3-elephant-v01`
- Créé par : Cadeau généreux (Generous Gift)
  - Cadeau généreux : « Son contrôleur crée un jeton de créature 3/3 verte Éléphant. »

## Trésor

- Clé : `Jeton/c_a_treasure_sac`
- Ligne de type : Artefact-jeton : trésor (anglais : Token Artifact Treasure)
- Couleur : incolore
- Texte :
  > {T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.
- Proxy : `marbre-jeton-c-a-treasure-sac-v01`
- Créé par : Convertisseur de devises (Currency Converter), Récupérateur de reliques (Relic Retriever)
  - Convertisseur de devises : « Si c'est une carte de terrain, créez un jeton Trésor. »
  - Récupérateur de reliques : « Au début de chaque étape de fin, si une carte a quitté votre cimetière ce tour-ci, créez un jeton Trésor. »

## Copies de cartes

Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée (avec un marqueur « copie » si besoin), pas de proxy dédié.

Fable of the Mirror-Breaker // Reflection of Kiki-Jiki, Feldon of the Third Path, Hofri Ghostforge, Lorehold Archivist
