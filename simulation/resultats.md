# Matrice Commander — 2026-12-16

Modèle heuristique heuristique-v1, non calibré. 28 configurations, 15 projets, 16328 tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).

## Classement à quatre

Chaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.

| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |
|---|---|---|---:|---:|---:|
| 12 | Prosper | v0.3 | 4.03 | 49.9 | 73.1 |
| 20 | Zimone | v0.2 | 3.95 | 41.9 | 67.8 |
| 07 | Kambal | v0.1 | 3.92 | 37.0 | 59.7 |
| 19 | Whtz + Yorion | v0.5 | 3.73 | 33.9 | 60.1 |
| 11 | Smaug | v0.3 | 3.53 | 32.8 | 56.2 |
| 21 | Tolabow | v0.2 | 3.75 | 30.4 | 57.5 |
| 13 | Azula | v0.2 | 3.63 | 29.9 | 54.9 |
| 03 | Saheeli | v0.2 | 4.15 | 29.5 | 60.5 |
| 25 | Seigneur Grouilleur | v0.2 | 3.88 | 29.4 | 56.8 |
| 04 | Rashmi | v0.2 | 3.98 | 28.3 | 57.9 |
| 24 | Olinda | v0.2 | 3.60 | 27.0 | 50.2 |
| 02 | Coquefoyer | v0.9 | 3.75 | 25.2 | 50.9 |
| 10 | Eriette | v0.2 | 3.55 | 24.4 | 47.9 |
| 14 | Tasha | v0.2 | 3.52 | 23.3 | 48.7 |
| 08 | Teysa | v0.1 | 3.65 | 22.9 | 47.6 |
| 09 | Killian | v0.2 | 3.48 | 22.3 | 43.4 |
| 22 | Worzel | v0.7 | 3.48 | 22.3 | 47.9 |
| 18 | Breena | v0.2 | 3.55 | 21.5 | 41.4 |
| 01 | Toph | v0.9 | 3.67 | 20.6 | 47.2 |
| 15 | Quintorius | v0.2 | 3.55 | 20.4 | 45.8 |
| 06 | Everforger | v0.3 | 3.68 | 19.6 | 46.1 |
| 23 | Nils | v0.7 | 3.30 | 19.5 | 41.4 |
| 16 | Kayla | v0.2 | 3.55 | 18.9 | 45.9 |
| 17 | Abrise | v0.2 | 3.55 | 14.9 | 41.4 |
| 28 | Otharri + Zirda | v0.1 | 3.62 | 14.8 | 39.6 |
| 05 | T’Challa | v0.3 | 3.60 | 13.8 | 41.4 |
| 27 | Peregrin | v0.1 | 3.50 | 13.4 | 36.2 |
| 26 | Cabbage Merchant | v0.1 | 3.40 | 13.3 | 32.8 |

## Matrice duel (indice relatif %, ligne contre colonne)

