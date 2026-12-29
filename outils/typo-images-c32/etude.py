"""Deuxième composition. Voir reperes.md pour les sources temporelles."""
import argparse
import math
from functools import lru_cache
from pathlib import Path

import cv2 as cv
import numpy as np
from PIL import ImageFont

from composition import (Shot, W, PAPER, DARK, LILAC, progress, arrive,
                         clip, blend, compose, letters)

# Largeur de la composante blanche dans V31, images 239 à 252.
CURSOR = [80, 51, 36, 27, 21, 17, 14, 12, 10, 9, 8, 8, 7, 7]
CRIMSON = (44, 39, 182)
INK = (37, 30, 34)


@lru_cache(maxsize=3)
def glyphs(fonts, word, width):
    font = ImageFont.truetype(str(fonts / 'anton.ttf'), 220)
    k = width / font.getlength(word)
    for_letter = []
    for i, c in enumerate(word):
        if c != ' ':
            start = round(k * font.getlength(word[:i]))
            end = round(k * font.getlength(word[:i+1]))
            for_letter.append((c, start + 2, end - start - 4))
    return for_letter


def symbol(i, t):
    # Trois pictogrammes vectoriels indépendants du texte.
    im = np.zeros((240, 240), np.uint8)
    line = lambda a,b: cv.line(im, a, b, 255, 13, cv.LINE_AA)
    if i == 0:
        cv.ellipse(im, (120,120), (75,75), 0, -28, 271, 255, 13, cv.LINE_AA)
        line((120,45),(89,14))
        line((120,45),(90,79))
    elif i == 1:
        for j in range(8):
            a = j * math.pi / 4
            point = lambda r: (round(120+r*math.sin(a)), round(120+r*math.cos(a)))
            line(point(34), point(99 if j%2 == 0 else 75))
    else:
        for x in [77,157]:
            cv.circle(im, (x,86), 31, 255, 13, cv.LINE_AA)
            cv.ellipse(im, (x,183), (51,42), 0, 180, 360, 255, 13, cv.LINE_AA)
    rotation = [50 * (1-t), -70 * (1-t), 0][i]
    return cv.warpAffine(im,cv.getRotationMatrix2D((120,120),rotation,t),(240,240))


@lru_cache(maxsize=1)
def paper():
    rng = np.random.default_rng(26)
    y, x = np.mgrid[0:400,0:620]
    grain = rng.normal(0, 3.6, y.shape)
    grain += cv.resize(rng.normal(0, 1.7, (20, 31)), (620,400), interpolation=cv.INTER_CUBIC)
    tone = 1 - .00017*y + .03*np.cos(x/104)
    card = np.clip(tone[:,:,None]*np.array([236,242,247])+grain[:,:,None],0,255).astype('uint8')
    for line in range(54,400,32):
        cv.line(card,(0,line),(619,line),(201,200,202),1,cv.LINE_AA)
    cv.line(card,(40,0),(40,399),(173,168,211),1)
    edge = np.zeros(620)
    for n, height in [(11,6),(75,2.3),(250,1.1),(620,.9)]:
        edge += np.interp(np.arange(620),np.linspace(0,619,n),rng.normal(0,height,n))
    upper = (y < (129+edge)).astype(np.float32)
    holes = np.ones_like(upper)
    for i in range(20,620,29):
        cv.circle(holes,(i,11),5,0,-1)
        cv.rectangle(holes,(i-1,0),(i+1,9),0,-1)
    return card, upper, holes


