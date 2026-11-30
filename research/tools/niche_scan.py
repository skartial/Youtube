import json, subprocess, sys, os, urllib.parse
from concurrent.futures import ThreadPoolExecutor
OUT = sys.argv[1]
Q = {
 "history (control)": "animated history",
 "price breakdown (control)": "price breakdown where money goes",
 "micronations": "micronation story",
 "weird borders/enclaves": "weird border enclave",
 "heists": "heist story",
 "con artists": "con artist story",
 "corporate collapse": "company collapse story",
 "weird lawsuits": "weird lawsuit story",
 "accidental inventions": "accidental invention story",
 "brand origin": "brand origin story",
 "etymology": "word origin story",
 "sports rule origins": "why sports rule origin",
 "olympic stories": "olympics bizarre story",
 "chess history": "chess history story",
 "shipwrecks": "shipwreck story",
 "engineering disasters": "engineering disaster story",
 "space failures": "space mission disaster story",
 "medical history": "weird medical history",
 "extinct jobs": "jobs that no longer exist",
 "food origins": "food origin story",
 "lost treasure": "lost treasure story",
 "spy stories": "spy story true",
 "prison escapes": "prison escape story",
 "survival stories": "survival story true",
 "psych experiments": "psychology experiment story",
 "nuclear accidents": "nuclear accident story",
 "brand rivalries": "brand rivalry story",
 "internet history": "internet history story",
 "dark history objects": "dark history of everyday objects",
 "design origins": "why is it designed this way",
 "weird business models": "weird business model",
 "lottery stories": "lottery winner story",
 "bizarre deaths": "bizarre historical death",
 "dynasties": "richest family dynasty story",
 "urban planning": "why is this city designed",
 "aviation stories": "aviation story",
 "true crime animated": "true crime animated",
 "market crashes": "stock market crash story",
 "mythology": "mythology story",
 "hoaxes": "greatest hoax in history",
 "forgotten wars": "strangest war in history",
 "kings & rulers": "craziest king in history",
 "pirates": "pirate story true",
 "ghost towns": "ghost town story",
 "secret places": "secret place story",
 "famous mistakes": "costliest mistake in history",
 "record breakers": "world record story",
 "animal oddities": "strangest animal story",
 "science feuds": "science rivalry story",
 "currency/money history": "history of money story",
 "cults": "cult story explained",
 "language oddities": "strange language story",
}
def get(url):
    r = subprocess.run(["yt-dlp", "--flat-playlist", "-J", url], capture_output=True, text=True, timeout=150)
    try:
        d = json.loads(r.stdout)
        return [{k: e.get(k) for k in ("title", "channel", "channel_id", "view_count", "duration", "id")} for e in d.get("entries", [])]
    except Exception:
        return None
def run(item):
    name, q = item
    fn = os.path.join(OUT, name.replace('/', '_') + '.json')
    if os.path.exists(fn): return name
    alltime = get("ytsearch60:" + q)
    recent = get("https://www.youtube.com/results?search_query=" + urllib.parse.quote_plus(q) + "&sp=EgIIBQ%253D%253D")
    json.dump({"query": q, "all": alltime, "year": recent}, open(fn, "w"))
    return name
with ThreadPoolExecutor(5) as ex:
    for n in ex.map(run, Q.items()): print("done", n, flush=True)
