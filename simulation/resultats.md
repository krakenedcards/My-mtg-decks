# Matrice Commander — 2026-12-13

Modèle heuristique heuristique-v1, non calibré. 25 configurations, 13 projets, 9680 tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).

## Classement à quatre

Chaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.

| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |
|---|---|---|---:|---:|---:|
| 12 | Prosper | v0.1 | 4.03 | 46.7 | 71.0 |
| 20 | Zimone | v0.2 | 3.95 | 39.4 | 65.9 |
| 07 | Kambal | v0.1 | 3.92 | 35.2 | 57.9 |
| 19 | Whtz + Yorion | v0.5 | 3.73 | 31.6 | 57.9 |
| 11 | Smaug | v0.1 | 3.53 | 29.9 | 53.5 |
| 25 | Seigneur Grouilleur | v0.2 | 3.88 | 28.7 | 55.7 |
| 21 | Tolabow | v0.2 | 3.75 | 28.3 | 55.3 |
| 13 | Azula | v0.2 | 3.63 | 28.3 | 53.0 |
| 03 | Saheeli | v0.2 | 4.15 | 27.7 | 58.6 |
| 04 | Rashmi | v0.2 | 3.98 | 26.5 | 56.0 |
| 24 | Olinda | v0.2 | 3.60 | 26.3 | 49.2 |
| 02 | Coquefoyer | v0.9 | 3.75 | 23.5 | 48.7 |
| 10 | Eriette | v0.2 | 3.55 | 22.2 | 45.2 |
| 14 | Tasha | v0.2 | 3.52 | 21.9 | 46.7 |
| 08 | Teysa | v0.1 | 3.65 | 21.6 | 45.7 |
| 18 | Breena | v0.2 | 3.55 | 20.8 | 40.1 |
| 22 | Worzel | v0.5 | 3.48 | 20.7 | 45.7 |
| 09 | Killian | v0.2 | 3.48 | 20.4 | 40.8 |
| 01 | Toph | v0.9 | 3.67 | 19.3 | 45.2 |
| 15 | Quintorius | v0.2 | 3.55 | 18.6 | 43.3 |
| 06 | Everforger | v0.3 | 3.68 | 18.4 | 44.3 |
| 23 | Nils | v0.5 | 3.30 | 18.0 | 39.2 |
| 16 | Kayla | v0.2 | 3.55 | 17.2 | 43.4 |
| 17 | Abrise | v0.2 | 3.55 | 14.3 | 40.1 |
| 05 | T’Challa | v0.3 | 3.60 | 12.9 | 39.7 |

## Matrice duel (indice relatif %, ligne contre colonne)

