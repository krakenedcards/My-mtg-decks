# Matrice Commander — 2026-12-13

Modèle heuristique heuristique-v1, non calibré. 25 configurations, 13 projets, 9680 tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).

## Classement à quatre

Chaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.

| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |
|---|---|---|---:|---:|---:|
| 12 | Prosper | v0.1 | 4.03 | 46.9 | 71.3 |
| 20 | Zimone | v0.2 | 3.95 | 39.6 | 66.2 |
| 07 | Kambal | v0.1 | 3.92 | 35.4 | 58.3 |
| 19 | Whtz + Yorion | v0.3 | 3.73 | 31.8 | 58.2 |
| 11 | Smaug | v0.1 | 3.53 | 30.1 | 53.9 |
| 25 | Seigneur Grouilleur | v0.2 | 3.88 | 28.9 | 56.1 |
| 21 | Tolabow | v0.2 | 3.75 | 28.5 | 55.6 |
| 13 | Azula | v0.2 | 3.63 | 28.5 | 53.3 |
| 03 | Saheeli | v0.2 | 4.15 | 27.9 | 58.9 |
| 04 | Rashmi | v0.2 | 3.98 | 26.7 | 56.3 |
| 24 | Olinda | v0.2 | 3.60 | 26.5 | 49.6 |
| 02 | Coquefoyer | v0.8 | 3.75 | 23.7 | 49.1 |
| 10 | Eriette | v0.2 | 3.55 | 22.4 | 45.6 |
| 14 | Tasha | v0.2 | 3.52 | 22.0 | 47.1 |
| 08 | Teysa | v0.1 | 3.65 | 21.8 | 46.1 |
| 18 | Breena | v0.2 | 3.55 | 20.9 | 40.5 |
| 22 | Worzel | v0.5 | 3.48 | 20.9 | 46.1 |
| 09 | Killian | v0.2 | 3.48 | 20.5 | 41.2 |
| 01 | Toph | v0.8 | 3.67 | 19.5 | 45.6 |
| 15 | Quintorius | v0.2 | 3.55 | 18.8 | 43.7 |
| 23 | Nils | v0.5 | 3.30 | 18.2 | 39.6 |
| 16 | Kayla | v0.2 | 3.55 | 17.4 | 43.8 |
| 06 | Everforger | v0.2 | 3.60 | 16.7 | 41.5 |
| 17 | Abrise | v0.2 | 3.55 | 14.5 | 40.5 |
| 05 | T’Challa | v0.2 | 3.43 | 10.2 | 33.6 |

## Matrice duel (indice relatif %, ligne contre colonne)

