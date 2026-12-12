"""Génère les imports locaux des configurations absentes, sans accès réseau."""
import hashlib
import json
import sys
from pathlib import Path

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / 'moxfield'))
from sync import sources, require, render

names = "Toph Hearthhull Saheeli Rashmi T'Challa Everforger Kambal Teysa Killian Eriette Smaug Prosper Azula Tasha Quintorius Kayla Abigale Breena Whtz Zimone Tolabow Worzel Nils Olinda Lord_Skitter".split()
rows = json.loads((here / 'registry.json').read_text())
dest = Path(sys.argv[1])
dest.mkdir(parents=True, exist_ok=True)
require(not any(dest.iterdir()), 'Choisir un dossier vide pour éviter les anciens imports')
for row, (source, cards), label in zip(rows, sources(), names, strict=True):
    require(all(row[k] == v for k,v in source.items()), 'Registre à actualiser')
    name = f"{row['key'].upper()} - {label.replace('_',' ')} - {row['version']}"
    content = f"Commander\n1 {row['commander']}\n\nDeck\n" + render(cards)
    if row['companion']:
        content += f"\nCompanion\n1 {row['companion']}\n"
    if row['status'] == 'missing' and not row['foilwickId']:
        (dest / (name + '.txt')).write_text(content)
    canonical = '\n'.join(sorted(line.split(' // ')[0] for line in content.splitlines() if line[:1].isdigit()))
    print(name, hashlib.sha256(canonical.encode()).hexdigest()[:24])
