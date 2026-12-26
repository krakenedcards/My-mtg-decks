# Matrice Commander — 2026-12-26

Modèle heuristique heuristique-v1, non calibré. 30 configurations, 16 projets, 22204 tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).

## Classement à quatre

Chaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.

| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |
|---|---|---|---:|---:|---:|
| 12 | Prosper | v0.3 | 4.03 | 50.3 | 73.3 |
| 20 | Zimone | v0.2 | 3.95 | 42.2 | 68.0 |
| 07 | Kambal | v0.1 | 3.92 | 37.2 | 59.8 |
| 19 | Whtz + Yorion | v0.5 | 3.73 | 34.4 | 60.4 |
| 11 | Smaug | v0.3 | 3.53 | 33.2 | 56.5 |
| 21 | Tolabow | v0.2 | 3.75 | 30.7 | 57.6 |
| 13 | Azula | v0.2 | 3.63 | 30.6 | 55.4 |
| 03 | Saheeli | v0.2 | 4.15 | 29.8 | 60.7 |
| 25 | Seigneur Grouilleur | v0.2 | 3.88 | 29.4 | 56.8 |
| 04 | Rashmi | v0.2 | 3.98 | 28.6 | 58.1 |
| 24 | Olinda | v0.2 | 3.60 | 27.1 | 50.2 |
| 02 | Coquefoyer | v0.9 | 3.75 | 25.6 | 51.2 |
| 10 | Eriette | v0.2 | 3.55 | 24.7 | 48.2 |
| 30 | Picard | v0.1 | 3.73 | 24.0 | 51.2 |
| 14 | Tasha | v0.2 | 3.52 | 23.7 | 49.0 |
| 08 | Teysa | v0.1 | 3.65 | 23.1 | 47.6 |
| 09 | Killian | v0.2 | 3.48 | 22.6 | 43.6 |
| 22 | Worzel | v0.7 | 3.48 | 22.5 | 48.1 |
| 18 | Breena | v0.2 | 3.55 | 21.6 | 41.4 |
| 01 | Toph | v0.9 | 3.67 | 20.9 | 47.4 |
| 15 | Quintorius | v0.2 | 3.55 | 20.6 | 46.1 |
| 23 | Nils | v0.7 | 3.30 | 19.7 | 41.7 |
| 06 | Everforger | v0.3 | 3.68 | 19.7 | 46.2 |
| 16 | Kayla | v0.2 | 3.55 | 19.1 | 46.2 |
| 29 | Inspirit | v0.1 | 3.53 | 18.9 | 43.9 |
| 17 | Abrise | v0.2 | 3.55 | 15.0 | 41.4 |
| 28 | Otharri + Zirda | v0.1 | 3.62 | 14.9 | 39.6 |
| 05 | T’Challa | v0.3 | 3.60 | 13.8 | 41.4 |
| 27 | Peregrin | v0.1 | 3.50 | 13.4 | 36.1 |
| 26 | Cabbage Merchant | v0.1 | 3.40 | 13.4 | 32.7 |

## Matrice duel (indice relatif %, ligne contre colonne)

