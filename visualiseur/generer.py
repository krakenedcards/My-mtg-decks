"""Génère visualiseur/donnees.json et les miniatures de proxies à partir de decks/.

Usage, depuis la racine du dépôt :  python3 visualiseur/generer.py
Aucun accès réseau. Les listes ne sont jamais modifiées.
Pillow est facultatif : sans lui, la page utilise directement les aperçus PNG.
"""
import hashlib
import json
import re
from pathlib import Path

ICI = Path(__file__).resolve().parent
RACINE = ICI.parent
MINI = ICI / 'miniatures'

# Rubriques qui ne décrivent pas la liste jouée.
EXCLURE = re.compile(r'import|changement|entrées|sorties|coupes|historique|notes?\b|'
                     r'orientation|règles|passage à|compagnon|vérification|tests?\b', re.I)
LIGNE = re.compile(r'^([1-9]\d*)x?\s+(.+?)\s*$')


def version_cle(path):
    return tuple(int(x) for x in path.stem[1:].split('.'))


def lire_sections(texte):
    sections, h2, h3, dans_bloc, bloc = [], '', None, False, []
    for ligne in texte.splitlines():
        if dans_bloc:
            if ligne.startswith('```'):
                dans_bloc = False
                cartes = [dict(n=int(m[1]), nom=m[2]) for m in map(LIGNE.match, bloc) if m]
                total = sum(c['n'] for c in cartes)
                titre = h3 or h2
                if cartes and total < 98 and not EXCLURE.search(h2) and not EXCLURE.search(titre):
                    sections.append(dict(titre=re.sub(r'\s*\(.*?\)\s*$', '', titre), cartes=cartes))
            else:
                bloc.append(ligne)
        elif ligne.startswith('```text'):
            dans_bloc, bloc = True, []
        elif ligne.startswith('## '):
            h2, h3 = ligne[3:].strip(), None
        elif ligne.startswith('### '):
            h3 = ligne[4:].strip()
    return sections


def lire_presentation(texte):
    """Texte explicatif du fichier (rubriques ## hors listes de cartes et imports), en Markdown."""
    listes = {s['titre'] for s in lire_sections(texte)}
    blocs, garder = [], False
    for ligne in texte.splitlines()[1:]:
        if ligne.startswith('## '):
            titre = ligne[3:].strip()
            nu = re.sub(r'\s*\(.*?\)\s*$', '', titre)
            garder = nu not in listes and not re.search(r'import|zone séparée', titre, re.I)
        elif not blocs and not ligne.startswith('#') and ligne.strip():
            blocs.append(ligne)  # paragraphe d'introduction
            continue
        if garder:
            blocs.append(ligne)
    return '\n'.join(blocs).strip()


def nom_commandant(texte, motif):
    m = re.search(motif + r' : (.+?)(?: \(| avec | seule|, hors|\.\s|\.$|;)', texte, re.M)
    return m[1].strip() if m else None


def commandants(texte, defaut):
    """Liste de configurations : commandant, cartes ajoutées au noyau."""
    paires = re.findall(r'1 (Plains|Swamp|Island|Mountain|Forest) et 1 ([^;.]+?)(?: en |\s*;|\.)', texte)
    if paires:
        return [dict(nom=nom.strip(), ajouts=[terrain]) for terrain, nom in paires]
    principal = nom_commandant(texte, 'Commandant principal') or nom_commandant(texte, 'Commandant')
    alt = nom_commandant(texte, 'Alternative')
    noms = [n for n in (principal, alt) if n] or defaut
    return [dict(nom=n, ajouts=[]) for n in noms]


