# Matrice Commander reproductible

Exécuter depuis la racine du dépôt avec Node.js 18+ (aucune dépendance, aucun accès réseau) :

```sh
node simulation/matrice.cjs
```

Résultats : [classement et matrices](resultats.md), [duel CSV](duel.csv), [multijoueur CSV](multijoueur.csv). Données et hypothèses : [profils.json](profils.json). Les listes actives et leurs SHA Git sont enregistrés pour éviter tout recalcul silencieux à partir de profils périmés. Si une liste change : lire son diff, actualiser les profils principal/alternatif concernés et leur justification, changer le chemin/version et le SHA blob (git hash-object chemin), actualiser la date du profil, puis réexécuter et committer. Ne pas modifier le modèle sans changer son identifiant ; garder l'historique Git pour comparer.

## Méthode v1

Évaluation manuelle initiale des 25 configurations d'après les listes versionnées et leurs notes, pas une ancienne matrice récupérée. Yorion est le compagnon de Whtz (une configuration). Toph/Coquefoyer inclut le terrain interchangeable. Zimone/Tolabow v0.2 partage 99 cartes ; les configurations Rulebreaker supposent l'accord du groupe. Aucun audit de légalité réalisé ici.

- Six notes de 0 à 5 : vitesse, régularité, moteur de ressources, interaction, résilience, finition. 0 absent, 1 très faible, 2 faible, 3 moyen, 4 fort, 5 exceptionnel dans cette collection. Pondérations 20/20/20/15/10/15 %. Score B = moyenne pondérée. Ces notes sont des hypothèses subjectives, pas des résultats mesurés.
- Cinq axes : combat, artefacts, cimetière, jetons, enchantements. Pour chaque axe, dépendance D et capacité à contrer C notées 0 absente, 1 faible, 2 moyenne, 3 forte. Pression dirigée P(i,j) = somme des C(i,k) × D(j,k) / 9. Delta(i,j) = 0,45 × (P(i,j) − P(j,i)).
- Duel hypothétique : 100 × logistique(1,55 × (B(i) − B(j)) + Delta(i,j)). 50 signifie équilibre ; ce n'est pas un taux de victoire calibré. Les profils politiques sont notés plus modestement en duel lorsque pertinent.
- Table de quatre : log-poids de i = 1,55 × B(i) + bonus multijoueur(i) + moyenne des Delta(i,j) sur ses 3 adversaires. Part de victoire du modèle = exp(log-poids(i)) / somme des 4 exp(log-poids). Bonus explicite dans profils.json (drain, politique, etc.), exprimé en log-poids. Chaque combinaison de quatre projets est équiprobable, chaque alternative est équiprobable dans son projet. Pour les moyennes d'un joueur, conditionner à sa configuration ; pour la matrice multi, conditionner à la présence de la configuration de la colonne. Aucun doublon de projet dans une table. Pas de hasard ni graine : énumération exhaustive des combinaisons. Les positions, mulligans, cartes tirées, séquences, choix tactiques et interactions de règles ne sont pas simulés.
- Les paramètres sont choisis pour une première grille comparable, non calibrés sur résultats réels. Ne pas interpréter les décimales comme de la précision empirique. Les résultats peuvent changer si on modifie les hypothèses ; conserver les résultats de parties pour calibrer une version ultérieure.

### Toph et Coquefoyer · v0.6 · 12 décembre 2026

Command Tower laisse place à Ba Sing Se. Pour ces deux profils, la régularité des couleurs est un peu moins bonne et le moteur de sacrifice gagne une activation de maîtrise de la terre. Un seul terrain sur 99 change et son activation demande trois manas en plus de l’engagement. Faute de mesures justifiant un demi-point sur un axe, les notes et les dépendances restent stables. Seule la référence commune et son empreinte changent. La série Forge antérieure ne mesure pas cette révision.

### Toph et Coquefoyer · v0.7 · 13 décembre 2026

Taiga conserve les types et couleurs de Stomping Ground. L’économie conditionnelle de 2 points de vie sur une seule carte ne justifie pas un demi-point sur les axes du modèle. Notes inchangées pour les deux configurations.

