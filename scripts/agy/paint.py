"""Trusted reusable painters. Episode inputs are data, never Python or shell."""
import sys, math, json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw
src, planfile, out, mode = sys.argv[1:]
src, out = Path(src)/'scripts', Path(out)
plan = json.loads(Path(planfile).read_text(encoding='utf8'))
white = plan['style']=='B9'
sys.path.insert(0, str(src if white else src/'b15'))
if white:
    import b9_sketch_kit as kit
else:
    from canvas import Art, sk
people={p['alias']:p for p in plan['people']}
ink='25212b'
def oval(x,y,w,h):
    return [(x+w*math.cos(i*math.pi/20),y+h*math.sin(i*math.pi/20)) for i in range(41)]
def rect(x,y,w,h):
    return [(x,y),(x+w,y),(x+w,y+h),(x,y+h),(x,y)]
def ease(t):
    x=max(0,min(1,t))
    return x*x*(3-2*x)
def geometry(o,point=0,blink=False):
    k=o['kind']
    c=o.get('color','f1a454')
    if k=='path':
        yield o['points'],None,c,o['size']
        return
    shapes=[]
    def add(p,f=None,line=ink,w=2):
        shapes.append((p,f,line,w))
    if k=='actor':
        p=people[o['actor']]
        hair='352636'
        add([(-12,23),(-16,48),(-24,48)],None,ink,3)
        add([(12,23),(16,48),(24,48)],None,ink,3)
        add([(-14,-5),(-29,4),(-22,17)],None,ink,3)
        add([(14,-5),(29,4-12*point),(36+11*point,18-33*point)],None,ink,3)
        add([(-15,-11),(15,-11),(20,26),(-20,26),(-15,-11)],p['shirt'])
        if p['hair']=='bun':add(oval(-19,-40,11,10),hair)
        add(oval(0,-28,24,22),'ffdcaf')
        if p['hair']=='wave':add([(-23,-24),(-26,-42),(-9,-55),(16,-48),(25,-29),(4,-39),(-8,-32),(-23,-24)],hair)
        elif p['hair']=='crop':add([(-23,-30),(-19,-49),(-3,-46),(10,-54),(23,-32),(0,-41),(-23,-30)],hair)
        else:add([(-23,-29),(-19,-45),(0,-52),(20,-44),(24,-30),(6,-39),(-3,-44),(-10,-36),(-23,-29)],hair)
        for x in [-7,10]:
            add([(x-2,-27),(x+2,-27)] if blink else [(x,-29),(x,-25)],None,ink,2.8)
        h={'sad':-22,'happy':-14,'wow':0}[o['mood']]
        add([(-5,-18),(1,h),(7,-18)] if h else oval(2,-17,3,4))
    elif k=='jar':
        add([(-28,-37),(-28,-26),(-37,-17),(-37,40),(-30,47),(30,47),(37,40),(37,-17),(28,-26),(28,-37),(-28,-37)],'d9ece4')
        add(rect(-35,-48,70,13),c)
        add([(-27,-10),(-27,12)],None,'7b9292')
        add(rect(-18,-6,44,29),'fffaf1')
        add([(-6,7),(1,14),(15,0)],None,'b83433',3)
    elif k=='coin':
        add(oval(0,0,46,46),c,'ac4229',3)
        add(oval(0,0,36,36),None,'c9652f',2)
        add([(-10,-10),(2,-21),(2,20)],None,ink,4)
        add([(-11,20),(15,20)],None,ink,4)
    elif k=='bag':
        add([(-21,-18),(-20,-37),(-12,-47),(12,-47),(20,-37),(21,-18)])
        add([(-36,-20),(36,-20),(43,46),(-43,46),(-36,-20)],c)
        add([(-17,6),(0,24),(18,6)],None,ink,3)
    elif k=='box':
        add(rect(-45,-34,90,72),c)
        add(rect(-8,-34,16,31),'ffe1a1')
        add(rect(-35,12,29,16),'fff9ec')
    elif k=='bar':
        add(rect(-17,-50,34,100),c)
    factor=o['size']/100
    for pts,fill,color,w in shapes:
        yield [(x*factor,y*factor) for x,y in pts],fill,color,max(1.7,w*factor)

def state(sc,o,t):
    x,y=o['at']; scale=1;pose=0;cursor=False
    for m in sc['events']:
        if m['target']!=o['id'] or t<m['at']: continue
        v=min(1,(t-m['at'])/m['duration'])
        q=ease(v)
        if m['type'] in ('drag','move'):
            if m['type']=='drag':
                cursor=v<1
                q=ease((v-.15)/.70)
            x+=(m['to'][0]-x)*q
            y+=(m['to'][1]-y)*q
        elif m['type']=='point':pose=math.sin(math.pi*q)
        elif m['type']=='bounce':y-=28*math.sin(math.pi*q)
        elif m['type']=='pop':scale=1+.16*math.sin(math.pi*q)
    return x,y,scale,pose,cursor

