import unittest
from parties import tables, parse, export, PERIMETRE_13


class Tests(unittest.TestCase):
    def test_tables(self):
        for size, count, keys in [(2,338,None),(4,13728,None),(2,288,PERIMETRE_13),(4,9680,PERIMETRE_13)]:
            plan = list(tables(size, keys))
            self.assertEqual(len(set(plan)),count)
            self.assertTrue(all(len({k[:2] for k in g})==size for g in plan))

    def test_parser(self):
        log = """Ai(1)-04a vs Ai(2)-08a - two games of Commander seed 412
Turn: Turn 1 (Ai(1)-04a)
Game Outcome: Turn 9
Game Outcome: Ai(1)-04a has won because all opponents have lost
Game Result: Game 1 ended in 123 ms. Ai(1)-04a has won!
Stopping slow match as draw
Game Result: Game 2 ended in a Draw! Took 120000 ms.
"""
        def read(t):
            return parse(t,['04a','08a'],2,412)
        self.assertEqual([g['status'] for g in read(log)],['win','timeout'])
        self.assertEqual(read(log.split('Stopping')[0])[1]['status'],'interrupted')
        self.assertEqual(read(log.replace('Turn:','Exception\nTurn:'))[0]['status'],'excluded')
        with self.assertRaises(ValueError):
            read(log.replace('412','414'))

    def test_decks(self):
        self.assertIn('1 Plains\n',export('01a'))
        self.assertIn('1 Swamp\n',export('01b'))
        self.assertIn('[Sideboard]\n1 Yorion, Sky Nomad',export('10a'))
        self.assertEqual(export('11a').split('[Main]')[1],export('11b').split('[Main]')[1])

    def test_timeout_even_when_forge_reports_winner(self):
        text = """Ai(1)-04a vs Ai(2)-08a - one game of Commander
Stopping slow match as draw
Turn: Turn 1 (Ai(1)-04a)
Game Outcome: Turn 19
Game Outcome: Ai(1)-04a has won because all opponents have lost
Game Result: Game 1 ended in 150221 ms. Ai(1)-04a has won!
"""
        game, = parse(text,['04a','08a'],1,None)
        self.assertEqual(game['status'],'timeout')
        self.assertIsNone(game['winner'])
