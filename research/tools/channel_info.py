import json,subprocess,sys
from concurrent.futures import ThreadPoolExecutor
ids=sys.argv[1:]
f=lambda n:"?" if n is None else (f"{n/1e6:.2f}M" if n>=1e6 else f"{n/1e3:.0f}K")
def info(i):
    out=[]
    for tab in ("videos","shorts"):
        r=subprocess.run(["yt-dlp","--flat-playlist","-J","--playlist-items","1-12",f"https://www.youtube.com/channel/{i}/{tab}"],capture_output=True,text=True,timeout=150)
        try: d=json.loads(r.stdout) or {}
        except Exception: d={};out.append((tab,None,[]));continue
        out.append((tab,d.get("channel_follower_count"),[(e.get("view_count"),(e.get("title") or "")[:50]) for e in (d.get("entries") or [])]))
    return i,d.get("channel") if 'd' in dir() else i,out
with ThreadPoolExecutor(4) as ex:
    for i,name,out in ex.map(info,ids):
        subs=next((s for _,s,_ in out if s),None)
        print(f"### {name} ({i}) subs={f(subs)}")
        for tab,_,E in out:
            vs=[v for v,_ in E if v]
            if E: print(f"  {tab}: last {len(E)} median {f(sorted(vs)[len(vs)//2]) if vs else '?'} | newest: "+" ; ".join(f"{f(v)} {t}" for v,t in E[:4]))
