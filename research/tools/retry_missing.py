import json,glob,os,sys,subprocess,urllib.parse,time
S=sys.argv[1]
def get(url):
    r=subprocess.run(["yt-dlp","--flat-playlist","-J",url],capture_output=True,text=True,timeout=150)
    try:
        d=json.loads(r.stdout);return [{k:e.get(k) for k in ("title","channel","channel_id","view_count","duration","id")} for e in d.get("entries",[])]
    except Exception: return None
bad=lambda L: (not L) or sum(1 for x in L if x.get('view_count') is None)>len(L)/2
for fn in sorted(glob.glob(S+'/raw2/*.json')):
    d=json.load(open(fn));q=d['query'];ch=False
    for key,url in (("all","ytsearch60:"+q),("year","https://www.youtube.com/results?search_query="+urllib.parse.quote_plus(q)+"&sp=EgIIBQ%253D%253D")):
        tries=0
        while bad(d[key]) and tries<4:
            tries+=1;d[key]=get(url) if tries<3 else get(url.replace("ytsearch60:","ytsearch59:")) ;ch=True;time.sleep(2)
        if bad(d[key]): print("STILL BAD",os.path.basename(fn),key, len(d[key] or []))
    if ch: json.dump(d,open(fn,'w'));print('fixed',os.path.basename(fn))
