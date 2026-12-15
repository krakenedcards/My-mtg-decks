"""Écrit visualiseur/textes-fr.json : nom, ligne de type et texte français de chaque carte des decks.

Sources, dans l'ordre : textes-fr-manuels.json (traductions faites à la main pour les cartes absentes
des traductions officielles), puis res/languages/cardnames-fr-FR.txt du projet Forge.
Utilisé par la page Goldfish pour afficher les textes en français (les règles restent lues sur l'Oracle anglais).

Usage, depuis la racine du dépôt, après generer.py :
    python3 visualiseur/textes_fr.py [chemin/vers/forge-gui/res]
"""
import json
import re
import sys
from pathlib import Path

ICI = Path(__file__).resolve().parent
sys.path.insert(0, str(ICI))
from jetons import forge_res, index_fr  # noqa: E402


def main():
    donnees = json.loads((ICI / 'donnees.json').read_text())
    noms = set()
    for p in donnees['projets']:
        for v in p['versions']:
            noms |= {c['nom'] for s in v['sections'] for c in s['cartes']}
            noms |= {c['nom'] for c in v['configurations']} | {a for c in v['configurations'] for a in c['ajouts']}
        if p.get('compagnon'):
            noms.add(p['compagnon'])
    faces = sorted({f for n in noms for f in n.split(' // ')})
    manuels = {k: v for k, v in json.loads((ICI / 'textes-fr-manuels.json').read_text()).items() if not k.startswith('_')}
    fr = index_fr(forge_res(sys.argv))
    sortie, absentes = {}, []
    for f in faces:
        d = manuels.get(f) or fr.get(f)
        if d:
            # Quelques traductions de Forge collent les capacités de loyauté (« ….-3 : … ») : on remet le saut de ligne.
            texte = re.sub(r'(?<=[.»)])\s*([+\-−]\d+ ?: )', r'\n\1', d['texte'].strip())
            sortie[f] = {'nom': d['nom'], 'type': d['type'], 'texte': texte, **({'manuel': True} if f in manuels else {})}
        else:
            absentes.append(f)
    (ICI / 'textes-fr.json').write_text(json.dumps(sortie, ensure_ascii=False, indent=0, sort_keys=True) + '\n')
    print(f'{len(sortie)} faces traduites ({sum(1 for f in sortie if f in manuels)} à la main), {len(absentes)} sans texte français')
    for f in absentes:
        print('  sans texte français :', f)


if __name__ == '__main__':
    main()
