"""Construit l’index hors ligne à partir des données du visualiseur."""
import base64
import json
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent

def build(destination=None):
    data = json.loads((ROOT/'donnees.json').read_text())
    proxies = json.loads((ROOT/'proxies.json').read_text())
    images, decks = {}, []
    for p in data['projets']:
        version = next(v for v in p['versions'] if v['actif'])
        meta = proxies.get(p['dossier'], {})
        cards = {}
        for name, paths in p.get('proxies', {}).items():
            bases = meta['cartes'][name]
            if isinstance(bases, str):
                bases = [bases]
            faces = []
            for key, path in zip(bases, paths, strict=True):
                png = ROOT.parent/meta['dossier']/(key+'.png')
                svg = png.parent.parent/'cartes'/(key+'.svg')
                title = next(ElementTree.parse(svg).iter('{http://www.w3.org/2000/svg}text')).text
                if key.startswith('plaine-marais-'):
                    title = 'Marais' if name == 'Swamp' else 'Plaine'
                if not png.exists() or not (ROOT/path).exists():
                    raise FileNotFoundError(key)
                if destination:
                    mime = 'webp' if path.endswith('.webp') else 'png'
                    images[path] = 'data:image/'+mime+';base64,'+base64.b64encode((ROOT/path).read_bytes()).decode()
                faces.append([title or name, path, path if destination else '../'+meta['dossier']+'/'+key+'.png'])
            cards[name] = faces
        decks.append(dict(name=p['nom'],version=p['actif'], configs=version['configurations'],
                          sections=version['sections'], cards=cards, companion=p.get('compagnon')))
    script = 'const album = '+json.dumps(dict(decks=decks,images=images),ensure_ascii=False).replace('</','<\\/')+';'
    if destination:
        html = (ROOT/'atelier.html').read_text().replace('<script src="album.js"></script>', '<script>'+script+'</script>')
        Path(destination).write_text(html)
    else:
        (ROOT/'album.js').write_text(script+'\n')

if __name__ == '__main__':
    import sys
    build(*sys.argv[1:])
