"""Contrôle la cohérence entre les proxies de cartes/ et visualiseur/proxies.json.

Usage, depuis la racine du dépôt :  python3 visualiseur/verifier.py
- Erreur (code 1) : proxies.json pointe vers un aperçu PNG absent.
- Avertissement : un aperçu cité dans le tableau d'un cartes/*/README.md n'est associé à aucune carte.
Dans GitHub Actions, les messages deviennent des annotations visibles sur l'exécution.
"""
import json
import os
import re
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
ACTIONS = os.environ.get('GITHUB_ACTIONS') == 'true'


def signaler(niveau, texte):
    print(f'::{niveau}::{texte}' if ACTIONS else f'{niveau.upper()} : {texte}')


def main():
    proxies = json.loads((RACINE / 'visualiseur/proxies.json').read_text())
    erreurs = avertissements = 0
    resume = []
    for projet, info in proxies.items():
        dossier = RACINE / info['dossier']
        utilises = set()
        for nom, fichiers in info['cartes'].items():
            for base in [fichiers] if isinstance(fichiers, str) else fichiers:
                utilises.add(base)
                if not (dossier / f'{base}.png').exists():
                    signaler('error', f'{projet} : {nom} → {info["dossier"]}/{base}.png introuvable')
                    erreurs += 1
        catalogue = dossier.parent / 'README.md'
        if not catalogue.exists():
            continue
        for ligne in catalogue.read_text().splitlines():
            if not ligne.startswith('|'):
                continue
            apercu = re.search(r'\]\(apercus/([^)]+)\.png\)', ligne)
            assemblage = re.search(r'\]\(cartes/([^)]+)\.svg\)', ligne)
            base = apercu[1] if apercu else assemblage[1] if assemblage else None
            if not base or base in utilises:
                continue
            nom = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', ligne.split('|')[1]).strip()
            # Même carte, autre version : avertir seulement si le catalogue cite une version plus récente.
            famille, version = re.fullmatch(r'(.*?)(?:-v(\d+))?', base).groups()
            associees = [int(m[2] or 0) for u in utilises if (m := re.fullmatch(r'(.*?)(?:-v(\d+))?', u))[1] == famille]
            if associees:
                if int(version or 0) > max(associees):
                    signaler('warning', f'{projet} : « {nom} » a une version plus récente ({base}) que celle de visualiseur/proxies.json')
                    avertissements += 1
                continue
            signaler('warning', f'{projet} : « {nom} » ({base}) n\'est associé à aucune carte dans visualiseur/proxies.json')
            avertissements += 1
        resume.append(f'| {projet} | {len(info["cartes"])} cartes | {len(utilises)} aperçus |')
    sommaire = os.environ.get('GITHUB_STEP_SUMMARY')
    if sommaire:
        with open(sommaire, 'a') as f:
            f.write('## Proxies du visualiseur\n\n| Projet | Associations | Aperçus |\n|---|---|---|\n')
            f.write('\n'.join(resume) + f'\n\n{erreurs} erreur(s), {avertissements} aperçu(s) non associé(s).\n')
    print(f'{erreurs} erreur(s), {avertissements} aperçu(s) non associé(s).')
    raise SystemExit(1 if erreurs else 0)


if __name__ == '__main__':
    main()
