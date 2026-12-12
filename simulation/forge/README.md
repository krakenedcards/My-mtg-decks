# Parties Commander avec Forge · protocole 1

Cette série mesure les résultats des IA de Forge sur les listes GitHub. Chaque partie utilise le moteur de règles de [Forge 2.0.16](https://github.com/Card-Forge/forge/releases/tag/forge-2.0.16), en mode Commander à 40 points de vie avec zone de commandement. Le moteur gère les mains, le mana, la pile, les capacités et les combats. Aucune note de profils.json ne détermine les résultats. Les chemins et SHA sont contrôlés par le même lecteur que les imports. La matrice heuristique v1 reste indépendante.

## Lire les résultats

- [Synthèse](pilote/resultats.md), [duel](pilote/duel.csv) et [tables de quatre](pilote/multijoueur.csv). Chaque cellule donne les victoires du joueur en ligne sur les parties terminées où le joueur en colonne était présent. Une case vide indique qu’il manque des données. Le tiret exclut deux configurations d’un même projet.
- À quatre, les deux adversaires supplémentaires comptent. Les deux sens d’une paire ne totalisent généralement pas 100 %. Une seule table remplit douze cellules orientées, sans constituer douze observations indépendantes. Les parties nulles réelles comptent au dénominateur, sans victoire. Les délais dépassés, interruptions et erreurs détectées sont exclus.
- Chaque lot dans [logs](pilote/logs/) contient la sortie console compressée et un résumé JSON avec ordre, versions par SHA, graine éventuelle, premier joueur, tour final, résultat et empreinte de la trace. Utiliser les traces pour vérifier les résultats. Le générateur aléatoire et les choix de l’IA ne garantissent pas la répétition exacte d’une partie à graine identique.
- Le comportement des IA, notamment les alliances, la négociation, le ciblage et les combos, diffère de celui de joueurs humains. Certains journaux signalent des décisions par défaut ou des attaques invalides corrigées par Forge. Aucune certification de conformité exhaustive aux règles officielles ni de légalité des listes. Ces résultats ne prédisent pas un taux de victoire en boutique.

## Recalculer depuis la racine

Python 3.10+ sans dépendance. Pour réagréger les traces existantes, Java et Forge sont inutiles.

```sh
python3 simulation/forge/parties.py matrix
python3 simulation/forge/parties.py plan
(cd simulation/forge && python3 -m unittest)
```

Pour de nouvelles parties, installer Java 21 et extraire l’archive officielle dans un répertoire isolé. Le script contrôle le JAR et la base des cartes. Les tests initiaux ont utilisé OpenJDK 21.0.13. La bannière interne de cette distribution indique 2.0.16-SNAPSHOT-11.11.

```sh
curl -fL https://github.com/Card-Forge/forge/releases/download/forge-2.0.16/forge-installer-2.0.16.tar.bz2 -o forge.tar.bz2
echo 'feb1338c2f4a8c62e9289b6270caa7fcc38f2441d5ec4d7cff237c2c1a3b15d0  forge.tar.bz2' | sha256sum -c -
mkdir -p /tmp/forge
tar -xjf forge.tar.bz2 -C /tmp/forge
python3 simulation/forge/parties.py audit
python3 simulation/forge/parties.py run 04a 08a --count 2 --seed 701 --out /tmp/serie
python3 simulation/forge/parties.py run 04a 08a 05a 13b --count 2 --seed 702 --out /tmp/serie
```

Chaque lot utilise une JVM et une graine. Utiliser un dossier distinct par campagne, une nouvelle graine par lot et ne jamais écraser une série historique. Les deux essais de démarrage sans graine ont utilisé le délai par défaut de 120 secondes. Les essais avec graine utilisent 150 secondes, sauf le lot 415 lancé avec 360 secondes. Le champ timeoutSeconds conserve la limite exacte. Les durées dépendent de la charge machine. Le profil IA est celui par défaut de la commande sim. Aucun changement de composition ni remplacement de carte manquante.

## Couverture et extension

Les 25 listes ont toutes leurs premières faces présentes dans les scripts, y compris les commandants. Ce contrôle ne teste pas les capacités. Vérifier les conditions Rulebreaker (dont Everforger et Tolabow) avant d’interpréter leurs résultats. Whtz est bloqué dans le lanceur tant que la révélation de Yorion comme compagnon et le coût de pioche avec 200 cartes n’ont pas été contrôlés. Le seul placement en réserve ne prouve pas l’application de la règle.

Il existe 288 paires et 9 680 tables admissibles avant exclusions techniques. Pour une campagne comparative, équilibrer les projets, les alternatives et les sièges, relever qui commence réellement et compter les échecs par configuration. Une partie par table ne suffit pas pour classer les decks. Prévoir des intervalles d’incertitude et un échantillon de tables indépendant du verdict du modèle v1. Ne pas mélanger les versions du moteur, des decks ou des politiques IA.

## Choix du pilote

Quatre projets distincts à 100 cartes ont été choisis pour tester les mêmes configurations en duel et à quatre sans les cas particuliers de taille ou de construction Rulebreaker. Le pilote comprend les propositions courantes au même titre que les listes approuvées. Le duel de démarrage et les deux premières parties à quatre ont été conservés, puis les six paires ont été lancées dans les deux ordres, deux parties par ordre, avec la même graine 412. Les tirages et les décisions peuvent être corrélés entre lots. La graine n’impose pas le premier joueur. À quatre, les adversaires restent identiques. Il s’agit d’un test technique, sans prétention de représentativité.

Pour examiner un cas, décompresser le fichier log.gz correspondant et rechercher les lignes Turn, Add To Stack, Resolve Stack, Life, Game Outcome et Game Result. Les diagnostics Stopping slow match as draw priment sur toute annonce ultérieure. Une exception interne détectée entraîne également l’exclusion, même si le moteur reprend la partie. Les délais peuvent donc sous-représenter les stratégies longues. Ne pas traiter les résultats IA comme des victoires humaines.
