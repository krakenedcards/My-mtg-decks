"""Recense les jetons créés par les cartes de chaque deck et écrit visualiseur/jetons.json
et cartes/<projet>/JETONS.md (fiche à illustrer, pour l'agent qui dessine les proxies).

Un jeton est « associé » à un deck dès qu'au moins une carte de la liste peut le créer
(même pour un adversaire, comme Beast Within). Les copies de cartes (Myriad, Mirrorworks…)
sont listées à part : elles utilisent le proxy de la carte copiée.

Source des règles : scripts de cartes et de jetons du projet Forge (Card-Forge/forge),
avec leurs traductions françaises officielles (res/languages/cardnames-fr-FR.txt).

Usage, depuis la racine du dépôt :
    python3 visualiseur/jetons.py [chemin/vers/forge-gui/res]
Sans chemin, le script utilise .cache/forge-res, et le télécharge (clone Git partiel,
environ 60 Mo) s'il est absent. À relancer après chaque nouvelle liste de deck, avant generer.py.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ICI = Path(__file__).resolve().parent
RACINE = ICI.parent
sys.path.insert(0, str(ICI))
from generer import commandants, lire_sections, version_cle  # noqa: E402

CACHE = RACINE / '.cache/forge-res'
DEPOT_FORGE = 'https://github.com/Card-Forge/forge.git'

# Mots-clés qui créent un jeton sans « TokenScript » dans le script de la carte.
MOTS_CLES = {'Afterlife': 'wb_1_1_spirit_flying', 'Fabricate': 'c_1_1_a_servo',
             'Living Weapon': 'b_0_0_phyrexian_germ', 'For Mirrodin': 'r_2_2_rebel',
             'Mobilize': 'r_1_1_warrior'}
# Marqueurs que le joueur possède (pas des permanents) : une carte proxy par deck, clé sans « Jeton/ ».
MARQUEURS = {'Énergie': re.compile(r'\{E\}|energy counter'), 'Expérience': re.compile(r'experience counter')}
TEXTES_MARQUEURS = {
    'Énergie': 'Marqueur énergie. Le joueur le reçoit avec {E} et le paie avec {E} ; il reste d’un tour à l’autre.',
    'Expérience': 'Marqueur expérience. Le joueur le reçoit et ne le perd pas ; seules les cartes qui comptent '
                  'l’expérience l’utilisent.',
}
COPIES = re.compile(r'^K:(Myriad|Squad|Encore|Embalm|Eternalize|Offspring)', re.M)

TYPES_FR = {'Creature': 'Créature', 'Artifact': 'Artefact', 'Enchantment': 'Enchantement', 'Land': 'Terrain',
            'Planeswalker': 'Planeswalker', 'Instant': 'Éphémère', 'Sorcery': 'Rituel', 'Battle': 'Bataille'}
COULEURS = {'white': 'W', 'blue': 'U', 'black': 'B', 'red': 'R', 'green': 'G'}
COULEURS_FR = {'W': ('blanc', 'blanche'), 'U': ('bleu', 'bleue'), 'B': ('noir', 'noire'),
               'R': ('rouge', 'rouge'), 'G': ('vert', 'verte')}
MOTS_CLES_FR = {'Flying': 'Vol', 'Vigilance': 'Vigilance', 'Lifelink': 'Lien de vie', 'Deathtouch': 'Contact mortel',
                'Trample': 'Piétinement', 'Indestructible': 'Indestructible', 'Double Strike': 'Double initiative',
                'First Strike': 'Initiative', 'Prowess': 'Prouesse', 'Haste': 'Célérité', 'Defender': 'Défenseur',
                'Reach': 'Portée', 'Menace': 'Menace', 'Hexproof': 'Défense talismanique', 'Changeling': 'Changelin',
                'Enchant creature': 'Enchanter : créature', 'Protection from black': 'Protection contre le noir',
                'Decayed': 'Décomposition', 'Islandwalk': 'Traversée des îles'}
MINUSCULES = {k.lower(): v for k, v in MOTS_CLES_FR.items()}

# Sous-types vérifiés à la main (forme des textes français récents) ; ils passent avant la table apprise.
SOUS_TYPES_FR = {
    'Treasure': 'trésor', 'Food': 'nourriture', 'Clue': 'indice', 'Map': 'carte', 'Blood': 'sang',
    'Powerstone': 'lithoforce', 'Role': 'rôle', 'Aura': 'aura', 'Army': 'armée', 'Incubator': 'incubateur',
    'Vibranium': 'vibranium', 'Phyrexian': 'phyrexian', 'Germ': 'germe', 'Dryad': 'dryade', 'Forest': 'forêt',
    'Wizard': 'sorcier', 'Shaman': 'shamane', 'Cleric': 'clerc', 'Warrior': 'guerrier', 'Lizard': 'lézard',
    'Elf': 'elfe', 'Ally': 'allié', 'Rogue': 'gredin', 'Soldier': 'soldat', 'Beast': 'bête', 'Wurm': 'guivre',
    'Bird': 'oiseau', 'Ooze': 'limon', 'Cat': 'chat', 'Knight': 'chevalier', 'Human': 'humain', 'Angel': 'ange',
    'Dog': 'chien', 'Samurai': 'samouraï', 'Inkling': 'encrelin', 'Raccoon': 'raton-laveur', 'Tentacle': 'tentacule',
    'Mercenary': 'mercenaire', 'Kithkin': 'sangami', 'Pest': 'parasite', 'Fractal': 'fractale',
    'Thopter': 'mécanoptère', 'Construct': 'construction', 'Spirit': 'esprit', 'Elemental': 'élémental',
    'Ape': 'grand singe', 'Drake': 'drakôn', 'Shapeshifter': 'changeforme', 'Ox': 'bovidé', 'Frog': 'grenouille',
    'Goblin': 'gobelin', 'Rebel': 'rebelle', 'Rat': 'rat', 'Snake': 'serpent', 'Plant': 'plante', 'Bear': 'ours', 'Giant': 'géant',
    'Hero': 'héros', 'Spider': 'araignée', 'Fish': 'poisson', 'Otter': 'loutre', 'Wall': 'mur', 'Goat': 'chèvre', 'Rabbit': 'lapin',
}
# Noms propres de jetons non-créatures et textes français des jetons à capacités.
NOMS_FR = {'Contract': 'Contrat', 'Wicked': 'Maléfique'}
TEXTES_FR = {
    'c_a_treasure_sac': '{T}, sacrifiez cet artefact : Ajoutez un mana de la couleur de votre choix.',
    'c_a_food_sac': '{2}, {T}, sacrifiez cet artefact : Vous gagnez 3 points de vie.',
    'c_a_clue_draw': '{2}, sacrifiez cet artefact : Piochez une carte.',
    'c_a_map_sac_explore': "{1}, {T}, sacrifiez cet artefact : Une créature ciblée que vous contrôlez explore. N'activez qu'en tant que rituel.",
    'c_a_powerstone': '{T} : Ajoutez {C}. Ce mana ne peut pas être dépensé pour lancer des sorts non-artefact.',
    'c_a_vibranium': 'Indestructible\n{T} : Ajoutez {C}. Ce mana ne peut pas être dépensé pour lancer des sorts non-artefact.',
    'role_wicked': 'Enchanter : créature\nLa créature enchantée gagne +1/+1.\nQuand ce jeton est mis dans un cimetière, chaque adversaire perd 1 point de vie.',
    'g_1_1_forest_dryad': '({T} : Ajoutez {G}.)',
    'g_3_3_forest_tentacle': '(Ce jeton a « {T} : Ajoutez {G}. » Il est affecté par le mal d\'invocation jusqu\'à votre prochain tour.)',
    'w_1_1_cat_loyalty': '{T} : Mettez un marqueur de loyauté sur chaque planeswalker que vous contrôlez.',
    'ajanis_pridemate': 'À chaque fois que vous gagnez des points de vie, mettez un marqueur +1/+1 sur le Frère de bande d\'Ajani.',
    'contract': "Enchanter : créature\nÀ chaque fois que la créature enchantée attaque, elle gagne +2/+0 jusqu'à la fin du tour si elle attaque un de vos adversaires. Sinon, son contrôleur perd 2 points de vie.",
}


def forge_res(argv):
    if len(argv) > 1:
        return Path(argv[1])
    if not (CACHE / 'tokenscripts').exists():
        clone = CACHE.parent / 'forge'
        if not clone.exists():
            subprocess.run(['git', 'clone', '-q', '--depth', '1', '--filter=blob:none', '--sparse', DEPOT_FORGE, str(clone)], check=True)
        subprocess.run(['git', '-C', str(clone), 'sparse-checkout', 'set', 'forge-gui/res/cardsfolder',
                        'forge-gui/res/tokenscripts', 'forge-gui/res/languages'], check=True)
        CACHE.parent.mkdir(exist_ok=True)
        if not CACHE.exists():
            CACHE.symlink_to(clone / 'forge-gui/res')
    return CACHE


def lire_script(texte):
    d = {'K': []}
    for ligne in texte.splitlines():
        cle, _, val = ligne.partition(':')
        if cle == 'K':
            d['K'].append(val)
        elif cle in ('Name', 'Colors', 'Types', 'PT', 'Oracle') and cle not in d:
            d[cle] = val
    return d


def index_cartes(res):
    idx = {}
    for f in (res / 'cardsfolder').rglob('*.txt'):
        t = f.read_text(errors='replace')
        for n in re.findall(r'^Name:(.+)$', t, re.M):
            idx.setdefault(n.strip().lower(), t)
    return idx


def index_fr(res):
    fr = {}
    for ligne in (res / 'languages/cardnames-fr-FR.txt').read_text(errors='replace').splitlines():
        champs = ligne.split('|')
        if len(champs) >= 4:
            fr.setdefault(champs[0], dict(nom=champs[1], type=champs[2], texte=champs[3].replace('\\n', '\n')))
    return fr


def table_sous_types(idx, fr):
    """EN → FR, apprise sur les cartes qui n'ont qu'un sous-type."""
    votes = {}
    for t in idx.values():
        d = lire_script(t)
        f = fr.get(d.get('Name', ''))
        if not f or ':' not in f['type'] or '//' in f['type']:
            continue
        mots = d.get('Types', '').split()
        sous = [m for m in mots if m not in TYPES_FR and m not in ('Legendary', 'Snow', 'Basic', 'Tribal', 'Kindred', 'World')]
        if len(sous) == 1:
            v = f['type'].split(':', 1)[1].strip().lower()
            if ' et ' not in v and v:
                votes.setdefault(sous[0], {}).setdefault(v, 0)
                votes[sous[0]][v] += 1
    table = {k: max(v, key=v.get) for k, v in votes.items()}
    table.update(SOUS_TYPES_FR)
    return table


def sources_jetons(t):
    """Identifiants de jetons (scripts Forge) qu'un script de carte peut créer."""
    ids = set()
    for m in re.findall(r'TokenScript\$ ?([^|\n]+)', t):
        ids.update(x.strip() for x in m.split(',') if x.strip())
    for m in re.findall(r'\$ Amass\b[^\n]*?Type\$ (\w+)', t):
        ids.add(f'b_0_0_{m.lower()}_army')
    if re.search(r'\$ Investigate\b', t):
        ids.add('c_a_clue_draw')
    if re.search(r'\$ Incubate\b', t):
        ids.add('incubator_c_0_0_a_phyrexian')
    for k, s in MOTS_CLES.items():
        if re.search(rf'^K:{k}', t, re.M):
            ids.add(s)
    if re.search(r'\$ Empower\b[^\n]*Type\$ Jace\b', t):
        ids.add('u_empower_jace')
    if 'DefinedName$ Scryb Sprites' in t:
        ids.add('g_1_1_scryb_sprites')
        t = '\n'.join(line for line in t.splitlines() if 'Scryb Sprites' not in line)
    copie = bool(re.search(r'\$ CopyPermanent\b', t) or COPIES.search(t))
    return ids, copie