def miniatures(proxies):
    try:
        from PIL import Image
    except ImportError:
        return {}
    MINI.mkdir(exist_ok=True)
    # Empreinte de l'aperçu ayant servi à chaque miniature : un PNG réexporté sous le même nom
    # (nouveau cadrage, retouche) doit recréer sa miniature, et l'URL change pour vider le cache.
    registre = MINI / 'sources.json'
    connues = json.loads(registre.read_text()) if registre.exists() else {}
    chemins, vues = {}, {}
    for projet, info in proxies.items():
        dossier = RACINE / info['dossier']
        for fichiers in info['cartes'].values():
            for base in ([fichiers] if isinstance(fichiers, str) else fichiers):
                if not (dossier / f'{base}.png').exists():
                    print('Aperçu manquant :', (dossier / f'{base}.png').relative_to(RACINE))
        # Toutes les versions du dossier, pas seulement celles en jeu : la page Versions les compare.
        for source in sorted(dossier.glob('*.png')) if dossier.is_dir() else []:
            base = source.stem
            cible = MINI / f'{base}.webp'
            empreinte = hashlib.sha1(source.read_bytes()).hexdigest()[:12]
            if vues.get(base, empreinte) != empreinte:
                print('Deux aperçus différents portent le même nom :', base)
            vues[base] = empreinte
            if not cible.exists() or connues.get(base) != empreinte:
                im = Image.open(source).convert('RGB')
                im.thumbnail((488, 680))
                im.save(cible, 'WEBP', quality=82)
                connues[base] = empreinte
            chemins[(projet, base)] = f'miniatures/{base}.webp?v={empreinte[:8]}'
    registre.write_text(json.dumps(dict(sorted(connues.items())), indent=1) + '\n')
    return chemins


def libelle_jeton(nom):
    """« Jeton/c_a_treasure_sac » → « Jeton Trésor » (noms lisibles pour les pages Duels et Versions)."""
    if not nom.startswith('Jeton/'):
        return nom
    fichier = ICI / 'jetons.json'
    if not hasattr(libelle_jeton, 'defs'):
        libelle_jeton.defs = json.loads(fichier.read_text())['jetons'] if fichier.exists() else {}
    d = libelle_jeton.defs.get(nom[6:])
    return f"Jeton {d['nom_fr']}{' ' + d['pt'] if d.get('pt') else ''}" if d else nom


def catalogue_duels(proxies, mini, noms_projets):
    """Liste des proxies pour la page Duels : un élément par image (recto + verso éventuel).

    `id` reste le même quand un proxy est régénéré ; `empreinte` (SHA-1 des PNG) change
    à chaque nouvelle version ou retouche, ce qui remet ses duels à zéro dans la page.
    """
    groupes = {}
    for projet, info in proxies.items():
        for nom, fichiers in info['cartes'].items():
            bases = tuple([fichiers] if isinstance(fichiers, str) else fichiers)
            groupes.setdefault((projet, bases), []).append(libelle_jeton(nom))
    liste = []
    for (projet, bases), noms in groupes.items():
        info = proxies[projet]
        sources = [RACINE / info['dossier'] / f'{b}.png' for b in bases]
        if not all(s.exists() for s in sources):
            continue
        # Même calcul que la page (direct.js) : empreinte de chaque face, jointes par « + ».
        empreinte = '+'.join(hashlib.sha1(s.read_bytes()).hexdigest()[:16] for s in sources)
        liste.append(dict(
            id=f"{projet}|{' / '.join(noms)}", projet=projet,
            deck=noms_projets.get(projet[:2], projet), cartes=noms,
            fichiers=list(bases), empreinte=empreinte,
            images=[mini.get((projet, b), f"../{info['dossier']}/{b}.png") for b in bases],
            grandes=[f"../{info['dossier']}/{b}.png" for b in bases]))
    liste.sort(key=lambda x: (x['projet'], x['id']))
    return liste



VERSION = re.compile(r'(.+)-v(\d+)$')


