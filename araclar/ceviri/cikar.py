import re, json, sys, glob
import os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../src/')
def strings(code):
    i=0; n=len(code); out=[]
    while i<n:
        c=code[i]
        if code.startswith('//',i): i=code.find('\n',i); i=n if i<0 else i; continue
        if code.startswith('/*',i): i=code.find('*/',i)+2; continue
        if c in "'\"":
            j=i+1; buf=''
            while j<n and code[j]!=c:
                if code[j]=='\\': buf+=code[j:j+2]; j+=2; continue
                buf+=code[j]; j+=1
            out.append(('s',buf)); i=j+1; continue
        if c=='`':
            j=i+1; buf=''; parts=[]; k=0
            while j<n and code[j]!='`':
                if code[j]=='\\': buf+=code[j:j+2]; j+=2; continue
                if code.startswith('${',j):
                    d=1; m=j+2
                    while d: 
                        if code[m]=='{': d+=1
                        elif code[m]=='}': d-=1
                        m+=1
                    buf+='{%d}'%k; k+=1; j=m; continue
                buf+=code[j]; j+=1
            out.append(('t',buf)); i=j+1; continue
        i+=1
    return out
def metin(s):
    if not re.search(r'[A-Za-zÇĞİÖŞÜçğıöşü]',s): return False
    if s.startswith('#') or s.startswith('./') or s.startswith('http') or s.startswith('mailto'): return False
    if re.fullmatch(r'[.kKa-zA-Z]{6,}',s) and re.fullmatch(r'[.a-zA-Z]+',s) and '.' in s: return False  # sprite rows
    if re.fullmatch(r'[a-z0-9_:,./\-]+',s): return False  # ids
    if re.fullmatch(r'[a-z][a-zA-Z0-9]*',s): return False
    if re.fullmatch(r'[\w\-]+\.(js|json|png|css)',s): return False
    if re.search(r'^[.\w]{8,}$',s) and s.count('.')>=2: return False
    if ' ' not in s and len(s)>=5 and re.fullmatch(r'[.,":#~=rv^MTbYfpqnIWgLUDxzkemosycw_\d]+',s): return False
    if re.fullmatch(r'([A-G][#b]?\d|-)( ([A-G][#b]?\d|-))+',s): return False
    if re.fullmatch(r'[A-Z][a-zA-Z]+',s) and s in ('Promise','Error','Object','Math','Date','JSON'): return False
    return True
tum={}
for f in sorted(glob.glob(SRC+'*.js')):
    if 'cizimler' in f: continue
    for t,s in strings(open(f).read()):
        s=s.replace("\\'","'").replace('\\"','"').replace('\\n','\n').replace('\\\\','\\')
        if metin(s): tum.setdefault(s,[]).append(f.split('/')[-1])
json.dump(sorted(tum), open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'kaynak.json'),'w'), ensure_ascii=False, indent=0)
print(len(tum), sum(len(s) for s in tum))
