from PIL import Image; import glob,os,sys
O='/home/claude/sarwerk/public/render/'; 
def has(p): return os.path.exists('out/'+p)
for p in 'ab':
    if has(f'hero-{p}.png'):
        i=Image.open(f'out/hero-{p}.png'); i.save(O+f'hero-{p}.webp',quality=82,method=6); i.resize((1300,560),Image.LANCZOS).save(O+f'hero-{p}-s.webp',quality=80,method=6)
for k in range(4):
    if has(f'span-{k}.png'): Image.open(f'out/span-{k}.png').save(O+f'span-{k}.webp',quality=80,method=6)
for n in 'software web mobile design ai commerce cloud consulting'.split():
    if has(f'j-{n}-7.png'):
        s=Image.new('RGBA',(720,440*8)); [s.paste(Image.open(f'out/j-{n}-{f}.png'),(0,440*f)) for f in range(8)]; s.save(O+f'joint-{n}.webp',quality=78,method=5)
def crop(n,w,h,cy=.5):
    if not has(n+'.png'): return
    i=Image.open(f'out/{n}.png').convert('RGB'); W,H=i.size; r=w/h
    if W/H>r: nw=int(H*r); i=i.crop(((W-nw)//2,0,(W+nw)//2,H))
    else: nh=int(W/r); y=int((H-nh)*cy); i=i.crop((0,y,W,y+nh))
    i.resize((w,h),Image.LANCZOS).save(O+n+'.jpg',quality=86)
crop('work-hut',1600,1200);crop('work-parts',1600,800,.0);crop('work-bakery',1200,1500)
a,b=(Image.open(f'out/hero-{p}.png') for p in 'ab')
og=Image.new('RGBA',(2600,1120),'#b1c09f'); og.alpha_composite(a,(0,0)) ; t=Image.new('RGBA',og.size); t.paste(b,(150,40)); og=Image.alpha_composite(og,t).transpose(0)
og.crop((234,0,2367,1120)).resize((1200,630),Image.LANCZOS).convert('RGB').save(O+'og.jpg',quality=88)
