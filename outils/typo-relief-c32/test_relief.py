"""Contrôles sans rush ni police. python -B -m unittest test_relief"""
import unittest
from unittest.mock import patch
import numpy as np

import relief
import version


class Animation(unittest.TestCase):
    def test_palettes(self):
        for palette in relief.PALETTES:
            matrix = relief.colours(palette)
            self.assertEqual(matrix.shape, (6, 3))
            self.assertTrue(np.all((matrix>=0)&(matrix<=255)))

    def test_depassement_entree(self):
        self.assertEqual(relief.pop(0), 0)
        self.assertEqual(relief.pop(1), 1)
        poses = [relief.pop(t/100) for t in range(101)]
        self.assertGreater(max(poses), 1)
        # Pour le mot le plus large, conserver 30 px latéraux avant rotation.
        width = max(row[3] for row in version.CUES)
        self.assertLess(width*(1+.36*(max(poses)-1))*1.018, relief.W-60)

    def test_mots_sans_intercalaires(self):
        # Seuls les mots attendus sont envoyés aux deux fonctions de dessin.
        expected = {104: ('mes','HABITUDES'), 172: ('mes','PENSÉES'),
                    237: ('mon','ENTOURAGE')}
        with patch.object(version, 'cast') as cast, patch.object(version, 'script') as script:
            for frame in range(45, 268):
                script.reset_mock()
                cast.reset_mock()
                version.observe(None,None,None,frame/30)
                labels=[c.args[2] for c in script.call_args_list]
                nouns=[c.args[3] for c in cast.call_args_list]
                self.assertTrue(set(labels)<= {'J’observe','mes','mon'})
                self.assertTrue(set(nouns)<= {row[1] for row in expected.values()})
                self.assertFalse('mes' in labels and 'mon' in labels)
                if frame in expected:
                    article,noun=expected[frame]
                    self.assertEqual(labels,['J’observe',article])
                    self.assertEqual(nouns,[noun])

    def test_premier_plan_protege(self):
        im=np.full((1280,720,3),70,np.float32)
        mask=np.zeros((1280,720),np.float32)
        mask[:,360:]=1
        fake=np.full((70,240),255,np.uint8)
        with patch.object(relief,'text_alpha',return_value=fake):
            relief.cast(im,None,relief.colours('azur'),'TEST',360,162,
                        380,108,2,10,3,1,1,.5,back=mask)
        self.assertTrue(np.all(im[:,360:]==70))
        self.assertTrue(np.any(im[:,:360]!=70))


if __name__=='__main__':
    unittest.main()
