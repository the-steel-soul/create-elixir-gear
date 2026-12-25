#!/usr/bin/env python3
"""Gera docs/ (GitHub Pages) a partir de src/ e i18n/textos.txt. Uso: python3 build.py
Cada bloco de textos.txt tem 8 linhas: pt, en, es, zh, de, fr, ja, hi. O português é a chave usada em src/."""
import re,json,os,html
CFG=json.load(open('config.json'));BASE=CFG['site'];D='docs/'
LG=[('en','en','en','English'),('pt','pt-BR','pt','Português'),('es','es','es','Español'),('zh','zh-CN','zh','简体中文'),('de','de','de','Deutsch'),('fr','fr','fr','Français'),('ja','ja','ja','日本語'),('hi','hi','hi','हिन्दी')]
COL={k:i for i,k in enumerate(['pt','en','es','zh','de','fr','ja','hi'])}
bl=[b.split('\n') for b in re.sub(r'^#.*\n','',open('i18n/textos.txt').read(),flags=re.M).strip().split('\n\n')]
for b in bl:
    assert len(b)==8,(len(b),b)
    n={tuple(sorted(re.findall(r'\{\d\}',x))) for x in b};assert len(n)==1,b
TX={b[0]:b for b in bl};assert len(TX)==len(bl),[b[0] for b in bl if sum(c[0]==b[0] for c in bl)>1]
rx=re.compile(r'(?<=([>\'"`]))('+'|'.join(re.escape(k) for k in sorted(TX,key=len,reverse=True))+r')(?=[<\'"`])')
used=set()
def tr(s,l):
    def f(m):
        used.add(m[2]);t=TX[m[2]][COL[l]].replace("'",'’');return t.replace('"','”') if m[1] in '"' else t
    return rx.sub(f,s)
srcs={f:open('src/'+f).read() for f in('index.html','guia.js','traje.js')}
url=lambda l:BASE if l=='en' else BASE+l+'/'
for l,tag,pre,_ in LG:
    p=D+(pre+'/' );os.makedirs(p,exist_ok=True)
    t=lambda k:(used.add(k),TX[k][COL[l]])[1]
    alt=''.join(f'<link rel="alternate" hreflang="{g}" href="{url(k)}">\n' for k,g,_,_ in LG)+f'<link rel="alternate" hreflang="x-default" href="{BASE}">'
    desc=html.escape(t('Um exoesqueleto steampunk para o Create. Injeta poções com uma tecla, deixa as mãos livres e cresce com você: cobre, bronze e netherite.'))
    title='Create: Elixir Gear | '+t('Guia do mod de Minecraft')
    head=f'<link rel="canonical" href="{url(l)}">\n{alt}\n<link rel="icon" href="../assets/icon.png">\n<meta property="og:type" content="website"><meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url(l)}"><meta property="og:image" content="{BASE}assets/capa.jpg"><meta name="twitter:card" content="summary_large_image">'
    if l=='ja':head+='\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap"><style>h1,h2,h3,.big,.mark{font-family:"Pixelify Sans",DotGothic16,sans-serif!important}</style>'
    if l=='hi':head+='\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600&display=swap"><style>body,button,.op,select{font-family:Barlow,"Noto Sans Devanagari",sans-serif!important}h1,h2,h3,.big,.num strong{font-family:"Pixelify Sans","Noto Sans Devanagari",sans-serif!important;line-height:1.3!important}</style>'
    don=f'<div class="row cta"><a class="op go" href="{html.escape(CFG["donate"])}">{t("Apoiar no Patreon")}</a><a class="op" href="https://the-steel-soul.github.io/">{t("Todos os mods do The Steel Soul")}</a><span class="breve">{t("Discord: em breve")}</span></div>'
    rev=f'<p>{t("Em análise no CurseForge. O download abre quando for aprovado.")}</p>' if CFG['em_analise'] else ''
    v=dict(lang=tag,title=title,head=head,curseforge=CFG['curseforge'],review=rev,donate=don,
      options=''.join(f'<option value="{k}" data-u="../{"" if k=="en" else k+"/"}"{" selected" if k==l else ""}>{n}</option>' for k,_,_,n in LG),
      links=''.join(f'<a hreflang="{g}" lang="{g}" href="../{"" if k=="en" else k+"/"}">{n}</a>' for k,g,_,n in LG))
    s=tr(srcs['index.html'],l)
    for k,x in v.items(): s=s.replace('{{'+k+'}}',x)
    assert '{{' not in s
    J={f:tr(srcs[f],l) for f in('guia.js','traje.js')}
    if l=='en':
        # a raiz abre sempre em inglês; os outros idiomas só pelo seletor ou pelo link
        s=s.replace('../assets/','assets/').replace('src="guia.js"','src="en/guia.js"').replace('src="traje.js"','src="en/traje.js"').replace('data-u="../','data-u="./').replace('href="../','href="./')
        J={f:x.replace("'../assets/'","'assets/'").replace('../assets/','assets/') for f,x in J.items()}
        open(D+'index.html','w').write(s)
    else: open(p+'index.html','w').write(s)
    for f,x in J.items(): open(p+f,'w').write(x)
import shutil;shutil.copy('src/dados.js',D+'assets/dados.js')
open(D+'sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{url(k)}</loc></url>' for k,*_ in LG)+'</urlset>\n')
open(D+'robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n');open(D+'.nojekyll','w').close()
print('textos',len(TX),'sem uso:',set(TX)-used)