def decrire(jid, res, sous_fr, fr):
    if jid == 'u_empower_jace':
        return dict(id=jid, nom='Jace', nom_fr='Jace', type='Planeswalker Jace',
                    type_fr='Planeswalker-jeton : Jace', couleurs=['U'], pt=None,
                    texte='−1: Surveil 1.\n−3: Draw a card.', texte_fr='−1 : Surveillez 1.\n−3 : Piochez une carte.', creature=False)
    if jid == 'g_1_1_scryb_sprites':
        return dict(id=jid, nom='Scryb Sprites', nom_fr='Farfadets de la scrutaie', type='Creature Faerie',
                    type_fr='Créature-jeton : peuple fée', couleurs=['G'], pt='1/1',
                    texte='Flying', texte_fr='Vol', creature=True)
    f = res / 'tokenscripts' / f'{jid}.txt'
    if not f.exists():
        return None
    d = lire_script(f.read_text(errors='replace'))
    couleurs = [COULEURS[c] for c in d.get('Colors', '').split(',') if c in COULEURS]
    mots = d.get('Types', '').split()
    principaux = [m for m in mots if m in TYPES_FR]
    sous = [m for m in mots if m not in TYPES_FR and m != 'Legendary']
    sfr = [sous_fr.get(s, s.lower()) for s in sous]
    # Ligne de type au format français : « Créature-artefact-jeton : construction ».
    base = [TYPES_FR[m] for m in principaux]
    if 'Créature' in base:
        base.remove('Créature')
        base.insert(0, 'Créature')
    base = base[:1] + [b.lower() for b in base[1:]]
    type_fr = '-'.join(base + ['jeton']) + (' : ' + ' et '.join(sfr) if sfr else '')
    nom_en = d.get('Name', jid).removesuffix(' Token')
    if nom_en in NOMS_FR:
        nom_fr = NOMS_FR[nom_en]
    elif nom_en in fr:  # jeton qui porte le nom d'une carte (Frère de bande d'Ajani…)
        nom_fr = fr[nom_en]['nom']
    elif nom_en.split() == sous or nom_en == ' '.join(sous):
        nom_fr = ' et '.join(x[:1].upper() + x[1:] for x in sfr)
    else:
        nom_fr = sous_fr.get(nom_en, nom_en).capitalize()
    oracle = d.get('Oracle', '').replace('\\n', '\n').strip()
    texte_fr = TEXTES_FR.get(jid)
    if texte_fr is None and oracle:
        sans_rappel = re.sub(r'\s*\(.*?\)', '', oracle)
        lignes = [MINUSCULES.get(m.strip().rstrip('.').lower()) for l in sans_rappel.split('\n') for m in l.split(',') if m.strip()]
        if all(lignes):
            texte_fr = '\n'.join(lignes)
    elif not oracle:
        texte_fr = ''
    return dict(id=jid, nom=nom_en, nom_fr=nom_fr, type=d.get('Types', ''),
                type_fr=type_fr, couleurs=couleurs, pt=d.get('PT'), texte=oracle, texte_fr=texte_fr,
                creature='Creature' in principaux)


