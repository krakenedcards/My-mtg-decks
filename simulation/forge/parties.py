"""Simulations Commander Forge, série indépendante de la grille v1."""
import argparse
import csv
import gzip
import hashlib
import itertools
import json
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / 'moxfield'))
from sync import sources, require

JAR = 'forge-gui-desktop-2.0.16-jar-with-dependencies.jar'
JHASH = '16b954c64eeb8444e99b109d91ec9c57ca394a0a07041b01b83b268e92d81a75'
CHASH = '2716a3c91d0fa8ebf6c674d763c5b03bf9f369ff0af0ecd88dbfffd1b30190d2'
decks = {r['key']: (r, cards) for r, cards in sources()}
# Périmètre figé des séries antérieures au projet 14 (exploration v1, actualisation v2).
PERIMETRE_13 = {k: v for k, v in decks.items() if int(k[:2]) <= 13}


def face(name):
    return name.split(' // ')[0]


def export(key):
    r, cards = decks[key]
    text = f"[metadata]\nName={key}\n[Commander]\n1 {face(r['commander'])}\n[Main]\n"
    text += ''.join(f'{v} {face(k)}\n' for k,v in cards.items())
    if r['companion']:
        text += '[Sideboard]\n1 ' + r['companion'] + '\n'
    return text


def audit(engine):
    archive = engine / 'res/cardsfolder/cardsfolder.zip'
    for f, target in [(engine / JAR, JHASH), (archive, CHASH)]:
        require(hashlib.sha256(f.read_bytes()).hexdigest() == target, str(f))
    names = set()
    with zipfile.ZipFile(archive) as z:
        for path in z.namelist():
            match = re.search('^Name:(.*)', z.read(path).decode(errors='replace'), re.M)
            if match:
                names.add(match[1].strip())
    for k in decks:
        missing = set(re.findall(r'^\d+ (.*)', export(k), re.M)) - names
        require(not missing, f'{k} {missing}')
    print(f'{len(decks)} listes, toutes les premières faces présentes dans les scripts')


def tables(size, keys=None):
    for group in itertools.combinations(keys or decks, size):
        if len({k[:2] for k in group}) == size:
            yield group


def parse(text, keys, count, seed):
    header = ' vs '.join(f'Ai({i})-{key}' for i,key in enumerate(keys, 1))
    require(re.search('^'+re.escape(header)+r' - .* of Commander'+
                      ('' if seed is None else f' seed {seed}')+'$', text, re.M), 'Entête inattendu')
    results = []
    start = 0
    for m in re.finditer(r'^Game Result: Game (\d+) ended (.*)$', text, re.M):
        section = text[start:m.start()]
        start = m.end()
        require(int(m[1]) == len(results)+1, 'Séquence de parties invalide')
        turns = re.findall(r'^Game Outcome: Turn (\d+)', section, re.M)
        first = re.search(r'^Turn: Turn 1 \(Ai\(\d+\)-(\w+)\)', section, re.M)
        win = re.search(r'Ai\(\d+\)-(\w+) has won!', m[2])
        status, winner = 'excluded', None
        if 'Stopping slow match' in section:
            status = 'timeout'
        elif not re.search(r'Exception|StackOverflowError|OutOfMemoryError|Unsupported card|Unknown card|not found in database', section, re.I) and turns and first and first[1] in keys:
            if win and win[1] in keys and re.search(r'Game Outcome: Ai\(\d+\)-'+win[1]+' has won', section):
                status, winner = 'win', win[1]
            elif 'in a Draw!' in m[2]:
                status = 'draw'
        results.append(dict(status=status, winner=winner, turns=int(turns[-1]) if turns else None,
                            first=first[1] if first else None))
    require(len(results) <= count, 'Trop de résultats')
    results.extend(dict(status='interrupted',winner=None) for _ in range(count-len(results)))
    return results


def record(dest, keys, count, seed, raw, limit=150):
    require(len(keys) in (2,4) and len({k[:2] for k in keys}) == len(keys), 'Table invalide')
    games = parse(raw.decode(errors='replace'), keys, count, seed)
    name = '-'.join(keys)+'-'+str(seed)
    folder = dest / 'logs'
    folder.mkdir(parents=True, exist_ok=True)
    file = folder / (name+'.log.gz')
    require(not file.exists(), 'Lot existant')
    file.write_bytes(gzip.compress(raw, mtime=0))
    data = dict(players=keys, timeoutSeconds=limit, seed=seed, count=count, games=games,
                sha256=hashlib.sha256(raw).hexdigest(),
                sources={k:decks[k][0]['sourceBlob'] for k in keys})
    file.with_suffix('').with_suffix('.json').write_text(json.dumps(data, indent=2)+'\n')
    print(name, games)


