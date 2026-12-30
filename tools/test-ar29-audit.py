"""Run with the same --edition as audit_ar29.py. All verdict fixtures are synthetic."""
import argparse
import json
from pathlib import Path
import tempfile
import unittest

import audit_ar29 as audit


class Checks(unittest.TestCase):
    def setUp(self):
        self.prior = audit.register()
        self.row = dict(id='B-001', band='G', route='a45', title='Synthetic test',
                        passage='A synthetic statement about a test.',
                        claim='Example alpha', subject='Example', predicate='number', value='one',
                        source='Fixture', url='https://example.org/', locator='section 2',
                        evidence='A synthetic account for testing only.', access='full',
                        checked='2026-12-29', verdict='supported', rationale='Fixture agrees',
                        overlap='No earlier test', reviewed_by='Fixture', compared=list(self.prior))

    def test_baseline(self):
        self.assertEqual(len(self.prior),600)
        self.assertEqual(sum(audit.check_rows([self.row],self.prior).values()),1)
        with self.assertRaisesRegex(ValueError,'Incomplete sample'):
            audit.check_rows([self.row],self.prior,True)

    def test_selection_identity(self):
        routes = dict(B='a1', O='1_1', C='connections/a1', H='t1', W='course/1')
        plan = [dict(self.row, id=f'{g}-{i:03}', route=route,
                     band='G' if i <= 12 else 'T', selection_reason='fixture',
                     **({'edge':'tie.a1.a2.test'} if g == 'C' else {}))
                for g, route in routes.items() for i in range(1, 21)]
        result = dict(plan[40], locator='new locator')
        del result['selection_reason']
        audit.check_selection(plan, [result])
        for field in 'id band route title passage claim subject predicate value edge'.split():
            with self.subTest(field=field), self.assertRaisesRegex(ValueError, 'altered'):
                audit.check_selection(plan, [result | {field:'changed'}])
        with self.assertRaisesRegex(ValueError, 'invalid selection fields'):
            audit.check_selection([plan[0] | dict(route='t0')] + plan[1:], [])
        with self.assertRaisesRegex(ValueError, 'Invalid selection'):
            audit.check_selection(plan[:-1] + [plan[0]], [])

    def test_rejections(self):
        for change,reason in [
                (dict(claim='ARNOLFINI dated 1434.'),'repeated claim'),
                (dict(claim='The 1434 date of the Arnolfini panel'),'078'),
                (dict(claim='Andrea was taught by Luca della Robbia'),'018'),
                (dict(claim='Lippi took vows at Santa Margherita'),'subject'),
                (dict(route='t0'),'category'),
                (dict(locator=''),'locator'),
                (dict(compared=[]),'compare'),
                (dict(access='restricted'),'inspected source'),
                (dict(access='partial'),'inspected source'),
                (dict(verdict='qualified'),'follow-up')]:
            with self.subTest(change=change), self.assertRaisesRegex(ValueError,reason):
                audit.check_rows([self.row | change],self.prior)
        with self.assertRaisesRegex(ValueError,'repeated fact'):
            audit.check_rows([self.row,self.row | dict(id='B-002',claim='Another wording')],self.prior)
        blocked=self.row | dict(access='restricted', verdict='unverifiable',follow_up='Request edition')
        audit.check_rows([blocked],self.prior)

    def test_page_mismatches(self):
        data=json.loads(args.ledger.read_text())
        with tempfile.TemporaryDirectory() as tmp:
            for group, change, reason in [
                    ('B',dict(route='a52'),'found Masolino'),
                    ('W',dict(passage='A wholly invented extract from this exercise.'),'passage absent'),
                    ('C',dict(edge='tie.a162.a161.gaspar-vaz-between-two-shops'),'wrong edge')]:
                row=next(r for r in data['controls'] if r['id'].startswith(group))
                ledger=Path(tmp)/'fixture.json'
                ledger.write_text(json.dumps(dict(data,controls=[row | change],sample=[])))
                trial=argparse.Namespace(edition=args.edition,ledger=ledger,complete=False,inventory=None)
                with self.subTest(group=group), self.assertRaisesRegex(ValueError,reason):
                    audit.run(trial)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--edition',type=Path,required=True)
    parser.add_argument('--ledger',type=Path,default=audit.HERE/'audit/ar29.json')
    args=parser.parse_args()
    unittest.main(argv=['test-ar29-audit.py'])