def extraits_fr(texte):
    """Phrases du texte français d'une carte qui parlent de jetons."""
    if not texte:
        return []
    morceaux = re.split(r'(?<=[.)»])\s+|\n', texte)
    return [m.strip() for m in morceaux if re.search(r'jeton|Indice|Trésor|Nourriture|enquêtez|amassez', m, re.I)]


def texte_carte(fr, nom):
    return (fr.get(nom) or fr.get(nom.split(' // ')[0]) or {}).get('texte')


def concerne(phrase, d):
    """La phrase française parle-t-elle de ce jeton (nom ou force/endurance) ?"""
    premier = d['nom_fr'].split(' et ')[0].split()[0].lower()
    if d['pt'] and re.fullmatch(r'[\dX]+/[\dX]+', d['pt']):
        return d['pt'] in phrase and premier in phrase.lower()
    return premier in phrase.lower()


def liste_noms(v, compagnon):
    noms = {c['nom'] for s in v['sections'] for c in s['cartes']}
    noms |= {c['nom'] for c in v['configurations']} | {a for c in v['configurations'] for a in c['ajouts']}
    if compagnon:
        noms.add(compagnon)
    return sorted(noms)


def main():
    res = forge_res(sys.argv)
    idx, fr = index_cartes(res), index_fr(res)
    sous_fr = table_sous_types(idx, fr)
    registre = json.loads((RACINE / 'foilwick/registry.json').read_text())
    actifs = {r['project'][:2]: r['path'] for r in registre}
    compagnons = {r['project'][:2]: r['companion'] for r in registre if r.get('companion')}
    jetons, projets, introuvables = {}, {}, set()
    for dossier in sorted((RACINE / 'decks').iterdir()):
        if not dossier.is_dir():
            continue
        num = dossier.name[:2]
        defauts = [r['commander'] for r in registre if r['project'][:2] == num]
        for f in sorted(dossier.glob('v*.md'), key=version_cle):
            texte = f.read_text()
            chemin = str(f.relative_to(RACINE))
            v = dict(sections=lire_sections(texte), configurations=commandants(texte, defauts))
            par_jeton, copies, inconnus, par_marqueur = {}, [], [], {}
            for nom in liste_noms(v, compagnons.get(num)):
                t = idx.get(nom.lower()) or idx.get(nom.split(' // ')[0].lower())
                if not t:
                    introuvables.add(nom)
                    continue
                ids, copie = sources_jetons(t)
                oracle = '\n'.join(re.findall(r'^Oracle:(.*)$', t, re.M))
                for m, motif in MARQUEURS.items():
                    if motif.search(oracle):
                        par_marqueur.setdefault(m, []).append(nom)
                if copie:
                    copies.append(nom)
                for jid in ids:
                    if jid not in jetons:
                        desc = decrire(jid, res, sous_fr, fr)
                        if desc is None:
                            inconnus.append(dict(id=jid, source=nom))
                            continue
                        jetons[jid] = desc
                    par_jeton.setdefault(jid, []).append(nom)
            projets.setdefault(dossier.name, {})[f.stem] = dict(
                chemin=chemin, actif=actifs.get(num) == chemin, copies=copies, inconnus=inconnus,
                marqueurs=[dict(id=m, sources=par_marqueur[m]) for m in MARQUEURS if m in par_marqueur],
                jetons=[dict(id=j, sources=s) for j, s in sorted(par_jeton.items(), key=lambda x: (not jetons[x[0]]['creature'], jetons[x[0]]['nom_fr']))])
    # Extraits français utiles pour composer le texte des proxies.
    for p in projets.values():
        for v in p.values():
            for j in v['jetons']:
                d = jetons[j['id']]
                j['extraits'] = {s: e for s in j['sources'] if (e := [x for x in extraits_fr(texte_carte(fr, s)) if concerne(x, d)])}
                j['sources_fr'] = {s: fr[s]['nom'] for s in j['sources'] if s in fr}
                if d['texte_fr'] is None:
                    for x in (x for e in j['extraits'].values() for x in e):
                        if (m := re.search(r'avec « (.+?)(?: »|»|$)', x)):
                            d['texte_fr'] = m[1].rstrip(' .') + '.'
                            break
    sortie = dict(source='Forge (Card-Forge/forge), scripts de cartes et de jetons + traductions françaises',
                  jetons=dict(sorted(jetons.items())), projets=projets)
    (ICI / 'jetons.json').write_text(json.dumps(sortie, ensure_ascii=False, indent=1) + '\n')
    proxies = json.loads((ICI / 'proxies.json').read_text())
    for dossier, versions in projets.items():
        ecrire_fiche(dossier, versions, jetons, proxies)
    total = {d: len(next((v for v in vs.values() if v['actif']), list(vs.values())[-1])['jetons']) for d, vs in projets.items()}
    for d, n in total.items():
        print(f'{d:32} {n:3} jetons (version active)')
    if introuvables:
        print('Cartes introuvables dans Forge :', ', '.join(sorted(introuvables)))


