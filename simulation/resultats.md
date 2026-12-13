# Matrice Commander — 2026-12-13

Modèle heuristique heuristique-v1, non calibré. 25 configurations, 13 projets, 9680 tables distinctes de quatre configurations (sans ordre de siège). Les pourcentages sont des poids normalisés du modèle, pas des taux de victoire observés ni des parties jouées/simulées par un moteur de règles. Voir [méthode](README.md) et [profils](profils.json).

## Classement à quatre

Chaque trio de projets adverses est équiprobable ; pour chaque projet, ses configurations sont équiprobables. Jamais deux configurations du même projet à la même table.

| ID | Configuration | Version | Score brut /5 | Part estimée à quatre (%) | Indice moyen duel (%) |
|---|---|---|---:|---:|---:|
| 12 | Prosper | v0.1 | 4.03 | 47.2 | 71.6 |
| 20 | Zimone | v0.2 | 3.95 | 39.9 | 66.5 |
| 07 | Kambal | v0.1 | 3.92 | 35.7 | 58.6 |
| 19 | Whtz + Yorion | v0.3 | 3.73 | 32.1 | 58.5 |
| 11 | Smaug | v0.1 | 3.53 | 30.4 | 54.2 |
| 25 | Seigneur Grouilleur | v0.2 | 3.88 | 29.2 | 56.4 |
| 21 | Tolabow | v0.2 | 3.75 | 28.8 | 56.0 |
| 03 | Saheeli | v0.2 | 4.15 | 28.2 | 59.2 |
| 04 | Rashmi | v0.2 | 3.98 | 27.0 | 56.6 |
| 24 | Olinda | v0.2 | 3.60 | 26.8 | 49.9 |
| 13 | Azula | v0.1 | 3.53 | 25.4 | 49.6 |
| 02 | Coquefoyer | v0.7 | 3.75 | 23.9 | 49.4 |
| 10 | Eriette | v0.2 | 3.55 | 22.6 | 45.9 |
| 08 | Teysa | v0.1 | 3.65 | 22.0 | 46.4 |
| 18 | Breena | v0.2 | 3.55 | 21.1 | 40.8 |
| 22 | Worzel | v0.5 | 3.48 | 21.1 | 46.4 |
| 09 | Killian | v0.2 | 3.48 | 20.7 | 41.5 |
| 01 | Toph | v0.7 | 3.67 | 19.7 | 46.0 |
| 14 | Tasha | v0.1 | 3.43 | 19.5 | 43.4 |
| 15 | Quintorius | v0.2 | 3.55 | 18.9 | 44.0 |
| 23 | Nils | v0.5 | 3.30 | 18.4 | 39.9 |
| 16 | Kayla | v0.2 | 3.55 | 17.6 | 44.1 |
| 06 | Everforger | v0.2 | 3.60 | 16.9 | 41.9 |
| 17 | Abrise | v0.2 | 3.55 | 14.6 | 40.8 |
| 05 | T’Challa | v0.2 | 3.43 | 10.3 | 33.9 |

## Matrice duel (indice relatif %, ligne contre colonne)

