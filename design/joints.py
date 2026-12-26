from lib import *
h=.8
def arc(cx,cz,r,a0,a1,n=14): return [(cx+r*math.cos(math.radians(a0+(a1-a0)*i/n)),cz+r*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def finger(n,d):
    p=[];s=2*h/n
    for i in range(n):
        x=d if i%2==0 else -d; p+=[(x,-h+i*s),(x,-h+(i+1)*s)]
    return p
J=dict(software=[(1.15,-h),(1.3,-.14),(-1.3,.14),(-1.15,h)], web=finger(5,.7), mobile=[(0,-h),(0,-.3),(.9,-.3),(.9,.3),(0,.3),(0,h)],
 design=[(-.75+1.5*(1-math.cos(math.pi*(1-i/28)))/2,-h+2*h*i/28) for i in range(29)],
 ai=[(.45 if i%2==0 else -.45,-h+2*h*i/8) for i in range(9)],
 commerce=[(1,-h),(1,0),(-1,0),(-1,h)], cloud=[(0,-h),(0,-.5)]+arc(.35,0,.5,-90,90)+[(0,.5),(0,h)], consulting=[(-.7,-h),(.9,0),(-.7,h)])
s=reset(720,440,40); cam(28,30,6.6); lights()
gr=mat('gr','#71875b',.34,0,.5,.08,60);iv=mat('iv','#ece9da',.35,0,.5,.08,60);bl=mat('bl','#1531b8',.45,0,.2,.12,25,patch='#2b48c9')
for n,c in J.items():
    a,b=pair(c,9,1.6,1.6,gr,iv,bl,.02)
    for f in range(8):
        g=1.0*(1-f/7)**1.3; a.location.x=-g; b.location.x=g; render('out/j-%s-%d.png'%(n,f))
    for o in(a,b): bpy.data.objects.remove(o)
