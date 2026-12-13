"""Exploration v1. Un lot par ordre de duel ou par table, reprise par graine."""
import argparse
import collections
import concurrent.futures
import fcntl
import json
import random
import shutil
import subprocess
import tempfile
from pathlib import Path
from parties import HERE, audit, export, record, require, JAR, JHASH
import parties
# Séries figées : périmètre des 13 premiers projets, sans les projets ajoutés ensuite.
decks = parties.PERIMETRE_13


def tables(size):
    return parties.tables(size, decks)


def matrix(dest):
    return parties.matrix(dest, decks)
from whtz import ARCHIVE
import hashlib

DEST = HERE/'exploration'
PATCHED = 'adca33c4a461273a45fac621f693ebe837ddf9bb255d391067902c5682b23a39'


def schedule():
    rng = random.Random(20261212)
    pairs = list(tables(2))
    pairs.remove(('04a','07a'))
    rng.shuffle(pairs)
    pairs = [('07a','04a')] + pairs
    pairs += [p[::-1] for p in pairs]
    # Les deux variantes d'un projet sont à douze places de distance.
    ring = sorted((k for k in decks if k!='10a'),key=lambda k:(k[-1],k))
    pods, used = [], set()
    for size, blocks in [(4,35),(3,6)]:
        while blocks:
            base = ['07b','04b','06b','02a'] if not pods else rng.sample(ring,size)
            if len({k[:2] for k in base})!=size:
                continue
            orbit = [tuple(ring[(ring.index(k)+i)%24] for k in base)+
                     (('10a',) if size==3 else ()) for i in range(24)]
            signatures = {tuple(sorted(t)) for t in orbit}
            if len(signatures)!=24 or signatures & used:
                continue
            used.update(signatures)
            pods.extend(orbit)
            blocks -= 1
    for _ in range(2):
        while True:
            order = rng.sample(ring,24)
            extra = [tuple(order[i:i+3])+('10a',) for i in range(0,24,3)]
            if all(len({k[:2] for k in t})==4 and tuple(sorted(t)) not in used for t in extra):
                used.update(tuple(sorted(t)) for t in extra)
                pods.extend(extra)
                break
    rest = [tuple(rng.sample(t,4)) for t in pods[1:]]
    rng.shuffle(rest)
    pods = [pods[0]] + rest
    require(len(used)==1000 and set(collections.Counter(key for t in pods for key in t).values())=={160},'Plan invalide')
    tasks = [(100000+i,5,240,list(t)) for i,t in enumerate(pairs)]
    tasks += [(200000+i,1,420,list(t)) for i,t in enumerate(pods)]
    return sorted(tasks,key=lambda x:((x[0]%100000)/(576 if x[1]==5 else 1000),x[0]))


def manifest():
    tasks = schedule()
    meta = dict(sources={k:r['sourceBlob'] for k,(r,c) in decks.items()},
                engine=JHASH, whtz=PATCHED, fields=['seed','count','limit','players'], tasks=tasks)
    path = DEST/'plan.json'
    content = json.dumps(meta,ensure_ascii=False,separators=(',',':')).replace('],[','],\n[')+'\n'
    if path.exists():
        require(path.read_text()==content,'Plan ou listes modifiés. Créer une nouvelle série.')
    else:
        path.write_text(content)
    return tasks


def execute(task,engine,patched):
    seed,count,limit,keys = task
    root = patched if '10a' in keys else engine
    with tempfile.TemporaryDirectory() as tmp:
        for k in keys:
            Path(tmp,k+'.dck').write_text(export(k))
        cmd = ['java','-Duser.home='+tmp,'-Xmx2400m','-jar',JAR,'sim','-f','Commander',
               '-D',tmp,'-d',*[k+'.dck' for k in keys],'-n',str(count),'-s',str(seed),'-c',str(limit)]
        try:
            raw = subprocess.run(cmd,cwd=root,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,
                                 timeout=120+count*(limit+30),check=True).stdout
        except subprocess.TimeoutExpired as e:
            raw = e.stdout or b''
        record(Path(tmp),keys,count,seed,raw,limit)
        # Le résumé est publié en dernier et fait office de point de reprise.
        for ext in ('*.log.gz','*.json'):
            src, = (Path(tmp)/'logs').glob(ext)
            dst = DEST/'logs'/src.name
            staging = dst.with_suffix('.partial')
            shutil.copyfile(src,staging)
            staging.replace(dst)
    print('Terminé',seed,flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--run',action='store_true')
    parser.add_argument('--skip',type=int,action='append',default=[],help='Graines déjà en cours ailleurs')
    parser.add_argument('--jobs',type=int,choices=[1,2],default=2)
    parser.add_argument('--max-lots',type=int,default=1576)
    parser.add_argument('--forge',type=Path,default=Path('/tmp/forge'))
    parser.add_argument('--whtz',type=Path,default=Path('/tmp/forge-whtz'))
    args = parser.parse_args()
    DEST.mkdir(exist_ok=True)
    (DEST/'logs').mkdir(exist_ok=True)
    with (DEST/'.lock').open('w') as lock:
        fcntl.flock(lock,fcntl.LOCK_EX|fcntl.LOCK_NB)
        tasks = manifest()
        done = set()
        for f in (DEST/'logs').glob('*.json'):
            d=json.loads(f.read_text())
            task=(d['seed'],d['count'],d['timeoutSeconds'],d['players'])
            require(task in tasks and d['seed'] not in done,f)
            done.add(d['seed'])
        pending = [t for t in tasks if t[0] not in done]
        print('Lots restants',len(pending),'parties restantes',sum(t[1] for t in pending),flush=True)
        matrix(DEST)
        if not args.run or not pending:
            return
        audit(args.forge)
        for file,sha in [(JAR,JHASH),(ARCHIVE,PATCHED)]:
            require(hashlib.sha256((args.whtz/file).read_bytes()).hexdigest()==sha,file)
        with concurrent.futures.ThreadPoolExecutor(args.jobs) as pool:
            jobs=[pool.submit(execute,t,args.forge,args.whtz) for t in [x for x in pending if x[0] not in args.skip][:args.max_lots]]
            try:
                for i,future in enumerate(concurrent.futures.as_completed(jobs),1):
                    future.result()
                    if i%20==0:
                        matrix(DEST)
            finally:
                for future in jobs:
                    future.cancel()
                matrix(DEST)


if __name__=='__main__':
    main()
