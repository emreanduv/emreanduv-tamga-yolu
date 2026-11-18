# TestFlight durumunu yazar: derlemeler, işlenme, beta inceleme, gruplar ve testçi davet durumu.
import jwt, time, json, os, urllib.request, urllib.error
KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']; P8=os.environ['P8']
def tok(): return jwt.encode({'iss':ISS,'exp':int(time.time())+900,'aud':'appstoreconnect-v1'},P8,algorithm='ES256',headers={'kid':KID})
def api(p):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request('https://api.appstoreconnect.apple.com/'+p,headers={'Authorization':'Bearer '+tok()})) as f: return json.load(f)
        except urllib.error.HTTPError as e:
            if e.code<500: print(f'::warning::{p} -> {e.code} {e.read().decode()[:300]}'); return None
        time.sleep(3)
AID=api('v1/apps?filter[bundleId]=com.anduv.tamgayolu')['data'][0]['id']
for b in api(f'v1/builds?filter[app]={AID}&limit=5&sort=-uploadedDate')['data']:
    a=b['attributes']; st=api(f"v1/builds/{b['id']}/betaAppReviewSubmission")
    d=api(f"v1/builds/{b['id']}/buildBetaDetail")
    print(f"::notice::derleme {a['version']} işlenme={a['processingState']} şifreleme={a.get('usesNonExemptEncryption')} beta-inceleme={(st or {}).get('data') and st['data']['attributes'].get('betaReviewState')} dış={d and d['data']['attributes'].get('externalBuildState')} iç={d and d['data']['attributes'].get('internalBuildState')}")
for g in api(f'v1/apps/{AID}/betaGroups')['data']:
    t=api(f"v1/betaGroups/{g['id']}/betaTesters?limit=50")
    print(f"::notice::grup {g['attributes']['name']} iç={g['attributes'].get('isInternalGroup')} testçi={[x['attributes'].get('email')+':'+str(x['attributes'].get('state')) for x in (t or {}).get('data',[])]}")