def prep(sc):
    strokes=[]
    sc['byId']={o['id']:o for o in sc['objects']}
    for m in sc['strokes']:
        o=sc['byId'][m['target']]
        x,y=o['at']
        if o['kind']=='label':
            h=o['size']
            w,paths=kit.layout_rounded_text(o['text'],0,0,h)
            if w>2*min(x-14,526-x):raise ValueError('Label terlalu lebar '+o['id'])
            lines=[([(a+x-w/2,b+y-h/2) for a,b in p],o.get('color',ink),max(1.7,h*.09)) for p in paths]
        else:
            lines=[([(a+x,b+y) for a,b in p],c,w) for p,f,c,w in geometry(o)]
        lengths=[max(5,sum(math.dist(a,b) for a,b in zip(p,p[1:])))**.74 for p,c,w in lines]
        start=sc['start']+m['at']
        pen=kit.SerialPen(strokes,sc['id'],start)
        elapsed=0
        budget=m['duration']-.01*len(lines)
        if budget<0:raise ValueError('Perpanjang durasi pena '+o['id'])
        for (p,c,w),length in zip(lines,lengths):
            elapsed+=.01+budget*length/sum(lengths)
            end=start+elapsed
            if end-pen.t<.008:raise ValueError('Perpanjang durasi pena '+o['id'])
            pen.add_path(o['id'],p,(end-pen.t)*.91,lift=0,color=tuple(bytes.fromhex(c)),width=w,wobble=.26)
            pen.t=round(end,4)
    return strokes

if white:
    rows=[]
    for sc in plan['scenes']:
        sc['ink']=prep(sc)
        rows.extend(sc['ink'])
    f=out/'strokes.json'
    f.write_text(json.dumps(rows))
    subprocess.run([sys.executable,str(src/'b9_check_stroke_schedule.py'),str(f),'--report',str(out/'schedule.json')],check=True)

def board(sc,t):
    im=Image.new('RGB',(1080,1920),'white')
    draw=ImageDraw.Draw(im)
    for s in sc['ink']:
        if s['start']>t: break
        o=sc['byId'][s['gid']]
        x,y,*_=state(sc,o,t-sc['start'])
        v=(t-s['start'])/(s['end']-s['start'])
        u=t if v>=1 else s['start']+(s['end']-s['start'])*(.48*v+.52*ease(v))
        kit.draw_stroke(draw,s,u,(x-o['at'][0],y-o['at'][1]),ss=2)
    for o in sc['objects']:
        x,y,_,_,drag=state(sc,o,t-sc['start'])
        if drag:
            r=o['size']/2+6
            kit.draw_handles(draw,(x-r,y-r,2*r,2*r),2)
            kit.draw_cursor(draw,x+o['size']*.46,y,'arrow',2)
    return im

def story(sc,t):
    a=Art(2,True)
    a.bg('fff3d9')
    a.o(258,438,223,239,'f7e5c4',0)
    a.b(0,646,540,314,'eed4ac',0)
    a.l((0,647),(540,647),w=2,c='cda373')
    local=t-sc['start']
    z=1+(sc['zoom']-1)*ease(local/(sc['end']-sc['start']))
    with a.at(270*(1-z),420*(1-z),z):
        for o in sc['objects']:
            x,y,r,pose,_=state(sc,o,local)
            k=o['kind']
            if any(ev['target']==o['id'] and ev['type']=='pop' and ev['at']>local for ev in sc['events']):continue
            with a.at(x,y,r):
                if k in ('label','price'):
                    text=o['text'] if k=='label' else 'Rp'+format(o['amount'],',').replace(',','.')
                    a.txt(0,o['size']*.32,text,o['size']*1.2,c=o.get('color',ink),n=1,align=.5,sl=0,maxw=min(440,2*min(x-18,522-x)))
                    continue
                shapes=list(geometry(o,pose,local%2.8>2.66))
                for p,f,c,w in shapes:
                    if f:a.f('593d2e33',*[(px+4,py+6) for px,py in p],w=0)
                for p,f,c,w in shapes:
                    if f:a.f(f,*p,w=w,ink=c)
                    else:a.l(*p,w=w,c=c)
    return Image.frombytes('RGBA',(1080,1920),a.snap().toarray(colorType=sk.ColorType.kRGBA_8888_ColorType).tobytes()).convert('RGB')

bands={}
def frame(sc,t):
    im=board(sc,t) if white else story(sc,t)
    cap=next((c['text'] for c in plan['captions'] if c['start']<=t<c['end']),None)
    if cap:
        if cap not in bands:
            if white:
                tmp=Image.new('RGB',(1080,1920),'white')
                kit.paint_b9_caption(tmp,cap)
                bands[cap]=tmp.crop((0,1560,1080,1662))
            else:
                a=Art(2,True)
                a.bg('eed4ac')
                a.txt(270,820,cap,36,c=ink,n=1,sl=0,align=.5,maxw=444)
                bands[cap]=Image.frombytes('RGBA',(1080,1920),a.snap().toarray(colorType=sk.ColorType.kRGBA_8888_ColorType).tobytes()).convert('RGB').crop((0,1560,1080,1710))
        im.paste(bands[cap],(0,1560))
    return im

if mode=='sheet':
    scenes=plan['scenes']
    scenes=scenes[:100]
    im=Image.new('RGB',(810,480*len(scenes)),'white')
    for i,sc in enumerate(scenes):
        for j,p in enumerate([.28,.63,.95]):
            t=sc['start']+(sc['end']-sc['start'])*p
            im.paste(frame(sc,t).resize((270,480),Image.Resampling.LANCZOS),(j*270,i*480))
    im.save(out/'sheet.jpg',quality=95)
else:
    proc=subprocess.Popen(['ffmpeg','-v','error','-n','-f','image2pipe','-vcodec','mjpeg','-r','30','-i','pipe:0','-i',str(out/'stereo.wav'),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(out/'candidate.mp4')],stdin=subprocess.PIPE)
    try:
        idx=0
        for n in range(round(plan['duration']*30)):
            t=(n+.5)/30
            while t>=plan['scenes'][idx]['end']:idx+=1
            frame(plan['scenes'][idx],t).save(proc.stdin,format='JPEG',quality=97,subsampling=0)
    finally:
        proc.stdin.close()
        code=proc.wait()
    sys.exit(code)
