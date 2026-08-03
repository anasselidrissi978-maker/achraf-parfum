import os, sys, json, subprocess
from PIL import Image
sys.path.insert(0,'/tmp/apv2/data')
from mapping import M, EDITORIAL

SRC="/sessions/busy-relaxed-turing/mnt/achrafprfum"
OUT="/tmp/apv2/public/img"
os.makedirs(OUT+"/products",exist_ok=True)
os.makedirs(OUT+"/editorial",exist_ok=True)

files = sorted([f for f in os.listdir(SRC) if f.endswith('.jpeg')])
assert len(files)==82, len(files)

def dominant(im, n=5):
    small = im.convert('RGB').resize((80,80))
    q = small.quantize(colors=8, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    counts = sorted(q.getcolors(), reverse=True)
    out=[]
    for cnt,idx in counts[:n]:
        r,g,b = pal[idx*3:idx*3+3]
        out.append((r,g,b,cnt))
    return out

def hexc(c): return '#%02x%02x%02x'%(c[0],c[1],c[2])

manifest={}
for row in M:
    i = row[0]
    f = files[i-1]
    im = Image.open(os.path.join(SRC,f))
    W,H = im.size
    if i in EDITORIAL:
        name=EDITORIAL[i]
        im.convert('RGB').resize((1200,int(1200*H/W)), Image.LANCZOS).save(f"{OUT}/editorial/{name}.jpg", quality=88, optimize=True)
        continue
    slug = row[1]
    if not slug: continue
    crop = row[8]
    d=f"{OUT}/products/{slug}"
    os.makedirs(d,exist_ok=True)
    # full comparison
    im.convert('RGB').resize((1400,int(1400*H/W)), Image.LANCZOS).save(f"{d}/compare.jpg", quality=86, optimize=True)
    # hero = left crop
    if crop >= 0.999:
        hero = im
    else:
        hero = im.crop((0,0,int(W*crop),H))
    hw,hh = hero.size
    tw = 1000
    hero.convert('RGB').resize((tw,int(tw*hh/hw)), Image.LANCZOS).save(f"{d}/hero.jpg", quality=88, optimize=True)
    # square thumb (center-ish of the crop)
    # card : portrait 4:5, recadre autour du flacon (biais droite)
    ar = 0.8
    cw = min(hw, hh*ar); ch = cw/ar
    if ch > hh: ch = hh; cw = ch*ar
    cx = hw*0.56
    left = int(max(0, min(hw-cw, cx-cw/2)))
    top = int(max(0, (hh-ch)*0.35))
    hero.crop((left,top,left+int(cw),top+int(ch))).convert('RGB').resize((800,1000), Image.LANCZOS).save(f"{d}/card.jpg", quality=88, optimize=True)
    cols = dominant(hero)
    manifest[slug]={"colors":[hexc(c) for c in cols], "w":hw,"h":hh}

json.dump(manifest, open("/tmp/apv2/data/colors.json","w"), indent=1)
print("products:",len(manifest))