50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 50.0 | 45.9 | 36.9 | 41.0 | 54.1 | 50.0 | 38.0 | 49.7 | 52.7 | 48.6 | 45.8 | 28.0 | 43.2 | 49.6 | 47.3 | 47.3 | 54.8 | 54.8 | 39.5 | 33.7 | 43.4 | 50.2 | 57.0 | 44.2 | 36.4 | 64.0 | 60.4 | 55.7 |
| 02 | 54.1 | 50.0 | 39.7 | 43.8 | 57.0 | 52.9 | 40.8 | 52.6 | 59.3 | 55.2 | 50.0 | 31.5 | 44.9 | 51.2 | 47.8 | 47.8 | 58.9 | 58.9 | 43.5 | 38.7 | 48.8 | 56.9 | 63.4 | 44.6 | 36.7 | 68.8 | 65.4 | 60.9 |
| 03 | 63.1 | 60.3 | 50.0 | 55.5 | 71.1 | 67.6 | 51.2 | 62.8 | 68.9 | 65.2 | 50.5 | 31.9 | 57.8 | 60.3 | 62.9 | 65.2 | 70.7 | 70.7 | 47.7 | 39.2 | 48.0 | 59.8 | 66.1 | 63.5 | 54.4 | 76.2 | 73.3 | 69.3 |
| 04 | 59.0 | 56.2 | 44.5 | 50.0 | 67.5 | 63.8 | 46.9 | 58.8 | 68.5 | 64.8 | 49.9 | 31.5 | 53.6 | 56.2 | 60.1 | 62.5 | 67.0 | 67.0 | 45.9 | 37.5 | 46.2 | 59.3 | 65.6 | 59.4 | 50.1 | 73.9 | 70.8 | 66.7 |
| 05 | 45.9 | 43.0 | 28.9 | 32.5 | 50.0 | 45.9 | 34.2 | 45.6 | 47.3 | 43.2 | 34.7 | 19.6 | 38.0 | 43.0 | 45.7 | 45.7 | 53.2 | 53.2 | 32.2 | 25.1 | 33.6 | 42.4 | 49.1 | 46.3 | 38.3 | 56.5 | 52.6 | 49.0 |
| 06 | 50.0 | 47.1 | 32.4 | 36.2 | 54.1 | 50.0 | 38.0 | 49.7 | 54.0 | 49.8 | 39.7 | 23.3 | 42.0 | 47.1 | 49.8 | 49.8 | 57.3 | 57.3 | 37.1 | 29.4 | 38.6 | 49.0 | 55.8 | 50.4 | 42.3 | 61.7 | 58.0 | 54.4 |
| 07 | 62.0 | 59.2 | 48.8 | 53.1 | 65.8 | 62.0 | 50.0 | 61.7 | 67.9 | 64.1 | 54.2 | 35.3 | 56.6 | 61.5 | 61.8 | 61.8 | 66.4 | 66.4 | 51.5 | 42.8 | 53.0 | 63.4 | 69.4 | 60.0 | 51.9 | 74.3 | 71.3 | 68.2 |
| 08 | 50.3 | 47.4 | 37.2 | 41.2 | 54.4 | 50.3 | 38.3 | 50.0 | 54.3 | 50.1 | 41.2 | 24.4 | 44.7 | 49.8 | 50.1 | 50.1 | 55.1 | 55.1 | 38.6 | 30.7 | 40.0 | 49.3 | 56.0 | 48.2 | 40.2 | 63.1 | 59.4 | 55.9 |
| 09 | 47.3 | 40.7 | 31.1 | 31.5 | 52.7 | 46.0 | 32.1 | 45.7 | 50.0 | 43.4 | 40.7 | 24.0 | 35.8 | 44.3 | 45.9 | 44.6 | 53.3 | 53.3 | 32.4 | 27.2 | 39.5 | 48.8 | 55.5 | 39.1 | 35.0 | 63.8 | 60.1 | 56.6 |
| 10 | 51.4 | 44.8 | 34.8 | 35.2 | 56.8 | 50.2 | 35.9 | 49.9 | 56.6 | 50.0 | 46.0 | 28.2 | 39.7 | 48.5 | 50.0 | 48.8 | 57.4 | 57.4 | 37.3 | 31.6 | 44.8 | 55.4 | 62.0 | 43.1 | 38.8 | 68.6 | 65.2 | 61.9 |
| 11 | 54.2 | 50.0 | 49.5 | 50.1 | 65.3 | 60.3 | 45.8 | 58.8 | 59.3 | 54.0 | 50.0 | 31.5 | 43.7 | 53.7 | 62.5 | 62.5 | 58.9 | 58.9 | 43.5 | 34.1 | 47.5 | 56.9 | 63.4 | 55.8 | 51.4 | 75.8 | 72.9 | 71.0 |
| 12 | 72.0 | 68.5 | 68.1 | 68.5 | 80.4 | 76.7 | 64.7 | 75.6 | 76.0 | 71.8 | 68.5 | 50.0 | 62.7 | 71.6 | 78.4 | 78.4 | 75.7 | 75.7 | 62.6 | 52.9 | 66.3 | 74.1 | 79.0 | 73.3 | 69.7 | 87.2 | 85.4 | 84.2 |
| 13 | 56.8 | 55.1 | 42.2 | 46.4 | 62.0 | 58.0 | 43.4 | 55.3 | 64.2 | 60.3 | 56.3 | 37.3 | 50.0 | 53.9 | 61.4 | 62.6 | 59.1 | 59.1 | 47.4 | 38.8 | 48.9 | 57.0 | 63.5 | 48.5 | 40.4 | 70.0 | 66.7 | 64.6 |
| 14 | 50.4 | 48.8 | 39.7 | 43.8 | 57.0 | 52.9 | 38.5 | 50.2 | 55.7 | 51.5 | 46.3 | 28.4 | 46.1 | 50.0 | 56.5 | 57.7 | 52.8 | 52.8 | 39.9 | 30.8 | 40.2 | 48.2 | 55.0 | 45.9 | 37.9 | 64.4 | 60.8 | 58.5 |
| 15 | 52.7 | 52.2 | 37.1 | 39.9 | 54.3 | 50.2 | 38.2 | 49.9 | 54.1 | 50.0 | 37.5 | 21.6 | 38.6 | 43.5 | 50.0 | 50.0 | 55.0 | 55.0 | 34.9 | 27.5 | 37.5 | 45.4 | 52.2 | 41.9 | 35.3 | 64.2 | 60.5 | 59.5 |
| 16 | 52.7 | 52.2 | 34.8 | 37.5 | 54.3 | 50.2 | 38.2 | 49.9 | 55.4 | 51.2 | 37.5 | 21.6 | 37.4 | 42.3 | 50.0 | 50.0 | 56.2 | 56.2 | 34.9 | 27.5 | 37.5 | 46.7 | 53.4 | 43.1 | 36.5 | 64.2 | 60.5 | 59.5 |
| 17 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 | 54.5 | 50.7 | 45.9 |
| 18 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 | 54.5 | 50.7 | 45.9 |
| 19 | 60.5 | 56.5 | 52.3 | 54.1 | 67.8 | 62.9 | 48.5 | 61.4 | 67.6 | 62.7 | 56.5 | 37.4 | 52.6 | 60.1 | 65.1 | 65.1 | 63.9 | 63.9 | 50.0 | 41.4 | 54.0 | 60.8 | 67.0 | 56.1 | 50.4 | 76.9 | 74.1 | 71.2 |
| 20 | 66.3 | 61.3 | 60.8 | 62.5 | 74.9 | 70.6 | 57.2 | 69.3 | 72.8 | 68.4 | 65.9 | 47.1 | 61.2 | 69.2 | 72.5 | 72.5 | 70.5 | 70.5 | 58.6 | 50.0 | 62.5 | 68.7 | 74.2 | 66.7 | 61.4 | 82.5 | 80.2 | 76.9 |
| 21 | 56.6 | 51.2 | 52.0 | 53.8 | 66.4 | 61.4 | 47.0 | 60.0 | 60.5 | 55.2 | 52.5 | 33.7 | 51.1 | 59.8 | 62.5 | 62.5 | 61.3 | 61.3 | 46.0 | 37.5 | 50.0 | 55.6 | 62.2 | 57.0 | 51.4 | 74.9 | 71.9 | 67.8 |
| 22 | 49.8 | 43.1 | 40.2 | 40.7 | 57.6 | 51.0 | 36.6 | 50.7 | 51.2 | 44.6 | 43.1 | 25.9 | 43.0 | 51.8 | 54.6 | 53.3 | 55.8 | 55.8 | 39.2 | 31.3 | 44.4 | 50.0 | 56.7 | 48.9 | 44.5 | 64.9 | 61.3 | 59.1 |
| 23 | 43.0 | 36.6 | 33.9 | 34.4 | 50.9 | 44.2 | 30.6 | 44.0 | 44.5 | 38.0 | 36.6 | 21.0 | 36.5 | 45.0 | 47.8 | 46.6 | 49.1 | 49.1 | 33.0 | 25.8 | 37.8 | 43.3 | 50.0 | 42.2 | 38.0 | 58.5 | 54.7 | 52.4 |
| 24 | 55.8 | 55.4 | 36.5 | 40.6 | 53.7 | 49.6 | 40.0 | 51.8 | 60.9 | 56.9 | 44.2 | 26.7 | 51.5 | 54.1 | 58.1 | 56.9 | 56.9 | 56.9 | 43.9 | 33.3 | 43.0 | 51.1 | 57.8 | 50.0 | 41.9 | 60.1 | 56.3 | 55.3 |
| 25 | 63.6 | 63.3 | 45.6 | 49.9 | 61.7 | 57.7 | 48.1 | 59.8 | 65.0 | 61.2 | 48.6 | 30.3 | 59.6 | 62.1 | 64.7 | 63.5 | 64.7 | 64.7 | 49.6 | 38.6 | 48.6 | 55.5 | 62.0 | 58.1 | 50.0 | 66.5 | 63.0 | 62.0 |
| 26 | 36.0 | 31.2 | 23.8 | 26.1 | 43.5 | 38.3 | 25.7 | 36.9 | 36.2 | 31.4 | 24.2 | 12.8 | 30.0 | 35.6 | 35.8 | 35.8 | 45.5 | 45.5 | 23.1 | 17.5 | 25.1 | 35.1 | 41.5 | 39.9 | 33.5 | 50.0 | 46.1 | 42.6 |
| 27 | 39.6 | 34.6 | 26.7 | 29.2 | 47.4 | 42.0 | 28.7 | 40.6 | 39.9 | 34.8 | 27.1 | 14.6 | 33.3 | 39.2 | 39.5 | 39.5 | 49.3 | 49.3 | 25.9 | 19.8 | 28.1 | 38.7 | 45.3 | 43.7 | 37.0 | 53.9 | 50.0 | 46.4 |
| 28 | 44.3 | 39.1 | 30.7 | 33.3 | 51.0 | 45.6 | 31.8 | 44.1 | 43.4 | 38.1 | 29.0 | 15.8 | 35.4 | 41.5 | 40.5 | 40.5 | 54.1 | 54.1 | 28.8 | 23.1 | 32.2 | 40.9 | 47.6 | 44.7 | 38.0 | 57.4 | 53.6 | 50.0 |