### Azula et Tasha · v0.2 · 13 décembre 2026

Dix échanges : Sol Ring, Prismatic Lens et Thought Vessel sortent (7 mana rocks), deux cartes à 7 mana et trois vols aléatoires laissent place à des vols moins chers, du ninjutsu et deux pioches supplémentaires. Régularité 3,5 → 4 pour les deux profils ; vitesse inchangée, la perte de Sol Ring compensant la courbe allégée. Interaction, moteur et dépendances inchangés. Estimation heuristique : Azula passe de 25,4 à 28,5 % en multijoueur (duel 49,6 → 53,3), Tasha de 19,5 à 22,0 % (duel 43,4 → 47,1). Les autres configurations perdent 0,1 à 0,4 point. La série Forge antérieure ne mesure pas cette révision.

### Toph et Coquefoyer · v0.8 · 13 décembre 2026

Avenger of Zendikar remplace Goblin Bombardment et Garruk's Uprising remplace Walking Atlas. La pioche et la finition progressent un peu, la courbe s'alourdit, et le deck perd un sacrifice de créature à vitesse instantanée (Zuran Orb reste pour les terrains). Deux cartes sur 99 ne justifient pas un demi-point sur un axe : notes et dépendances inchangées pour les deux configurations. La série Forge antérieure ne mesure pas cette révision.

### Black Panther et The Everforger · v0.3 · 13 décembre 2026