50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 50.0 | 45.9 | 36.9 | 41.0 | 60.8 | 52.9 | 38.0 | 49.7 | 52.7 | 48.6 | 45.8 | 28.0 | 43.2 | 49.6 | 47.3 | 47.3 | 54.8 | 54.8 | 39.5 | 33.7 | 43.4 | 50.2 | 57.0 | 44.2 | 36.4 |
| 02 | 54.1 | 50.0 | 39.7 | 43.8 | 63.5 | 55.8 | 40.8 | 52.6 | 59.3 | 55.2 | 50.0 | 31.5 | 44.9 | 51.2 | 47.8 | 47.8 | 58.9 | 58.9 | 43.5 | 38.7 | 48.8 | 56.9 | 63.4 | 44.6 | 36.7 |
| 03 | 63.1 | 60.3 | 50.0 | 55.5 | 76.4 | 70.1 | 51.2 | 62.8 | 68.9 | 65.2 | 50.5 | 31.9 | 57.8 | 60.3 | 62.9 | 65.2 | 70.7 | 70.7 | 47.7 | 39.2 | 48.0 | 59.8 | 66.1 | 63.5 | 54.4 |
| 04 | 59.0 | 56.2 | 44.5 | 50.0 | 73.2 | 66.4 | 46.9 | 58.8 | 68.5 | 64.8 | 49.9 | 31.5 | 53.6 | 56.2 | 60.1 | 62.5 | 67.0 | 67.0 | 45.9 | 37.5 | 46.2 | 59.3 | 65.6 | 59.4 | 50.1 |
| 05 | 39.2 | 36.5 | 23.6 | 26.8 | 50.0 | 42.0 | 28.4 | 39.0 | 40.7 | 36.7 | 28.8 | 15.7 | 31.9 | 36.5 | 39.1 | 39.1 | 46.4 | 46.4 | 26.6 | 20.4 | 27.8 | 36.0 | 42.4 | 39.6 | 32.1 |
| 06 | 47.1 | 44.2 | 29.9 | 33.6 | 58.0 | 50.0 | 35.3 | 46.8 | 51.1 | 46.9 | 37.0 | 21.3 | 39.2 | 44.2 | 46.9 | 46.9 | 54.4 | 54.4 | 34.4 | 27.0 | 35.8 | 46.1 | 52.9 | 47.5 | 39.5 |
| 07 | 62.0 | 59.2 | 48.8 | 53.1 | 71.6 | 64.7 | 50.0 | 61.7 | 67.9 | 64.1 | 54.2 | 35.3 | 56.6 | 61.5 | 61.8 | 61.8 | 66.4 | 66.4 | 51.5 | 42.8 | 53.0 | 63.4 | 69.4 | 60.0 | 51.9 |
| 08 | 50.3 | 47.4 | 37.2 | 41.2 | 61.0 | 53.2 | 38.3 | 50.0 | 54.3 | 50.1 | 41.2 | 24.4 | 44.7 | 49.8 | 50.1 | 50.1 | 55.1 | 55.1 | 38.6 | 30.7 | 40.0 | 49.3 | 56.0 | 48.2 | 40.2 |
| 09 | 47.3 | 40.7 | 31.1 | 31.5 | 59.3 | 48.9 | 32.1 | 45.7 | 50.0 | 43.4 | 40.7 | 24.0 | 35.8 | 44.3 | 45.9 | 44.6 | 53.3 | 53.3 | 32.4 | 27.2 | 39.5 | 48.8 | 55.5 | 39.1 | 35.0 |
| 10 | 51.4 | 44.8 | 34.8 | 35.2 | 63.3 | 53.1 | 35.9 | 49.9 | 56.6 | 50.0 | 46.0 | 28.2 | 39.7 | 48.5 | 50.0 | 48.8 | 57.4 | 57.4 | 37.3 | 31.6 | 44.8 | 55.4 | 62.0 | 43.1 | 38.8 |
| 11 | 54.2 | 50.0 | 49.5 | 50.1 | 71.2 | 63.0 | 45.8 | 58.8 | 59.3 | 54.0 | 50.0 | 31.5 | 43.7 | 53.7 | 62.5 | 62.5 | 58.9 | 58.9 | 43.5 | 34.1 | 47.5 | 56.9 | 63.4 | 55.8 | 51.4 |
| 12 | 72.0 | 68.5 | 68.1 | 68.5 | 84.3 | 78.7 | 64.7 | 75.6 | 76.0 | 71.8 | 68.5 | 50.0 | 62.7 | 71.6 | 78.4 | 78.4 | 75.7 | 75.7 | 62.6 | 52.9 | 66.3 | 74.1 | 79.0 | 73.3 | 69.7 |
| 13 | 56.8 | 55.1 | 42.2 | 46.4 | 68.1 | 60.8 | 43.4 | 55.3 | 64.2 | 60.3 | 56.3 | 37.3 | 50.0 | 53.9 | 61.4 | 62.6 | 59.1 | 59.1 | 47.4 | 38.8 | 48.9 | 57.0 | 63.5 | 48.5 | 40.4 |
| 14 | 50.4 | 48.8 | 39.7 | 43.8 | 63.5 | 55.8 | 38.5 | 50.2 | 55.7 | 51.5 | 46.3 | 28.4 | 46.1 | 50.0 | 56.5 | 57.7 | 52.8 | 52.8 | 39.9 | 30.8 | 40.2 | 48.2 | 55.0 | 45.9 | 37.9 |
| 15 | 52.7 | 52.2 | 37.1 | 39.9 | 60.9 | 53.1 | 38.2 | 49.9 | 54.1 | 50.0 | 37.5 | 21.6 | 38.6 | 43.5 | 50.0 | 50.0 | 55.0 | 55.0 | 34.9 | 27.5 | 37.5 | 45.4 | 52.2 | 41.9 | 35.3 |
| 16 | 52.7 | 52.2 | 34.8 | 37.5 | 60.9 | 53.1 | 38.2 | 49.9 | 55.4 | 51.2 | 37.5 | 21.6 | 37.4 | 42.3 | 50.0 | 50.0 | 56.2 | 56.2 | 34.9 | 27.5 | 37.5 | 46.7 | 53.4 | 43.1 | 36.5 |
| 17 | 45.2 | 41.1 | 29.3 | 33.0 | 53.6 | 45.6 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 18 | 45.2 | 41.1 | 29.3 | 33.0 | 53.6 | 45.6 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 40.9 | 47.2 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 19 | 60.5 | 56.5 | 52.3 | 54.1 | 73.4 | 65.6 | 48.5 | 61.4 | 67.6 | 62.7 | 56.5 | 37.4 | 52.6 | 60.1 | 65.1 | 65.1 | 63.9 | 63.9 | 50.0 | 41.4 | 54.0 | 60.8 | 67.0 | 56.1 | 50.4 |
| 20 | 66.3 | 61.3 | 60.8 | 62.5 | 79.6 | 73.0 | 57.2 | 69.3 | 72.8 | 68.4 | 65.9 | 47.1 | 61.2 | 69.2 | 72.5 | 72.5 | 70.5 | 70.5 | 58.6 | 50.0 | 62.5 | 68.7 | 74.2 | 66.7 | 61.4 |
| 21 | 56.6 | 51.2 | 52.0 | 53.8 | 72.2 | 64.2 | 47.0 | 60.0 | 60.5 | 55.2 | 52.5 | 33.7 | 51.1 | 59.8 | 62.5 | 62.5 | 61.3 | 61.3 | 46.0 | 37.5 | 50.0 | 55.6 | 62.2 | 57.0 | 51.4 |
| 22 | 49.8 | 43.1 | 40.2 | 40.7 | 64.0 | 53.9 | 36.6 | 50.7 | 51.2 | 44.6 | 43.1 | 25.9 | 43.0 | 51.8 | 54.6 | 53.3 | 55.8 | 55.8 | 39.2 | 31.3 | 44.4 | 50.0 | 56.7 | 48.9 | 44.5 |
| 23 | 43.0 | 36.6 | 33.9 | 34.4 | 57.6 | 47.1 | 30.6 | 44.0 | 44.5 | 38.0 | 36.6 | 21.0 | 36.5 | 45.0 | 47.8 | 46.6 | 49.1 | 49.1 | 33.0 | 25.8 | 37.8 | 43.3 | 50.0 | 42.2 | 38.0 |
| 24 | 55.8 | 55.4 | 36.5 | 40.6 | 60.4 | 52.5 | 40.0 | 51.8 | 60.9 | 56.9 | 44.2 | 26.7 | 51.5 | 54.1 | 58.1 | 56.9 | 56.9 | 56.9 | 43.9 | 33.3 | 43.0 | 51.1 | 57.8 | 50.0 | 41.9 |
| 25 | 63.6 | 63.3 | 45.6 | 49.9 | 67.9 | 60.5 | 48.1 | 59.8 | 65.0 | 61.2 | 48.6 | 30.3 | 59.6 | 62.1 | 64.7 | 63.5 | 64.7 | 64.7 | 49.6 | 38.6 | 48.6 | 55.5 | 62.0 | 58.1 | 50.0 |

