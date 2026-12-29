"""Calcul récurrent des masques de personne à partir des captures."""
import argparse
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort


def run(model, folder, dest, ratio):
    if not 0 < ratio <= 1:
        raise ValueError('Ratio hors intervalle')
    if any((d / '.git').exists() for d in (dest, *dest.parents)):
        raise ValueError('Choisir un emplacement privé hors dépôt.')
    images = sorted(folder.glob('[0-9]' * 6 + '.png'))
    if not images:
        raise ValueError('Aucune capture')
    dest.mkdir(exist_ok=False, parents=True)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = 3
    cv2.setNumThreads(1)
    session = ort.InferenceSession(str(model), opts, providers=['CPUExecutionProvider'])
    states = [np.zeros((1, 1, 1, 1), np.float32)] * 4
    for i, path in enumerate(images):
        rgb = cv2.cvtColor(cv2.imread(str(path)), cv2.COLOR_BGR2RGB)
        feed = {'src': rgb.transpose(2, 0, 1)[None].astype(np.float32) / 255,
                'downsample_ratio': np.array([ratio], np.float32)}
        feed.update({f'r{k}i': state for k, state in enumerate(states, 1)})
        alpha, *states = session.run(['pha', 'r1o', 'r2o', 'r3o', 'r4o'], feed)
        layer = np.rint(np.clip(alpha[0, 0], 0, 1) * 255).astype('uint8')
        if not cv2.imwrite(str(dest / path.name), layer):
            raise OSError(path.name)
        if i % 60 == 0:
            print(i, flush=True)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('modele', type=Path)
    cli.add_argument('captures', type=Path)
    cli.add_argument('destination', type=Path)
    cli.add_argument('--ratio', type=float, default=.4)
    args = cli.parse_args()
    run(args.modele, args.captures, args.destination.resolve(), args.ratio)