50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 50.0 | 45.9 | 36.9 | 41.0 | 54.1 | 50.0 | 38.0 | 49.7 | 52.7 | 48.6 | 45.8 | 28.0 | 43.2 | 49.6 | 47.3 | 47.3 | 54.8 | 54.8 | 39.5 | 33.7 | 43.4 | 50.2 | 57.0 | 44.2 | 36.4 |
| 02 | 54.1 | 50.0 | 39.7 | 43.8 | 57.0 | 52.9 | 40.8 | 52.6 | 59.3 | 55.2 | 50.0 | 31.5 | 44.9 | 51.2 | 47.8 | 47.8 | 58.9 | 58.9 | 43.5 | 38.7 | 48.8 | 56.9 | 63.4 | 44.6 | 36.7 |
| 03 | 63.1 | 60.3 | 50.0 | 55.5 | 71.1 | 67.6 | 51.2 | 62.8 | 68.9 | 65.2 | 50.5 | 31.9 | 57.8 | 60.3 | 62.9 | 65.2 | 70.7 | 70.7 | 47.7 | 39.2 | 48.0 | 59.8 | 66.1 | 63.5 | 54.4 |
| 04 | 59.0 | 56.2 | 44.5 | 50.0 | 67.5 | 63.8 | 46.9 | 58.8 | 68.5 | 64.8 | 49.9 | 31.5 | 53.6 | 56.2 | 60.1 | 62.5 | 67.0 | 67.0 | 45.9 | 37.5 | 46.2 | 59.3 | 65.6 | 59.4 | 50.1 |
| 05 | 45.9 | 43.0 | 28.9 | 32.5 | 50.0 | 45.9 | 34.2 | 45.6 | 47.3 | 43.2 | 34.7 | 19.6 | 38.0 | 43.0 | 45.7 | 45.7 | 53.2 | 53.2 | 32.2 | 25.1 | 33.6 | 42.4 | 49.1 | 46.3 | 38.3 |
| 06 | 50.0 | 47.1 | 32.4 | 36.2 | 54.1 | 50.0 | 38.0 | 49.7 | 54.0 | 49.8 | 39.7 | 23.3 | 42.0 | 47.1 | 49.8 | 49.8 | 57.3 | 57.3 | 37.1 | 29.4 | 38.6 | 49.0 | 55.8 | 50.4 | 42.3 |
| 07 | 62.0 | 59.2 | 48.8 | 53.1 | 65.8 | 62.0 | 50.0 | 61.7 | 67.9 | 64.1 | 54.2 | 35.3 | 56.6 | 61.5 | 61.8 | 61.8 | 66.4 | 66.4 | 51.5 | 42.8 | 53.0 | 63.4 | 69.4 | 60.0 | 51.9 |
| 08 | 50.3 | 47.4 | 37.2 | 41.2 | 54.4 | 50.3 | 38.3 | 50.0 | 54.3 | 50.1 | 41.2 | 24.4 | 44.7 | 49.8 | 50.1 | 50.1 | 55.1 | 55.1 | 38.6 | 30.7 | 40.0 | 49.3 | 56.0 | 48.2 | 40.2 |
| 09 | 47.3 | 40.7 | 31.1 | 31.5 | 52.7 | 46.0 | 32.1 | 45.7 | 50.0 | 43.4 | 40.7 | 24.0 | 35.8 | 44.3 | 45.9 | 44.6 | 53.3 | 53.3 | 32.4 | 27.2 | 39.5 | 48.8 | 55.5 | 39.1 | 35.0 |
| 10 | 51.4 | 44.8 | 34.8 | 35.2 | 56.8 | 50.2 | 35.9 | 49.9 | 56.6 | 50.0 | 46.0 | 28.2 | 39.7 | 48.5 | 50.0 | 48.8 | 57.4 | 57.4 | 37.3 | 31.6 | 44.8 | 55.4 | 62.0 | 43.1 | 38.8 |
| 11 | 54.2 | 50.0 | 49.5 | 50.1 | 65.3 | 60.3 | 45.8 | 58.8 | 59.3 | 54.0 | 50.0 | 31.5 | 43.7 | 53.7 | 62.5 | 62.5 | 58.9 | 58.9 | 43.5 | 34.1 | 47.5 | 56.9 | 63.4 | 55.8 | 51.4 |
| 12 | 72.0 | 68.5 | 68.1 | 68.5 | 80.4 | 76.7 | 64.7 | 75.6 | 76.0 | 71.8 | 68.5 | 50.0 | 62.7 | 71.6 | 78.4 | 78.4 | 75.7 | 75.7 | 62.6 | 52.9 | 66.3 | 74.1 | 79.0 | 73.3 | 69.7 |
| 13 | 56.8 | 55.1 | 42.2 | 46.4 | 62.0 | 58.0 | 43.4 | 55.3 | 64.2 | 60.3 | 56.3 | 37.3 | 50.0 | 53.9 | 61.4 | 62.6 | 59.1 | 59.1 | 47.4 | 38.8 | 48.9 | 57.0 | 63.5 | 48.5 | 40.4 |
| 14 | 50.4 | 48.8 | 39.7 | 43.8 | 57.0 | 52.9 | 38.5 | 50.2 | 55.7 | 51.5 | 46.3 | 28.4 | 46.1 | 50.0 | 56.5 | 57.7 | 52.8 | 52.8 | 39.9 | 30.8 | 40.2 | 48.2 | 55.0 | 45.9 | 37.9 |
| 15 | 52.7 | 52.2 | 37.1 | 39.9 | 54.3 | 50.2 | 38.2 | 49.9 | 54.1 | 50.0 | 37.5 | 21.6 | 38.6 | 43.5 | 50.0 | 50.0 | 55.0 | 55.0 | 34.9 | 27.5 | 37.5 | 45.4 | 52.2 | 41.9 | 35.3 |
| 16 | 52.7 | 52.2 | 34.8 | 37.5 | 54.3 | 50.2 | 38.2 | 49.9 | 55.4 | 51.2 | 37.5 | 21.6 | 37.4 | 42.3 | 50.0 | 50.0 | 56.2 | 56.2 | 34.9 | 27.5 | 37.5 | 46.7 | 53.4 | 43.1 | 36.5 |
| 17 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 18 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 19 | 60.5 | 56.5 | 52.3 | 54.1 | 67.8 | 62.9 | 48.5 | 61.4 | 67.6 | 62.7 | 56.5 | 37.4 | 52.6 | 60.1 | 65.1 | 65.1 | 63.9 | 63.9 | 50.0 | 41.4 | 54.0 | 60.8 | 67.0 | 56.1 | 50.4 |
| 20 | 66.3 | 61.3 | 60.8 | 62.5 | 74.9 | 70.6 | 57.2 | 69.3 | 72.8 | 68.4 | 65.9 | 47.1 | 61.2 | 69.2 | 72.5 | 72.5 | 70.5 | 70.5 | 58.6 | 50.0 | 62.5 | 68.7 | 74.2 | 66.7 | 61.4 |
| 21 | 56.6 | 51.2 | 52.0 | 53.8 | 66.4 | 61.4 | 47.0 | 60.0 | 60.5 | 55.2 | 52.5 | 33.7 | 51.1 | 59.8 | 62.5 | 62.5 | 61.3 | 61.3 | 46.0 | 37.5 | 50.0 | 55.6 | 62.2 | 57.0 | 51.4 |
| 22 | 49.8 | 43.1 | 40.2 | 40.7 | 57.6 | 51.0 | 36.6 | 50.7 | 51.2 | 44.6 | 43.1 | 25.9 | 43.0 | 51.8 | 54.6 | 53.3 | 55.8 | 55.8 | 39.2 | 31.3 | 44.4 | 50.0 | 56.7 | 48.9 | 44.5 |
| 23 | 43.0 | 36.6 | 33.9 | 34.4 | 50.9 | 44.2 | 30.6 | 44.0 | 44.5 | 38.0 | 36.6 | 21.0 | 36.5 | 45.0 | 47.8 | 46.6 | 49.1 | 49.1 | 33.0 | 25.8 | 37.8 | 43.3 | 50.0 | 42.2 | 38.0 |
| 24 | 55.8 | 55.4 | 36.5 | 40.6 | 53.7 | 49.6 | 40.0 | 51.8 | 60.9 | 56.9 | 44.2 | 26.7 | 51.5 | 54.1 | 58.1 | 56.9 | 56.9 | 56.9 | 43.9 | 33.3 | 43.0 | 51.1 | 57.8 | 50.0 | 41.9 |
| 25 | 63.6 | 63.3 | 45.6 | 49.9 | 61.7 | 57.7 | 48.1 | 59.8 | 65.0 | 61.2 | 48.6 | 30.3 | 59.6 | 62.1 | 64.7 | 63.5 | 64.7 | 64.7 | 49.6 | 38.6 | 48.6 | 55.5 | 62.0 | 58.1 | 50.0 |

