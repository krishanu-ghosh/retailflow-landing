# Compares the user manual's buttons, messages and permissions with the app's
# code. See README.md.
import re,html,pathlib,sys
HERE=pathlib.Path(__file__).resolve().parent
W=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else HERE.parent.parent/'retailflow'
src=''
for d in('web/app','web/components','web/lib','internal'):
    for f in (W/d).rglob('*'):
        if f.suffix in('.ts','.tsx','.go') and 'node_modules' not in str(f): src+=f.read_text(errors='ignore')+'\n'
n=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s))).replace('’',"'").replace('“','"').replace('”','"').strip()
S=n(src.replace('<','‹').replace('>','›')); S=S.replace('&apos;',"'"); low=S.lower()
g=(HERE.parent/'user-manual.html').read_text()
perms=set(re.findall(r'= "([a-z_]+(?:\.[a-z_]+)+)"',(W/'internal/rbac/permissions.go').read_text()))
used=set(re.findall(r'\b((?:sales|users|orders|kot|menu|staff|settings|products|inventory|purchases|suppliers|customers|payments|expenses|reports|roles|locations|loyalty|coupons|storefront|campaigns|manufacturing|accounting|bank_accounts|stock_transfers|audit_logs|subscription|offers|tables|quotations|challans|credit_notes|proforma|refund_requests|production|eway_bill|einvoice)\.[a-z_]+(?:\.[a-z_]+)?)\b',n(g)))
print('unknown perms',used-perms); 
m=n(g[g.index('id="sec-5-2"'):g.index('id="sec-5-3"')]); print('missing from matrix',[p for p in perms if p not in m])
for cls in('btn[^"]*','field-label'):
    L=sorted({n(x) for x in re.findall(rf'<span class="{cls}">(.*?)</span>',g,re.S)})
    bad=[x for x in L if x.lower().lstrip('+ ').rstrip('.…') not in low]
    print(cls,len(L),'not found',len(bad),bad)
q=sorted({n(x).strip('"') for x in re.findall(r'<i>(.*?)</i>',g,re.S)})
bad=[x for x in q if x.lower().rstrip('.…') not in low]; print('messages',len(q),'not found',len(bad),bad)