class Study(Shot):
    def opening(self):
        # V29 : lettres décalées fixées sur une ligne. V30 : profondeur.
        t = self.t
        leave = progress(t,1.48,.24)
        if t >= 1.72:
            return
        delays = [0,3,5,1,4,7,3,5,2,0]
        for i, (letter,x,w) in enumerate(glyphs(self.fonts,'CONSCIENCE',640)):
            age = t - delays[i]/30
            p = arrive(age, -.04, .47)
            dy = (1-p) * (63 if i%2 else -52)
            self.text(letter,'anton',40+x,55+dy-56*leave,w,138,
                      opacity=progress(age,-.04,.13)*(1-leave),
                      angle=(1-p)*(7 if i%2 else -7),back=True,softness=5*(1-p)+3*leave)
        self.text('de soi','instrumentserif',49,210-18*leave,178,ink=LILAC,
                  opacity=1-leave,reveal=progress(t,.29,.37))

    def observe(self):
        # V27 : un seul point parcourt le mot et vient le ponctuer.
        t = self.t
        p = progress(t,1.69,14/30)
        fade = 1-progress(t,8.42,.3)
        if t <= 1.69 or fade == 0:
            return
        self.shade(.59 * fade * p)
        self.text('J’observe','instrumentserif',208,757,282,ink=PAPER,
                  reveal=p,opacity=fade)
        cx = int(195 + 309*p)
        cy = int(818-44*math.sin(math.pi*p))
        y, x = np.mgrid[680:900,85:635]
        r = (x-cx)**2+(y-cy)**2
        glow = np.exp(-r/900) * (1-.9*p**6)
        trail = np.exp(-((y-cy)/2)**2-((x-cx)/54)**2)*(x<cx)*math.sin(math.pi*p)
        area = self.img[680:900,85:635]
        blend(area,LILAC,np.clip(.65*glow+trail,0,1)*fade)
        blend(area,PAPER,np.clip(9-np.sqrt(r),0,1)*fade)
        # V33 : pivot. V28 : la dernière partie de la phrase rejoint la ligne.
        for i,(start,end,first,last,width) in enumerate([
                (2.91,4.47,'mes','habitudes',318),
                (4.85,6.37,'mes','pensées',267),
                (7.10,8.59,'mon','entourage',328)]):
            if not start < t < end+.15:
                continue
            a = arrive(t,start,.23)
            p = arrive(t,start+.17,.24)
            b = progress(t,end,.15)
            alpha = (1-b)*fade
            self.text(first,'inter',72,909+18*(1-a)-20*b,116,opacity=a*alpha,weight=610)
            x = 257
            self.text('(','inter',208,877,18,78,LILAC,alpha*a,weight=410)
            self.text(')','inter',288,877,18,78,LILAC,alpha*a,weight=410)
            icon = cv.resize(symbol(i,a),(58,58),interpolation=cv.INTER_AREA)
            blend(self.img[888:946,x-29:x+29],LILAC,icon.astype(np.float32)*alpha/255)
            if p:
                self.text(last,'inter',324,890+(0,0,8)[i]+(1-p)*32-20*b,width,
                          opacity=p*alpha,weight=630,softness=(1-p)*4)
            # V31 : largeur mesurée à 24 i/s, évaluée sur l'horloge de sortie.
            u = (t-start-.19)*24
            if u>0:
                w = round(np.interp(u,np.arange(len(CURSOR)),CURSOR)*.66)
                x = 335 + width - w + 5
                blend(self.img[891:944,x:x+w],LILAC,
                      np.full((53,w),alpha*(1-progress(u,10,4)),np.float32))

    def world(self):
        # Deux plans encadrent le geste, avec une légère inclinaison opposée.
        t = self.t
        if not 9.38 < t < 11.21:
            return
        p = arrive(t,9.38,.5)
        out = progress(t,10.99,.22)
        self.text('LE MONDE','anton',40+90*(1-p),54+46*(1-p)-38*out,640,140,
                  opacity=p*(1-out),angle=-9*(1-p)-1.1,back=True,softness=6*(1-p))
        self.text('autour de moi','instrumentserif',166,780+45*(1-p)-22*out,
                  388,opacity=(1-out)*progress(t,9.62,.2),angle=2.4,
                  reveal=progress(t,9.60,.34))

    def paper_cut(self):
        # V26 : haut stable, morceau détaché et mot révélé.
        # V32 : échange direct sans état numérique ou lexical parasite.
        t = self.t
        if t < 11.12:
            return
        p = arrive(t,11.12,.45)
        if p == 0:
            return
        self.shade(.48*p)
        card,upper,holes = paper()
        cy = 900 + (1-p)*245
        def paste(texture, mask, angle, offset, zoom=1.):
            mat = cv.getRotationMatrix2D((310,200), angle, zoom)
            mat[:,2] += [50, cy-200-590+offset]
            size = (W,690)
            shape = cv.warpAffine(mask,mat,size)
            texture = cv.warpAffine(texture,mat,size,borderMode=cv.BORDER_REPLICATE)
            roi = self.img[590:]
            blur = cv.GaussianBlur(shape,(0,0),12)
            shadow = np.zeros_like(blur)
            shadow[18:] = blur[:-18]
            blend(roi,DARK,shadow*.75*p)
            blend(roi,texture,shape*p)
        # Le rouge n'arrive qu'au moment du mot prononcé.
        rip = progress(t,14.02,.17)
        if rip:
            self.text('PROACTIVE','anton',80,867+24*(1-rip),560,153,
                      ink=(100,95,255),opacity=clip(rip*2),angle=1.4,softness=4*(1-rip))
        top = card.copy()
        def stamp(image,word,face,x,y,w,h,color,strength):
            letter = cv.resize(letters(self.fonts,face,word,w,h,600),(w,h),
                               interpolation=cv.INTER_AREA)
            blend(image[y:y+h,x:x+w],color,letter.astype(np.float32)*strength/255)
        stamp(top,'Une conscience','instrumentserif',94,32,432,73,INK,1)
        if rip < 1:
            stamp(top,'INTUITIVE','anton',72,181,481,144,INK,progress(t,11.31,.22))
            strike = progress(t,11.49,.26)
            if strike:
                for j in range(3):
                    trail = np.array([(int(38+542*q),int(278-40*q+3*math.sin(q*7)+4*j))
                                      for q in np.linspace(0,strike,100)],np.int32)
                    cv.polylines(top,[trail],False,CRIMSON,8-j,cv.LINE_AA)
        angle = -1.3+7*(1-p)
        if rip==0:
            paste(top,holes,angle,0)
        else:
            if rip < 1:
                paste(top,1-upper,angle-8*rip,490*rip)
            paste(top,upper*holes,angle,-12*rip)

    def render(self):
        self.opening()
        self.observe()
        self.world()
        self.paper_cut()
        return self.img


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ['original', 'captures', 'masques', 'polices', 'output']:
        parser.add_argument(field,type=Path)
    parser.add_argument('--sans-titre',action='store_true')
    compose(parser.parse_args(), Study)