def catalogue_versions(proxies, mini, noms_projets):
    """Toutes les versions d'aperçu de chaque carte, pour la page Versions.

    Une carte = un nom de fichier sans son suffixe -vNN (amulette-v01, -v02, -v03…).
    Les fichiers qu'aucune carte n'utilise plus restent listés, avec leur nom de fichier.
    `empreinte` (SHA-1 du PNG) change si l'image est retouchée : la note donnée avant est signalée.
    """
    sortie = []
    for projet, info in proxies.items():
        dossier = RACINE / info['dossier']
        if not dossier.is_dir():
            continue
        actuels, noms = set(), {}
        for nom, fichiers in info['cartes'].items():
            for base in ([fichiers] if isinstance(fichiers, str) else fichiers):
                actuels.add(base)
                m = VERSION.match(base)
                noms.setdefault(m[1] if m else base, []).append(libelle_jeton(nom))
        groupes = {}
        for source in dossier.glob('*.png'):
            m = VERSION.match(source.stem)
            souche, num = (m[1], int(m[2])) if m else (source.stem, 0)
            groupes.setdefault(souche, []).append(dict(
                fichier=source.stem, v=num, actuelle=source.stem in actuels,
                empreinte=hashlib.sha1(source.read_bytes()).hexdigest()[:16],
                image=mini.get((projet, source.stem), f"../{info['dossier']}/{source.name}"),
                grande=f"../{info['dossier']}/{source.name}",
                svg=f"../{svg.relative_to(RACINE).as_posix()}" if (svg := dossier.parent / 'cartes' / f'{source.stem}.svg').exists() else None))
        cartes = []
        for souche, versions in groupes.items():
            versions.sort(key=lambda x: x['v'])
            cartes.append(dict(cle=f'{projet}|{souche}', souche=souche,
                               cartes=noms.get(souche, []), versions=versions))
        cartes.sort(key=lambda c: ((c['cartes'] or [c['souche']])[0].lower()))
        sortie.append(dict(projet=projet, deck=noms_projets.get(projet[:2], projet), cartes=cartes))
    return sortie

def lire_simulation(registre):
    """Résumé de la matrice heuristique (simulation/resultats.md et duel.csv), par commandant."""
    resultats, duel = RACINE / 'simulation/resultats.md', RACINE / 'simulation/duel.csv'
    if not resultats.exists() or not duel.exists():
        return None
    texte = resultats.read_text()
    titre = texte.splitlines()[0].lstrip('# ').strip()
    lignes = [l for l in duel.read_text().splitlines() if l.strip()]
    noms = lignes[0].split(';')[1:]
    if len(noms) != len(registre):
        print('Simulation ignorée : configurations différentes du registre')
        return None
    cmd = [r['commander'] for r in registre]
    configs = {c: dict(nom=n, cle=r['key']) for c, n, r in zip(cmd, noms, registre)}
    for l in lignes[1:]:
        cases = l.split(';')
        i = noms.index(cases[0])
        valeurs = [(cmd[j], float(v)) for j, v in enumerate(cases[1:]) if v and j != i and cmd[j].split(',')[0] != cmd[i].split(',')[0]]
        projet = registre[i]['project']
        valeurs = [(c, v) for c, v in valeurs if registre[cmd.index(c)]['project'] != projet]
        valeurs.sort(key=lambda x: -x[1])
        configs[cmd[i]]['meilleurs'] = [[c, v] for c, v in valeurs[:3]]
        configs[cmd[i]]['pires'] = [[c, v] for c, v in valeurs[-3:][::-1]]
    rang = 0
    for l in texte.split('## Classement à quatre', 1)[1].split('\n## ', 1)[0].splitlines():
        m = re.match(r'\|\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*(v[\d.]+)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|\s*([\d.]+)\s*\|', l)
        if not m:
            continue
        rang += 1
        c = cmd[int(m[1]) - 1]
        configs[c].update(rang=rang, version=m[3], score=float(m[4]), part=float(m[5]), indiceDuel=float(m[6]))
    return dict(titre=titre, total=len(cmd), configs=configs)


