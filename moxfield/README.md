# Échanges avec Moxfield

## Audit initial du commit 09a2eb4

Les 37 fichiers incluent 30 documents de listes (dont Toph v0.1 dans son README), le README principal et six fichiers de simulation. Les versions actives du README concordent avec les 13 sources et SHA de la matrice. Le dossier worzel-laezel reste historique. Les 25 configurations donnent 24 listes de 100 et Whtz de 200 plus Yorion séparé. Aucun doublon hors terrains de base dans les listes actives après regroupement par nom. Certaines faces arrière sont omises dans les blocs d’import historiques. Le script reprend les noms détaillés et contrôle les imports intégrés.

Les projets 04, 06, 07 et 09 portent encore « proposition » et incluent Sol Ring, à arbitrer avant transfert. Les projets 02 et 03 documentent leur exception artefacts. Le champ proposal reflète uniquement le titre. Vérifier la décision dans Git avant tout transfert. Les contrôles structurels ne valident ni Oracle, ni couleurs, ni légalité, ni Game Changers à jour.

Le modèle heuristique v1 produit 9 680 tables et des résultats identiques octet par octet. Les deux CSV comptent 25 lignes et colonnes de données, les duels sont complémentaires. La date inscrite dans le modèle est le 12 décembre 2026, postérieure à la date de session du 11 décembre. Elle est conservée. Aucun changement de classement.

## Limites d’accès

Les [conditions de Moxfield](https://moxfield.com/help/terms) interdisent notamment « use any robot, spider or other automatic device, process or means to access the Site ». Aucune API officielle de gestion autorisée n’a été confirmée. Pas de Playwright, d’API interne ni de requête automatique. Seul le propriétaire manipule le site, par import et export manuels. Réexaminer si Moxfield documente une API autorisée. Les commandes ci-dessous travaillent exclusivement sur fichiers locaux.

## Inventaire et pilote

1. Dans le compte personnel, recenser aussi les decks privés et non listés. Comparer nom, commandant, compagnon et contenu. Rechercher aussi les anciennes versions, en particulier Toph v0.4. En cas de candidats multiples, demander un arbitrage. Conserver unknown tant que la recherche est incomplète. Utiliser missing uniquement si l’absence est confirmée.
2. Commencer par 01a Toph v0.5. Dans registry.json renseigner moxfieldId avec le segment après /decks/ et url avec https://moxfield.com/decks/ suivi de ce segment, sans paramètres. Passer à linked. Ne jamais associer deux clés au même ID. Vérifier la confidentialité du dépôt avant de consigner un lien non public, notamment un lien qui donne accès au deck. Si nécessaire conserver le lien hors Git et suspendre la publication du registre concerné.
3. Exporter le deck en anglais, sans éditions ni tags, et garder une sauvegarde complète privée. Transcrire dans moxfield/local/exports/01a.json selon ce modèle abrégé. mainboard contient toutes les cartes sauf commandant et compagnon, une par ligne. Relever les zones sur le site et conserver les autres zones intactes.

```json
{"id":"ID_RELEVE","commander":"Toph, the First Metalbender","companion":null,"mainboard":"20 Forest\n2 Mountain\n1 Plains"}
```

## Commandes depuis la racine (Python 3.10+)

```sh
python3 moxfield/sync.py check
python3 moxfield/sync.py generate 01a
python3 moxfield/sync.py diff 01a
python3 moxfield/sync.py sync 01a --dry-run
python3 moxfield/sync.py verify 01a
python3 moxfield/sync.py verify 01a --record
python3 -m unittest moxfield/test_sync.py
```

- generate écrit dans local/imports. La première ligne désigne le commandant à placer dans sa zone. Pour 10a utiliser aussi 10a-companion.txt dans la zone compagnon. Contrôler les cartes non reconnues et les restrictions de format sans changer la liste.
- diff, sync et verify comparent le relevé local à GitHub. sync affiche uniquement le plan manuel, même sans --dry-run. Les retraits portent le signe moins et les ajouts le signe plus. Code non nul si écart, absence de relevé ou erreur. L’empreinte SHA-256 couvre les zones, quantités et noms triés, sans éditions. Vérifier visuellement les personnalisations.
- Si conflict (écart initial ou changement depuis la dernière empreinte), présenter les écarts et demander au propriétaire comment les résoudre. Si pending, le relevé correspond à la dernière synchronisation mais GitHub a évolué. Si verified, ne rien réimporter. Une comparaison dépend de la fraîcheur du relevé. Refaire un export juste avant intervention.
- Après accord, appliquer manuellement les seules différences sur le deck associé. Préserver description, tags, visibilité, éditions, illustrations et paramètres. Pour missing seulement, demander l’accord, revérifier l’absence, créer en privé, consigner immédiatement l’ID puis importer. Ne jamais publier. Recharger et réexporter, remplacer le relevé, contrôler les zones et lancer verify. Utiliser --record uniquement sur ce relevé frais pour enregistrer localement le statut et les écarts ou, si conforme, la version, l’heure UTC de vérification et l’empreinte. Consigner les erreurs dans error. Examiner le diff Git avant commit.
- Après réussite du pilote réel, lancer `python3 moxfield/sync.py generate all` et `python3 moxfield/sync.py sync all --dry-run`. Répéter individuellement la procédure pour chaque configuration validée et résoudre séparément chaque conflit. Vérification finale avec `python3 moxfield/sync.py verify all`.
- Après révision et mise à jour des profils, lancer `python3 moxfield/sync.py refresh` puis check et generate all. Les associations et empreintes antérieures sont conservées. Les imports sont régénérables et ignorés par Git.

Le test isolé utilise une copie temporaire et un export fictif de Toph. Il vérifie la comparaison, la persistance, le refus d’un ID partagé et la détection d’un échange Plains/Swamp. Aucun transfert réel n’est attesté par ce test.
