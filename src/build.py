"""Build the training website into _site/.

Usage:  python3 src/build.py
Reads:  src/manifest.json (session list and order)
        src/sessions/*.js  (session content, one /*PAGE file|Title*/ ... /*END*/ block per page)
        src/standalone/*.html (hand-built pages, copied with navigation added)
        src/engine.css, src/engine.js (shared look and lab engine)
Writes: _site/index.html (course hub) and one .html file per session.
"""
import glob, html, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, '_site')

manifest = json.load(open(os.path.join(SRC, 'manifest.json'), encoding='utf-8'))
sessions = manifest['sessions']
css = open(os.path.join(SRC, 'engine.css'), encoding='utf-8').read()
eng = open(os.path.join(SRC, 'engine.js'), encoding='utf-8').read()

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap">
<style>
html,body{{margin:0}}
{css}
</style>
</head>
<body>
'''

# 1. collect engine-page content blocks
blocks = {}
for f in sorted(glob.glob(os.path.join(SRC, 'sessions', '*.js'))):
    s = open(f, encoding='utf-8').read()
    for m in re.finditer(r'/\*PAGE ([\w-]+)\|([^*]+)\*/(.*?)/\*END\*/', s, re.S):
        blocks[m.group(1) + '.html'] = (m.group(2).strip(), m.group(3).strip())

if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT)

def label(x):
    return f"{x['phase']}, session {x['n']}: {x['title']}"

problems = []
for i, x in enumerate(sessions):
    f = x['file']
    prev = sessions[i - 1] if i > 0 else None
    nxt = sessions[i + 1] if i + 1 < len(sessions) else None
    pn = {'prev': {'f': prev['file'], 't': label(prev)} if prev else None,
          'next': {'f': nxt['file'], 't': label(nxt)} if nxt else None}
    path = os.path.join(OUT, f)
    if x.get('type') == 'standalone':
        sp = os.path.join(SRC, 'standalone', f)
        if not os.path.exists(sp):
            problems.append('missing standalone page ' + f); continue
        s = open(sp, encoding='utf-8').read()
        bar = ('<div style="font:600 14px/1.4 system-ui,sans-serif;padding:10px max(5vw,16px);'
               'background:#141517;color:#ECEDEF;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">'
               '<a href="index.html" style="color:#ECEDEF">← All sessions</a>'
               + (f'<a href="{nxt["file"]}" style="color:#ECEDEF">Next: {html.escape(label(nxt))} →</a>' if nxt else '')
               + '</div>')
        if not s.lstrip().lower().startswith('<!doctype'):
            t = re.search(r'<title>(.*?)</title>', s)
            s = HEAD.format(title=t.group(1) if t else x['title'], css='') + bar + s + '\n</body>\n</html>\n'
        else:
            s = re.sub(r'(<body[^>]*>)', r'\1' + bar.replace('\\', '\\\\'), s, count=1)
        open(path, 'w', encoding='utf-8').write(s)
    else:
        if f not in blocks:
            problems.append('no content block for ' + f); continue
        title, body = blocks[f]
        page = (HEAD.format(title=html.escape(title), css=css)
                + '<div id="app"></div>\n<script>\nconst PAGE=' + body + ';\n'
                + 'PAGE.prev=' + json.dumps(pn['prev'], ensure_ascii=False) + ';PAGE.next=' + json.dumps(pn['next'], ensure_ascii=False) + ';\n</script>\n'
                + '<script>\n' + eng + '\n</script>\n</body>\n</html>\n')
        open(path, 'w', encoding='utf-8').write(page)

# 2. course hub
data = json.dumps([{'p': x['phase'], 'n': x['n'], 't': x['title'], 'g': x['area'], 'u': x['file']} for x in sessions], ensure_ascii=False)
hub_css = '''
.hub{display:grid;gap:8px}
.row{display:grid;grid-template-columns:64px minmax(0,1fr) auto;gap:14px;align-items:center;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:12px 16px;text-decoration:none;color:var(--ink)}
.row:hover{border-color:var(--or)}
.row .num{font-size:22px;font-weight:700;letter-spacing:-.02em;color:var(--or);white-space:nowrap}
.row .tt{font-weight:600;font-size:16px}
.row .gg{font-size:13px;color:var(--muted)}
.row .go{font-weight:600;font-size:14px;white-space:nowrap}
.ph{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:32px 0 12px}
.ph h2{font-size:clamp(24px,3vw,32px)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(9em,1fr));gap:10px;margin-top:20px}
.stats>div{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px}
.stats .n{font-size:32px;font-weight:700;letter-spacing:-.02em}
.stats .l{font-size:13px;color:var(--muted)}
#q{max-width:420px}
@media(max-width:600px){.row{grid-template-columns:48px minmax(0,1fr)}.row .go{display:none}}
'''
hub = HEAD.format(title=html.escape(manifest['site_title']), css=css + hub_css) + '''
<header class="hero band"><div class="wrap">
<h1>''' + html.escape(manifest['site_title']) + '''</h1>
<p class="sub">Every session of the training plan as an interactive page with labs, a quiz and a “before the session” check. Open a session, work through the labs, then do the quiz.</p>
<div class="stats" id="stats"></div>
<div style="display:grid;gap:10px;margin-top:20px"><input type="text" id="q" placeholder="Search topics, e.g. attribution, pivot, Advantage+" aria-label="Search sessions"><div class="chips" id="flt"></div></div>
</div></header>
<main class="band"><div class="wrap" id="list"></div></main>
<footer class="band"><div class="wrap">Campaign numbers in the labs are illustrative. Each page lists what to verify before the session.</div></footer>
<script>
{
const S=''' + data + ''',PH=''' + json.dumps(manifest['phases'], ensure_ascii=False) + ''';
const $=id=>document.getElementById(id);let g='All',q='';
const G=['All',...new Set(S.map(s=>s.g))];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('stats').innerHTML=[[S.length,'session pages'],...PH.map(p=>[S.filter(s=>s.p==p).length,'in '+p]),[G.length-1,'topic areas']].map(x=>`<div><div class="n">${x[0]}</div><div class="l">${x[1]}</div></div>`).join('');
const render=()=>{$('flt').innerHTML=G.map(x=>`<button type="button" class="chip" aria-pressed="${x==g}" data-g="${esc(x)}">${esc(x)}</button>`).join('');
 const f=S.filter(s=>(g=='All'||s.g==g)&&(s.t+' '+s.g).toLowerCase().includes(q));
 $('list').innerHTML=PH.map(p=>{const r=f.filter(s=>s.p==p);return r.length?`<div class="ph"><h2>${p}</h2><span class="fine">${r.length} sessions</span></div><div class="hub">${r.map(s=>`<a class="row" href="${esc(s.u)}"><span class="num">${esc(s.n)}</span><span><span class="tt">${esc(s.t)}</span><br><span class="gg">${esc(s.g)}</span></span><span class="go">Open</span></a>`).join('')}</div>`:''}).join('')||'<p class="note" style="margin-top:24px">No session matches. Clear the search or pick All.</p>'};
$('flt').onclick=e=>{const b=e.target.closest('button');if(b){g=b.dataset.g;render()}};
$('q').oninput=e=>{q=e.target.value.toLowerCase().trim();render()};
render();
}
</script>
</body>
</html>
'''
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(hub)
open(os.path.join(OUT, '.nojekyll'), 'w').write('')

unused = sorted(set(blocks) - {x['file'] for x in sessions})
if unused:
    print('Note: content blocks not in manifest (not built):', ', '.join(unused))
if problems:
    print('ERRORS:\n  ' + '\n  '.join(problems)); sys.exit(1)
print(f'Built {len(sessions)} session pages + index.html into _site/')
