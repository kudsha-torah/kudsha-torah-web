import json,gzip,re,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../../s/siddur/')
idx=json.load(open(R+'b/index.json'))
B=[json.loads(gzip.decompress(open(R+f'b/{i}.wasm','rb').read())) for i in range(4)]
def G(p):
    v=B[idx[p]][p]; return json.loads(v) if isinstance(v,str) else v
H=open(R+'index.html',encoding='utf-8').read()
def jsobj(marker):
    i=H.index(marker)+len(marker)
    return json.JSONDecoder().raw_decode(H,i)[0]
DATA=jsobj('const DATA = ')
NX=jsobj('const NX=')
def words(t):
    t=re.sub(r'<small>.*?</small>',' ',t,flags=re.S); t=re.sub(r'<[^>]+>',' ',t)
    t=re.sub(r'[\u0591-\u05bd\u05bf-\u05c7]','',t).replace('\u05be',' ')
    t=re.sub(r'[^\u05d0-\u05ea ]',' ',t)
    return [w.replace('ו','').replace('י','') or w for w in t.split()]
def sh(w,n=3): return {tuple(w[i:i+n]) for i in range(max(1,len(w)-n+1))} if w else set()
EM=[]
for pi,pr in enumerate(DATA['prayers']):
    for si,s in enumerate(pr['sections']):
        for p in G(f'd/{pi}-{si}.json'):
            w=words(p['text'])
            EM.append(dict(p,pi=pi,si=si,w=w,s=sh(w)))
