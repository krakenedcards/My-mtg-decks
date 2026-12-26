"""Contrôle local des échanges avec Moxfield. Aucun accès réseau."""
import argparse
import hashlib
import json
import re
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
REG = HERE / 'registry.json'
BASICS = {'Plains', 'Island', 'Swamp', 'Mountain', 'Forest', 'Wastes'}
PROJECTS = 16
CONFIGS = 30  # deux configurations par projet, sauf ceux avec compagnon
COMPANIONS = {10: 'Yorion, Sky Nomad', 15: 'Zirda, the Dawnwaker'}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def parse(text):
    cards = Counter()
    for line in text.strip().splitlines():
        if not line.strip():
            continue
        match = re.fullmatch(r'([1-9]\d*)x?\s+(.+)', line.strip())
        require(match, f'Ligne inconnue {line}')
        cards[match[2]] += int(match[1])
    require(cards, 'Liste vide')
    return cards


def expand(cards, reference):
    result = Counter()
    for name, count in cards.items():
        matches = [c for c in reference if c == name or c.startswith(name + " // ")]
        result[matches[0] if len(matches) == 1 else name] += count
    return result


def render(cards):
    return ''.join(f'{cards[k]} {k}\n' for k in sorted(cards))


def digest(cards, commander, companion):
    data = json.dumps([commander, companion, render(cards)], ensure_ascii=False)
    return hashlib.sha256(data.encode()).hexdigest()


def sources():
    cfg = json.loads((ROOT / 'simulation/profils.json').read_text())
    active = re.findall(r'^- \[[^\]]+ : (v[\d.]+)\]\((decks/[^)]+)\)',
                        (ROOT / 'README.md').read_text(), re.M)
    require(len(active) == len(cfg['sources']) == PROJECTS, 'Sources incomplètes')
    for i, ((version, path), source) in enumerate(zip(active, cfg['sources']), 1):
        raw = (ROOT / path).read_bytes()
        sha = hashlib.sha1(f'blob {len(raw)}\0'.encode() + raw).hexdigest()
        require(source == dict(path=path, blob=sha) and Path(path).stem == version
                and path.startswith(f'decks/{i:02}-'), path)
        text = raw.decode()
        blocks = re.findall(r'```text\n(.*?)```', text, re.S)
        groups = [parse(b) for b in blocks]
        core = Counter()
        while groups and groups[0].total() < 98:
            core.update(groups.pop(0))
        companion = None
        if i in COMPANIONS:
            companion = COMPANIONS[i]
            require(groups.pop() == Counter([companion]), path)
        variants = []
        if i == 1:
            require(not groups, path)
            for name, land in [('Toph, the First Metalbender', 'Plains'),
                               ('Hearthhull, the Worldseed', 'Swamp')]:
                require(f'1 {land} et 1 {name}' in text, path)
                variants.append((name, core + Counter([land])))
        else:
            for full in groups:
                name = next(iter(full))
                full = expand(full, core)
                require(full == core + Counter([name]), f'{path} {full-core} {core-full}')
                variants.append((name, core))
            if len(groups) == 1 and i not in COMPANIONS:
                alt = re.search(r'Alternative : (.*?) \(remplacer uniquement le commandant\)', text)
                require(alt, path)
                variants.append((alt[1], core))
        require(len(variants) == (1 if i in COMPANIONS else 2), path)
        for letter, (name, cards) in zip('ab', variants):
            require(cards.total() == (199 if i == 10 else 99), path)
            full = cards + Counter([name])
            duplicates = [c for c in full if full[c] > 1 and c not in BASICS]
            require(not duplicates and companion not in full, f'{path} {duplicates}')
            yield dict(key=f'{i:02}{letter}', project=path.split('/')[1],
                       commander=name, companion=companion, path=path, version=version,
                       sourceBlob=sha, githubHash=digest(cards, name, companion),
                       proposal='proposition' in text.splitlines()[0].lower()), cards


def save(rows):
    tmp = REG.with_suffix('.tmp')
    tmp.write_text(json.dumps(rows, indent=2, ensure_ascii=False) + '\n')
    tmp.replace(REG)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('action', choices=['refresh', 'check', 'generate', 'diff', 'sync', 'verify'])
    parser.add_argument('key', nargs='?', default='all')
    parser.add_argument('--dir', type=Path, default=HERE / 'local')
    parser.add_argument('--record', action='store_true')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    require(not args.record or (args.action == 'verify' and args.key != 'all'
                                and not args.dry_run), 'Enregistrement individuel uniquement')
    old = json.loads(REG.read_text()) if REG.exists() else []
    index = {r['key']: r for r in old}
    require(len(index) == len(old) and len(old) <= CONFIGS, 'Registre incomplet')
    rows, seen, selected = [], set(), []
    for source, cards in sources():
        key = source['key']
        row = index.get(key, dict(moxfieldId=None, url=None, syncedVersion=None,
                                  syncedHash=None, syncedAt=None, status='unknown',
                                  differences=[], error=None))
        require(key not in index or row['commander'] == source['commander'], key)
        if row.get('githubHash') != source['githubHash'] and row['status'] == 'verified':
            row['status'] = 'pending'
        row.update(source)
        mid = row['moxfieldId']
        if mid is not None:
            require(re.fullmatch(r'[\w-]+', mid, re.ASCII) and mid not in seen
                    and row['url'] == f'https://moxfield.com/decks/{mid}', key)
            seen.add(mid)
        else:
            require(row['url'] is None and not row['syncedHash'], key)
        rows.append(row)
        if args.key in ('all', key):
            selected.append((row, cards))
    require(selected and len(rows) == len({r['commander'] for r in rows}) == CONFIGS, 'Configuration inconnue')
    if args.action == 'refresh':
        if not args.dry_run:
            save(rows)
        return
    require(REG.exists() and rows == json.loads(REG.read_text()), 'Exécuter refresh')
    failed = False
    for row, cards in selected:
        key = row['key']
        print(key, row['commander'], row['version'], cards.total()+1)
        if args.action == 'check':
            continue
        if args.action == 'generate':
            if not args.dry_run:
                folder = args.dir / 'imports'
                folder.mkdir(parents=True, exist_ok=True)
                (folder / (key+'.txt')).write_text('1 '+row['commander']+'\n'+render(cards))
                if row['companion']:
                    (folder / (key+'-companion.txt')).write_text('1 '+row['companion']+'\n')
            continue
        file = args.dir / 'exports' / (key+'.json')
        if not file.exists():
            print('Inventaire requis', file)
            failed = True
            continue
        remote = json.loads(file.read_text())
        require(remote['id'] and remote['id'] == row['moxfieldId'], 'Association requise '+key)
        actual = expand(parse(remote['mainboard']), cards)
        observed = digest(actual, remote['commander'], remote['companion'])
        changes = [f"{k} {remote[k]} → {row[k]}" for k in ('commander','companion')
                   if remote[k] != row[k]]
        changes += ['- '+s for s in render(actual-cards).splitlines()]
        changes += ['+ '+s for s in render(cards-actual).splitlines()]
        status = 'verified' if not changes else (
            'pending' if observed == row['syncedHash'] else 'conflict')
        print(status, *changes, sep='\n')
        failed |= bool(changes)
        if args.record:
            row.update(status=status, differences=changes, error=None)
            if not changes:
                row.update(syncedVersion=row['version'], syncedHash=observed,
                           syncedAt=datetime.now(timezone.utc).isoformat())
            save(rows)
    raise SystemExit(int(failed))


if __name__ == '__main__':
    main()
