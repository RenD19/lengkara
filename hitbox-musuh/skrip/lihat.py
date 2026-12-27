import sys
from PIL import Image,ImageDraw,ImageFont
from pose import POSE
S=3;U=52
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',18)
def bingkai(k):
    f,w,h,i,ax,ay,hd=POSE[k];im=Image.open(f).convert('RGBA')
    if w is None:w,h=im.size
    im=im.crop((i*w,0,i*w+w,h))
    if hd>0:im=im.transpose(Image.FLIP_LEFT_RIGHT);ax=w-ax
    bb=im.getchannel('A').point(lambda v:255*(v>90)).getbbox()
    return im,ax,ay,bb
def kartu(k,kotak=None):
    im,ax,ay,bb=bingkai(k)
    import math
    x0=math.floor((bb[0]-ax)/U*2-1)/2;x1=math.ceil((bb[2]-ax)/U*2+1)/2;y1=math.ceil((ay-bb[1])/U*2+1)/2;y0=math.floor((ay-bb[3])/U*2-.5)/2
    W=int((x1-x0)*U*S);H=int((y1-y0)*U*S);o=Image.new('RGBA',(W,H+26),(60,70,90,255));X=lambda x:(x-x0)*U*S;Y=lambda y:26+(y1-y)*U*S
    s=im.resize((im.width*S,im.height*S),0);o.alpha_composite(s.crop((0,0,s.width,s.height)),(0,0)) if 0 else o.paste(s,(int(X(0)-ax*S),int(Y(0)-ay*S)),s)
    d=ImageDraw.Draw(o,'RGBA')
    v=x0
    while v<=x1:
        d.line([(X(v),26),(X(v),H+26)],fill=(255,255,255,150 if v==int(v) else 60),width=1);d.text((X(v)+2,26),f'{v:g}',font=F,fill=(255,255,0));v+=.5
    v=y0
    while v<=y1:
        d.line([(0,Y(v)),(W,Y(v))],fill=(255,255,255,150 if v==int(v) else 60),width=1);d.text((2,Y(v)-20),f'{v:g}',font=F,fill=(0,255,255));v+=.5
    for z,(a,b,c,e) in (kotak or {}).items():
        d.rectangle([X(a),Y(e),X(c),Y(b)],outline={'badan':(80,255,120),'inti':(255,210,60),'kebal':(255,90,90)}[z.split('-')[0]]+(255,),width=5)
    d.rectangle([0,0,W,25],fill=(0,0,0,255));d.text((4,2),k,font=F,fill=(255,255,255));return o
def lembar(L,out,lebar=1900,kotak={}):
    x=y=t=0;P=[]
    for k in L:
        c=kartu(k,kotak.get(k))
        if x+c.width>lebar:x=0;y+=t+10;t=0
        P.append((c,x,y));x+=c.width+10;t=max(t,c.height)
    o=Image.new('RGB',(lebar,y+t),(20,20,20))
    for c,x,y in P:o.paste(c,(x,y))
    o.save(out)
if __name__=='__main__':
    K=list(POSE);lembar(K[:9],'a.png');lembar(K[9:15],'b.png');lembar(K[15:],'c.png')
    for k in K:
        im,ax,ay,bb=bingkai(k);print(k,[round(v,2) for v in((bb[0]-ax)/U,(ay-bb[3])/U,(bb[2]-ax)/U,(ay-bb[1])/U)])