def ecrire_fiche(dossier, versions, jetons, proxies):
    v = next((x for x in versions.values() if x['actif']), None)
    if not v:
        return
    version = Path(v['chemin']).stem
    projet = RACINE / 'cartes' / dossier
    lignes = [f'# Jetons à illustrer — {dossier}', '',
              f'Fichier généré par `visualiseur/jetons.py` pour la liste active [{version}](../../{v["chemin"]}). '
              'Ne pas modifier à la main : relancer le script après un changement de liste.', '',
              'Un jeton est associé au deck dès qu’au moins une carte de la liste peut le créer. '
              'Suivre la direction artistique du [README de ce dossier](README.md), comme pour les cartes du deck.', '',
              'Pour chaque proxy de jeton : enregistrer l’aperçu dans `apercus/jeton-<nom>-v01.png` (et le SVG dans `cartes/`), '
              'l’ajouter au tableau du README, puis l’associer dans `visualiseur/proxies.json` avec la clé indiquée '
              '(par exemple `"Jeton/c_a_treasure_sac": "jeton-tresor-v01"`).', '']
    fait = proxies.get(dossier, {}).get('cartes', {})
    if not v['jetons']:
        lignes.append('Aucune carte de cette liste ne crée de jeton.')
    else:
        lignes += ['| Jeton | F/E | Couleur | Capacités | Cartes sources | Proxy |', '|---|---|---|---|---|---|']
        for j in v['jetons']:
            d = jetons[j['id']]
            couleur = ', '.join(COULEURS_FR[c][0] for c in d['couleurs']) or 'incolore'
            capacites = (d['texte_fr'] if d['texte_fr'] is not None else d['texte']).replace('\n', ' · ').replace('|', '/')
            capacites = capacites if len(capacites) <= 60 else capacites[:57].rstrip() + '…'
            lignes.append(f'| {d["nom_fr"]} | {d["pt"] or "—"} | {couleur} | {capacites or "—"} | {len(j["sources"])} | {"oui" if fait.get("Jeton/" + d["id"]) else "à faire"} |')
        lignes.append('')
    for j in v['jetons']:
        d = jetons[j['id']]
        pt = f' — {d["pt"]}' if d['pt'] else ''
        couleur = ', '.join(COULEURS_FR[c][0] for c in d['couleurs']) or 'incolore'
        lignes += [f'## {d["nom_fr"]}{pt}', '',
                   f'- Clé : `Jeton/{d["id"]}`',
                   f'- Ligne de type : {d["type_fr"]} (anglais : Token {d["type"]})',
                   f'- Couleur : {couleur}']
        if d['texte_fr']:
            lignes.append('- Texte :')
            lignes += [f'  > {l}' for l in d['texte_fr'].split('\n')]
        elif d['texte']:
            lignes.append(f'- Texte à traduire (anglais) : {d["texte"].replace(chr(10), " / ")}')
        if fait.get(f'Jeton/{d["id"]}'):
            lignes.append(f'- Proxy : `{fait["Jeton/" + d["id"]]}`')
        noms = [f'{j["sources_fr"].get(s, s)} ({s})' if j['sources_fr'].get(s, s) != s else s for s in j['sources']]
        lignes.append(f'- Créé par : {", ".join(noms)}')
        for s, ex in j['extraits'].items():
            lignes.append(f'  - {j["sources_fr"].get(s, s)} : « {" ".join(ex)} »')
        lignes.append('')
    if v['marqueurs']:
        lignes += ['## Marqueurs de joueur', '',
                   'Le joueur possède ces marqueurs (ils ne sont pas sur un permanent). Un proxy par deck suffit, '
                   'avec le nombre écrit à côté ou des dés. Clé dans `visualiseur/proxies.json` : le nom du marqueur, '
                   'sans « Jeton/ » (par exemple `"Énergie": "energie-v01"`).', '',
                   '| Marqueur | Clé | Cartes qui l’utilisent | Proxy |', '|---|---|---|---|']
        for m in v['marqueurs']:
            lignes.append(f'| {m["id"]} | `{m["id"]}` | {len(m["sources"])} | {"oui" if fait.get(m["id"]) else "à faire"} |')
        lignes.append('')
        for m in v['marqueurs']:
            lignes += [f'### {m["id"]}', '', f'- Clé : `{m["id"]}`', f'- Rôle : {TEXTES_MARQUEURS[m["id"]]}',
                       '- Illustration : symbole du marqueur bien lisible (éclair pour l’énergie, étoile ou insigne pour l’expérience), '
                       'dans la direction artistique du deck ; pas de ligne de type ni de force/endurance.']
            if fait.get(m['id']):
                lignes.append(f'- Proxy : `{fait[m["id"]]}`')
            lignes.append(f'- Utilisé par : {", ".join(m["sources"])}')
            lignes.append('')
    if v['copies']:
        lignes += ['## Copies de cartes', '',
                   'Ces cartes créent des copies-jetons d’autres cartes : utiliser le proxy de la carte copiée '
                   '(avec un marqueur « copie » si besoin), pas de proxy dédié.', '',
                   ', '.join(v['copies']), '']
    if v['inconnus']:
        lignes += ['## À vérifier', '', 'Jetons non reconnus automatiquement :', '']
        lignes += [f'- `{x["id"]}` (créé par {x["source"]})' for x in v['inconnus']] + ['']
    projet.mkdir(parents=True, exist_ok=True)
    (projet / 'JETONS.md').write_text('\n'.join(lignes).rstrip() + '\n')


if __name__ == '__main__':
    main()
