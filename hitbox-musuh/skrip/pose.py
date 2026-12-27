# id: (berkas, lebar bingkai, tinggi, bingkai, ax, ay, hadap asli)
import os
D=os.environ.get('PERMAINAN',os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../permainan'))+'/'
P1=D+'duel-pertama/sprite/';P2=D+'duel-werewolf/sprite/';P3=D+'duel-gunung/sprite/';P4=D+'duel-kawah/sprite/'
POSE={
'boneka':(P1+'halaman-boneka.png',76,62,0,34,60,-1),
'archer':(P1+'archer-siaga.png',144,88,0,72,87,-1),
'petarung':(P1+'goblin-siaga.png',112,88,0,67,87,-1),
'shaman-darat':(P1+'shaman-siaga.png',176,128,0,92,123,-1),
'shaman-terbang':(P1+'shaman-terbang.png',208,128,0,108,123,-1),
'shaman-jatuh':(P1+'shaman-jatuh.png',208,128,3,108,123,-1),
'direwolf':(P2+'dire-wolf.png',192,128,0,92,116,1),
'direwolf-lompat':(P2+'dire-wolf.png',192,128,2,92,64,1),
'moonguard':(P2+'moon-guard.png',192,128,0,87,118,1),
'raja-crossbow':(P2+'raja-crossbow.png',245,153,0,96,150,1),
'raja-cakar':(P2+'cakar-siaga.png',320,190,0,150,186,1),
'hawk':(P3+'hawk.png',192,128,4,103,72,1),
'griffin-darat':(P3+'griffin.png',192,128,0,94,116,1),
'griffin-terbang':(P3+'griffin.png',192,128,4,100,70,1),
'wyvern-darat':(P3+'wyvern.png',192,256,0,120,230,1),
'wyvern-terbang':(P3+'wyvern.png',192,256,3,112,138,1),
'ren-ksatria':(P4+'ksatria.png',119,142,0,59,140,-1),
'ren-naga':(P4+'naga.png',176,185,0,88,92,-1),
'ren-berserk':(P4+'berserk.png',None,None,0,188,130,-1),
}
