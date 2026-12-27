# Tamga Yolu: incelemeye göndermeden önceki son hazırlık (göndermez; son düğme Emre'nin).
# - Satış ülkeleri (yeni uygulamada fiyat ve erişilebilirlik boşsa bütün ülkeler)
# - Tam Sürüm ürününün durumu
# - Taslak inceleme başvurusu: sürüm 1.0.0 + Tam Sürüm aynı başvuruda (ilk uygulama içi ürün sürümle birlikte gider)
import jwt, time, json, os, urllib.request, urllib.error
KID=os.environ['ASC_KEY_ID']; ISS=os.environ['ASC_ISSUER_ID']
KEY=open(os.path.expanduser(f'~/private_keys/AuthKey_{KID}.p8')).read()
out=[]
def api(m,p,b=None,yok=False):   # yok: kayıt henüz yoksa Apple 404 döner, bu hata sayılmaz
    t=jwt.encode({'iss':ISS,'exp':int(time.time())+600,'aud':'appstoreconnect-v1'},KEY,algorithm='ES256',headers={'kid':KID})
    r=urllib.request.Request(p if p.startswith('http') else 'https://api.appstoreconnect.apple.com/'+p,method=m,data=json.dumps(b).encode() if b else None,headers={'Authorization':'Bearer '+t,'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(r) as f: x=f.read(); return json.loads(x) if x else {}
    except urllib.error.HTTPError as e:
        if yok and e.code==404: return None
        out.append(f'HATA {m} {p.split("?")[0]} {e.code} {e.read().decode()[:6000]}'); return None
def ok(s): out.append('OK '+s)
try:
    A=api('GET','v1/apps?filter[bundleId]=com.anduv.tamgayolu')['data'][0]['id']
    # Satış ülkeleri
    if api('GET',f'v1/apps/{A}/appAvailabilityV2',yok=True) is None:
        ter=[]; yol='v1/territories?limit=200'
        while yol:
            t=api('GET',yol)
            if not t: break
            ter+=[x['id'] for x in t['data']]; nx=(t.get('links') or {}).get('next'); yol=nx if nx else None
        inc=[{'type':'territoryAvailabilities','id':'${t%d}'%i,'attributes':{'available':True},'relationships':{'territory':{'data':{'type':'territories','id':x}}}} for i,x in enumerate(ter)]
        r=api('POST','v2/appAvailabilities',{'data':{'type':'appAvailabilities','attributes':{'availableInNewTerritories':True},'relationships':{
            'app':{'data':{'type':'apps','id':A}},'territoryAvailabilities':{'data':[{'type':'territoryAvailabilities','id':x['id']} for x in inc]}}},'included':inc})
        if r is not None: ok('satış ülkeleri: %d (yeni ülkeler de açık)'%len(ter))
    else: ok('satış ülkeleri zaten ayarlı')
    # Çin ana karası: oyunlar NPPA onay numarası olmadan satılamaz; uyum formları da yeni başvuruyu durdurur → kapalı
    av=api('GET',f'v1/apps/{A}/appAvailabilityV2')
    if av:
        yol=f"v2/appAvailabilities/{av['data']['id']}/territoryAvailabilities?limit=200&include=territory"
        while yol:
            t=api('GET',yol)
            if not t: break
            for x in t['data']:
                if x['relationships']['territory']['data']['id']=='CHN':
                    if x['attributes'].get('available'):
                        r=api('PATCH',f"v1/territoryAvailabilities/{x['id']}",{'data':{'type':'territoryAvailabilities','id':x['id'],'attributes':{'available':False}}})
                        if r is not None: ok('Çin ana karası satıştan çıkarıldı')
                    else: ok('Çin ana karası zaten kapalı')
            nx=(t.get('links') or {}).get('next'); yol=nx if nx else None
    # Tam Sürüm
    iap=[x for x in (api('GET',f'v1/apps/{A}/inAppPurchasesV2?limit=50') or {}).get('data',[]) if x['attributes']['productId']=='com.anduv.tamgayolu.tamsurum']
    I=iap[0]['id'] if iap else None
    if I: ok('Tam Sürüm durumu: '+iap[0]['attributes'].get('state',''))
    # Sürüm
    vs=api('GET',f'v1/apps/{A}/appStoreVersions?filter[platform]=IOS')['data']
    v=[x for x in vs if x['attributes']['appStoreState'] in ('PREPARE_FOR_SUBMISSION','DEVELOPER_REJECTED','REJECTED','METADATA_REJECTED')][0]; VID=v['id']
    ok('sürüm %s %s'%(v['attributes']['versionString'],v['attributes']['appStoreState']))
    # Taslak başvuru (submitted değil)
    rs=(api('GET',f'v1/reviewSubmissions?filter[app]={A}&filter[platform]=IOS') or {}).get('data',[])
    tas=[x for x in rs if x['attributes'].get('state') in ('READY_FOR_REVIEW',)]
    if tas: RS=tas[0]['id']; ok('taslak başvuru zaten var '+RS)
    else:
        r=api('POST','v1/reviewSubmissions',{'data':{'type':'reviewSubmissions','attributes':{'platform':'IOS'},'relationships':{'app':{'data':{'type':'apps','id':A}}}}})
        RS=r['data']['id'] if r else None
        if RS: ok('taslak başvuru açıldı '+RS)
    if RS:
        var=(api('GET',f'v1/reviewSubmissions/{RS}/items?include=appStoreVersion') or {}).get('data',[])
        tur=[k for x in var for k,vv in x.get('relationships',{}).items() if (vv.get('data') or None)]
        if 'appStoreVersion' not in tur:
            r=api('POST','v1/reviewSubmissionItems',{'data':{'type':'reviewSubmissionItems','relationships':{'reviewSubmission':{'data':{'type':'reviewSubmissions','id':RS}},'appStoreVersion':{'data':{'type':'appStoreVersions','id':VID}}}}})
            if r is not None: ok('başvuruya sürüm %s eklendi'%v['attributes']['versionString'])
        s=api('GET',f'v1/reviewSubmissions/{RS}?include=items')
        ok('başvuru durumu: %s, öğe: %d (GÖNDERİLMEDİ: son düğme Emre\'nin)'%(s['data']['attributes'].get('state'),len(s.get('included',[]))) if s else 'başvuru okunamadı')
    if not I: out.append('HATA Tam Sürüm ürünü bulunamadı')
finally:
    open('/tmp/rapor.txt','w').write('\n'.join(out)+'\n'); print('\n'.join(out))
if any(x.startswith('HATA') for x in out): raise SystemExit('::error::yapılamayan adım var, rapora bak')