## Matrice multijoueur (part estimée %, ligne en présence de la colonne)

Les deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | — | — | 18.6 | 19.4 | 22.5 | 20.9 | 17.0 | 20.6 | 20.1 | 19.8 | 19.7 | 14.8 | 18.8 | 20.6 | 19.8 | 20.2 | 22.1 | 20.2 | 18.4 | 16.8 | 19.7 | 20.6 | 21.3 | 18.8 | 17.8 |
| 02 | — | — | 22.6 | 23.4 | 27.0 | 25.1 | 20.6 | 24.9 | 25.2 | 24.8 | 24.1 | 18.4 | 22.4 | 24.5 | 23.2 | 23.7 | 26.8 | 24.7 | 22.6 | 21.1 | 24.5 | 25.7 | 26.6 | 22.1 | 20.9 |
| 03 | 29.8 | 28.5 | — | — | 33.2 | 31.1 | 24.6 | 29.4 | 29.9 | 29.4 | 25.5 | 19.2 | 27.5 | 28.5 | 28.9 | 30.3 | 32.3 | 30.0 | 25.0 | 22.3 | 25.6 | 28.2 | 29.2 | 29.0 | 27.1 |
| 04 | 28.1 | 26.8 | — | — | 31.5 | 29.5 | 23.1 | 27.8 | 29.3 | 28.8 | 25.1 | 18.9 | 25.9 | 26.9 | 27.7 | 29.0 | 30.6 | 28.4 | 24.2 | 21.5 | 24.8 | 27.7 | 28.6 | 27.3 | 25.5 |
| 05 | 11.3 | 10.7 | 9.3 | 9.8 | — | — | 9.0 | 11.1 | 10.7 | 10.4 | 9.6 | 6.9 | 9.9 | 10.7 | 10.9 | 11.2 | 12.3 | 11.2 | 9.3 | 8.2 | 9.8 | 10.6 | 11.0 | 10.9 | 10.3 |
| 06 | 18.3 | 17.4 | 15.3 | 16.0 | — | — | 14.8 | 18.0 | 17.8 | 17.5 | 15.9 | 11.8 | 16.2 | 17.5 | 17.7 | 18.1 | 19.8 | 18.2 | 15.6 | 13.7 | 16.2 | 17.7 | 18.4 | 17.7 | 16.7 |
| 07 | 37.2 | 35.7 | 33.9 | 35.0 | 39.5 | 37.2 | — | — | 37.3 | 36.8 | 34.1 | 26.6 | 34.6 | 36.7 | 36.4 | 36.9 | 38.9 | 36.3 | 33.5 | 30.3 | 34.7 | 37.1 | 38.2 | 35.4 | 33.8 |
| 08 | 23.3 | 22.2 | 20.8 | 21.7 | 25.2 | 23.3 | — | — | 22.8 | 22.4 | 20.7 | 15.4 | 21.4 | 22.9 | 22.7 | 23.1 | 24.6 | 22.6 | 20.2 | 17.9 | 21.1 | 22.7 | 23.5 | 22.0 | 20.8 |
| 09 | 22.6 | 20.4 | 19.3 | 19.0 | 24.5 | 22.0 | 17.4 | 21.9 | — | — | 20.6 | 15.5 | 19.0 | 21.6 | 21.6 | 21.6 | 23.9 | 22.0 | 18.6 | 16.9 | 21.0 | 22.4 | 23.2 | 19.6 | 19.5 |
| 10 | 24.4 | 22.1 | 20.9 | 20.7 | 26.4 | 23.9 | 18.9 | 23.8 | — | — | 22.6 | 17.1 | 20.6 | 23.4 | 23.4 | 23.4 | 25.9 | 23.9 | 20.5 | 18.7 | 23.1 | 24.8 | 25.7 | 21.3 | 21.2 |
| 11 | 30.9 | 29.0 | 30.6 | 30.2 | 35.3 | 32.7 | 26.4 | 32.0 | 30.6 | 29.6 | — | — | 26.6 | 30.5 | 32.7 | 33.2 | 32.4 | 29.9 | 27.2 | 23.8 | 29.2 | 31.1 | 32.1 | 30.1 | 30.1 |
| 12 | 47.8 | 45.6 | 47.4 | 47.0 | 52.8 | 49.9 | 42.5 | 49.2 | 47.4 | 46.3 | — | — | 42.7 | 47.3 | 49.9 | 50.5 | 49.6 | 46.7 | 43.5 | 39.1 | 45.9 | 48.1 | 49.2 | 46.9 | 46.9 |
| 13 | 30.0 | 29.1 | 26.7 | 27.7 | 32.5 | 30.4 | 24.4 | 29.3 | 30.5 | 30.0 | 29.6 | 23.0 | — | — | 30.7 | 31.6 | 30.8 | 28.5 | 27.1 | 24.3 | 28.1 | 29.6 | 30.5 | 26.5 | 25.1 |
| 14 | 23.4 | 22.6 | 21.5 | 22.4 | 25.8 | 24.0 | 19.0 | 23.1 | 23.2 | 22.7 | 22.0 | 16.6 | — | — | 24.2 | 25.1 | 24.1 | 22.1 | 20.6 | 17.9 | 21.1 | 22.4 | 23.2 | 21.4 | 20.2 |
| 15 | 21.1 | 20.8 | 18.5 | 18.9 | 22.2 | 20.6 | 16.8 | 20.4 | 20.2 | 19.8 | 17.5 | 12.9 | 17.6 | 18.9 | — | — | 21.8 | 20.0 | 17.1 | 15.1 | 18.2 | 19.2 | 20.0 | 18.1 | 17.3 |
| 16 | 19.6 | 19.3 | 16.6 | 17.0 | 20.6 | 19.1 | 15.5 | 18.9 | 18.9 | 18.6 | 16.2 | 11.9 | 16.0 | 17.3 | — | — | 20.5 | 18.8 | 15.8 | 13.9 | 16.8 | 18.1 | 18.7 | 16.9 | 16.3 |
| 17 | 15.7 | 14.6 | 13.2 | 13.8 | 16.5 | 15.2 | 12.6 | 15.4 | 14.8 | 14.5 | 14.7 | 10.9 | 14.4 | 15.8 | 15.2 | 15.3 | — | — | 13.9 | 12.5 | 14.7 | 15.1 | 15.7 | 14.7 | 13.8 |
| 18 | 22.5 | 21.1 | 19.3 | 20.1 | 23.6 | 21.9 | 18.4 | 22.2 | 21.4 | 21.0 | 21.2 | 16.1 | 20.9 | 22.8 | 21.9 | 22.0 | — | — | 20.2 | 18.2 | 21.3 | 21.8 | 22.6 | 21.2 | 20.1 |
| 19 | 33.2 | 31.3 | 31.7 | 31.8 | 36.6 | 33.9 | 27.5 | 33.2 | 33.7 | 32.7 | 31.4 | 24.3 | 29.7 | 32.7 | 33.9 | 34.5 | 34.4 | 31.9 | — | 26.4 | 31.6 | 32.7 | 33.7 | 30.5 | 29.9 |
| 20 | 40.4 | 37.8 | 39.5 | 39.7 | 44.9 | 42.0 | 34.8 | 41.2 | 40.9 | 39.8 | 39.7 | 31.7 | 37.3 | 41.2 | 42.0 | 42.6 | 42.1 | 39.3 | 37.2 | — | — | 40.6 | 41.8 | 39.2 | 38.5 |
| 21 | 29.5 | 27.2 | 29.1 | 29.2 | 33.4 | 30.8 | 24.8 | 30.2 | 28.8 | 27.8 | 27.7 | 21.1 | 26.9 | 30.2 | 30.5 | 31.0 | 31.0 | 28.5 | 26.0 | — | — | 28.6 | 29.6 | 28.4 | 27.9 |
| 22 | 22.3 | 20.1 | 20.8 | 20.5 | 24.8 | 22.4 | 17.7 | 22.3 | 21.1 | 20.0 | 20.2 | 15.2 | 19.9 | 22.5 | 22.8 | 22.8 | 23.7 | 21.8 | 19.5 | 17.2 | 21.3 | — | — | 21.1 | 21.0 |
| 23 | 19.5 | 17.5 | 18.1 | 17.9 | 21.8 | 19.5 | 15.3 | 19.5 | 18.4 | 17.5 | 17.6 | 13.1 | 17.3 | 19.7 | 19.9 | 20.0 | 20.8 | 19.0 | 17.0 | 14.9 | 18.6 | — | — | 18.4 | 18.3 |
| 24 | 28.8 | 28.4 | 24.2 | 25.2 | 29.2 | 27.1 | 22.8 | 27.5 | 28.6 | 28.1 | 25.1 | 19.0 | 27.1 | 28.0 | 28.9 | 28.9 | 29.3 | 27.0 | 25.3 | 21.9 | 25.6 | 27.0 | 28.0 | — | — |
| 25 | 31.7 | 31.3 | 27.3 | 28.3 | 32.1 | 29.9 | 25.4 | 30.3 | 30.4 | 29.9 | 26.7 | 20.2 | 29.9 | 30.8 | 31.4 | 31.5 | 32.2 | 29.8 | 27.3 | 23.7 | 27.6 | 28.7 | 29.8 | — | — |