50 = équilibre ; les cases opposées totalisent 100 avant arrondi. Diagonale 50 par convention, alternatives d'un même projet en duel hypothétique uniquement.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | 50.0 | 45.9 | 36.9 | 41.0 | 60.8 | 52.9 | 38.0 | 49.7 | 52.7 | 48.6 | 45.8 | 28.0 | 47.1 | 53.4 | 47.3 | 47.3 | 54.8 | 54.8 | 39.5 | 33.7 | 43.4 | 50.2 | 57.0 | 44.2 | 36.4 |
| 02 | 54.1 | 50.0 | 39.7 | 43.8 | 63.5 | 55.8 | 40.8 | 52.6 | 59.3 | 55.2 | 50.0 | 31.5 | 48.7 | 55.1 | 47.8 | 47.8 | 58.9 | 58.9 | 43.5 | 38.7 | 48.8 | 56.9 | 63.4 | 44.6 | 36.7 |
| 03 | 63.1 | 60.3 | 50.0 | 55.5 | 76.4 | 70.1 | 51.2 | 62.8 | 68.9 | 65.2 | 50.5 | 31.9 | 61.5 | 64.0 | 62.9 | 65.2 | 70.7 | 70.7 | 47.7 | 39.2 | 48.0 | 59.8 | 66.1 | 63.5 | 54.4 |
| 04 | 59.0 | 56.2 | 44.5 | 50.0 | 73.2 | 66.4 | 46.9 | 58.8 | 68.5 | 64.8 | 49.9 | 31.5 | 57.4 | 59.9 | 60.1 | 62.5 | 67.0 | 67.0 | 45.9 | 37.5 | 46.2 | 59.3 | 65.6 | 59.4 | 50.1 |
| 05 | 39.2 | 36.5 | 23.6 | 26.8 | 50.0 | 42.0 | 28.4 | 39.0 | 40.7 | 36.7 | 28.8 | 15.7 | 35.3 | 40.1 | 39.1 | 39.1 | 46.4 | 46.4 | 26.6 | 20.4 | 27.8 | 36.0 | 42.4 | 39.6 | 32.1 |
| 06 | 47.1 | 44.2 | 29.9 | 33.6 | 58.0 | 50.0 | 35.3 | 46.8 | 51.1 | 46.9 | 37.0 | 21.3 | 43.0 | 48.0 | 46.9 | 46.9 | 54.4 | 54.4 | 34.4 | 27.0 | 35.8 | 46.1 | 52.9 | 47.5 | 39.5 |
| 07 | 62.0 | 59.2 | 48.8 | 53.1 | 71.6 | 64.7 | 50.0 | 61.7 | 67.9 | 64.1 | 54.2 | 35.3 | 60.3 | 65.1 | 61.8 | 61.8 | 66.4 | 66.4 | 51.5 | 42.8 | 53.0 | 63.4 | 69.4 | 60.0 | 51.9 |
| 08 | 50.3 | 47.4 | 37.2 | 41.2 | 61.0 | 53.2 | 38.3 | 50.0 | 54.3 | 50.1 | 41.2 | 24.4 | 48.6 | 53.7 | 50.1 | 50.1 | 55.1 | 55.1 | 38.6 | 30.7 | 40.0 | 49.3 | 56.0 | 48.2 | 40.2 |
| 09 | 47.3 | 40.7 | 31.1 | 31.5 | 59.3 | 48.9 | 32.1 | 45.7 | 50.0 | 43.4 | 40.7 | 24.0 | 39.5 | 48.2 | 45.9 | 44.6 | 53.3 | 53.3 | 32.4 | 27.2 | 39.5 | 48.8 | 55.5 | 39.1 | 35.0 |
| 10 | 51.4 | 44.8 | 34.8 | 35.2 | 63.3 | 53.1 | 35.9 | 49.9 | 56.6 | 50.0 | 46.0 | 28.2 | 43.5 | 52.3 | 50.0 | 48.8 | 57.4 | 57.4 | 37.3 | 31.6 | 44.8 | 55.4 | 62.0 | 43.1 | 38.8 |
| 11 | 54.2 | 50.0 | 49.5 | 50.1 | 71.2 | 63.0 | 45.8 | 58.8 | 59.3 | 54.0 | 50.0 | 31.5 | 47.5 | 57.6 | 62.5 | 62.5 | 58.9 | 58.9 | 43.5 | 34.1 | 47.5 | 56.9 | 63.4 | 55.8 | 51.4 |
| 12 | 72.0 | 68.5 | 68.1 | 68.5 | 84.3 | 78.7 | 64.7 | 75.6 | 76.0 | 71.8 | 68.5 | 50.0 | 66.3 | 74.6 | 78.4 | 78.4 | 75.7 | 75.7 | 62.6 | 52.9 | 66.3 | 74.1 | 79.0 | 73.3 | 69.7 |
| 13 | 52.9 | 51.3 | 38.5 | 42.6 | 64.7 | 57.0 | 39.7 | 51.4 | 60.5 | 56.5 | 52.5 | 33.7 | 50.0 | 53.9 | 57.7 | 58.9 | 55.3 | 55.3 | 43.5 | 35.2 | 45.0 | 53.2 | 59.8 | 44.6 | 36.8 |
| 14 | 46.6 | 44.9 | 36.0 | 40.1 | 59.9 | 52.0 | 34.9 | 46.3 | 51.8 | 47.7 | 42.4 | 25.4 | 46.1 | 50.0 | 52.7 | 53.9 | 48.9 | 48.9 | 36.2 | 27.6 | 36.5 | 44.3 | 51.1 | 42.0 | 34.4 |
| 15 | 52.7 | 52.2 | 37.1 | 39.9 | 60.9 | 53.1 | 38.2 | 49.9 | 54.1 | 50.0 | 37.5 | 21.6 | 42.3 | 47.3 | 50.0 | 50.0 | 55.0 | 55.0 | 34.9 | 27.5 | 37.5 | 45.4 | 52.2 | 41.9 | 35.3 |
| 16 | 52.7 | 52.2 | 34.8 | 37.5 | 60.9 | 53.1 | 38.2 | 49.9 | 55.4 | 51.2 | 37.5 | 21.6 | 41.1 | 46.1 | 50.0 | 50.0 | 56.2 | 56.2 | 34.9 | 27.5 | 37.5 | 46.7 | 53.4 | 43.1 | 36.5 |
| 17 | 45.2 | 41.1 | 29.3 | 33.0 | 53.6 | 45.6 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 44.7 | 51.1 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 18 | 45.2 | 41.1 | 29.3 | 33.0 | 53.6 | 45.6 | 33.6 | 44.9 | 46.7 | 42.6 | 41.1 | 24.3 | 44.7 | 51.1 | 45.0 | 43.8 | 50.0 | 50.0 | 36.1 | 29.5 | 38.7 | 44.2 | 50.9 | 43.1 | 35.3 |
| 19 | 60.5 | 56.5 | 52.3 | 54.1 | 73.4 | 65.6 | 48.5 | 61.4 | 67.6 | 62.7 | 56.5 | 37.4 | 56.5 | 63.8 | 65.1 | 65.1 | 63.9 | 63.9 | 50.0 | 41.4 | 54.0 | 60.8 | 67.0 | 56.1 | 50.4 |
| 20 | 66.3 | 61.3 | 60.8 | 62.5 | 79.6 | 73.0 | 57.2 | 69.3 | 72.8 | 68.4 | 65.9 | 47.1 | 64.8 | 72.4 | 72.5 | 72.5 | 70.5 | 70.5 | 58.6 | 50.0 | 62.5 | 68.7 | 74.2 | 66.7 | 61.4 |
| 21 | 56.6 | 51.2 | 52.0 | 53.8 | 72.2 | 64.2 | 47.0 | 60.0 | 60.5 | 55.2 | 52.5 | 33.7 | 55.0 | 63.5 | 62.5 | 62.5 | 61.3 | 61.3 | 46.0 | 37.5 | 50.0 | 55.6 | 62.2 | 57.0 | 51.4 |
| 22 | 49.8 | 43.1 | 40.2 | 40.7 | 64.0 | 53.9 | 36.6 | 50.7 | 51.2 | 44.6 | 43.1 | 25.9 | 46.8 | 55.7 | 54.6 | 53.3 | 55.8 | 55.8 | 39.2 | 31.3 | 44.4 | 50.0 | 56.7 | 48.9 | 44.5 |
| 23 | 43.0 | 36.6 | 33.9 | 34.4 | 57.6 | 47.1 | 30.6 | 44.0 | 44.5 | 38.0 | 36.6 | 21.0 | 40.2 | 48.9 | 47.8 | 46.6 | 49.1 | 49.1 | 33.0 | 25.8 | 37.8 | 43.3 | 50.0 | 42.2 | 38.0 |
| 24 | 55.8 | 55.4 | 36.5 | 40.6 | 60.4 | 52.5 | 40.0 | 51.8 | 60.9 | 56.9 | 44.2 | 26.7 | 55.4 | 58.0 | 58.1 | 56.9 | 56.9 | 56.9 | 43.9 | 33.3 | 43.0 | 51.1 | 57.8 | 50.0 | 41.9 |
| 25 | 63.6 | 63.3 | 45.6 | 49.9 | 67.9 | 60.5 | 48.1 | 59.8 | 65.0 | 61.2 | 48.6 | 30.3 | 63.2 | 65.6 | 64.7 | 63.5 | 64.7 | 64.7 | 49.6 | 38.6 | 48.6 | 55.5 | 62.0 | 58.1 | 50.0 |