## Matrice multijoueur (part estimée %, ligne en présence de la colonne)

Les deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | — | — | 18.5 | 19.3 | 21.8 | 20.4 | 16.9 | 20.5 | 20.0 | 19.6 | 19.6 | 14.7 | 18.7 | 20.5 | 19.6 | 20.0 | 21.9 | 20.1 | 18.3 | 16.7 | 19.6 | 20.4 | 21.2 | 18.7 | 17.6 |
| 02 | — | — | 22.4 | 23.3 | 26.1 | 24.6 | 20.5 | 24.7 | 25.1 | 24.7 | 24.0 | 18.3 | 22.3 | 24.3 | 23.1 | 23.6 | 26.6 | 24.6 | 22.5 | 21.0 | 24.4 | 25.6 | 26.4 | 22.0 | 20.8 |
| 03 | 29.6 | 28.3 | — | — | 32.2 | 30.6 | 24.5 | 29.3 | 29.7 | 29.2 | 25.4 | 19.1 | 27.4 | 28.3 | 28.8 | 30.1 | 32.1 | 29.9 | 24.9 | 22.2 | 25.5 | 28.1 | 29.1 | 28.8 | 26.9 |
| 04 | 28.0 | 26.7 | — | — | 30.6 | 28.9 | 23.0 | 27.6 | 29.1 | 28.7 | 25.0 | 18.9 | 25.8 | 26.7 | 27.5 | 28.9 | 30.5 | 28.2 | 24.1 | 21.5 | 24.7 | 27.5 | 28.5 | 27.2 | 25.4 |
| 05 | 14.3 | 13.5 | 11.9 | 12.4 | — | — | 11.5 | 14.1 | 13.5 | 13.3 | 12.2 | 8.9 | 12.6 | 13.6 | 13.8 | 14.1 | 15.5 | 14.2 | 11.9 | 10.4 | 12.4 | 13.4 | 14.0 | 13.8 | 13.0 |
| 06 | 20.0 | 19.1 | 16.9 | 17.6 | — | — | 16.3 | 19.8 | 19.6 | 19.2 | 17.5 | 13.0 | 17.8 | 19.2 | 19.5 | 19.9 | 21.7 | 19.9 | 17.2 | 15.2 | 17.9 | 19.5 | 20.2 | 19.4 | 18.4 |
| 07 | 37.0 | 35.6 | 33.7 | 34.9 | 38.4 | 36.5 | — | — | 37.1 | 36.6 | 34.0 | 26.5 | 34.4 | 36.5 | 36.2 | 36.8 | 38.7 | 36.1 | 33.4 | 30.2 | 34.5 | 36.9 | 38.0 | 35.2 | 33.6 |
| 08 | 23.2 | 22.1 | 20.7 | 21.6 | 24.3 | 22.8 | — | — | 22.7 | 22.3 | 20.6 | 15.3 | 21.2 | 22.8 | 22.5 | 23.0 | 24.5 | 22.5 | 20.1 | 17.8 | 21.0 | 22.5 | 23.3 | 21.8 | 20.6 |
| 09 | 22.4 | 20.3 | 19.2 | 18.9 | 23.7 | 21.6 | 17.3 | 21.8 | — | — | 20.4 | 15.4 | 18.9 | 21.5 | 21.4 | 21.5 | 23.8 | 21.9 | 18.5 | 16.9 | 20.9 | 22.2 | 23.0 | 19.5 | 19.4 |
| 10 | 24.2 | 22.0 | 20.8 | 20.6 | 25.6 | 23.3 | 18.8 | 23.6 | — | — | 22.5 | 17.1 | 20.5 | 23.2 | 23.2 | 23.3 | 25.7 | 23.7 | 20.4 | 18.7 | 23.0 | 24.7 | 25.5 | 21.1 | 21.1 |
| 11 | 30.7 | 28.8 | 30.4 | 30.0 | 34.3 | 32.0 | 26.3 | 31.9 | 30.4 | 29.4 | — | — | 26.5 | 30.3 | 32.5 | 33.1 | 32.2 | 29.8 | 27.1 | 23.7 | 29.1 | 30.9 | 32.0 | 30.0 | 29.9 |
| 12 | 47.6 | 45.4 | 47.3 | 46.8 | 51.7 | 49.2 | 42.3 | 49.0 | 47.3 | 46.1 | — | — | 42.5 | 47.2 | 49.7 | 50.3 | 49.4 | 46.5 | 43.4 | 39.0 | 45.8 | 47.9 | 49.1 | 46.8 | 46.7 |
| 13 | 29.8 | 28.9 | 26.6 | 27.6 | 31.5 | 29.7 | 24.3 | 29.1 | 30.3 | 29.8 | 29.5 | 22.9 | — | — | 30.5 | 31.4 | 30.6 | 28.3 | 27.0 | 24.2 | 28.0 | 29.4 | 30.4 | 26.4 | 25.0 |
| 14 | 23.2 | 22.5 | 21.4 | 22.2 | 24.9 | 23.5 | 18.9 | 22.9 | 23.0 | 22.6 | 21.9 | 16.5 | — | — | 24.1 | 24.9 | 23.9 | 21.9 | 20.5 | 17.8 | 21.0 | 22.3 | 23.1 | 21.3 | 20.1 |
| 15 | 21.0 | 20.7 | 18.4 | 18.8 | 21.4 | 20.1 | 16.7 | 20.3 | 20.0 | 19.7 | 17.4 | 12.9 | 17.5 | 18.8 | — | — | 21.6 | 19.9 | 17.0 | 15.0 | 18.1 | 19.1 | 19.8 | 17.9 | 17.2 |
| 16 | 19.5 | 19.2 | 16.5 | 16.9 | 19.9 | 18.7 | 15.4 | 18.8 | 18.8 | 18.5 | 16.1 | 11.9 | 15.9 | 17.2 | — | — | 20.3 | 18.7 | 15.7 | 13.8 | 16.7 | 17.9 | 18.6 | 16.8 | 16.2 |
| 17 | 15.6 | 14.5 | 13.1 | 13.7 | 15.9 | 14.8 | 12.5 | 15.3 | 14.7 | 14.4 | 14.6 | 10.8 | 14.3 | 15.7 | 15.1 | 15.2 | — | — | 13.8 | 12.4 | 14.6 | 15.0 | 15.6 | 14.6 | 13.7 |
| 18 | 22.4 | 21.0 | 19.2 | 20.0 | 22.8 | 21.4 | 18.3 | 22.1 | 21.3 | 20.9 | 21.1 | 16.0 | 20.8 | 22.6 | 21.8 | 21.8 | — | — | 20.1 | 18.2 | 21.2 | 21.7 | 22.5 | 21.1 | 20.0 |
| 19 | 33.0 | 31.1 | 31.5 | 31.6 | 35.5 | 33.2 | 27.4 | 33.0 | 33.5 | 32.5 | 31.3 | 24.2 | 29.6 | 32.6 | 33.7 | 34.3 | 34.2 | 31.7 | — | 26.3 | 31.4 | 32.5 | 33.5 | 30.4 | 29.8 |
| 20 | 40.2 | 37.6 | 39.4 | 39.5 | 43.8 | 41.3 | 34.7 | 41.1 | 40.7 | 39.6 | 39.6 | 31.6 | 37.2 | 41.0 | 41.8 | 42.4 | 41.9 | 39.1 | 37.1 | — | — | 40.4 | 41.6 | 39.0 | 38.4 |
| 21 | 29.3 | 27.1 | 29.0 | 29.1 | 32.4 | 30.2 | 24.7 | 30.0 | 28.6 | 27.7 | 27.6 | 21.0 | 26.7 | 30.0 | 30.3 | 30.8 | 30.8 | 28.4 | 25.9 | — | — | 28.4 | 29.4 | 28.2 | 27.7 |
| 22 | 22.1 | 20.0 | 20.7 | 20.4 | 24.0 | 21.9 | 17.6 | 22.1 | 21.0 | 19.9 | 20.1 | 15.1 | 19.8 | 22.4 | 22.6 | 22.7 | 23.5 | 21.6 | 19.4 | 17.1 | 21.2 | — | — | 20.9 | 20.9 |
| 23 | 19.3 | 17.4 | 18.0 | 17.8 | 21.0 | 19.1 | 15.3 | 19.3 | 18.3 | 17.3 | 17.5 | 13.0 | 17.2 | 19.5 | 19.8 | 19.8 | 20.6 | 18.9 | 16.9 | 14.8 | 18.5 | — | — | 18.3 | 18.2 |
| 24 | 28.6 | 28.2 | 24.1 | 25.1 | 28.2 | 26.5 | 22.7 | 27.3 | 28.4 | 28.0 | 25.0 | 18.9 | 26.9 | 27.8 | 28.7 | 28.7 | 29.1 | 26.8 | 25.2 | 21.8 | 25.5 | 26.9 | 27.8 | — | — |
| 25 | 31.5 | 31.1 | 27.1 | 28.2 | 31.1 | 29.3 | 25.3 | 30.1 | 30.2 | 29.7 | 26.6 | 20.1 | 29.8 | 30.7 | 31.2 | 31.3 | 32.0 | 29.6 | 27.2 | 23.6 | 27.4 | 28.6 | 29.6 | — | — |

