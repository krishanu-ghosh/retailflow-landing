# Writes ../business-guide.html and ../user-manual.html from src/. See README.md.
import os,re,html,pathlib,sys
from modules import *
HERE=pathlib.Path(__file__).resolve().parent; os.chdir(HERE); L=HERE.parent
SRC=pathlib.Path('src')
esc=lambda s:html.escape(s,quote=False)
def rd(p):
    p=SRC/p
    if not p.exists(): print('MISSING',p); return '<p>MISSING</p>'
    return p.read_text().strip()
def edition(t,m):
    keep,drop=('manual','business') if m else ('business','manual')
    t=re.sub(rf'<!--{drop}-->.*?<!--/{drop}-->','',t,flags=re.S)
    return re.sub(rf'<!--/?{keep}-->','',t)
def build(m):
    name='User manual' if m else 'Business guide'
    file='user-manual' if m else 'business-guide'
    out=[];nav=[]
    def h2(n,t):
        out.append(f'<h2 id="sec-{n}" class="section-title"><span class="num">{n}</span> {esc(t)}</h2>')
        nav.append(f'<a class="lvl1" href="#sec-{n}">{n}. {esc(t)}</a>')
    def h3(id,num,t,tag=None,lvl='h3',link=True):
        g=f' <span class="tag">{esc(tag)}</span>' if tag else ''
        out.append(f'<{lvl} id="{id}" class="mod-title"><span class="num">{num}</span> {esc(t)}{g}</{lvl}>')
        if link: nav.append(f'<a class="lvl2" href="#{id}">{esc(t)}</a>')
    groups=[(g,list(ms)) for g,ms in MODULES]
    if m: groups.append(("RetailFlow's own team",[PLATFORM]))
    h2(1,'Product Overview')
    for i,t in enumerate(["What RetailFlow Is","Who It's For","Problems It Solves","Key Concepts & Terms"],1):
        h3(f'sec-1-{i}',f'1.{i}',t); out.append(rd(f'sec/sec-1-{i}.html'))
    h2(2,'Getting Started'); out.append(rd('sec/sec-2.html'))
    for i,t in enumerate(["How Your Account Is Created","First Login","First-Time Setup Checklist","Touring the Interface"],1):
        h3(f'sec-2-{i}',f'2.{i}',t); out.append(rd(f'sec/sec-2-{i}.html'))
    for n,kind,title in((3,'mod','Every Screen Explained'),(4,'flow','Step-by-Step Flows')):
        h2(n,title); out.append(rd(f'sec/sec-{n}.html'))
        if kind=='mod':
            out.append('<div class="mod-index">'+''.join(f'<div><h3>{esc(g)}</h3>'+''.join(f'<a href="#mod-{x[0]}">{esc(x[1])}</a>' for x in ms)+'</div>' for g,ms in groups)+'</div>')
        k=0
        for g,ms in groups:
            out.append(f'<h3 class="group-title">{esc(g)}</h3>'); nav.append(f'<details><summary>{esc(g)}</summary>')
            for s,t,tag in ms:
                k+=1; h3(f'{kind}-{s}',f'{n}.{k}',t if kind=='mod' else f'{t}: How To',tag if kind=='mod' else None,'h4',False)
                nav.append(f'<a class="lvl2" href="#{kind}-{s}">{esc(t)}</a>'); out.append(re.sub(r'<(/?)h4\b',r'<\1h5',rd(f'{kind}/{s}.html')))
            nav.append('</details>')
    h2(5,'Permissions & Access'); out.append(rd('sec/sec-5.html'))
    for i,t in enumerate(["Roles","Full Permission Matrix","Special Rules","Platform Admin Access Tiers" if m else "When You Need RetailFlow Support"],1):
        h3(f'sec-5-{i}',f'5.{i}',t); out.append(rd('sec/sec-5-4-manual.html' if m and i==4 else f'sec/sec-5-{i}.html'))
    h2(6,'Troubleshooting'); out.append(rd('sec/sec-6.html'))
    rows={}
    for f in sorted((SRC/'trouble').glob('*.html')):
        parts=re.split(r'<!--group (sec-6-\d+)-->',f.read_text())
        assert not re.sub(r'<!--.*?-->','',parts[0]).strip(),f
        for gid,r in zip(parts[1::2],parts[2::2]): rows[gid]=rows.get(gid,'')+r.strip()+'\n'
    for i,(gid,t) in enumerate(TROUBLE,1):
        h3(gid,f'6.{i}',t)
        out.append('<div class="table-scroll"><table><thead><tr><th style="width:30%">What you see</th><th style="width:35%">What it means</th><th>How to fix it</th></tr></thead><tbody>\n'+rows.pop(gid,'')+'</tbody></table></div>')
    assert not rows,rows.keys()
    out.append('<div class="callout tip"><span class="callout-title">Still stuck?</span>Send us a message from inside the app: see <a href="#mod-feedback">Feedback &amp; Support</a>.</div>')
    b='\n\n'.join(out)
    # The writers' labels, in plain words for a shop owner.
    b=re.sub(r'<b>(?:Module overview\.|What it is:)</b>\s*(\w)',lambda x:x[1].upper(),b)
    for a,c in (('UI tour.','Layout.'),('Micro-features:','What you can do:'),('Validation:','What is checked:'),('System response:','What happens:')): b=b.replace(f'<b>{a}</b>',f'<b>{c}</b>')
    b=re.sub(r'>(Micro-features)(:?)<',r'>What you can do\2<',b); b=re.sub(r'>UI tour(: [^<]*)?<',lambda x:'>Layout'+(x[1] or '')+'<',b)
    T=pathlib.Path('page.html').read_text()
    v=dict(NAME=name,FILE=file,NAV='\n      '.join(nav),BODY=b)
    for k,x in v.items(): T=T.replace('{{'+k+'}}',x)
    T=edition(T,m)
    (L/f'{file}.html').write_text(T)
    ids=re.findall(r'\sid="([^"]+)"',T); dup={i for i in ids if ids.count(i)>1}
    dead={h for h in re.findall(r'href="#([^"]+)"',T) if h not in ids}
    print(file,len(T)//1024,'KB dup',dup,'dead',dead,'left',re.findall(r'\{\{\w+\}\}|<!--/?(?:manual|business|group)[^>]*>|§',T)[:5])
for m in(False,True): build(m)
