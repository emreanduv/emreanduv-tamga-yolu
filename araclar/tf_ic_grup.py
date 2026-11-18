# İç test grubu kurar (inceleme beklemeden), ekip kullanıcılarını ekler, en son derlemeyi bağlar.
import jwt, time, json, os, urllib.request, urllib.error
KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']; P8=os.environ['P8']
def tok(): return jwt.encode({'iss':ISS,'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID})
def api(m,p,b=None):
    r=urllib.request.Request('https://api.appstoreconnect.apple.com/'+p,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'Authorization':'Bearer '+tok(),'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r) as f: t=f.read(); return json.loads(t) if t else {}
    except urllib.error.HTTPError as e: print(f'::warning::{m} {p} -> {e.code} {e.read().decode()[:400]}'); return None
AID=api('GET','v1/apps?filter[bundleId]=com.anduv.tamgayolu')['data'][0]['id']
users=api('GET','v1/users?limit=50') or {'data':[]}
print('::notice::ekip kullanıcıları', [(u['attributes'].get('username'),u['attributes'].get('roles')) for u in users['data']])
g=[x for x in api('GET',f'v1/apps/{AID}/betaGroups')['data'] if x['attributes'].get('isInternalGroup')]
if g: gid=g[0]['id']
else:
    r=api('POST','v1/betaGroups',{'data':{'type':'betaGroups','attributes':{'name':'Mr. Anduv! İç Test','isInternalGroup':True,'hasAccessToAllBuilds':True},'relationships':{'app':{'data':{'type':'apps','id':AID}}}}})
    gid=r and r['data']['id']; print('::notice::iç grup', bool(gid))
if gid:
    for u in users['data']:
        em=u['attributes'].get('username')
        r=api('POST','v1/betaTesters',{'data':{'type':'betaTesters','attributes':{'email':em,'firstName':u['attributes'].get('firstName') or 'Emre','lastName':u['attributes'].get('lastName') or 'Anduv'},'relationships':{'betaGroups':{'data':[{'type':'betaGroups','id':gid}]}}}})
        print('::notice::iç testçi', em, r is not None)
    b=api('GET',f'v1/builds?filter[app]={AID}&limit=1&sort=-uploadedDate')['data'][0]
    api('POST',f'v1/betaGroups/{gid}/relationships/builds',{'data':[{'type':'builds','id':b['id']}]})
    t=api('GET',f'v1/betaGroups/{gid}/betaTesters')
    print('::notice::iç grup testçileri', [x['attributes'].get('email')+':'+str(x['attributes'].get('state')) for x in (t or {}).get('data',[])])
