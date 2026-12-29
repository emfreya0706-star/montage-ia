"""Étude de montage à 30 i/s. Les entrées sont des PNG et des masques locaux."""
import argparse
import csv
import math
import subprocess
from functools import lru_cache
from pathlib import Path

import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw, ImageFont

cv.setNumThreads(1)
W, H = 720, 1280
PAPER = (249, 249, 252)
LILAC = (255, 197, 200)  # BGR
DARK = (20, 12, 15)


def clip(v):
    return min(max(v, 0.), 1.)


def progress(t, start, seconds):
    v = clip((t - start) / seconds)
    return v * v * (3 - 2 * v)


def arrive(t, start, seconds):
    return 1 - (1 - clip((t - start) / seconds)) ** 4


@lru_cache(maxsize=100)
def letters(folder, name, word, w, h, weight):
    font = ImageFont.truetype(str(folder / (name + '.ttf')), 330)
    if name == 'inter':
        font.set_variation_by_axes([28, weight])
    x, y, r, b = font.getbbox(word)
    img = Image.new('L', (r - x + 12, b - y + 12))
    ImageDraw.Draw(img).text((6 - x, 6 - y), word, font=font, fill=255)
    img = img.crop(img.getbbox())
    if h is None:
        h = round(w * img.height / img.width)
    return np.array(img.resize((w * 2, h * 2), Image.Resampling.LANCZOS))


def blend(view, color, alpha):
    view[:] = view + (color - view.astype(np.float32)) * alpha[..., None]


class Shot:
    def __init__(self, rgb, matte, fonts, t):
        self.fonts = fonts
        self.t = t
        # Prolonger uniquement la partie supérieure du fond sans toucher au visage.
        self.img = cv.copyMakeBorder(rgb[:-76], 76, 0, 0, 0, cv.BORDER_REFLECT_101)
        self.alpha = cv.copyMakeBorder(matte[:-76], 76, 0, 0, 0, cv.BORDER_CONSTANT)
        self.cover = 1 - np.clip((self.alpha.astype(np.float32) - 6) / 232, 0, 1)

    def text(self, word, face, x, y, w, h=None, ink=PAPER, opacity=1.,
             angle=0., back=False, weight=620, softness=0., reveal=1.):
        if opacity <= 0 or reveal <= 0:
            return
        raster = letters(self.fonts, face, word, w, h, weight)
        height = raster.shape[0] / 2
        margin = int(8 + abs(math.sin(math.radians(angle))) * w + softness * 3)
        x0, y0 = max(0, int(x) - margin), max(0, int(y) - margin)
        x1 = min(W, int(x + w) + margin)
        y1 = min(H, int(y + height) + margin)
        if x1 <= x0 or y1 <= y0:
            return
        mat = cv.getRotationMatrix2D((w, height), angle, .5)
        mat[:, 2] += [x - x0 - w / 2, y - y0 - height / 2]
        a = cv.warpAffine(raster, mat, (x1 - x0, y1 - y0), flags=cv.INTER_LINEAR)
        if softness > .35:
            a = cv.GaussianBlur(a, (0, 0), softness)
        a = a.astype(np.float32) * (opacity / 255.)
        if reveal < 1:
            a *= np.clip((x + (w+24)*reveal - np.arange(x0, x1)) / 24, 0, 1)
        if back:
            a *= self.cover[y0:y1, x0:x1]
        roi = self.img[y0:y1, x0:x1]
        shadow = cv.GaussianBlur(a, (0, 0), 4) * .38
        blend(roi, DARK, shadow)
        blend(roi, ink, a)

    def headline(self, word, script, begin, finish):
        t = self.t
        p = arrive(t, begin, .55)
        out = progress(t, finish - .24, .24)
        if not p or out >= 1:
            return
        self.text(word, 'anton', 43 - 95*(1-p), 55+65*(1-p)-50*out, 634, 139,
                  opacity=progress(t, begin, .14)*(1-out), angle=8*(1-p),
                  back=True, softness=(1-p)*6+3*out)
        for row, (line, width) in enumerate(script):
            start = begin + .23 + .09*row
            f = arrive(t, start, .44)
            self.text(line, 'instrumentserif', 52, 210+row*70+22*(1-f)-22*out,
                      width, ink=LILAC, opacity=f*(1-out), reveal=progress(t, start, .31))

    def shade(self, amount):
        y = np.arange(580, 1220, dtype=np.float32)
        a = np.sin(np.pi*(y-580)/640)**2 * amount
        blend(self.img[580:1220], DARK, a[:, None])

    def list_items(self):
        t = self.t
        show = arrive(t, 1.63, .46)
        out = progress(t, 8.47, .32)
        if not show or out == 1:
            return
        self.shade(.62 * show * (1-out))
        y = 724 + 42*(1-show) - 43*out
        self.text('J’observe', 'instrumentserif', 128, y, 235, ink=LILAC,
                  opacity=show*(1-out))
        items = [(3.1, 'mes habitudes', 362), (5.08, 'mes pensées', 327),
                 (7.29, 'mon entourage', 379)]
        for i, (cue, word, width) in enumerate(items):
            p = arrive(t, cue, .42)
            if not p:
                continue
            opacity = p * (1-out)
            if i < 2:
                opacity *= 1 - .35 * progress(t, items[i+1][0], .25)
            top = y + 105 + i*84 + 26*(1-p)
            self.text(f'0{i+1}', 'inter', 132, top+11, 34, 21, LILAC,
                      opacity, weight=680)
            self.text(word, 'inter', 204+26*(1-p), top, width, opacity=opacity,
                      weight=570, softness=3*(1-p))
            if i < 2:
                py = int(y+170+i*84)
                length = round(455 * progress(t, cue, .5))
                if length:
                    blend(self.img[py:py+1, 130:130+length], PAPER,
                          np.full((1, length), opacity*.42, np.float32))

    def contrast(self):
        t = self.t
        entry = arrive(t, 11.15, .42)
        if not entry:
            return
        self.shade(.48*entry)
        y = 761+30*(1-entry)
        self.text('Une conscience', 'instrumentserif', 166, y, 388,
                  opacity=entry)
        cross = progress(t, 11.68, .33)
        shift = progress(t, 13.02, .45)
        a = arrive(t, 11.37, .34)
        self.text('INTUITIVE', 'anton', 107, 861+40*(1-a)-75*shift, 506, 139,
                  opacity=a*(1-shift), softness=5*shift)
        if cross and shift < 1:
            # Le trait suit le mot pendant sa sortie.
            line = np.zeros((H, W), np.uint8)
            y0 = 953-75*shift
            cv.line(line, (82, round(y0)), (round(82+556*cross), round(y0-41*cross)),
                    255, 10, cv.LINE_AA)
            blend(self.img[800:990], LILAC, line[800:990].astype(np.float32)*((1-shift)/255))
        p = arrive(t, 13.97, .43)
        if p:
            self.text('PROACTIVE', 'anton', 75, 860+55*(1-p), 570, 139, LILAC,
                      p, angle=-3*(1-p), softness=5*(1-p))

    def render(self):
        self.headline('CONSCIENCE', [('de soi', 177)], -.015, 1.70)
        self.list_items()
        self.headline('LE MONDE', [('autour', 151), ('de moi', 151)], 9.36, 11.21)
        self.contrast()
        return self.img


