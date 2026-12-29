"""Titres en perspective, tranche, éclairage mobile et masque. Couleurs en RGB."""
import math
from functools import lru_cache
from pathlib import Path

import cv2 as cv
import numpy as np
from PIL import Image, ImageDraw, ImageFont

cv.setNumThreads(1)
W,H = 720,1280
PALETTES = {
    'braise': ['ff2e12','ff8129','ff360b','ae0c10','56041d','ff2c4d'],
    'azur': ['1260ff','74faff','00aaff','0546da','10136d','744cff']
}


def colours(name):
    return np.array([list(bytes.fromhex(v)) for v in PALETTES[name]], np.float32)


def clamp(v):
    return max(0., min(1.,v))


def ease(v):
    v = clamp(v)
    return v*v*(3-2*v)


def ramp(t,a,b):
    return ease((t-a)/(b-a))


def pop(u):
    u = clamp(u)
    return 1-(1-u)**3 * math.cos(5.4*u)


def blur(layer, radius):
    if radius < .32:
        return layer
    f = max(1,int(radius/2))
    if f == 1:
        return cv.GaussianBlur(layer,(0,0),radius)
    h,w = layer.shape[:2]
    small = cv.resize(layer,(max(1,w//f),max(1,h//f)),interpolation=cv.INTER_AREA)
    return cv.resize(cv.GaussianBlur(small,(0,0),radius/f),(w,h),interpolation=cv.INTER_LINEAR)


def over(rgb,colour,a):
    rgb[:] += (colour-rgb) * a[:,:,None]


@lru_cache(maxsize=48)
def text_alpha(folder, word, font):
    ft = ImageFont.truetype(str(Path(folder)/(font+'.ttf')),320)
    x,y,x1,y1 = ft.getbbox(word)
    img = Image.new('L',(x1-x+16,y1-y+16))
    ImageDraw.Draw(img).text((8-x,8-y),word,font=ft,fill=255)
    img = img.crop(img.getbbox())
    return np.pad(np.array(img),6)


def plane(mask, shape, cx, cy, width, height, spin, tilt, turn, scale, nudge=0):
    # Coins projetés depuis le repère local de la ligne, focale en pixels.
    rx,ry,rz = map(math.radians,(tilt,turn,spin))
    xx = np.array([-1.,1.,1.,-1.])*width*scale/2
    yy = np.array([-1.,-1.,1.,1.])*height*scale/2
    y,z = yy*math.cos(rx), yy*math.sin(rx)
    x,z = xx*math.cos(ry)-z*math.sin(ry), xx*math.sin(ry)+z*math.cos(ry)
    focal = 940/(940+z)
    dst = np.column_stack([cx+(x*math.cos(rz)-y*math.sin(rz))*focal,
                           cy+nudge+(x*math.sin(rz)+y*math.cos(rz))*focal])
    h,w=mask.shape
    src=np.float32([(6,6),(w-6,6),(w-6,h-6),(6,h-6)])
    return cv.warpPerspective(mask,cv.getPerspectiveTransform(src,np.float32(dst)),shape,
                              flags=cv.INTER_LINEAR)


def region(img,center,span):
    a=max(0,int(center-span))
    b=min(H,int(center+span))
    return img[a:b],a


def script(img,fonts,word,x,y,w,opacity=1.,angle=-5.,write=1.,colour=(255,253,248)):
    if opacity<=0 or write<=0:
        return
    raster = text_alpha(fonts,word,'kaushanscript')
    h = w*(raster.shape[0]-12)/(raster.shape[1]-12)
    canvas,top = region(img,y,h*.6+abs(angle)*w*.009+30)
    a = plane(raster,(W,len(canvas)),x,y-top,w,h,angle,0,0,1.).astype(np.float32)/255
    if write<1:
        a *= np.clip((x-w*.5+(w+30)*write-np.arange(W))/30,0,1)
    a *= opacity
    over(canvas,0,blur(np.roll(a,5,axis=0),6)*.90)
    over(canvas,colour,a)


def shift(a,dx,dy):
    return cv.warpAffine(a,np.float32([[1,0,dx],[0,1,dy]]),(a.shape[1],a.shape[0]))


def cast(img,fonts,pal,word,x,y,w,h,spin,tilt,turn,scale,opacity,sweep,
         back=None,white=False,depth=10,velocity=0):
    if opacity<=0 or scale<=0:
        return
    canvas,top = region(img,y,h*.58*scale+abs(spin)*w*.011*scale+62)
    texture = text_alpha(fonts,word,'anton')
    def project(dt):
        return plane(texture,(W,len(canvas)),x,y-top,w,h,spin,tilt,turn,scale,dt)
    a = project(0).astype(np.float32)/255
    if abs(velocity)>2:
        for step in [-.43,-.20,.20,.43]:
            a += project(step*velocity).astype(np.float32)/255
        a = blur(a*.2,min(4.,abs(velocity)*.07))
    if back is not None:
        opacity = opacity * (1-back[top:top+len(canvas)])
    glow,light,base,shade,side,_ = pal
    # Le biseau suit l'extérieur et les contreformes de chaque glyphe.
    dx = depth*(-.48+.014*turn)
    dy = depth*(1+.007*tilt)
    shell = a.copy()
    for j in range(1,depth+1):
        cv.max(shell,shift(a,dx*j/depth,dy*j/depth),shell)
    over(canvas,0,blur(shift(shell,0,13),10)*(.75*opacity))
    halo = blur(a,22)*.59 + blur(a,6)*.22
    canvas[:] += glow[None,None,:]*(halo*opacity)[:,:,None]
    u = np.arange(W,dtype=np.float32)[None,:]-x
    v = np.arange(len(canvas),dtype=np.float32)[:,None]-(y-top)
    f = np.clip(.5+(v-u*math.tan(math.radians(spin)))/(h*scale),0,1)
    # Gradient spéculaire le long de la surface, distinct du volume projeté.
    d = (u + .44*v - (sweep-.5)*w*1.65)/(w*.105)
    beam = np.exp(-d*d)
    side_light = np.clip(.28+cv.Sobel(shell,cv.CV_32F,1,0)*.14+.4*beam,0,1)
    for c in range(3):
        target = canvas[:,:,c]
        target += (side[c]+(base[c]-side[c])*side_light*.65-target)*(shell*opacity)
    soft = blur(a,1.35)
    edge = np.clip(-.45*cv.Sobel(soft,cv.CV_32F,0,1)-.21*cv.Sobel(soft,cv.CV_32F,1,0),-.6,.9)
    if white:
        light,base,shade = np.float32([255,255,255]),np.float32([255,253,251]),np.float32([177,192,215])
    for c in range(3):
        target = canvas[:,:,c]
        col = base[c]+(light[c]-base[c])*(1-f)**1.7+(shade[c]-base[c])*f**3
        col += edge*130 + beam*(255-col)*.62 + (1-f)**12*36
        target += (np.clip(col,0,255)-target)*(a*opacity)


@lru_cache(maxsize=1)
def grid():
    y,x=np.mgrid[0:H:8,0:W:8].astype(np.float32)
    return x,y


def develop(rgb,alpha,pal,time,impact,zoom,drop):
    # Caméra et cache partagent la même géométrie.
    tx,ty=357*(1-zoom),353*(1-zoom)+drop
    matrix=np.float32([[zoom,0,tx],[0,zoom,ty]])
    scene = cv.warpAffine(rgb,matrix,(W,H),flags=cv.INTER_CUBIC,borderMode=cv.BORDER_REFLECT_101)
    mask = cv.warpAffine(alpha,matrix,(W,H)).astype(np.float32)/255
    mask = np.clip((mask-.022)*1.095,0,1)
    x,y = grid()
    key = 122+86*math.sin(1.82*time)
    field = np.exp(-((x-key+.35*(y-370))/205)**2-((y-395)/420)**2)
    wash = np.exp(-((x-648)/285)**2-((y-325)/430)**2)
    bg = cv.resize((field[:,:,None]*(.26+.39*impact)*pal[0]+
                    wash[:,:,None]*(.24+.33*impact)*pal[5]), (W,H))
    result = cv.convertScaleAbs(scene,alpha=1.071,beta=-8).astype(np.float32)
    over(result,0,(1-mask)*.31)
    result += bg*(1-mask[:,:,None])
    rim = (1-blur(mask,12))*mask
    result += rim[:,:,None]*pal[0]*(.18+.29*impact)
    falloff = cv.resize(.38*np.exp(-((y-905)/213)**2),(W,H))
    over(result,0,falloff)
    return result,mask