50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 50.0 | 45.9 | 36.9 | 41.0 | 54.1 | 50.0 | 38.0 | 49.7 | 52.7 | 48.6 | 45.8 | 28.0 | 43.2 | 49.6 | 47.3 | 47.3 | 54.8 | 54.8 | 39.5 | 33.7 | 43.4 | 50.2 | 57.0 | 44.2 | 36.4 | 64.0 | 60.4 | 55.7 | 54.5 | 46.8 |
| 02 | 54.1 | 50.0 | 39.7 | 43.8 | 57.0 | 52.9 | 40.8 | 52.6 | 59.3 | 55.2 | 50.0 | 31.5 | 44.9 | 51.2 | 47.8 | 47.8 | 58.9 | 58.9 | 43.5 | 38.7 | 48.8 | 56.9 | 63.4 | 44.6 | 36.7 | 68.8 | 65.4 | 60.9 | 59.8 | 52.2 |
| 03 | 63.1 | 60.3 | 50.0 | 55.5 | 71.1 | 67.6 | 51.2 | 62.8 | 68.9 | 65.2 | 50.5 | 31.9 | 57.8 | 60.3 | 62.9 | 65.2 | 70.7 | 70.7 | 47.7 | 39.2 | 48.0 | 59.8 | 66.1 | 63.5 | 54.4 | 76.2 | 73.3 | 69.3 | 66.1 | 58.9 |
| 04 | 59.0 | 56.2 | 44.5 | 50.0 | 67.5 | 63.8 | 46.9 | 58.8 | 68.5 | 64.8 | 49.9 | 31.5 | 53.6 | 56.2 | 60.1 | 62.5 | 67.0 | 67.0 | 45.9 | 37.5 | 46.2 | 59.3 | 65.6 | 59.4 | 50.1 | 73.9 | 70.8 | 66.7 | 64.5 | 57.1 |
| 05 | 45.9 | 43.0 | 28.9 | 32.5 | 50.0 | 45.9 | 34.2 | 45.6 | 47.3 | 43.2 | 34.7 | 19.6 | 38.0 | 43.0 | 45.7 | 45.7 | 53.2 | 53.2 | 32.2 | 25.1 | 33.6 | 42.4 | 49.1 | 46.3 | 38.3 | 56.5 | 52.6 | 49.0 | 45.4 | 37.9 |
| 06 | 50.0 | 47.1 | 32.4 | 36.2 | 54.1 | 50.0 | 38.0 | 49.7 | 54.0 | 49.8 | 39.7 | 23.3 | 42.0 | 47.1 | 49.8 | 49.8 | 57.3 | 57.3 | 37.1 | 29.4 | 38.6 | 49.0 | 55.8 | 50.4 | 42.3 | 61.7 | 58.0 | 54.4 | 50.8 | 43.1 |
| 07 | 62.0 | 59.2 | 48.8 | 53.1 | 65.8 | 62.0 | 50.0 | 61.7 | 67.9 | 64.1 | 54.2 | 35.3 | 56.6 | 61.5 | 61.8 | 61.8 | 66.4 | 66.4 | 51.5 | 42.8 | 53.0 | 63.4 | 69.4 | 60.0 | 51.9 | 74.3 | 71.3 | 68.2 | 65.0 | 57.7 |
| 08 | 50.3 | 47.4 | 37.2 | 41.2 | 54.4 | 50.3 | 38.3 | 50.0 | 54.3 | 50.1 | 41.2 | 24.4 | 44.7 | 49.8 | 50.1 | 50.1 | 55.1 | 55.1 | 38.6 | 30.7 | 40.0 | 49.3 | 56.0 | 48.2 | 40.2 | 63.1 | 59.4 | 55.9 | 52.3 | 44.6 |
| 09 | 47.3 | 40.7 | 31.1 | 31.5 | 52.7 | 46.0 | 32.1 | 45.7 | 50.0 | 43.4 | 40.7 | 24.0 | 35.8 | 44.3 | 45.9 | 44.6 | 53.3 | 53.3 | 32.4 | 27.2 | 39.5 | 48.8 | 55.5 | 39.1 | 35.0 | 63.8 | 60.1 | 56.6 | 50.6 | 42.9 |
| 10 | 51.4 | 44.8 | 34.8 | 35.2 | 56.8 | 50.2 | 35.9 | 49.9 | 56.6 | 50.0 | 46.0 | 28.2 | 39.7 | 48.5 | 50.0 | 48.8 | 57.4 | 57.4 | 37.3 | 31.6 | 44.8 | 55.4 | 62.0 | 43.1 | 38.8 | 68.6 | 65.2 | 61.9 | 55.9 | 48.2 |
| 11 | 54.2 | 50.0 | 49.5 | 50.1 | 65.3 | 60.3 | 45.8 | 58.8 | 59.3 | 54.0 | 50.0 | 31.5 | 43.7 | 53.7 | 62.5 | 62.5 | 58.9 | 58.9 | 43.5 | 34.1 | 47.5 | 56.9 | 63.4 | 55.8 | 51.4 | 75.8 | 72.9 | 71.0 | 63.4 | 56.0 |
| 12 | 72.0 | 68.5 | 68.1 | 68.5 | 80.4 | 76.7 | 64.7 | 75.6 | 76.0 | 71.8 | 68.5 | 50.0 | 62.7 | 71.6 | 78.4 | 78.4 | 75.7 | 75.7 | 62.6 | 52.9 | 66.3 | 74.1 | 79.0 | 73.3 | 69.7 | 87.2 | 85.4 | 84.2 | 79.0 | 73.4 |
| 13 | 56.8 | 55.1 | 42.2 | 46.4 | 62.0 | 58.0 | 43.4 | 55.3 | 64.2 | 60.3 | 56.3 | 37.3 | 50.0 | 53.9 | 61.4 | 62.6 | 59.1 | 59.1 | 47.4 | 38.8 | 48.9 | 57.0 | 63.5 | 48.5 | 40.4 | 70.0 | 66.7 | 64.6 | 65.8 | 58.5 |
| 14 | 50.4 | 48.8 | 39.7 | 43.8 | 57.0 | 52.9 | 38.5 | 50.2 | 55.7 | 51.5 | 46.3 | 28.4 | 46.1 | 50.0 | 56.5 | 57.7 | 52.8 | 52.8 | 39.9 | 30.8 | 40.2 | 48.2 | 55.0 | 45.9 | 37.9 | 64.4 | 60.8 | 58.5 | 57.4 | 49.8 |
| 15 | 52.7 | 52.2 | 37.1 | 39.9 | 54.3 | 50.2 | 38.2 | 49.9 | 54.1 | 50.0 | 37.5 | 21.6 | 38.6 | 43.5 | 50.0 | 50.0 | 55.0 | 55.0 | 34.9 | 27.5 | 37.5 | 45.4 | 52.2 | 41.9 | 35.3 | 64.2 | 60.5 | 59.5 | 53.5 | 45.7 |
| 16 | 52.7 | 52.2 | 34.8 | 37.5 | 54.3 | 50.2 | 38.2 | 49.9 | 55.4 | 51.2 | 37.5 | 21.6 | 37.4 | 42.3 | 50.0 | 50.0 | 56.2 | 56.2 | 34.9 | 27.5 | 37.5 | 46.7 | 53.4 | 43.1 | 36.5 | 64.2 | 60.5 | 59.5 | 53.5 | 45.7 |
| 17 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 | 54.5 | 50.7 | 45.9 | 46.0 | 38.4 |
| 18 | 45.2 | 41.1 | 29.3 | 33.0 | 46.8 | 42.7 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 | 54.5 | 50.7 | 45.9 | 46.0 | 38.4 |
| 19 | 60.5 | 56.5 | 52.3 | 54.1 | 67.8 | 62.9 | 48.5 | 61.4 | 67.6 | 62.7 | 56.5 | 37.4 | 52.6 | 60.1 | 65.1 | 65.1 | 63.9 | 63.9 | 50.0 | 41.4 | 54.0 | 60.8 | 67.0 | 56.1 | 50.4 | 76.9 | 74.1 | 71.2 | 68.1 | 61.1 |
| 20 | 66.3 | 61.3 | 60.8 | 62.5 | 74.9 | 70.6 | 57.2 | 69.3 | 72.8 | 68.4 | 65.9 | 47.1 | 61.2 | 69.2 | 72.5 | 72.5 | 70.5 | 70.5 | 58.6 | 50.0 | 62.5 | 68.7 | 74.2 | 66.7 | 61.4 | 82.5 | 80.2 | 76.9 | 74.2 | 67.9 |
| 21 | 56.6 | 51.2 | 52.0 | 53.8 | 66.4 | 61.4 | 47.0 | 60.0 | 60.5 | 55.2 | 52.5 | 33.7 | 51.1 | 59.8 | 62.5 | 62.5 | 61.3 | 61.3 | 46.0 | 37.5 | 50.0 | 55.6 | 62.2 | 57.0 | 51.4 | 74.9 | 71.9 | 67.8 | 63.4 | 55.9 |
| 22 | 49.8 | 43.1 | 40.2 | 40.7 | 57.6 | 51.0 | 36.6 | 50.7 | 51.2 | 44.6 | 43.1 | 25.9 | 43.0 | 51.8 | 54.6 | 53.3 | 55.8 | 55.8 | 39.2 | 31.3 | 44.4 | 50.0 | 56.7 | 48.9 | 44.5 | 64.9 | 61.3 | 59.1 | 55.5 | 47.8 |
| 23 | 43.0 | 36.6 | 33.9 | 34.4 | 50.9 | 44.2 | 30.6 | 44.0 | 44.5 | 38.0 | 36.6 | 21.0 | 36.5 | 45.0 | 47.8 | 46.6 | 49.1 | 49.1 | 33.0 | 25.8 | 37.8 | 43.3 | 50.0 | 42.2 | 38.0 | 58.5 | 54.7 | 52.4 | 48.8 | 41.1 |
| 24 | 55.8 | 55.4 | 36.5 | 40.6 | 53.7 | 49.6 | 40.0 | 51.8 | 60.9 | 56.9 | 44.2 | 26.7 | 51.5 | 54.1 | 58.1 | 56.9 | 56.9 | 56.9 | 43.9 | 33.3 | 43.0 | 51.1 | 57.8 | 50.0 | 41.9 | 60.1 | 56.3 | 55.3 | 54.1 | 46.4 |
| 25 | 63.6 | 63.3 | 45.6 | 49.9 | 61.7 | 57.7 | 48.1 | 59.8 | 65.0 | 61.2 | 48.6 | 30.3 | 59.6 | 62.1 | 64.7 | 63.5 | 64.7 | 64.7 | 49.6 | 38.6 | 48.6 | 55.5 | 62.0 | 58.1 | 50.0 | 66.5 | 63.0 | 62.0 | 59.7 | 52.1 |
| 26 | 36.0 | 31.2 | 23.8 | 26.1 | 43.5 | 38.3 | 25.7 | 36.9 | 36.2 | 31.4 | 24.2 | 12.8 | 30.0 | 35.6 | 35.8 | 35.8 | 45.5 | 45.5 | 23.1 | 17.5 | 25.1 | 35.1 | 41.5 | 39.9 | 33.5 | 50.0 | 46.1 | 42.6 | 35.6 | 28.8 |
| 27 | 39.6 | 34.6 | 26.7 | 29.2 | 47.4 | 42.0 | 28.7 | 40.6 | 39.9 | 34.8 | 27.1 | 14.6 | 33.3 | 39.2 | 39.5 | 39.5 | 49.3 | 49.3 | 25.9 | 19.8 | 28.1 | 38.7 | 45.3 | 43.7 | 37.0 | 53.9 | 50.0 | 46.4 | 39.2 | 32.1 |
| 28 | 44.3 | 39.1 | 30.7 | 33.3 | 51.0 | 45.6 | 31.8 | 44.1 | 43.4 | 38.1 | 29.0 | 15.8 | 35.4 | 41.5 | 40.5 | 40.5 | 54.1 | 54.1 | 28.8 | 23.1 | 32.2 | 40.9 | 47.6 | 44.7 | 38.0 | 57.4 | 53.6 | 50.0 | 43.9 | 36.5 |
| 29 | 45.5 | 40.2 | 33.9 | 35.5 | 54.6 | 49.2 | 35.0 | 47.7 | 49.4 | 44.1 | 36.6 | 21.0 | 34.2 | 42.6 | 46.5 | 46.5 | 54.0 | 54.0 | 31.9 | 25.8 | 36.6 | 44.5 | 51.2 | 45.9 | 40.3 | 64.4 | 60.8 | 56.1 | 50.0 | 42.3 |
| 30 | 53.2 | 47.8 | 41.1 | 42.9 | 62.1 | 56.9 | 42.3 | 55.4 | 57.1 | 51.8 | 44.0 | 26.6 | 41.5 | 50.2 | 54.3 | 54.3 | 61.6 | 61.6 | 38.9 | 32.1 | 44.1 | 52.2 | 58.9 | 53.6 | 47.9 | 71.2 | 67.9 | 63.5 | 57.7 | 50.0 |