def compose(args, shot_type=Shot):
    if args.output.exists() or any((d / '.git').exists() for d in args.output.resolve().parents):
        raise ValueError('Utiliser une nouvelle destination privée hors dépôt')
    with (args.captures / 'images.csv').open(encoding='utf-8') as f:
        rows = list(csv.DictReader(f))
    if len(rows) != 457 or any(abs(float(r['temps_relatif_s']) - i/30) > .0001
                               for i, r in enumerate(rows)):
        raise ValueError('Calage spécifique à la prise de 457 images à 30 i/s')
    cmd = ['ffmpeg', '-v', 'error', '-n', '-f', 'rawvideo', '-pix_fmt', 'bgr24',
           '-s', '720x1280', '-framerate', '30', '-i', 'pipe:0', '-i', str(args.original),
           '-map', '0:v:0', '-map', '1:a:0', '-c:a', 'copy', '-c:v', 'libx264',
           '-preset', 'fast', '-threads', '3', '-crf', '15', '-vf',
           'scale=out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709',
           '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart',
           str(args.output)]
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as ff:
        for i, r in enumerate(rows):
            name = f'{i:06d}.png'
            img = cv.imread(str(args.captures / name))
            mask = cv.imread(str(args.masques / name), cv.IMREAD_GRAYSCALE)
            if img is None or mask is None or img.shape[:2] != (H, W) or mask.shape != (H, W):
                raise ValueError(f'Image ou masque manquant ou mal dimensionné à {i}')
            shot = shot_type(img, mask, args.polices, float(r['temps_relatif_s']))
            ff.stdin.write((shot.img if args.sans_titre else shot.render()).tobytes())
        ff.stdin.close()
        if ff.wait():
            raise RuntimeError('Encodage interrompu')


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    for name in ['original', 'captures', 'masques', 'polices', 'output']:
        cli.add_argument(name, type=Path)
    cli.add_argument('--sans-titre', action='store_true', help='Garder exactement le même cadrage sans habillage')
    compose(cli.parse_args())