def matrix(dest, keys=None):
    keys = keys or decks
    games = []
    seen = set()
    for path in sorted((dest/'logs').glob('*.json')):
        data = json.loads(path.read_text())
        keys = data['players']
        token = (tuple(keys),data['seed'])
        require(token not in seen and len(keys) in (2,4) and len({k[:2] for k in keys})==len(keys), path)
        seen.add(token)
        require(data['sources']=={k:decks[k][0]['sourceBlob'] for k in keys}, 'Version différente, isoler la série')
        raw = gzip.decompress(path.with_suffix('.log.gz').read_bytes())
        require(hashlib.sha256(raw).hexdigest()==data['sha256'], path)
        result = parse(raw.decode(errors='replace'),keys,data['count'],data['seed'])
        require(result==data['games'],path)
        games.extend((keys,g) for g in result)
    active = sorted({k for keys,_ in games for k in keys})
    lines = ['# Parties observées dans Forge', '',
             'Résultats des pilotes IA sur les versions indiquées. Les petits échantillons ne permettent pas de classer les decks.',
             '', '## Configurations', '']
    for k in active:
        r = decks[k][0]
        lines.append(f"- {k} · {r['commander']} ({r['version']})")
    for size, name in [(2,'Duel'),(4,'Tables de quatre')]:
        lines += ['', '## '+name,'',
                  'Victoires de la ligne sur les parties terminées en présence de la colonne. Un point indique une absence de données.', '',
                  '| Deck | ' + ' | '.join(active) + ' |',
                  '|---|' + '---:|' * len(active)]
        group = [(p,g) for p,g in games if len(p)==size]
        valid = [(p,g) for p,g in group if g['status'] in ('win','draw')]
        # Une partie contribue une seule fois à chaque paire orientée.
        counts = {}
        for players, game in valid:
            for i,j in itertools.permutations(players,2):
                count = counts.setdefault((i,j),[0,0])
                count[0] += game['winner'] == i
                count[1] += 1

        def cell(i,j,sep):
            if i[:2] == j[:2]:
                return '—'
            if (i,j) not in counts:
                return ''
            return sep.join(map(str,counts[i,j]))

        file = 'duel.csv' if size==2 else 'multijoueur.csv'
        with (dest/file).open('w',newline='') as f:
            writer = csv.writer(f, delimiter=';',lineterminator='\n')
            writer.writerow(['Configuration',*keys])
            for i in keys:
                writer.writerow([i+' '+decks[i][0]['commander'],*[cell(i,j,' sur ') for j in keys]])
        print(name,len(valid),'valides sur',len(group))
        for i in active:
            lines.append('| '+i+' | '+' | '.join(cell(i,j,'/') or '·' for j in active)+' |')
        lines += ['', f'{len(valid)} parties retenues sur {len(group)} tentatives, dont {sum(g["status"]=="draw" for p,g in valid)} nulles.']
    lines += ['', '## Journal synthétique', '',
              '| Sièges | Premier joueur | Tours de joueur | Vainqueur ou état |',
              '|---|---|---:|---|']
    for ids,g in games:
        lines.append('| '+' · '.join(ids)+' | '+(g.get('first') or '—')+' | '+str(g.get('turns') or '—')+' | '+(g['winner'] or g['status'])+' |')
    (dest/'resultats.md').write_text('\n'.join(lines)+'\n')


def run(engine, dest, keys, count, seed, limit):
    require(len(keys) in (2,4) and len({k[:2] for k in keys})==len(keys) and count>0, 'Table invalide')
    require('10a' not in keys,'Compagnon à valider avant inclusion')
    require(not (dest/'logs'/('-'.join(keys)+'-'+str(seed)+'.json')).exists(), 'Lot existant')
    audit(engine)
    with tempfile.TemporaryDirectory() as tmp:
        for k in keys:
            Path(tmp,k+'.dck').write_text(export(k))
        cmd = ['java','-Duser.home='+tmp,'-Xmx2400m','-jar',JAR,'sim','-f','Commander',
               '-D',tmp,'-d',*[k+'.dck' for k in keys],'-n',str(count),'-s',str(seed),'-c',str(limit)]
        proc = subprocess.run(cmd,cwd=engine,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,
                              timeout=120+count*(limit+30),check=True)
        record(dest,keys,count,seed,proc.stdout,limit)
    matrix(dest)


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('action',choices=['audit','plan','run','matrix'])
    p.add_argument('keys',nargs='*')
    p.add_argument('--forge',type=Path,default=Path('/tmp/forge'))
    p.add_argument('--out',type=Path,default=HERE/'pilote')
    p.add_argument('--seed',type=int,default=412)
    p.add_argument('--count',type=int,default=2)
    p.add_argument('--limit',type=int,default=150)
    a = p.parse_args()
    require(a.limit > 0,'Délai positif requis')
    if a.action=='audit':
        audit(a.forge)
    elif a.action=='plan':
        for size in (2,4):
            print(size,sum(1 for _ in tables(size)))
    elif a.action=='run':
        run(a.forge,a.out,a.keys,a.count,a.seed,a.limit)
    else:
        require((a.out/'logs').is_dir(),'Série absente')
        matrix(a.out)
