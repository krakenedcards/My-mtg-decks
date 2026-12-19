# Maintenance Commander

GitHub krakenedcards/My-mtg-decks fait foi. Au démarrage, vérifier origin/main, les changements locaux, README.md, les versions actives et leurs archives, simulation/README.md, profils.json et moxfield/README.md avec son registre. Conserver l’historique et les décisions dans Git. Explications en français et noms Oracle anglais pour les imports.

## Révision

1. Lire la dernière liste validée et distinguer toute proposition. Présenter chaque sortie et entrée avec justification. Attendre l’accord explicite avant tout changement de composition, même correctif. Après installation et pilote, traiter dans l’ordre Azula/Tasha, Kambal/Teysa puis Smaug/Prosper.
2. Viser le Bracket 3 équilibré entre projets en préservant les stratégies distinctes. Zéro Game Changer selon la [liste officielle à jour](https://magic.wizards.com/en/formats/commander), à revoir à chaque version et mise à jour officielle. Éviter tuteurs génériques, boucles infinies intentionnelles, Sol Ring et fast mana générique. Justifier individuellement les exceptions artefacts Saheeli et Black Panther. Privilégier pioche, synergies et redondance.
3. Créer un nouveau fichier versionné après accord. Garder 99 cartes identiques lorsque possible. Respecter les particularités Rulebreaker et l’accord du groupe. Toph et Hearthhull ont 98 cartes communes et Plains ou Swamp. Tolabow choisit le vert. Whtz compte 200 cartes avec son commandant, plus Yorion compagnon. Contrôler quantités, singleton, identités couleur, Oracle, légalité et restrictions dans chaque configuration. Consigner les incertitudes.
4. Mettre à jour le suivi principal. Pour les seules configurations touchées, documenter raisons et variations de notes, date, chemins et SHA blob (git hash-object). Relancer node simulation/matrice.cjs et contrôler les deux CSV et le classement avant/après. Présenter les variations comme estimations heuristiques. Garder la méthode v1 et versionner séparément toute évolution importante.
5. Rafraîchir le registre, générer et contrôler chaque import, tester selon moxfield/README.md. Commits explicites avec listes, décisions, README, registre et matrices. Vérifier la révision distante après envoi.

## Foilwick

Utiliser foilwick/README.md et son registre pour la synchronisation active. GitHub fait foi. Respecter les mêmes exigences de confidentialité, approbation et contrôle que ci-dessous.

## Moxfield (ancien service)

Un deck par configuration. Ne jamais automatiser le site sans autorisation de Moxfield. Connexion personnelle uniquement. Aucun secret, cookie, jeton, profil navigateur ou export brut dans Git. Inventorier et rapprocher avant création. Demander l’accord avant création, publication, changement de visibilité ou résolution de conflit. Préserver toutes les personnalisations. Toujours comparer à blanc, tester un seul pilote puis contrôler un nouvel export avant extension. Ne jamais déduire une absence d’un inventaire incomplet.

## Simulations de parties

Préserver les journaux du pilote dans simulation/forge et distinguer les parties IA des estimations heuristiques. Lire simulation/forge/README.md. Utiliser une nouvelle série après changement de liste ou de moteur. Ne jamais combler les cases vides avec les scores v1. Exclure les dépassements de délai même si le moteur annonce un vainqueur. Vérifier les règles spéciales avant extension et conserver les cartes originales.

Pour reprendre l’exploration Forge, lire simulation/forge/README.md, vérifier le verrou et les journaux locaux avant de relancer. Préserver les lots terminés et le plan de 3 880 tentatives. Employer la copie corrigée uniquement pour les tables avec Whtz selon simulation/forge/controle/README.md. Les tests de contrôle ne comptent pas dans les matrices.

## Cartes personnalisées

Versionner les sources graphiques, les SVG et les aperçus PNG sans écraser les versions précédentes. Suivre la direction artistique du README du projet. Worzel/Nils : tous les personnages en chats anthropomorphes façon Ajani. Quintorius/Kayla : tous les personnages en éléphants anthropomorphes comme Quintorius. Après chaque série, mettre à jour le catalogue du projet et visualiseur/proxies.json, lancer python3 visualiseur/generer.py et vérifier les quantités par commandant et les faces dans visualiseur/index.html. Conserver les miniatures et les données générées dans le dépôt. Une illustration ne valide aucun changement de composition.

Pour Terre et Métal, conserver le cartouche de titre et le coût de mana en haut de chaque carte. Exception permanente pour les terrains de base pleine illustration dont le cartouche reste en bas. Ajuster le cadrage si un visage est masqué.

Pour les proxies, David valide par défaut la dernière version de chaque carte produite, sauf indication contraire. Après contrôle du rendu, enregistrer cette version et l’activer dans le visualiseur en conservant les précédentes. Cette préférence ne vaut pas accord pour modifier une decklist.