## Matrice multijoueur (part estimée %, ligne en présence de la colonne)

Les deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | — | — | 19.4 | 20.2 | 23.1 | 21.6 | 17.5 | 21.5 | 21.0 | 20.6 | 20.2 | 15.0 | 19.6 | 21.5 | 20.7 | 21.1 | 23.2 | 21.2 | 19.0 | 17.3 | 20.4 | 21.5 | 22.4 | 19.6 | 18.5 | 23.2 | 23.2 | 22.5 |
| 02 | — | — | 23.6 | 24.5 | 27.8 | 26.1 | 21.4 | 26.1 | 26.5 | 26.0 | 24.9 | 18.7 | 23.4 | 25.7 | 24.4 | 24.9 | 28.3 | 26.1 | 23.5 | 21.9 | 25.5 | 27.1 | 28.1 | 23.2 | 21.9 | 28.7 | 28.6 | 27.9 |
| 03 | 31.1 | 29.7 | — | — | 34.1 | 32.3 | 25.5 | 30.7 | 31.2 | 30.6 | 26.2 | 19.4 | 28.6 | 29.7 | 30.3 | 31.8 | 33.9 | 31.5 | 25.8 | 22.8 | 26.4 | 29.5 | 30.6 | 30.3 | 28.3 | 33.2 | 33.2 | 32.3 |
| 04 | 29.4 | 28.0 | — | — | 32.4 | 30.5 | 23.9 | 29.0 | 30.6 | 30.1 | 25.7 | 19.1 | 27.0 | 28.0 | 28.9 | 30.4 | 32.2 | 29.8 | 25.0 | 22.1 | 25.6 | 28.9 | 30.0 | 28.5 | 26.6 | 31.8 | 31.8 | 30.9 |
| 05 | 15.1 | 14.2 | 12.4 | 12.9 | — | — | 11.9 | 14.8 | 14.2 | 13.9 | 12.5 | 8.9 | 13.2 | 14.3 | 14.6 | 14.9 | 16.5 | 15.0 | 12.3 | 10.7 | 12.9 | 14.1 | 14.7 | 14.5 | 13.7 | 15.4 | 15.4 | 15.1 |
| 06 | 21.1 | 20.0 | 17.5 | 18.3 | — | — | 16.9 | 20.8 | 20.5 | 20.1 | 18.0 | 13.2 | 18.6 | 20.1 | 20.5 | 20.9 | 22.9 | 21.0 | 17.7 | 15.6 | 18.5 | 20.4 | 21.2 | 20.4 | 19.3 | 21.8 | 21.8 | 21.4 |
| 07 | 38.5 | 36.9 | 34.9 | 36.1 | 40.2 | 38.1 | — | — | 38.6 | 38.0 | 34.8 | 26.8 | 35.6 | 37.9 | 37.6 | 38.3 | 40.4 | 37.6 | 34.3 | 30.8 | 35.5 | 38.4 | 39.6 | 36.6 | 34.9 | 40.4 | 40.3 | 39.8 |
| 08 | 24.3 | 23.1 | 21.5 | 22.5 | 25.6 | 24.0 | — | — | 23.7 | 23.2 | 21.1 | 15.5 | 22.1 | 23.9 | 23.6 | 24.2 | 25.8 | 23.6 | 20.8 | 18.3 | 21.7 | 23.6 | 24.5 | 22.8 | 21.6 | 25.5 | 25.4 | 25.0 |
| 09 | 24.1 | 21.7 | 20.4 | 20.2 | 25.6 | 23.3 | 18.3 | 23.3 | — | — | 21.5 | 15.9 | 20.2 | 23.0 | 23.0 | 23.1 | 25.7 | 23.6 | 19.6 | 17.7 | 22.2 | 23.9 | 24.8 | 20.9 | 20.8 | 26.0 | 26.0 | 25.6 |
| 10 | 26.1 | 23.5 | 22.2 | 21.9 | 27.7 | 25.2 | 20.0 | 25.3 | — | — | 23.7 | 17.7 | 21.9 | 24.9 | 25.0 | 25.1 | 27.8 | 25.6 | 21.6 | 19.6 | 24.4 | 26.6 | 27.5 | 22.7 | 22.6 | 28.5 | 28.4 | 28.0 |
| 11 | 32.9 | 30.8 | 32.4 | 32.0 | 37.0 | 34.4 | 28.0 | 34.1 | 32.5 | 31.4 | — | — | 28.2 | 32.4 | 34.9 | 35.5 | 34.7 | 32.0 | 28.7 | 24.9 | 30.8 | 33.1 | 34.3 | 32.1 | 32.0 | 37.9 | 37.9 | 37.8 |
| 12 | 50.0 | 47.6 | 49.5 | 49.1 | 54.5 | 51.8 | 44.3 | 51.4 | 49.6 | 48.3 | — | — | 44.6 | 49.5 | 52.3 | 52.9 | 52.0 | 49.0 | 45.2 | 40.6 | 47.8 | 50.3 | 51.6 | 49.2 | 49.1 | 55.5 | 55.5 | 55.4 |
| 13 | 31.2 | 30.2 | 27.6 | 28.7 | 33.2 | 31.2 | 25.2 | 30.4 | 31.7 | 31.1 | 30.4 | 23.3 | — | — | 32.0 | 33.0 | 32.2 | 29.7 | 27.9 | 24.8 | 29.0 | 30.8 | 31.8 | 27.5 | 26.1 | 32.9 | 32.9 | 32.8 |
| 14 | 24.4 | 23.6 | 22.4 | 23.3 | 26.4 | 24.8 | 19.7 | 24.1 | 24.2 | 23.7 | 22.6 | 16.8 | — | — | 25.4 | 26.3 | 25.3 | 23.1 | 21.2 | 18.4 | 21.8 | 23.4 | 24.3 | 22.3 | 21.0 | 25.9 | 25.9 | 25.8 |
| 15 | 22.6 | 22.2 | 19.6 | 20.0 | 23.2 | 21.7 | 17.7 | 21.7 | 21.5 | 21.0 | 18.2 | 13.2 | 18.6 | 20.1 | — | — | 23.4 | 21.4 | 17.9 | 15.7 | 19.1 | 20.5 | 21.3 | 19.2 | 18.4 | 23.4 | 23.3 | 23.5 |
| 16 | 21.0 | 20.6 | 17.5 | 18.0 | 21.6 | 20.1 | 16.4 | 20.1 | 20.2 | 19.8 | 16.8 | 12.2 | 16.9 | 18.4 | — | — | 22.0 | 20.1 | 16.6 | 14.5 | 17.7 | 19.3 | 20.0 | 18.0 | 17.3 | 21.7 | 21.7 | 21.9 |
| 17 | 16.1 | 14.9 | 13.5 | 14.1 | 16.6 | 15.4 | 12.7 | 15.8 | 15.2 | 14.8 | 14.8 | 10.8 | 14.8 | 16.3 | 15.6 | 15.7 | — | — | 14.1 | 12.6 | 15.0 | 15.6 | 16.2 | 15.0 | 14.2 | 16.2 | 16.2 | 15.7 |
| 18 | 23.1 | 21.6 | 19.6 | 20.4 | 23.7 | 22.1 | 18.6 | 22.7 | 21.9 | 21.4 | 21.4 | 16.0 | 21.3 | 23.3 | 22.5 | 22.6 | — | — | 20.4 | 18.4 | 21.6 | 22.4 | 23.3 | 21.7 | 20.5 | 23.2 | 23.2 | 22.5 |
| 19 | 34.9 | 32.8 | 33.1 | 33.3 | 37.7 | 35.2 | 28.6 | 34.8 | 35.4 | 34.3 | 32.5 | 24.8 | 31.1 | 34.3 | 35.7 | 36.3 | 36.3 | 33.5 | — | 27.3 | 32.9 | 34.3 | 35.5 | 32.0 | 31.4 | 38.3 | 38.3 | 37.8 |
| 20 | 42.1 | 39.2 | 41.1 | 41.2 | 46.0 | 43.3 | 36.1 | 42.9 | 42.5 | 41.3 | 40.9 | 32.3 | 38.8 | 42.9 | 43.8 | 44.5 | 44.0 | 41.0 | 38.4 | — | — | 42.3 | 43.6 | 40.8 | 40.1 | 46.6 | 46.6 | 45.6 |
| 21 | 31.0 | 28.5 | 30.5 | 30.6 | 34.4 | 32.0 | 25.9 | 31.7 | 30.2 | 29.1 | 28.6 | 21.5 | 28.1 | 31.6 | 32.1 | 32.7 | 32.6 | 30.1 | 27.0 | — | — | 30.0 | 31.1 | 29.8 | 29.3 | 34.6 | 34.6 | 33.7 |
| 22 | 23.4 | 21.1 | 21.7 | 21.5 | 25.6 | 23.3 | 18.4 | 23.4 | 22.2 | 21.0 | 20.9 | 15.4 | 20.8 | 23.6 | 24.0 | 24.1 | 25.1 | 23.0 | 20.3 | 17.8 | 22.2 | — | — | 22.2 | 22.1 | 25.1 | 25.0 | 25.0 |
| 23 | 20.5 | 18.4 | 19.0 | 18.7 | 22.5 | 20.4 | 16.0 | 20.5 | 19.4 | 18.3 | 18.2 | 13.3 | 18.2 | 20.7 | 21.1 | 21.1 | 22.0 | 20.1 | 17.6 | 15.4 | 19.4 | — | — | 19.4 | 19.3 | 22.0 | 22.0 | 21.9 |
| 24 | 29.3 | 28.9 | 24.5 | 25.5 | 29.0 | 27.2 | 22.9 | 27.8 | 29.1 | 28.6 | 25.1 | 18.7 | 27.4 | 28.4 | 29.4 | 29.5 | 29.9 | 27.5 | 25.5 | 21.9 | 25.7 | 27.5 | 28.5 | — | — | 28.1 | 28.1 | 28.3 |
| 25 | 32.3 | 31.8 | 27.6 | 28.6 | 31.9 | 30.0 | 25.6 | 30.7 | 30.9 | 30.3 | 26.7 | 19.9 | 30.3 | 31.4 | 32.0 | 32.1 | 32.9 | 30.4 | 27.5 | 23.7 | 27.7 | 29.2 | 30.3 | — | — | 30.7 | 30.6 | 30.9 |
| 26 | 14.5 | 13.1 | 12.4 | 12.8 | 15.9 | 14.6 | 11.4 | 14.4 | 13.4 | 12.8 | 11.5 | 8.2 | 12.8 | 14.1 | 14.0 | 14.3 | 16.2 | 14.8 | 11.5 | 10.0 | 12.3 | 13.9 | 14.5 | 14.5 | 14.0 | — | — | 15.1 |
| 27 | 14.5 | 13.2 | 12.5 | 12.8 | 16.0 | 14.6 | 11.4 | 14.5 | 13.4 | 12.9 | 11.6 | 8.2 | 12.8 | 14.2 | 14.0 | 14.4 | 16.3 | 14.9 | 11.6 | 10.0 | 12.4 | 14.0 | 14.6 | 14.6 | 14.0 | — | — | 15.1 |
| 28 | 16.3 | 14.9 | 14.1 | 14.5 | 17.7 | 16.2 | 12.7 | 16.0 | 14.9 | 14.3 | 12.6 | 9.0 | 14.0 | 15.5 | 15.1 | 15.4 | 18.2 | 16.7 | 12.9 | 11.4 | 14.0 | 15.3 | 15.9 | 15.7 | 15.1 | 17.0 | 17.0 | — |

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
- 11 **Smaug** : Commandant à 7, balayages et trésors, gros sorts X. v0.2 : Smaug the Magnificent et Smaug, Wicked Worm remplacent Hoarding Ogre et Crime Novelist (Trésors et pioche) ; notes inchangées. v0.3 : 7 échanges Trésors (Dragon's Hoard sans Sol Ring, Fiery Confluence, Spiteful Banditry, Rain of Riches, Academy Manufactor, Pirate's Pillage, retour de Crime Novelist) ; notes inchangées. ([liste](../decks/06-smaug-prosper/v0.3.md)).
- 12 **Prosper** : Exil impulsif, trésors et sorts X; Vandalblast et balayages. v0.2 : deux Smaug à 4-5 manas (Trésors, pioche) ; notes inchangées. v0.3 : 7 échanges Trésors, sans Sol Ring ; notes inchangées. ([liste](../decks/06-smaug-prosper/v0.3.md)).
- 13 **Azula** : Vol de cartes, blink et contrôle; dépend des ressources adverses. v0.2 : sans Sol Ring, courbe allégée et pioche renforcée. ([liste](../decks/07-azula-tasha/v0.2.md)).
- 14 **Tasha** : Planeswalker, démons et sorts adverses; protection nécessaire. v0.2 : sans Sol Ring, courbe allégée et pioche renforcée. ([liste](../decks/07-azula-tasha/v0.2.md)).
- 15 **Quintorius** : Récursivité, esprits, nombreux exils ciblés. ([liste](../decks/08-quintorius-kayla/v0.2.md)).
- 16 **Kayla** : Activation à 4 et défausse; petits permanents récursifs. ([liste](../decks/08-quintorius-kayla/v0.2.md)).
- 17 **Abrise** : Héroïsme et réplique, ciblages bon marché, protection; sensible aux balayages. ([liste](../decks/09-abrise-breena/v0.2.md)).
- 18 **Breena** : Marqueurs et politique, capacité inactive en duel; avantage à quatre. ([liste](../decks/09-abrise-breena/v0.2.md)).
- 19 **Whtz + Yorion** : 200 cartes, 74 terrains, dégagement/blink, anges, conditions alternatives; dilution. v0.4 : thème Avatar (maîtrise de l'air et de l'eau), 16 échanges à rôles équivalents ; notes inchangées. v0.5 : 73 terrains, deux pierres de mana en moins, trois dégageurs/pioche en plus. ([liste](../decks/10-whtz-yorion/v0.5.md)).
- 20 **Zimone** : v0.2 : 99 cartes communes avec Tolabow, 38 terrains, 28 sorts X, protection instantanée renforcée et Pest Infestation ; vitesse -0,5 (Sol Ring et accélérateurs colorés retirés), régularité +0,5, interaction +0,5, résilience +1 ; finition inchangée. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 21 **Tolabow** : v0.2 : noyau unique de 99 cartes, 38 terrains et 28 sorts X, fixation par terrains de base et fetchs, protection et Biomass Mutation ; vitesse -0,5 (sans Sol Ring), régularité +0,5, interaction +0,5, résilience +1, finition +0,5. Toujours dépendant de Rulebreaker pour le vert. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 22 **Worzel** : 18 planeswalkers, prolifération, défense et jetons. v0.6 : Gideon's Memorial, Tomik et Way of the Healer (accélération des planeswalkers, protection, jetons) ; notes inchangées. v0.7 : Way of the Mentor remplace Loyal Warhound (loyauté sur gain de vie) ; notes inchangées. ([liste](../decks/12-worzel-nils/v0.7.md)).
- 23 **Nils** : Taxation et politique, moins de synergie directe avec la loyauté. v0.6 : Tomik limite à un attaquant par planeswalker ; notes inchangées. ([liste](../decks/12-worzel-nils/v0.7.md)).
- 24 **Olinda** : 37 terrains + MDFC, crimes, odeurs et rats; drain multi. ([liste](../decks/13-olinda-skitter/v0.2.md)).
- 25 **Seigneur Grouilleur** : Rats récurrents, Roaming Throne et deux Rat King; crimes et exils répétables. ([liste](../decks/13-olinda-skitter/v0.2.md)).
- 26 **Cabbage Merchant** : Nourritures créées par les sorts non-créatures adverses et transformées en mana ; brouillards pour protéger les choux, finition en largeur. Commandant 2/2 fragile. ([liste](../decks/14-cabbage-peregrin/v0.1.md)).
- 27 **Peregrin** : Chaque création de jetons ajoute une Nourriture ; trois Nourritures sacrifiées piochent une carte. Plus proactif, moins politique. ([liste](../decks/14-cabbage-peregrin/v0.1.md)).
- 28 **Otharri + Zirda** : Rebelles Boros : équipements « Pour Mirrodin ! », expérience d'Otharri gonflée par la prolifération, doublement de jetons et combat supplémentaire ; Otharri revient du cimetière sans taxe. Zirda compagnon réduit les équipements et capacités. Pioche limitée. ([liste](../decks/15-otharri-zirda/v0.1.md)).
