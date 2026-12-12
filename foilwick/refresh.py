"""Actualise les références GitHub sans accéder au compte Foilwick."""
import json
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / 'moxfield'))
from sync import sources, require

path = here / 'registry.json'
old = json.loads(path.read_text()) if path.exists() else []
index = {r['key']: r for r in old}
rows = []
ids = set()
for source, cards in sources():
    key = source['key']
    row = index.get(key, dict(foilwickId=None, url=None, syncedVersion=None,
                              syncedHash=None, syncedAt=None, status='unknown',
                              differences=[], error=None))
    require(not path.exists() or row.get('commander') == source['commander'], key)
    if row['foilwickId'] is not None:
        require(row['foilwickId'] and row['foilwickId'] not in ids, key)
        ids.add(row['foilwickId'])
    if row['status'] in ('verified', 'verified_with_limitation') and row['syncedHash'] != source['githubHash']:
        row['status'] = 'pending'
    rows.append({**row, **source})
require(len(rows) == 25 and (not path.exists() or len(old) == len(index) == 25), 'Registre incomplet')
tmp = path.with_suffix('.tmp')
tmp.write_text(json.dumps(rows, indent=2, ensure_ascii=False) + '\n')
tmp.replace(path)
