# Vérification hors campagne de Whtz

Le fichier whtz-680.log.gz contient deux parties de contrôle avec Whtz v0.3 et Saheeli v0.2 (graine 680). Leurs scores sont exclus des matrices. Le journal montre le passage de Yorion de la zone de commandement à la main et huit activations de Whtz, avec pioche et gain de vie. Il ne chiffre pas directement le coût payé.

Dans la version de Forge retenue, [AbilityUtils](https://github.com/Card-Forge/forge/blob/forge-2.0.16/forge-game/src/main/java/forge/game/ability/AbilityUtils.java#L2281) utilise [getStartingLibrarySize](https://github.com/Card-Forge/forge/blob/forge-2.0.16/forge-game/src/main/java/forge/game/player/Player.java#L447), qui compte la section Main. Le commandant est dans une section à part. Pour cette liste, le deck de départ de 200 cartes correspond donc à 199 en Main et une en Commander. Yorion en Sideboard n’entre pas dans le calcul.

Le script whtz.py génère une copie locale du moteur qui compare ce nombre à 199 au lieu de 200 uniquement pour la réduction de Whtz. Aucun changement de texte Oracle, de liste ou de moteur d’origine. Ce correctif ciblé suppose un seul commandant et la structure exacte du plan. Ce n’est pas une validation exhaustive des interactions de règles. La campagne utilise cette copie seulement aux tables avec 10a.

Décompte confirmé par le propriétaire le 12 décembre 2026. Whtz + 199 cartes = 200 cartes dans le deck de départ. Yorion est la 201e carte physique, compagnon extérieur. La réduction supprime le coût en mana, mais Whtz doit toujours s’engager. Le test test_whtz verrouille ces quantités et la séparation des zones dans le fichier d’entrée.
