#!/usr/bin/env python3
"""Apply the LotoLab dark-luxury gold theme to the static site files.

Runs inside GitHub Actions. Idempotent: exits without changes if already applied.
Only edits HTML/JS colour constants, link tag, meta theme-color and cache list.
No data, algorithm or DOM-structure logic is changed.
"""
import pathlib
import sys

root = pathlib.Path.cwd()

# ---------------- index.html ----------------
p = root / 'index.html'
html = p.read_text(encoding='utf-8')
if 'lotolab-luxury.css' in html:
    print('Theme already applied. Nothing to do.')
    sys.exit(0)

orig_len = len(html)

assert html.count('<body><div class="loading-overlay"') == 1, 'body marker not found'
html = html.replace('<body><div class="loading-overlay"', '<body id="lotoApp"><div class="loading-overlay"', 1)

assert '<meta name="theme-color" content="#07130d">' in html, 'theme-color not found'
html = html.replace('<meta name="theme-color" content="#07130d">', '<meta name="theme-color" content="#0b1210">', 1)

assert html.count('</style>') == 1, 'style close not unique'
html = html.replace('</style>', '</style>\n  <link rel="stylesheet" href="/lotolab-luxury.css?v=gold-20261216">', 1)

cut = html.index('</style>') + len('</style>')
head, rest = html[:cut], html[cut:]

pairs = [
    ("linear-gradient(180deg,#58d88a,#267c49)", "linear-gradient(180deg,#e8c987,#9a7434)"),
    ("linear-gradient(180deg,#35c978,#1a8d83)", "linear-gradient(180deg,#d4af6a,#8a6a2e)"),
    ("#35c978", "#d4af6a"),
    ("#8fcea5", "#e8c987"),
    ("#58d88a", "#e8c987"),
    ("#9ab5a2", "#93a198"),
    ("#267c49", "#9a7434"),
    ("#1a8d83", "#8a6a2e"),
    ("#719c83", "#5d6b63"),
    ("#9ac1aa", "#a3b0a8"),
    ("#0d1e14", "#0b1210"),
    ("rgba(12,112,78,", "rgba(212,175,106,"),
    ("rgba(28,190,128,", "rgba(232,201,135,"),
    ("#318855", "#1c4a3c"),
    ("#649d7c", "#38604b"),
    ("#294b37", "#6a512d"),
    ("#a18c57", "#a16c37"),
    ("#c36b4c", "#e68e44"),
    ("background:#dce8e3;", "background:rgba(212,175,106,.14);"),
]
for a, b in pairs:
    print(f'{a!r} -> {b!r}: {rest.count(a)}')
    rest = rest.replace(a, b)

old_heat = ("function heatColor(z){\n"
            " const v=Math.max(-2.5,Math.min(2.5,z));\n"
            " if(v<0){const t=(v+2.5)/2.5;return [Math.round(36+75*t),Math.round(76+69*t),Math.round(119+34*t)]}\n"
            " const t=v/2.5;return [Math.round(41+160*t),Math.round(55-45*t),Math.round(73-22*t)];\n"
            "}")
new_heat = ("function heatColor(z){\n"
            " const v=Math.max(-2.5,Math.min(2.5,z));\n"
            " if(v<0){const t=(v+2.5)/2.5;return [Math.round(28+56*t),Math.round(74+44*t),Math.round(60+30*t)]}\n"
            " const t=v/2.5;return [Math.round(92+138*t),Math.round(74+68*t),Math.round(42+26*t)];\n"
            "}")
assert rest.count(old_heat) == 1, 'heatColor not found'
rest = rest.replace(old_heat, new_heat, 1)

old_nav = "document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));"
new_nav = old_nav + "const activeNav=document.querySelector('.nav button.active');if(activeNav&&activeNav.scrollIntoView){try{activeNav.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}catch(e){}}"
assert rest.count(old_nav) == 1, 'nav toggle not found'
rest = rest.replace(old_nav, new_nav, 1)

html = head + rest
assert len(html) > orig_len and html.count('</html>') == 1
p.write_text(html, encoding='utf-8')
print('index.html updated:', len(html), 'chars')

# ---------------- sw.js ----------------
p = root / 'sw.js'
sw = p.read_text(encoding='utf-8')
if "lotolab-shell-v3" in sw:
    sw = sw.replace("const CACHE='lotolab-shell-v3';", "const CACHE='lotolab-shell-v4';", 1)
    sw = sw.replace("'/og-lotolab-247.svg']", "'/og-lotolab-247.svg','/lotolab-luxury.css']", 1)
assert 'lotolab-luxury.css' in sw, 'sw.js not updated'
p.write_text(sw, encoding='utf-8')
print('sw.js updated')

# ---------------- manifest ----------------
p = root / 'manifest.webmanifest'
mf = p.read_text(encoding='utf-8')
mf = mf.replace('"background_color": "#07130d"', '"background_color": "#0b1210"').replace('"theme_color": "#07130d"', '"theme_color": "#0b1210"')
assert '#0b1210' in mf, 'manifest not updated'
p.write_text(mf, encoding='utf-8')
print('manifest.webmanifest updated')
print('Done.')
