"""Minutage de l’exercice 720 × 1280. Les numéros commencent à zéro."""
import math
from functools import lru_cache

import cv2 as cv
import numpy as np

from relief import (H,W,clamp,ease,ramp,pop,script,cast,over,shift,blur,
                    develop,text_alpha,colours)

# Les entrées précèdent légèrement les accents de la voix.
CUES = [(2.88,4.82,'HABITUDES',580,151,-3.5),
        (4.82,7.11,'PENSÉES',515,177,2.0),
        (7.11,8.68,'ENTOURAGE',605,144,-2.5)]


def beat(t,cue):
    return math.exp(-((t-cue-.2)/.24)**2)


def headline(img,mask,fonts,pal,time,start,end,word):
    if not start<=time<end:
        return
    t=time-start
    phase=pop((t+(.085 if start==0 else .035))/.58)
    f=1-phase
    gone=ramp(time,end-.23,end)
    sc=1-.42*f-.11*gone+.017*math.sin(t*3)
    y=119+185*f-175*gone
    cast(img,fonts,pal,word,356-49*f,y,622,136,
         -2.5-9*f+2*gone,52*f,-25*f,sc,clamp((t+(.11 if start==0 else .04))*8)*(1-gone),
         (t-.10)/.81,back=mask,white=True,depth=10,velocity=-28*abs(f)-16*gone)
    if word=='CONSCIENCE':
        script(img,fonts,'de soi',147,246-39*gone,193,1-gone,-9,
               ramp(t,.20,.58),colour=pal[1])
    else:
        a=pop((t-.19)/.46)
        script(img,fonts,'autour de moi',355,798+46*(1-a)-53*gone,414,
               a*(1-gone),-6,ramp(t,.2,.58))


def observe(img,fonts,pal,t):
    if not 1.50<t<8.88:
        return
    # L'accroche se réduit et reste au-dessus des termes qui changent.
    open_in=pop((t-1.50)/.48)
    small=ramp(t,2.53,3.13)
    leave=ramp(t,8.50,8.81)
    for i,(start,end,word,w,h,angle) in enumerate(CUES):
        if not start<t<end+.15:
            continue
        age=t-start
        p=pop(age/.48)
        q=ramp(t,end-.115,end+.067)
        r=1-p
        # Pivot sur la ligne de lecture. Les mots montent et basculent en profondeur.
        scale=(1-.36*r)*(1-.16*q)*(1+.018*math.sin(3*age))
        spin=angle+(-1 if i==1 else 1)*8*r+3*q
        cy=930+131*r-76*q+4*math.cos(age*3)
        alpha=clamp(age*9)*(1-q)
        cast(img,fonts,pal,word,360+36*r*(i-1),cy,w,h,spin,-72*r+78*q,
             (1-i)*20*r,scale,alpha,(age-.08)/.79,
             depth=11,velocity=-30*max(abs(r),math.sin(math.pi*q)))
    # Ligne continue, sans curseur, icône ou parenthèses.
    w=516*(.67+.33*open_in)-215*small
    y=873+89*(1-open_in)-105*small-72*leave
    alpha=clamp(open_in)*(1-leave)
    art=ramp(t,2.69,3.07)
    cx=360-83*art
    script(img,fonts,'J’observe',cx,y,w,alpha,-5+2*small,ramp(t,1.50,1.94))
    if art:
        fade=ramp(t,7.00,7.10)
        enter=ramp(t,7.10,7.23)
        for word,k,d in [('mes',1-fade,-18*fade),('mon',enter,18*(1-enter))]:
            if k:
                script(img,fonts,word,cx+w/2+88,y+2-9*small+d,142,
                       alpha*k,-3,ramp(t,2.74,3.05),colour=(255,255,255))


