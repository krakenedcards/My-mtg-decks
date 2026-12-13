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

## Campagne d’exploration v1

[Plan figé](exploration/plan.json) · [Résultats partiels](exploration/resultats.md) · [Duel](exploration/duel.csv) · [Multijoueur](exploration/multijoueur.csv) · [Contrôle Whtz](controle/README.md)

La campagne est distincte du pilote. Le plan contient 3 880 tentatives. Chaque paire issue de deux projets différents joue cinq duels dans chaque ordre (576 lots de cinq, délai de 240 secondes par partie). Les 1 000 tables de quatre sont toutes distinctes et jouent une partie chacune (420 secondes). Les dépassements et erreurs ne sont pas remplacés automatiquement. Le nombre retenu peut donc être inférieur au nombre programmé. Un lot sans résumé doit être repris.

Le plan multijoueur construit des rotations de configurations en gardant les deux variantes à distance fixe. Chaque configuration participe à 160 tables dont 160 pour Whtz. L’échantillon équilibre les configurations, pas les projets. Les paires et les sièges n’ont pas tous la même fréquence. Les IA choisissent le premier joueur selon le moteur. La table initiale réunit Tasha, Teysa, Prosper et Saheeli. Ne pas comparer des taux sans tenir compte des adversaires et des exclusions. Les empreintes et les graines sont figées. Les résultats restent exploratoires même à la fin de la campagne.

### Lancer ou reprendre

Depuis la racine, utiliser Linux, Python 3.11 ou 3.12 et le moteur ci-dessus. Créer la copie adaptée une seule fois dans un chemin inexistant. Ne pas réutiliser cette copie pour d’autres formats.

```sh
python3 simulation/forge/whtz.py /tmp/forge /tmp/forge-whtz
python3 simulation/forge/campagne.py
python3 simulation/forge/campagne.py --run --jobs 2
```

Sans --run, la commande valide le plan, relit les journaux et régénère les matrices. Avec --run, elle reprend les lots sans JSON. Pour un essai court, ajouter --max-lots 2. Le verrou local interdit deux lanceurs simultanés sur le même dossier. Les résultats sont stockés sous exploration/logs par lot terminé, puis agrégés tous les 20 lots et à la fin. Pour réagréger un instantané pendant le calcul, utiliser une copie du dossier de résultats et `python3 simulation/forge/parties.py matrix --out CHEMIN_DE_LA_COPIE`. Ne pas publier des lots incomplets. Refaire le contrôle des empreintes et committer les points de reprise avec les deux CSV et le rapport. La sauvegarde GitHub est distincte du calcul local.

Si les listes ont changé, utiliser un worktree de la révision Git de cette campagne pour la terminer et créer une série distincte pour les nouvelles listes. Le lanceur refuse de modifier silencieusement le plan. Les fichiers de contrôle de Whtz restent hors des résultats. Aucune action GitHub payante ni modification de Foilwick n’est requise.

## Actualisation v2 · listes du 13 décembre 2026

[Plan figé](actualisation/plan.json) · [Résultats](actualisation/resultats.md) · [Duel](actualisation/duel.csv) · [Multijoueur](actualisation/multijoueur.csv)

Série distincte pour les six configurations modifiées depuis l'exploration v1 : Toph et Coquefoyer v0.9, T'Challa et Everforger v0.3, Azula et Tasha v0.2. Chaque paire qui contient l'une d'elles joue deux duels dans chaque ordre (252 lots, 504 parties, 240 secondes) ; chaque configuration modifiée joue aussi six tables de quatre tirées au hasard (36 tables, 420 secondes). Même moteur, même lanceur et même copie corrigée pour Whtz que l'exploration v1. Les lignes des autres configurations ne comptent que leurs parties contre les configurations modifiées : ne pas les classer avec cette série.

```sh
python3 simulation/forge/actualisation.py            # contrôle et matrices
python3 simulation/forge/actualisation.py --run --jobs 2
```

## Série Nourriture · projet 14 · 13 décembre 2026

[Plan figé](nourriture/plan.json) · [Résultats](nourriture/resultats.md) · [Duel](nourriture/duel.csv) · [Multijoueur](nourriture/multijoueur.csv)

Série distincte pour The Cabbage Merchant (14a) et Peregrin Took (14b), v0.1. Chaque paire contenant l'une d'elles joue deux duels dans chaque ordre (100 lots, 200 parties, 240 secondes) ; chaque configuration joue aussi douze tables de quatre tirées au hasard (24 tables, 420 secondes). Même moteur, même lanceur et même copie corrigée pour Whtz. Les lignes des autres configurations ne comptent que leurs parties contre le projet 14 : ne pas les classer avec cette série.

L'exploration v1 et l'actualisation v2 gardent leur périmètre figé de 25 configurations (`PERIMETRE_13` dans parties.py) ; les nouveaux projets n'entrent que dans des séries distinctes.

```sh
python3 simulation/forge/nourriture.py            # contrôle et matrices
python3 simulation/forge/nourriture.py --run --jobs 2
```