## Légende et justification des profils

- 01 **Toph** : 50 terrains potentiels. Ba Sing Se renforce la maîtrise de la terre mais réduit l’accès au blanc. Gestion limitée. Taiga économise des points de vie à couleurs constantes. Avenger of Zendikar et Garruk's Uprising remplacent Goblin Bombardment et Walking Atlas : pioche et finition un peu meilleures, un sacrifice instantané en moins. Lumra remplace Splendid Reclamation : même retour des terrains, plus un corps. ([liste](../decks/01-toph-coquefoyer/v0.9.md)).
- 02 **Coquefoyer** : Ba Sing Se alimente le sacrifice de terrains mais réduit l’accès au noir. Sensible à l’exil du cimetière. Taiga économise des points de vie à couleurs constantes. Avenger of Zendikar et Garruk's Uprising remplacent Goblin Bombardment et Walking Atlas : pioche et finition un peu meilleures, un sacrifice instantané en moins. Lumra remplace Splendid Reclamation : même retour des terrains, plus un corps. ([liste](../decks/01-toph-coquefoyer/v0.9.md)).
- 03 **Saheeli** : v0.2 : 37 terrains et meilleure fixation, 10 rocks et 3 réducteurs (vitesse estimée -0,5), énergie renouvelée, Gadgeteer et Foundry, gestion accrue, Safekeeping et Welder, Hedron Detonator ; régularité +0,5, interaction +1, résilience +0,5, finition +0,5. ([liste](../decks/02-saheeli-rashmi/v0.2.md)).
- 04 **Rashmi** : v0.2 : 37 terrains et meilleure fixation, 10 rocks et 3 réducteurs (vitesse estimée -0,5), Gadgeteer, Amulet et Detonator utiles sans commandant ; gestion accrue, Safekeeping et Welder ; régularité +0,5, interaction +1, résilience +0,5, finition +0,5. ([liste](../decks/02-saheeli-rashmi/v0.2.md)).
- 05 **T’Challa** : 15 accélérateurs/réducteurs, équipements et grosses machines. v0.3 : Ugin, Mightstone, Mind's Eye, Staff of Nin, Karn et Sword of Fire and Ice ; moteur et interaction +0,5. ([liste](../decks/03-black-panther-everforger/v0.3.md)).
- 06 **Everforger** : Copies, flash, artefacts coûteux; mana et commandant à surveiller. v0.3 : réponses d'Ugin, Mightstone, Staff et Sword ; interaction +0,5. ([liste](../decks/03-black-panther-everforger/v0.3.md)).
- 07 **Kambal** : Jetons adverses, drain, sacrifices; moteur efficace à quatre. ([liste](../decks/04-kambal-teysa/v0.1.md)).
- 08 **Teysa** : Indices et esprits, drain autonome. ([liste](../decks/04-kambal-teysa/v0.1.md)).
- 09 **Killian** : Auras politiques, pioche sur attaques, récursivité; goad moins utile en duel. ([liste](../decks/05-killian-eriette/v0.2.md)).
- 10 **Eriette** : Drain par auras et défense; sensible aux destructions d'enchantements. ([liste](../decks/05-killian-eriette/v0.2.md)).
- 11 **Smaug** : Commandant à 7, balayages et trésors, gros sorts X. ([liste](../decks/06-smaug-prosper/v0.1.md)).
- 12 **Prosper** : Exil impulsif, trésors et sorts X; Vandalblast et balayages. ([liste](../decks/06-smaug-prosper/v0.1.md)).
- 13 **Azula** : Vol de cartes, blink et contrôle; dépend des ressources adverses. v0.2 : sans Sol Ring, courbe allégée et pioche renforcée. ([liste](../decks/07-azula-tasha/v0.2.md)).
- 14 **Tasha** : Planeswalker, démons et sorts adverses; protection nécessaire. v0.2 : sans Sol Ring, courbe allégée et pioche renforcée. ([liste](../decks/07-azula-tasha/v0.2.md)).
- 15 **Quintorius** : Récursivité, esprits, nombreux exils ciblés. ([liste](../decks/08-quintorius-kayla/v0.2.md)).
- 16 **Kayla** : Activation à 4 et défausse; petits permanents récursifs. ([liste](../decks/08-quintorius-kayla/v0.2.md)).
- 17 **Abrise** : Héroïsme et réplique, ciblages bon marché, protection; sensible aux balayages. ([liste](../decks/09-abrise-breena/v0.2.md)).
- 18 **Breena** : Marqueurs et politique, capacité inactive en duel; avantage à quatre. ([liste](../decks/09-abrise-breena/v0.2.md)).
- 19 **Whtz + Yorion** : 200 cartes, 74 terrains, dégagement/blink, anges, conditions alternatives; dilution. v0.4 : thème Avatar (maîtrise de l'air et de l'eau), 16 échanges à rôles équivalents ; notes inchangées. v0.5 : 73 terrains, deux pierres de mana en moins, trois dégageurs/pioche en plus. ([liste](../decks/10-whtz-yorion/v0.5.md)).
- 20 **Zimone** : v0.2 : 99 cartes communes avec Tolabow, 38 terrains, 28 sorts X, protection instantanée renforcée et Pest Infestation ; vitesse -0,5 (Sol Ring et accélérateurs colorés retirés), régularité +0,5, interaction +0,5, résilience +1 ; finition inchangée. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 21 **Tolabow** : v0.2 : noyau unique de 99 cartes, 38 terrains et 28 sorts X, fixation par terrains de base et fetchs, protection et Biomass Mutation ; vitesse -0,5 (sans Sol Ring), régularité +0,5, interaction +0,5, résilience +1, finition +0,5. Toujours dépendant de Rulebreaker pour le vert. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 22 **Worzel** : 18 planeswalkers, prolifération, défense et jetons. ([liste](../decks/12-worzel-nils/v0.5.md)).
- 23 **Nils** : Taxation et politique, moins de synergie directe avec la loyauté. ([liste](../decks/12-worzel-nils/v0.5.md)).
- 24 **Olinda** : 37 terrains + MDFC, crimes, odeurs et rats; drain multi. ([liste](../decks/13-olinda-skitter/v0.2.md)).
- 25 **Seigneur Grouilleur** : Rats récurrents, Roaming Throne et deux Rat King; crimes et exils répétables. ([liste](../decks/13-olinda-skitter/v0.2.md)).
