"""Pilote synthétique isolé du registre réel."""
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class Pilot(unittest.TestCase):
    def test_toph(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            source = Path(__file__).resolve().parents[1]
            for folder in ('decks', 'simulation'):
                shutil.copytree(source / folder, root / folder)
            shutil.copy(source / 'README.md', root)
            work = root / 'moxfield'
            work.mkdir()
            shutil.copy(source / 'moxfield/sync.py', work)
            registry = work / 'registry.json'

            def run(*args, code=0):
                result = subprocess.run([sys.executable, work / 'sync.py', *args],
                                        capture_output=True, text=True)
                self.assertEqual(result.returncode, code, result.stderr + result.stdout)
                return result.stdout + result.stderr

            run('refresh')
            rows = json.loads(registry.read_text())
            self.assertEqual(len(rows), 25)
            rows[0].update(moxfieldId='fixture', url='https://moxfield.com/decks/fixture')
            registry.write_text(json.dumps(rows))
            run('generate', '01a')
            cmd, main = (work / 'local/imports/01a.txt').read_text().split('\n', 1)
            export = work / 'local/exports/01a.json'
            export.parent.mkdir()
            data = dict(id='fixture', commander=cmd[2:], companion=None, mainboard=main)
            export.write_text(json.dumps(data))
            before = registry.read_bytes()
            self.assertIn('verified', run('sync', '01a', '--dry-run'))
            self.assertEqual(before, registry.read_bytes())
            run('verify', '01a', '--record')
            saved = registry.read_bytes()
            run('refresh')
            self.assertEqual(saved, registry.read_bytes())
            data['mainboard'] = main.replace('1 Plains\n', '1 Swamp\n')
            export.write_text(json.dumps(data))
            report = run('diff', '01a', code=1)
            for item in ('conflict', '- 1 Swamp', '+ 1 Plains'):
                self.assertIn(item, report)
            self.assertEqual(saved, registry.read_bytes())
            rows[1].update(moxfieldId='fixture', url=rows[0]['url'])
            registry.write_text(json.dumps(rows))
            self.assertIn('01b', run('check', code=1))
