#!/usr/bin/env python3
"""Build a GitHub Pages deploy of the mirror under the /tips7/ base path.
Local mirror (site_mirror/) stays root-based for `npm run serve`.
Output: pages_build/ with every root-absolute path prefixed with /tips7."""
import os, re, shutil, glob
SRC="site_mirror"; OUT="pages_build"; BASE="/tips7"
if os.path.exists(OUT): shutil.rmtree(OUT)
shutil.copytree(SRC, OUT)

def fix_html(t):
    t=t.replace('/site/', BASE+'/site/')
    for r in ('identity','print','autonomous','studio'):
        t=t.replace('="/'+r+'/', '="'+BASE+'/'+r+'/')
    t=t.replace('href="/"', 'href="'+BASE+'/"')
    t=t.replace('="/manifest.json', '="'+BASE+'/manifest.json')
    t=t.replace('="/favicon', '="'+BASE+'/favicon')
    t=t.replace('="/apple-touch-icon', '="'+BASE+'/apple-touch-icon')
    t=t.replace('="/safari-pinned-tab', '="'+BASE+'/safari-pinned-tab')
    t=t.replace("state_current_url = '/'", "state_current_url = '"+BASE+"/'")
    return t

def fix_css(t):
    return t.replace('url(/site/', 'url('+BASE+'/site/').replace("url('/site/", "url('"+BASE+"/site/").replace('url("/site/', 'url("'+BASE+'/site/')

nh=nc=0
for p in glob.glob(OUT+"/**/*", recursive=True):
    if p.endswith("index.html"):
        s=open(p,encoding="utf-8").read(); open(p,"w",encoding="utf-8").write(fix_html(s)); nh+=1
    elif p.endswith(".css"):
        s=open(p,encoding="utf-8").read(); open(p,"w",encoding="utf-8").write(fix_css(s)); nc+=1
# Pages: disable Jekyll (so files/_underscore dirs serve as-is)
open(OUT+"/.nojekyll","w").write("")
print(f"pages_build ready: {nh} html, {nc} css rewritten to base {BASE}")