## Matrice multijoueur (part estimée %, ligne en présence de la colonne)

Les deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | — | — | 19.5 | 20.4 | 23.4 | 21.8 | 17.7 | 21.7 | 21.2 | 20.8 | 20.4 | 15.0 | 19.7 | 21.7 | 20.9 | 21.4 | 23.5 | 21.5 | 19.1 | 17.4 | 20.6 | 21.8 | 22.6 | 19.8 | 18.7 | 23.5 | 23.5 | 22.8 | 22.7 | 21.1 |
| 02 | — | — | 23.8 | 24.8 | 28.2 | 26.4 | 21.6 | 26.3 | 26.8 | 26.3 | 25.2 | 18.9 | 23.6 | 26.0 | 24.7 | 25.2 | 28.7 | 26.4 | 23.7 | 22.1 | 25.8 | 27.5 | 28.4 | 23.4 | 22.1 | 29.1 | 29.0 | 28.3 | 28.2 | 26.4 |
| 03 | 31.3 | 29.8 | — | — | 34.4 | 32.5 | 25.6 | 30.8 | 31.4 | 30.8 | 26.2 | 19.4 | 28.8 | 29.9 | 30.5 | 32.0 | 34.2 | 31.7 | 25.8 | 22.9 | 26.5 | 29.7 | 30.8 | 30.4 | 28.4 | 33.4 | 33.4 | 32.5 | 31.7 | 29.7 |
| 04 | 29.6 | 28.2 | — | — | 32.7 | 30.8 | 24.1 | 29.2 | 30.9 | 30.3 | 25.8 | 19.2 | 27.1 | 28.2 | 29.2 | 30.7 | 32.5 | 30.0 | 25.1 | 22.2 | 25.7 | 29.2 | 30.2 | 28.7 | 26.8 | 32.1 | 32.1 | 31.2 | 30.7 | 28.8 |
| 05 | 15.1 | 14.3 | 12.4 | 13.0 | — | — | 11.9 | 14.8 | 14.2 | 13.9 | 12.5 | 8.9 | 13.2 | 14.3 | 14.7 | 15.0 | 16.5 | 15.1 | 12.3 | 10.7 | 12.9 | 14.2 | 14.8 | 14.6 | 13.7 | 15.5 | 15.4 | 15.2 | 14.6 | 13.5 |
| 06 | 21.2 | 20.1 | 17.6 | 18.3 | — | — | 17.0 | 20.8 | 20.6 | 20.2 | 18.0 | 13.1 | 18.6 | 20.2 | 20.6 | 21.1 | 23.1 | 21.2 | 17.7 | 15.6 | 18.6 | 20.5 | 21.4 | 20.5 | 19.4 | 21.9 | 21.9 | 21.5 | 20.9 | 19.4 |
| 07 | 38.7 | 37.0 | 35.0 | 36.2 | 40.4 | 38.2 | — | — | 38.8 | 38.1 | 34.8 | 26.8 | 35.7 | 38.1 | 37.8 | 38.5 | 40.5 | 37.8 | 34.4 | 30.9 | 35.6 | 38.6 | 39.8 | 36.7 | 35.0 | 40.6 | 40.5 | 40.0 | 39.0 | 36.9 |
| 08 | 24.4 | 23.1 | 21.6 | 22.5 | 25.8 | 24.1 | — | — | 23.8 | 23.3 | 21.1 | 15.4 | 22.2 | 23.9 | 23.8 | 24.3 | 25.9 | 23.7 | 20.8 | 18.3 | 21.7 | 23.7 | 24.6 | 22.9 | 21.6 | 25.6 | 25.6 | 25.2 | 24.4 | 22.7 |
| 09 | 24.3 | 21.9 | 20.6 | 20.3 | 25.9 | 23.5 | 18.5 | 23.5 | — | — | 21.7 | 16.0 | 20.3 | 23.2 | 23.3 | 23.4 | 26.0 | 23.8 | 19.7 | 17.8 | 22.3 | 24.2 | 25.1 | 21.0 | 20.9 | 26.3 | 26.3 | 25.9 | 24.5 | 22.8 |
| 10 | 26.3 | 23.8 | 22.4 | 22.1 | 28.0 | 25.5 | 20.1 | 25.5 | — | — | 23.9 | 17.8 | 22.1 | 25.1 | 25.2 | 25.4 | 28.1 | 25.9 | 21.8 | 19.8 | 24.6 | 26.9 | 27.8 | 22.8 | 22.8 | 28.8 | 28.8 | 28.3 | 26.9 | 25.1 |
| 11 | 33.1 | 31.0 | 32.7 | 32.3 | 37.3 | 34.7 | 28.1 | 34.3 | 32.7 | 31.6 | — | — | 28.3 | 32.6 | 35.2 | 35.8 | 34.9 | 32.2 | 28.8 | 25.0 | 31.0 | 33.4 | 34.6 | 32.3 | 32.3 | 38.2 | 38.2 | 38.1 | 35.5 | 33.4 |
| 12 | 50.3 | 47.9 | 49.8 | 49.4 | 54.8 | 52.1 | 44.5 | 51.6 | 49.9 | 48.6 | — | — | 44.8 | 49.7 | 52.6 | 53.3 | 52.3 | 49.3 | 45.4 | 40.7 | 48.0 | 50.6 | 51.9 | 49.4 | 49.4 | 55.8 | 55.8 | 55.7 | 52.9 | 50.6 |
| 13 | 31.7 | 30.6 | 28.0 | 29.1 | 33.7 | 31.7 | 25.5 | 30.8 | 32.2 | 31.6 | 30.8 | 23.6 | — | — | 32.5 | 33.6 | 32.7 | 30.1 | 28.2 | 25.1 | 29.4 | 31.3 | 32.3 | 27.9 | 26.4 | 33.5 | 33.5 | 33.4 | 34.1 | 32.1 |
| 14 | 24.7 | 23.8 | 22.6 | 23.5 | 26.8 | 25.1 | 19.9 | 24.3 | 24.5 | 24.0 | 22.8 | 16.9 | — | — | 25.8 | 26.7 | 25.6 | 23.4 | 21.4 | 18.5 | 22.0 | 23.7 | 24.6 | 22.5 | 21.3 | 26.3 | 26.3 | 26.2 | 26.1 | 24.4 |
| 15 | 22.9 | 22.4 | 19.8 | 20.2 | 23.5 | 22.0 | 17.9 | 21.9 | 21.7 | 21.3 | 18.4 | 13.3 | 18.7 | 20.3 | — | — | 23.6 | 21.6 | 18.1 | 15.8 | 19.2 | 20.7 | 21.5 | 19.3 | 18.6 | 23.6 | 23.6 | 23.8 | 22.6 | 21.0 |
| 16 | 21.2 | 20.8 | 17.7 | 18.1 | 21.8 | 20.4 | 16.5 | 20.3 | 20.4 | 20.0 | 17.0 | 12.2 | 17.0 | 18.5 | — | — | 22.2 | 20.4 | 16.7 | 14.6 | 17.8 | 19.5 | 20.3 | 18.2 | 17.5 | 22.0 | 22.0 | 22.2 | 20.9 | 19.5 |
| 17 | 16.2 | 15.0 | 13.5 | 14.1 | 16.6 | 15.4 | 12.8 | 15.9 | 15.2 | 14.9 | 14.8 | 10.8 | 14.8 | 16.3 | 15.7 | 15.8 | — | — | 14.1 | 12.6 | 15.0 | 15.6 | 16.3 | 15.1 | 14.2 | 16.3 | 16.3 | 15.8 | 15.9 | 14.7 |
| 18 | 23.2 | 21.6 | 19.6 | 20.5 | 23.8 | 22.2 | 18.7 | 22.8 | 22.0 | 21.5 | 21.5 | 16.0 | 21.4 | 23.4 | 22.6 | 22.7 | — | — | 20.5 | 18.4 | 21.7 | 22.5 | 23.4 | 21.8 | 20.6 | 23.3 | 23.3 | 22.6 | 22.8 | 21.2 |
| 19 | 35.2 | 33.1 | 33.4 | 33.6 | 38.1 | 35.6 | 28.9 | 35.1 | 35.7 | 34.6 | 32.7 | 25.0 | 31.3 | 34.6 | 36.0 | 36.7 | 36.6 | 33.9 | — | 27.5 | 33.1 | 34.7 | 35.8 | 32.3 | 31.7 | 38.7 | 38.7 | 38.2 | 37.2 | 35.1 |
| 20 | 42.4 | 39.5 | 41.3 | 41.5 | 46.3 | 43.6 | 36.3 | 43.1 | 42.8 | 41.6 | 41.1 | 32.4 | 39.0 | 43.1 | 44.1 | 44.8 | 44.3 | 41.3 | 38.6 | — | — | 42.6 | 43.9 | 41.0 | 40.4 | 47.0 | 46.9 | 45.9 | 44.9 | 42.7 |
| 21 | 31.1 | 28.6 | 30.7 | 30.8 | 34.7 | 32.3 | 26.0 | 31.8 | 30.4 | 29.3 | 28.7 | 21.6 | 28.2 | 31.8 | 32.3 | 32.9 | 32.8 | 30.2 | 27.1 | — | — | 30.2 | 31.3 | 30.0 | 29.4 | 34.8 | 34.8 | 33.9 | 32.6 | 30.6 |
| 22 | 23.7 | 21.3 | 21.9 | 21.7 | 25.9 | 23.5 | 18.5 | 23.6 | 22.4 | 21.1 | 21.0 | 15.5 | 21.0 | 23.9 | 24.3 | 24.4 | 25.3 | 23.2 | 20.4 | 17.9 | 22.4 | — | — | 22.4 | 22.3 | 25.4 | 25.3 | 25.2 | 24.5 | 22.9 |
| 23 | 20.7 | 18.6 | 19.2 | 18.9 | 22.8 | 20.6 | 16.1 | 20.6 | 19.6 | 18.4 | 18.3 | 13.4 | 18.3 | 20.9 | 21.3 | 21.4 | 22.3 | 20.3 | 17.8 | 15.5 | 19.6 | — | — | 19.6 | 19.5 | 22.3 | 22.3 | 22.2 | 21.5 | 20.0 |
| 24 | 29.4 | 28.9 | 24.5 | 25.5 | 29.1 | 27.2 | 22.9 | 27.9 | 29.2 | 28.6 | 25.1 | 18.7 | 27.5 | 28.5 | 29.5 | 29.6 | 30.0 | 27.6 | 25.5 | 21.9 | 25.7 | 27.5 | 28.6 | — | — | 28.2 | 28.2 | 28.4 | 28.3 | 26.4 |
| 25 | 32.3 | 31.8 | 27.6 | 28.6 | 32.0 | 30.0 | 25.5 | 30.7 | 30.9 | 30.3 | 26.6 | 19.8 | 30.3 | 31.4 | 32.0 | 32.2 | 32.9 | 30.4 | 27.4 | 23.6 | 27.7 | 29.2 | 30.3 | — | — | 30.7 | 30.7 | 30.9 | 30.4 | 28.4 |
| 26 | 14.5 | 13.1 | 12.4 | 12.8 | 16.0 | 14.6 | 11.4 | 14.4 | 13.4 | 12.8 | 11.5 | 8.1 | 12.8 | 14.1 | 14.0 | 14.3 | 16.3 | 14.8 | 11.5 | 10.0 | 12.3 | 14.0 | 14.6 | 14.6 | 14.0 | — | — | 15.1 | 14.0 | 12.9 |
| 27 | 14.5 | 13.2 | 12.5 | 12.8 | 16.0 | 14.7 | 11.4 | 14.5 | 13.5 | 12.9 | 11.5 | 8.2 | 12.8 | 14.2 | 14.1 | 14.4 | 16.3 | 14.9 | 11.6 | 10.0 | 12.3 | 14.0 | 14.6 | 14.6 | 14.1 | — | — | 15.2 | 14.0 | 12.9 |
| 28 | 16.4 | 14.9 | 14.1 | 14.5 | 17.8 | 16.3 | 12.7 | 16.1 | 15.0 | 14.4 | 12.6 | 8.9 | 14.0 | 15.6 | 15.2 | 15.5 | 18.3 | 16.8 | 12.9 | 11.4 | 14.0 | 15.3 | 16.0 | 15.8 | 15.1 | 17.2 | 17.1 | — | 15.8 | 14.6 |
| 29 | 19.9 | 18.2 | 17.8 | 17.9 | 22.2 | 20.4 | 16.0 | 20.1 | 19.4 | 18.6 | 17.1 | 12.3 | 16.5 | 19.0 | 19.6 | 20.1 | 22.0 | 20.2 | 16.2 | 14.4 | 17.9 | 19.3 | 20.1 | 19.1 | 18.8 | 22.3 | 22.3 | 21.7 | — | — |
| 30 | 25.3 | 23.2 | 22.8 | 22.9 | 27.9 | 25.9 | 20.6 | 25.5 | 24.6 | 23.7 | 21.9 | 16.1 | 21.2 | 24.1 | 24.9 | 25.4 | 27.7 | 25.5 | 20.9 | 18.6 | 22.9 | 24.5 | 25.4 | 24.3 | 23.9 | 28.1 | 28.0 | 27.3 | — | — |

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
- 29 **Inspirit** : Le stationnement demande un équipage. La charge gratuite accélère les paliers, puis la protection des autres artefacts soutient le combat aérien. Prometheus récompense les tables nombreuses. ([liste](../decks/16-inspirit-picard/v0.1.md)).
- 30 **Picard** : La pioche sur les permanents historiques et la seconde pioche du tour alimentent la flotte et sa régularité. Le plan est moins protégé contre les destructions de masse. Prometheus menace plusieurs adversaires. ([liste](../decks/16-inspirit-picard/v0.1.md)).