## Légende et justification des profils

- 01 **Toph** : 50 terrains potentiels. Ba Sing Se renforce la maîtrise de la terre mais réduit l’accès au blanc. Gestion limitée. Taiga économise des points de vie à couleurs constantes. Avenger of Zendikar et Garruk's Uprising remplacent Goblin Bombardment et Walking Atlas : pioche et finition un peu meilleures, un sacrifice instantané en moins. ([liste](../decks/01-toph-coquefoyer/v0.8.md)).
- 02 **Coquefoyer** : Ba Sing Se alimente le sacrifice de terrains mais réduit l’accès au noir. Sensible à l’exil du cimetière. Taiga économise des points de vie à couleurs constantes. Avenger of Zendikar et Garruk's Uprising remplacent Goblin Bombardment et Walking Atlas : pioche et finition un peu meilleures, un sacrifice instantané en moins. ([liste](../decks/01-toph-coquefoyer/v0.8.md)).
- 03 **Saheeli** : v0.2 : 37 terrains et meilleure fixation, 10 rocks et 3 réducteurs (vitesse estimée -0,5), énergie renouvelée, Gadgeteer et Foundry, gestion accrue, Safekeeping et Welder, Hedron Detonator ; régularité +0,5, interaction +1, résilience +0,5, finition +0,5. ([liste](../decks/02-saheeli-rashmi/v0.2.md)).
- 04 **Rashmi** : v0.2 : 37 terrains et meilleure fixation, 10 rocks et 3 réducteurs (vitesse estimée -0,5), Gadgeteer, Amulet et Detonator utiles sans commandant ; gestion accrue, Safekeeping et Welder ; régularité +0,5, interaction +1, résilience +0,5, finition +0,5. ([liste](../decks/02-saheeli-rashmi/v0.2.md)).
- 05 **T’Challa** : 15 accélérateurs/réducteurs, équipements et grosses machines. ([liste](../decks/03-black-panther-everforger/v0.2.md)).
- 06 **Everforger** : Copies, flash, artefacts coûteux; mana et commandant à surveiller. ([liste](../decks/03-black-panther-everforger/v0.2.md)).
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
- 19 **Whtz + Yorion** : 200 cartes, 74 terrains, dégagement/blink, anges, conditions alternatives; dilution. ([liste](../decks/10-whtz-yorion/v0.3.md)).
- 20 **Zimone** : v0.2 : 99 cartes communes avec Tolabow, 38 terrains, 28 sorts X, protection instantanée renforcée et Pest Infestation ; vitesse -0,5 (Sol Ring et accélérateurs colorés retirés), régularité +0,5, interaction +0,5, résilience +1 ; finition inchangée. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 21 **Tolabow** : v0.2 : noyau unique de 99 cartes, 38 terrains et 28 sorts X, fixation par terrains de base et fetchs, protection et Biomass Mutation ; vitesse -0,5 (sans Sol Ring), régularité +0,5, interaction +0,5, résilience +1, finition +0,5. Toujours dépendant de Rulebreaker pour le vert. ([liste](../decks/11-zimone-tolabow/v0.2.md)).
- 22 **Worzel** : 18 planeswalkers, prolifération, défense et jetons. ([liste](../decks/12-worzel-nils/v0.5.md)).
- 23 **Nils** : Taxation et politique, moins de synergie directe avec la loyauté. ([liste](../decks/12-worzel-nils/v0.5.md)).
- 24 **Olinda** : 37 terrains + MDFC, crimes, odeurs et rats; drain multi. ([liste](../decks/13-olinda-skitter/v0.2.md)).
- 25 **Seigneur Grouilleur** : Rats récurrents, Roaming Throne et deux Rat King; crimes et exils répétables. ([liste](../decks/13-olinda-skitter/v0.2.md)).
