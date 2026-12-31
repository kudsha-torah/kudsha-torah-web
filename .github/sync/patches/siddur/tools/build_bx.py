import sys,json,re,collections,os
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from load import *
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','bx','')
inv=collections.defaultdict(set)
for k,p in enumerate(EM):
    for s in p['s']: inv[s].add(k)
def prefer(title):
    t=title; o=[]
    for key,ids in [('שחרית לחול',['preparatory','shacharit','shacharit-additions']),('השכמת',['preparatory']),('מנחה לחול',['mincha']),('ערבית לחול',['arvit']),('על המיטה',['bedtime']),
      ('קבלת',['shabbat-eve']),('ערבית לשבת',['shabbat-arvit']),('שחרית לשבת',['shabbat-shacharit']),('מוסף',['shabbat-mussaf']),('מנחה לשבת',['shabbat-mincha']),('הבדלה',['havdalah']),
      ('ברכת המזון',['brachot']),('ברכה אחרונה',['brachot']),('העומר',['omer']),('לבנה',['levana']),('הלל',['rosh-chodesh','festivals']),('ראש חודש',['rosh-chodesh'])]:
        if key in t: return {DATA['prayers'].index(p) for p in DATA['prayers'] if p['id'] in ids}
    return set()
stats={}
for n in ['ash','sf','chabad']:
    for k,pr in enumerate(NX[n]):
        secs=G(f'n/{n}-{k}.json'); pref=prefer(pr[0]); out={}
        for si,t in enumerate(secs):
            for li,line in enumerate(re.split(r'<br\s*/?>',t)):
                w=words(line)
                if len(w)<4: continue
                s=sh(w); cand=set().union(*[inv[x] for x in s if x in inv])
                C=[]
                for j in cand:
                    e=EM[j]; o=s&e['s']
                    if len(o)>=0.7*len(e['s']) or len(o)>=0.8*len(s): C.append((len(o),e['pi'] in pref,len(o)/len(e['s']),j,o))
                C.sort(key=lambda c:(-c[0],-c[1],-c[2],c[3]))
                got=set(); pick=[]
                while C:
                    best=max(C,key=lambda c:(len(c[4]-got),c[1],c[2],-c[3]))
                    if len(best[4]-got)<0.5*len(best[4]) or len(best[4]-got)<2: break
                    got|=best[4]; pick.append(best[3]); C.remove(best)
                if pick:
                    # order by position in the line
                    seq=[tuple(w[i:i+3]) for i in range(len(w))]
                    pos=lambda j:min((i for i,x in enumerate(seq) if x in EM[j]['s']),default=0)
                    pick.sort(key=pos)
                    out[f'{si}-{li}']=[[EM[j]['pi'],EM[j]['si'],EM[j]['id']] for j in pick]
        json.dump(out,open(OUT+f'{n}-{k}.json','w'),ensure_ascii=False,separators=(',',':'))
        stats[f'{n}-{k}']=len(out)
print(stats, sum(stats.values()))
