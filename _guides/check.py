# Finds broken tags, unknown classes and dead links in src/. See README.md.
import os,sys,re,pathlib
os.chdir(pathlib.Path(__file__).resolve().parent)
from html.parser import HTMLParser
sys.path.insert(0,'.')
from modules import *
slugs=[m[0] for _,ms in MODULES for m in ms]+['platform']
ok={f'{p}-{s}' for p in('mod','flow') for s in slugs}|{f'sec-{n}' for n in range(1,7)}|{t[0] for t in TROUBLE}|{f'sec-{a}-{b}' for a,m in((1,4),(2,4),(5,4)) for b in range(1,m+1)}
css=set('feature-list flow flow-meta badge perm owner manager cashier btn secondary danger field-label callout note tip warn callout-title table-scroll pill pill-row flow-title lede section-intro quote-bar sub-title ui-key'.split())
VOID={'br','img','hr','wbr','col'}
class P(HTMLParser):
    def __init__(s,f):super().__init__();s.f=f;s.st=[];s.e=[];s.ids=[];s.links=[]
    def handle_starttag(s,t,a):
        a=dict(a)
        for c in (a.get('class')or'').split():
            if c not in css:s.e.append(f'{s.getpos()} class {c}')
        if 'id' in a:s.ids.append(a['id'])
        h=a.get('href')
        if h:s.links.append((h,s.getpos()))
        if t not in VOID:s.st.append((t,s.getpos()))
    def handle_endtag(s,t):
        if t in VOID:return
        if not s.st or s.st[-1][0]!=t:s.e.append(f'{s.getpos()} </{t}> closes {s.st[-1] if s.st else None}')
        else:s.st.pop()
def main(files):
    ps=[];ids=set(ok)
    for f in files:
        p=P(f);t=f.read_text();p.feed(t)
        if p.st:p.e.append(f'unclosed {p.st}')
        for m in re.finditer(r'§|&(?![a-zA-Z#0-9]+;)',t):p.e.append(f'line {t[:m.start()].count(chr(10))+1}: {t[m.start()-15:m.end()+15]!r}')
        if f.parent.name!='sec' and '<h3' in t:p.e.append('h3 present')
        ids|=set(p.ids);ps.append(p)
    bad=0
    for p in ps:
        for h,pos in p.links:
            if h[0]=='#' and h[1:] not in ids:p.e.append(f'{pos} dead link {h}')
        for e in p.e:print(p.f,e);bad+=1
    print(len(ps),'files,',bad,'problems')
a=sys.argv[1:]
fs=sorted(pathlib.Path('src').rglob('*.html'))
main([f for f in fs if not a or f.stem in a])