Six échanges : Ugin, the Ineffable, The Mightstone and Weakstone, Mind's Eye, Sword of Fire and Ice, Staff of Nin et Karn, Scion of Urza remplacent une Forest, une Plains, Fellwar Stone, Myr Enforcer, Triplicate Titan et Myr Retriever. Interaction 2,5 → 3 pour les deux profils (Ugin, Mightstone, Staff et Sword) ; moteur 3,5 → 4 pour T'Challa (Mind's Eye, Staff, Karn), Everforger restant à 4,5. Vitesse inchangée : deux terrains en moins compensés par la réduction d'Ugin. Estimation heuristique : T'Challa passe de 10,2 à 12,9 % en multijoueur (duel 33,6 → 39,7), Everforger de 16,7 à 18,4 % (duel 41,5 → 44,3). La série Forge antérieure ne mesure pas cette révision.

### Toph et Coquefoyer · v0.9 · 13 décembre 2026

Lumra, Bellow of the Woods remplace Splendid Reclamation : même retour de tous les terrains du cimetière, avec en plus une créature à vigilance et portée de la taille du nombre de terrains, pour deux mana de plus. Une carte sur 99 : notes et dépendances inchangées pour les deux configurations. La série Forge antérieure ne mesure pas cette révision.

### Whtz et Yorion · v0.4 · 13 décembre 2026

Thème Avatar : seize échanges (Agna Qel'a, Abandoned Air Temple, Monk Gyatso, North Pole Patrol, Tui and La, Waterbender's Restoration, Appa, Steadfast Guardian, Airbender Ascension, Aang, Airbending Master, Waterbender Ascension, Katara, Waterbending Master, Spirit Water Revival, Wan Shi Tong, All-Knowing, Katara's Reversal, Aang, Swift Savior et Wan Shi Tong, Librarian). Chaque entrée reprend le rôle de la carte sortante (dégagement, blink, pioche, contresort, gestion) sur un deck de 200 cartes : notes inchangées, gains possibles en moteur et résilience non chiffrés avant essais. La série Forge antérieure ne mesure pas cette révision.

### Whtz et Yorion · v0.5 · 13 décembre 2026

Mischievous Mystic, Fatestitcher et Aphetto Alchemist reviennent à la place de Sky Diamond, Liquimetal Torque et une Island (73 terrains). Un peu moins d'accélération généraliste contre plus de dégagement et de pioche, sur 200 cartes : notes inchangées. La série Forge antérieure ne mesure pas cette révision.

### Cabbage Merchant et Peregrin · v0.1 · 13 décembre 2026

Nouveau projet 14, mono-vert Nourriture. Profils : vitesse 3,5 (13 sources d'accélération, Nourritures transformées en mana), régularité 4 (une seule couleur), moteur 3,5 pour le Marchand (dépend des sorts non-créatures adverses) et 4 pour Peregrin (pioche en sacrifiant trois Nourritures), interaction 2,5 (gestion verte limitée, brouillards), résilience 3 (commandant 2/2 fragile), finition 3,5 (pompes de masse et créatures en largeur). Dépendance forte aux artefacts (Nourritures) et aux jetons. Bonus multijoueur 0,25 pour le Marchand (trois adversaires alimentent sa production), 0,1 pour Peregrin. Estimation heuristique : 12,9 % à quatre pour les deux (duel 32,0 et 35,4), dernières places du modèle. Le passage à 27 configurations change toutes les cases ; les classements relatifs des 25 autres sont inchangés à une ou deux places près. Série Forge dédiée : [nourriture](forge/nourriture/resultats.md).

### Worzel et Nils · v0.6 · 15 décembre 2026

Gideon's Memorial, Tomik, Orzhov Lawmage et Way of the Healer (Reality Fracture) remplacent Wayfarer's Bauble, Onakke Oathkeeper et Idol of Oblivion. Accélération réservée aux planeswalkers, limite d'un attaquant par planeswalker et jetons supplémentaires : gains possibles en vitesse et résilience non chiffrés avant essais, notes inchangées. La série Forge antérieure ne mesure pas cette révision.

### Worzel et Nils · v0.7 · 15 décembre 2026

Way of the Mentor remplace Loyal Warhound : une loyauté sur chaque planeswalker à chaque gain de vie (Ajani Resolute, Ajani, Strength of the Pride), au prix d'une accélération conditionnelle. Notes inchangées ; la série Forge antérieure ne mesure pas cette révision.

### Otharri et Zirda · v0.1 · 16 décembre 2026

Nouveau projet 15, Boros Rebelles avec Zirda en compagnon (une seule configuration, comme Whtz/Yorion). Profil : vitesse 3,5 (8 mana rocks, équipements bon marché, Otharri à 5 avec célérité), régularité 3,5 (deux couleurs, pioche limitée), moteur 3,5 (jetons d'Otharri, expérience et prolifération), interaction 3 (8 sorts de gestion), résilience 4 (Otharri revient du cimetière sans taxe, protections), finition 4,5 (largeur, Mondrak, Jazal, Mirror Entity, combat supplémentaire). Forte dépendance au combat, aux artefacts (équipements) et aux jetons. Bonus multijoueur 0,1. Estimation heuristique : 14,8 % à quatre (duel 39,6). Le passage à 28 configurations change toutes les cases. Aucune série Forge pour l'instant.

### Smaug et Prosper · v0.2 · 16 décembre 2026

Smaug the Magnificent et Smaug, Wicked Worm remplacent Hoarding Ogre et Crime Novelist : un Trésor par entretien et des blessures à l'attaque, puis une pioche à chaque sort payé avec un Trésor. Notes inchangées ; la série Forge antérieure ne mesure pas cette révision.

### Smaug et Prosper · v0.3 · 16 décembre 2026

Sept échanges autour des Trésors : Crime Novelist revient à la place de Worn Powerstone ; Dragon's Hoard remplace Sol Ring ; Fiery Confluence, Spiteful Banditry, Rain of Riches, Academy Manufactor et Pirate's Pillage remplacent Sweltering Suns, Chain Reaction, Tectonic Giant, Mind Stone et Sign in Blood. Vitesse possiblement un peu plus faible sans Sol Ring, régularité et résilience en hausse : non chiffrées, notes inchangées.

### Programme Prométhée · v0.1

Deux nouveaux profils, sans modification des 28 notes antérieures. Vitesse moyenne, car les vaisseaux demandent un équipage. Picard améliore la régularité et la pioche, Exhortation protège la flotte. Les deux dépendent fortement des artefacts et du combat, mais peu du cimetière et des jetons. Les retraits et nettoyages répondent aux permanents et aux jetons, sans interaction directe avec les cimetières. Bonus de 0,1 pour les dégâts collectifs de Prometheus. Aucune partie Forge ajoutée.