def main():
    registre = json.loads((RACINE / 'foilwick/registry.json').read_text())
    proxies = json.loads((ICI / 'proxies.json').read_text())
    mini = miniatures(proxies)
    actifs, defauts, compagnons = {}, {}, {}
    for r in registre:
        num = r['project'][:2]
        actifs[num] = r['path']
        defauts.setdefault(num, []).append(r['commander'])
        if r.get('companion'):
            compagnons[num] = r['companion']

    projets = {}
    for dossier in sorted((RACINE / 'decks').iterdir()):
        if not dossier.is_dir():
            continue
        num = dossier.name[:2]
        projet = projets.setdefault(num, dict(id=num, versions=[]))
        for f in sorted(dossier.glob('v*.md'), key=version_cle):
            texte = f.read_text()
            lignes = texte.splitlines()
            chemin = str(f.relative_to(RACINE))
            projet['versions'].append(dict(
                version=f.stem, chemin=chemin, dossier=dossier.name,
                titre=lignes[0].lstrip('# ').strip(),
                intro=next((l for l in lignes[1:] if l.strip()), ''),
                proposition='proposition' in lignes[0].lower(),
                actif=actifs.get(num) == chemin,
                configurations=commandants(texte, defauts.get(num, [])),
                sections=lire_sections(texte),
                presentation=lire_presentation(texte)))

    for num, projet in projets.items():
        projet['versions'].sort(key=lambda v: version_cle(Path(v['chemin'])))
        actif = next((v for v in projet['versions'] if v['actif']), projet['versions'][-1])
        projet['nom'] = actif['titre'].split(' — ')[0]
        projet['dossier'] = actif['dossier']
        projet['compagnon'] = compagnons.get(num)
        projet['actif'] = actif['version']
        info = proxies.get(actif['dossier'])
        if info:
            projet['proxies'] = {}
            for nom, fichiers in info['cartes'].items():
                bases = [fichiers] if isinstance(fichiers, str) else fichiers
                projet['proxies'][nom] = [mini.get((actif['dossier'], b), f"../{info['dossier']}/{b}.png")
                                          for b in bases]
                # Sources d'impression : assemblage SVG (vectoriel) si présent, sinon aperçu PNG.
                cartes_svg = (RACINE / info['dossier']).parent / 'cartes'
                projet.setdefault('impression', {})[nom] = [
                    dict(png=f"../{info['dossier']}/{b}.png",
                         svg=f"../{cartes_svg.relative_to(RACINE).as_posix()}/{b}.svg" if (cartes_svg / f'{b}.svg').exists() else None)
                    for b in bases]

    # Jetons créés par les cartes de chaque version (visualiseur/jetons.py, à relancer après une nouvelle liste).
    fichier_jetons = ICI / 'jetons.json'
    definitions = {}
    if fichier_jetons.exists():
        jetons = json.loads(fichier_jetons.read_text())
        champs = ('nom', 'nom_fr', 'type_fr', 'couleurs', 'pt', 'texte', 'texte_fr', 'type')
        definitions = {k: {c: d[c] for c in champs} for k, d in jetons['jetons'].items()}
        for projet in projets.values():
            for v in projet['versions']:
                info = jetons['projets'].get(v['dossier'], {}).get(v['version'])
                if info:
                    v['jetons'] = [dict(id=j['id'], sources=j['sources']) for j in info['jetons']]
                    v['copies'] = info['copies']
                    v['marqueurs'] = info.get('marqueurs', [])

    sortie = dict(projets=list(projets.values()), jetons=definitions, simulation=lire_simulation(registre))
    (ICI / 'donnees.json').write_text(json.dumps(sortie, ensure_ascii=False, indent=1) + '\n')
    duels = catalogue_duels(proxies, mini, {num: p['nom'] for num, p in projets.items()})
    (ICI / 'duels.json').write_text(json.dumps(dict(proxies=duels), ensure_ascii=False, indent=1) + '\n')
    print(f'{len(duels)} proxies pour la page Duels')
    versions = catalogue_versions(proxies, mini, {num: p['nom'] for num, p in projets.items()})
    (ICI / 'versions.json').write_text(json.dumps(dict(projets=versions), ensure_ascii=False, indent=1) + '\n')
    print(sum(len(p['cartes']) for p in versions), 'cartes pour la page Versions')
    for p in sortie['projets']:
        for v in p['versions']:
            total = sum(c['n'] for s in v['sections'] for c in s['cartes'])
            noms = ' / '.join(c['nom'] for c in v['configurations'])
            print(f"{v['chemin']:45} {total:4} cartes  {noms}{'  ← actif' if v['actif'] else ''}")


if __name__ == '__main__':
    main()