@lru_cache(maxsize=2)
def sheet(fonts):
    rng=np.random.default_rng(161)
    y,x=np.mgrid[:375,:610]
    noise=rng.normal(0,3.7,y.shape)
    noise+=cv.resize(rng.normal(0,1.9,(25,38)),(610,375),interpolation=cv.INTER_CUBIC)
    stock=np.float32([255,251,242])*(.98-.00014*y+.018*np.cos(x/106))[:,:,None]
    stock+=noise[:,:,None]
    stock[42::29]*=.87
    stock[:,34:36]*=[1,.70,.67]
    edge=np.zeros(610)
    for n,height in [(12,5.6),(75,2.5),(300,1.4),(610,1)]:
        edge+=np.interp(np.arange(610),np.linspace(0,609,n),rng.normal(0,height,n))
    base=(y<118+edge).astype(np.float32)
    a=text_alpha(fonts,'Une conscience','kaushanscript')[6:-6,6:-6]
    over(stock[12:102,81:536],22,cv.resize(a,(455,90),interpolation=cv.INTER_AREA)/255.)
    glyphs=text_alpha(fonts,'INTUITIVE','anton')[6:-6,6:-6]
    return stock.astype(np.float32),base,cv.resize(glyphs,(490,154),interpolation=cv.INTER_AREA)/255.


def opposition(img,fonts,pal,t):
    if t<11.09:
        return
    p=pop((t-11.09)/.53)
    sc=.78+.22*p
    rip=ramp(t,13.96,14.18)
    y=893+320*(1-p)-17*rip
    angle=2.7-11*(1-p)
    card,mask,glyphs=sheet(fonts)
    card=card.copy()
    roi=img[565:]
    def paste(coverage,dy,turn):
        transform=cv.getRotationMatrix2D((305,187),angle+turn,sc)
        transform[:,2] += [55,y-752+dy]
        layer=cv.warpAffine(coverage,transform,(W,H-565))
        layer*=clamp(1.7*p)
        pixels=cv.warpAffine(card,transform,(W,H-565),borderMode=cv.BORDER_REPLICATE)
        over(roi,0,.70*blur(shift(layer,0,17),14))
        over(roi,pixels,layer)
    if rip<1:
        over(card[159:313,60:550],22,glyphs*ramp(t,11.28,11.46))
        strike=ramp(t,11.42,11.68)
        if strike>0:
            for j in range(5):
                path=np.int32([(39+528*k,264-55*k+math.sin(k*7+j*.28)*3+j*3)
                               for k in np.linspace(0,strike,90)])
                cv.polylines(card,[path],False,(205,25,28),7-j)
    if not rip:
        paste(np.ones_like(mask),0,0)
        return
    p=pop((t-13.96)/.45)
    cast(img,fonts,pal,'PROACTIVE',360,935+87*(1-p),570,166,-2.6-6*(1-p),
         -51*(1-p),0,.67+.33*p,clamp(p*1.6),(t-14.14)/.69,
         depth=13,velocity=29*abs(1-p))
    if rip<1:
        paste(1-mask,519*rip,-15*rip)
    paste(mask,0,0)


def frame(source,matte,fonts,t,name):
    pal=colours(name)
    punch=max(beat(t,c) for c in [0,1.55,2.88,4.82,7.11,9.22,11.11,14.01])
    # Le recadrage s'ouvre pendant le geste de la main.
    mid=ramp(t,1.38,1.94)-ramp(t,8.44,9.12)
    zoom=1.006+mid*(.047+.04*ramp(t,4.71,5.11)-.049*ramp(t,7,7.39))
    zoom+=.038*ramp(t,11.11,11.58)+.034*ramp(t,13.88,14.27)
    zoom+=.021*punch
    drop=73-67*mid-55*ramp(t,11.00,11.49)
    img,mask=develop(source,matte,pal,t,punch,zoom,drop)
    headline(img,mask,fonts,pal,t,0,1.64,'CONSCIENCE')
    observe(img,fonts,pal,t)
    headline(img,mask,fonts,pal,t,9.19,11.14,'LE MONDE')
    opposition(img,fonts,pal,t)
    return np.clip(img,0,255).astype(np.uint8)
