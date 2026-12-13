"""Actualisation v2 : parties Forge des configurations modifiées depuis l'exploration v1.

Série distincte (simulation/forge/actualisation). Mesure les listes actuelles de
Toph/Coquefoyer (v0.9), Black Panther/Everforger (v0.3) et Azula/Tasha (v0.2)
contre toutes les autres configurations, en duel et à quatre. Même moteur,
même lanceur et même copie corrigée pour Whtz que l'exploration v1.
"""
import argparse
import concurrent.futures
import fcntl
import hashlib
import json
import random
from pathlib import Path

import campagne
from parties import HERE, audit, require, JAR, JHASH
import parties
# Séries figées : périmètre des 13 premiers projets, sans les projets ajoutés ensuite.
decks = parties.PERIMETRE_13


def tables(size):
    return parties.tables(size, decks)


def matrix(dest):
    return parties.matrix(dest, decks)
from whtz import ARCHIVE

DEST = HERE / 'actualisation'
CIBLES = ['01a', '01b', '03a', '03b', '07a', '07b']
DUELS_PAR_ORDRE = 2
TABLES_PAR_CIBLE = 6


def schedule():
    rng = random.Random(20261213)
    paires = [p for p in tables(2) if set(p) & set(CIBLES)]
    rng.shuffle(paires)
    duels = paires + [p[::-1] for p in paires]
    autres = list(decks)
    pods, vus = [], set()
    for tour in range(TABLES_PAR_CIBLE):
        for cible in CIBLES:
            while True:
                t = [cible] + rng.sample([k for k in autres if k[:2] != cible[:2]], 3)
                if len({k[:2] for k in t}) == 4 and tuple(sorted(t)) not in vus:
                    break
            vus.add(tuple(sorted(t)))
            rng.shuffle(t)
            pods.append(t)
    taches = [(300000 + i, DUELS_PAR_ORDRE, 240, list(p)) for i, p in enumerate(duels)]
    taches += [(400000 + i, 1, 420, t) for i, t in enumerate(pods)]
    # Alterner duels et tables pour que chaque point de reprise couvre les deux formats.
    return sorted(taches, key=lambda x: ((x[0] % 100000) / (len(duels) if x[0] < 400000 else len(pods)), x[0]))


def manifest():
    taches = schedule()
    meta = dict(sources={k: r['sourceBlob'] for k, (r, c) in decks.items()}, cibles=CIBLES,
                engine=JHASH, whtz=campagne.PATCHED, fields=['seed', 'count', 'limit', 'players'], tasks=taches)
    path = DEST / 'plan.json'
    content = json.dumps(meta, ensure_ascii=False, separators=(',', ':')).replace('],[', '],\n[') + '\n'
    if path.exists():
        require(path.read_text() == content, 'Plan ou listes modifiés. Créer une nouvelle série.')
    else:
        path.write_text(content)
    return taches


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--run', action='store_true')
    parser.add_argument('--jobs', type=int, choices=[1, 2, 3], default=2)
    parser.add_argument('--max-lots', type=int, default=10000)
    parser.add_argument('--forge', type=Path, default=Path('/tmp/forge'))
    parser.add_argument('--whtz', type=Path, default=Path('/tmp/forge-whtz'))
    args = parser.parse_args()
    (DEST / 'logs').mkdir(parents=True, exist_ok=True)
    campagne.DEST = DEST  # execute() écrit dans la série courante
    with (DEST / '.lock').open('w') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        taches = manifest()
        faits = set()
        for f in (DEST / 'logs').glob('*.json'):
            d = json.loads(f.read_text())
            require((d['seed'], d['count'], d['timeoutSeconds'], d['players']) in taches, f)
            faits.add(d['seed'])
        reste = [t for t in taches if t[0] not in faits]
        print('Lots restants', len(reste), 'parties restantes', sum(t[1] for t in reste), flush=True)
        if faits:
            matrix(DEST)
        if not args.run or not reste:
            return
        audit(args.forge)
        for file, sha in [(JAR, JHASH), (ARCHIVE, campagne.PATCHED)]:
            require(hashlib.sha256((args.whtz / file).read_bytes()).hexdigest() == sha, file)
        with concurrent.futures.ThreadPoolExecutor(args.jobs) as pool:
            jobs = [pool.submit(campagne.execute, t, args.forge, args.whtz) for t in reste[:args.max_lots]]
            try:
                for i, fut in enumerate(concurrent.futures.as_completed(jobs), 1):
                    fut.result()
                    if i % 20 == 0:
                        matrix(DEST)
            finally:
                for fut in jobs:
                    fut.cancel()
                matrix(DEST)


if __name__ == '__main__':
    main()
