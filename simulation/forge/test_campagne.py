import unittest
from collections import Counter
from itertools import permutations
from campagne import schedule, decks


class Campaign(unittest.TestCase):
    def test_schedule(self):
        plan = schedule()
        self.assertEqual(len(plan),len(set(t[0] for t in plan)))
        duels = Counter()
        pods = set()
        appearances = Counter()
        for seed,n,limit,group in plan:
            self.assertEqual(len(group),len({k[:2] for k in group}))
            self.assertGreater(limit,0)
            if len(group)==2:
                duels[tuple(group)] += n
            else:
                self.assertEqual(len(group),4)
                self.assertEqual(n,1)
                pods.add(tuple(sorted(group)))
                appearances.update(group)
        self.assertEqual(duels,Counter({p:5 for p in permutations(decks,2) if p[0][:2]!=p[1][:2]}))
        self.assertEqual(sum(duels.values()),2880)
        self.assertEqual(len(pods),1000)
        self.assertEqual(appearances,Counter({k:160 for k in decks}))

    def test_whtz(self):
        from parties import export
        import re
        text = export('10a')
        before,side = text.split('[Sideboard]\n')
        commander,library = before.split('[Main]\n')
        self.assertTrue(commander.endswith('[Commander]\n1 Whtz, the Bibliophile\n'))
        self.assertEqual(sum(map(int,re.findall(r'^(\d+) ',library,re.M))),199)
        self.assertNotIn('Yorion, Sky Nomad',before)
        self.assertEqual(side,'1 Yorion, Sky Nomad\n')
