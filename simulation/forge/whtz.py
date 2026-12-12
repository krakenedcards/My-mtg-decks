"""Adaptateur local réservé au deck Whtz à 199 + 1, sans changer les cartes."""
import hashlib
import shutil
import zipfile
from pathlib import Path
from parties import audit, decks, require

ARCHIVE = 'res/cardsfolder/cardsfolder.zip'


def prepare(engine, dest):
    audit(engine)
    row, cards = decks['10a']
    require(row['commander']=='Whtz, the Bibliophile' and cards.total()==199
            and row['companion']=='Yorion, Sky Nomad', 'Configuration inattendue')
    shutil.copytree(engine,dest,ignore=shutil.ignore_patterns('cardsfolder.zip'))
    changed = []
    with zipfile.ZipFile(engine/ARCHIVE) as src, zipfile.ZipFile(dest/ARCHIVE,'w') as dst:
        for info in src.infolist():
            data = src.read(info)
            if data.startswith(b'Name:Whtz, the Bibliophile'):
                require(data.count(b'StartingSize GE200.3.0')==1 and b'Count$YourStartingLibrarySize' in data, 'Script inattendu')
                data = data.replace(b'StartingSize GE200.3.0', b'StartingSize GE199.3.0')
                changed.append(info.filename)
            dst.writestr(info,data)
    require(len(changed)==1, 'Correction incomplète')
    print(changed,hashlib.sha256((dest/ARCHIVE).read_bytes()).hexdigest())


if __name__=='__main__':
    import sys
    prepare(*map(Path,sys.argv[1:]))
