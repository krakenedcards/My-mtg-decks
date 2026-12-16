"""Rassemble les résultats des simulations dans visualiseur/simulations.json.

Lit la matrice heuristique (simulation/profils.json, resultats.md, CSV) et les
résumés JSON des parties Forge (simulation/forge/*/logs/*.json). Aucune
dépendance, aucun accès réseau. Ne modifie aucun fichier de simulation.
"""
import csv
import json
import re
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
SIM = RACINE / 'simulation'
FORGE = SIM / 'forge'
SORTIE = RACINE / 'visualiseur' / 'simulations.json'
CAMPAGNES = [('nourriture', 'Nourriture (projet 14)'), ('actualisation', 'Actualisation v2 (listes modifiées)'), ('exploration', 'Exploration v1'), ('pilote', 'Pilote')]


def nombre(texte):
    texte = texte.strip()
    return float(texte) if texte else None


def matrice(chemin):
    with open(chemin, encoding='utf-8') as f:
        lignes = list(csv.reader(f, delimiter=';'))
    return [[nombre(c) for c in ligne[1:]] for ligne in lignes[1:]]


def heuristique(cles):
    profils = json.loads((SIM / 'profils.json').read_text(encoding='utf-8'))
    texte = (SIM / 'resultats.md').read_text(encoding='utf-8')
    classement = {}
    for m in re.finditer(r'^\| (\d\d) \| ([^|]+?) \| (v[\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \|$', texte, re.M):
        classement[m[1]] = dict(version=m[3], score=float(m[4]), part4=float(m[5]), duel=float(m[6]))
    lignes = []
    for i, p in enumerate(profils['profiles']):
        c = classement.get(f'{i + 1:02d}', {})
        lignes.append(dict(cle=cles[i], nom=p['name'], notes=p['scores'], dependances=p['dependence'],
                           contres=p['counters'], bonus=p['multiplayer'], note=p['note'], **c))
    return dict(modele=profils['model'], date=profils['date'], criteres=profils['dims'], poids=profils['weights'],
                axes=profils['axes'], configurations=lignes,
                duel=matrice(SIM / 'duel.csv'), multi=matrice(SIM / 'multijoueur.csv'))


def campagne(dossier, titre):
    base = FORGE / dossier
    rapport = (base / 'resultats.md').read_text(encoding='utf-8') if (base / 'resultats.md').exists() else ''
    versions = {m[1]: dict(commandant=m[2], version=m[3])
                for m in re.finditer(r'^- (\d\d[ab]) · (.+) \((v[\d.]+)\)$', rapport, re.M)}
    parties, sources = [], {}
    for f in sorted((base / 'logs').glob('*.json')):
        lot = json.loads(f.read_text(encoding='utf-8'))
        sources.update(lot.get('sources', {}))
        for n, g in enumerate(lot['games']):
            parties.append(dict(joueurs=lot['players'], statut=g['status'], gagnant=g.get('winner'),
                                tours=g.get('turns'), premier=g.get('first'), lot=f.stem, n=n))
    plan = base / 'plan.json'
    prevues = sum(t[1] for t in json.loads(plan.read_text())['tasks']) if plan.exists() else None
    cibles = json.loads(plan.read_text()).get('cibles') if plan.exists() else None
    return dict(id=dossier, titre=titre, prevues=prevues, cibles=cibles, configurations=versions, sources=sources, parties=parties)


def resume(donnees):
    """Résumé par configuration (clé 01a, 01b…) pour les autres pages."""
    sortie = {}
    for c, h in zip(donnees['configurations'], donnees['heuristique']['configurations']):
        r = dict(nom=c['nom'], version=c['version'],
                 heuristique=dict(score=h.get('score'), part4=h.get('part4'), duel=h.get('duel'), notes=h['notes']))
        for camp in donnees['forge']:
            for fmt, nom in [(2, 'duel'), (4, 'quatre')]:
                jeux = [p for p in camp['parties'] if len(p['joueurs']) == fmt and c['cle'] in p['joueurs']
                        and p['statut'] in ('win', 'draw')]
                if jeux:
                    sha = camp['sources'].get(c['cle'])
                    r.setdefault('forge', {}).setdefault(camp['id'], dict(
                        version=camp['configurations'].get(c['cle'], {}).get('version'),
                        ancienne=bool(sha and sha != c['blob'])))[nom] = dict(
                        parties=len(jeux), victoires=sum(p['gagnant'] == c['cle'] for p in jeux))
        # « actuel » : la première série (la plus récente) qui a joué la liste actuelle.
        for camp in donnees['forge']:
            f = r.get('forge', {}).get(camp['id'])
            if f and not f['ancienne'] and (not camp['cibles'] or c['cle'] in camp['cibles']):
                r['forge']['actuel'] = dict(f, campagne=camp['id'], titre=camp['titre'])
                break
        sortie[c['cle']] = r
    return sortie


def main():
    profils = json.loads((SIM / 'profils.json').read_text(encoding='utf-8'))
    actuelles = {}
    for s in profils['sources']:
        m = re.match(r'decks/(\d\d)-[^/]+/(v[\d.]+)\.md', s['path'])
        actuelles[m[1]] = dict(version=m[2], blob=s['blob'], chemin=s['path'])
    with open(SIM / 'duel.csv', encoding='utf-8') as f:
        noms = next(csv.reader(f, delimiter=';'))[1:]
    # Les configurations suivent l'ordre des projets : a puis b ; projets avec compagnon seuls (10a Whtz, 15a Otharri).
    cles = []
    for projet in sorted(actuelles):
        cles += [projet + 'a'] if projet in ('10', '15') else [projet + 'a', projet + 'b']
    assert len(cles) == len(noms) == len(profils['profiles']), 'ordre des configurations inattendu'
    donnees = dict(
        configurations=[dict(cle=k, nom=noms[i], projet=k[:2], **{'version': actuelles[k[:2]]['version'],
                        'blob': actuelles[k[:2]]['blob'], 'liste': actuelles[k[:2]]['chemin']}) for i, k in enumerate(cles)],
        heuristique=heuristique(cles),
        forge=[campagne(d, t) for d, t in CAMPAGNES if any((FORGE / d / 'logs').glob('*.json'))],
    )
    donnees['resume'] = resume(donnees)
    texte = json.dumps(donnees, ensure_ascii=False, separators=(',', ':'))
    if not SORTIE.exists() or SORTIE.read_text(encoding='utf-8') != texte:
        SORTIE.write_text(texte, encoding='utf-8')
    total = sum(len(c['parties']) for c in donnees['forge'])
    print(f'{len(cles)} configurations, {total} parties Forge -> {SORTIE.relative_to(RACINE)}')


if __name__ == '__main__':
    main()