## Matrice multijoueur (part estimée %, ligne en présence de la colonne)

Les deux autres projets sont tirés uniformément parmi les projets restants, leurs configurations équiprobables. Les cases opposées ne totalisent pas 100 car il reste deux adversaires. — = même projet, exclu.

| ID | 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 01 | — | — | 18.8 | 19.6 | 22.7 | 21.0 | 17.1 | 20.8 | 20.3 | 19.9 | 19.8 | 14.9 | 19.7 | 21.3 | 19.9 | 20.4 | 22.3 | 20.4 | 18.5 | 16.9 | 19.9 | 20.7 | 21.5 | 18.9 | 17.9 |
| 02 | — | — | 22.7 | 23.6 | 27.2 | 25.3 | 20.7 | 25.0 | 25.4 | 25.0 | 24.3 | 18.5 | 23.4 | 25.3 | 23.4 | 23.9 | 27.0 | 24.9 | 22.7 | 21.3 | 24.7 | 25.9 | 26.8 | 22.3 | 21.0 |
| 03 | 30.0 | 28.7 | — | — | 33.5 | 31.4 | 24.8 | 29.6 | 30.1 | 29.6 | 25.7 | 19.3 | 28.7 | 29.4 | 29.1 | 30.5 | 32.6 | 30.2 | 25.2 | 22.4 | 25.8 | 28.4 | 29.4 | 29.1 | 27.2 |
| 04 | 28.3 | 27.0 | — | — | 31.8 | 29.7 | 23.2 | 28.0 | 29.5 | 29.0 | 25.2 | 19.0 | 27.0 | 27.8 | 27.9 | 29.2 | 30.9 | 28.6 | 24.3 | 21.7 | 24.9 | 27.9 | 28.8 | 27.5 | 25.6 |
| 05 | 11.4 | 10.8 | 9.4 | 9.8 | — | — | 9.1 | 11.2 | 10.8 | 10.5 | 9.6 | 7.0 | 10.4 | 11.2 | 11.0 | 11.3 | 12.4 | 11.3 | 9.4 | 8.2 | 9.8 | 10.7 | 11.1 | 11.0 | 10.3 |
| 06 | 18.4 | 17.5 | 15.4 | 16.1 | — | — | 14.9 | 18.2 | 18.0 | 17.6 | 16.0 | 11.9 | 17.0 | 18.1 | 17.9 | 18.2 | 19.9 | 18.3 | 15.7 | 13.8 | 16.4 | 17.9 | 18.5 | 17.8 | 16.8 |
| 07 | 37.4 | 35.9 | 34.1 | 35.2 | 39.8 | 37.4 | — | — | 37.5 | 37.0 | 34.3 | 26.7 | 35.9 | 37.7 | 36.6 | 37.2 | 39.1 | 36.5 | 33.7 | 30.4 | 34.8 | 37.4 | 38.4 | 35.6 | 34.0 |
| 08 | 23.5 | 22.4 | 21.0 | 21.8 | 25.4 | 23.5 | — | — | 23.0 | 22.6 | 20.8 | 15.5 | 22.3 | 23.8 | 22.9 | 23.3 | 24.8 | 22.8 | 20.4 | 18.0 | 21.2 | 22.8 | 23.7 | 22.1 | 20.9 |
| 09 | 22.7 | 20.5 | 19.4 | 19.2 | 24.7 | 22.2 | 17.5 | 22.1 | — | — | 20.7 | 15.5 | 19.9 | 22.4 | 21.7 | 21.8 | 24.1 | 22.2 | 18.7 | 17.0 | 21.2 | 22.5 | 23.3 | 19.7 | 19.6 |
| 10 | 24.6 | 22.3 | 21.1 | 20.8 | 26.7 | 24.0 | 19.0 | 23.9 | — | — | 22.8 | 17.2 | 21.6 | 24.2 | 23.5 | 23.6 | 26.1 | 24.0 | 20.7 | 18.8 | 23.3 | 25.0 | 25.9 | 21.4 | 21.3 |
| 11 | 31.1 | 29.2 | 30.7 | 30.4 | 35.6 | 32.9 | 26.6 | 32.2 | 30.8 | 29.8 | — | — | 27.8 | 31.5 | 32.9 | 33.5 | 32.7 | 30.1 | 27.4 | 23.9 | 29.4 | 31.3 | 32.4 | 30.3 | 30.3 |
| 12 | 48.0 | 45.8 | 47.7 | 47.2 | 53.1 | 50.2 | 42.7 | 49.4 | 47.7 | 46.5 | — | — | 44.1 | 48.5 | 50.2 | 50.8 | 49.9 | 46.9 | 43.7 | 39.3 | 46.1 | 48.3 | 49.5 | 47.2 | 47.1 |
| 13 | 26.9 | 26.0 | 23.8 | 24.7 | 29.2 | 27.2 | 21.7 | 26.2 | 27.3 | 26.9 | 26.5 | 20.4 | — | — | 27.5 | 28.4 | 27.7 | 25.4 | 24.2 | 21.6 | 25.1 | 26.5 | 27.4 | 23.6 | 22.3 |
| 14 | 20.7 | 20.0 | 19.0 | 19.8 | 23.0 | 21.3 | 16.8 | 20.5 | 20.5 | 20.2 | 19.5 | 14.5 | — | — | 21.5 | 22.3 | 21.4 | 19.5 | 18.2 | 15.8 | 18.7 | 19.8 | 20.6 | 18.9 | 17.8 |
| 15 | 21.3 | 21.0 | 18.6 | 19.0 | 22.4 | 20.8 | 16.9 | 20.6 | 20.3 | 20.0 | 17.6 | 13.0 | 18.4 | 19.7 | — | — | 22.0 | 20.2 | 17.2 | 15.2 | 18.3 | 19.4 | 20.1 | 18.2 | 17.4 |
| 16 | 19.8 | 19.5 | 16.7 | 17.1 | 20.8 | 19.2 | 15.6 | 19.1 | 19.1 | 18.7 | 16.3 | 12.0 | 16.7 | 17.9 | — | — | 20.6 | 18.9 | 15.9 | 14.0 | 16.9 | 18.2 | 18.9 | 17.1 | 16.4 |
| 17 | 15.8 | 14.7 | 13.3 | 13.9 | 16.7 | 15.3 | 12.6 | 15.6 | 14.9 | 14.6 | 14.8 | 11.0 | 15.1 | 16.4 | 15.3 | 15.4 | — | — | 14.0 | 12.5 | 14.8 | 15.3 | 15.9 | 14.8 | 13.9 |
| 18 | 22.7 | 21.3 | 19.4 | 20.2 | 23.8 | 22.1 | 18.5 | 22.4 | 21.6 | 21.2 | 21.4 | 16.2 | 21.8 | 23.5 | 22.1 | 22.2 | — | — | 20.3 | 18.3 | 21.4 | 22.0 | 22.8 | 21.4 | 20.2 |
| 19 | 33.4 | 31.5 | 31.8 | 32.0 | 36.9 | 34.1 | 27.6 | 33.4 | 33.9 | 32.9 | 31.6 | 24.4 | 30.9 | 33.7 | 34.1 | 34.7 | 34.7 | 32.1 | — | 26.6 | 31.8 | 32.9 | 34.0 | 30.7 | 30.1 |
| 20 | 40.7 | 38.0 | 39.7 | 39.9 | 45.2 | 42.2 | 35.0 | 41.5 | 41.1 | 40.0 | 39.9 | 31.8 | 38.7 | 42.3 | 42.2 | 42.9 | 42.4 | 39.5 | 37.4 | — | — | 40.9 | 42.0 | 39.4 | 38.7 |
| 21 | 29.7 | 27.4 | 29.3 | 29.4 | 33.6 | 31.0 | 24.9 | 30.4 | 29.0 | 28.0 | 27.9 | 21.2 | 28.0 | 31.1 | 30.7 | 31.2 | 31.2 | 28.7 | 26.1 | — | — | 28.8 | 29.8 | 28.6 | 28.0 |
| 22 | 22.5 | 20.3 | 20.9 | 20.7 | 25.0 | 22.5 | 17.8 | 22.4 | 21.3 | 20.2 | 20.4 | 15.2 | 20.8 | 23.3 | 22.9 | 23.0 | 23.9 | 21.9 | 19.6 | 17.3 | 21.5 | — | — | 21.2 | 21.2 |
| 23 | 19.6 | 17.7 | 18.2 | 18.0 | 22.0 | 19.7 | 15.4 | 19.6 | 18.6 | 17.6 | 17.8 | 13.2 | 18.1 | 20.4 | 20.1 | 20.1 | 20.9 | 19.2 | 17.1 | 15.0 | 18.7 | — | — | 18.5 | 18.5 |
| 24 | 29.0 | 28.6 | 24.4 | 25.4 | 29.4 | 27.3 | 22.9 | 27.7 | 28.8 | 28.3 | 25.3 | 19.1 | 28.2 | 28.9 | 29.1 | 29.1 | 29.5 | 27.2 | 25.5 | 22.0 | 25.7 | 27.2 | 28.2 | — | — |
| 25 | 31.9 | 31.5 | 27.4 | 28.5 | 32.3 | 30.1 | 25.5 | 30.5 | 30.6 | 30.1 | 26.9 | 20.3 | 31.1 | 31.8 | 31.6 | 31.7 | 32.4 | 30.0 | 27.5 | 23.8 | 27.7 | 28.9 | 30.0 | — | — |

## Légende et justification des profils

- 01 **Toph** : 50 terrains potentiels. Ba Sing Se renforce la maîtrise de la terre mais réduit l’accès au blanc. Gestion limitée. Taiga économise des points de vie à couleurs constantes. ([liste](../decks/01-toph-coquefoyer/v0.7.md)).
- 02 **Coquefoyer** : Ba Sing Se alimente le sacrifice de terrains mais réduit l’accès au noir. Sensible à l’exil du cimetière. Taiga économise des points de vie à couleurs constantes. ([liste](../decks/01-toph-coquefoyer/v0.7.md)).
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
- 13 **Azula** : Vol de cartes, blink et contrôle; dépend des ressources adverses. ([liste](../decks/07-azula-tasha/v0.1.md)).
- 14 **Tasha** : Planeswalker, démons et sorts adverses; protection nécessaire. ([liste](../decks/07-azula-tasha/v0.1.md)).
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
