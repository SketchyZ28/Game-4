#!/usr/bin/env python3
# Copies the drawing half of the character maker (Game-3/maker/index.html) into js/kit.js, so the game draws
# characters exactly the way the maker does. Run it again after the maker gets new parts:
#   python3 tools/kit.py path/to/Game-3/maker/index.html
import sys, re
# The maker draws finer lines (1.75) because everything is so big there. In a fight 2.6 looks the same as everybody else
s = open(sys.argv[1], encoding='utf8').read()
a = s.index('/* ---------- data ---------- */'); b = s.index('/* ---------- state, saving, undo ---------- */')
n = s.index('const norm=o=>{'); m = s.index("const LS='charmaker1'")
out = """// Made by tools/kit.py from the character maker. Don't edit by hand.
const Kit=(()=>{
const TAU=Math.PI*2,D=Math.PI/180,clone=o=>JSON.parse(JSON.stringify(o)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
""" + s[a:b].replace("LW=1.75", "LW=2.6") + s[n:m] + """
const headOnly=(ctx,c,R,face,t)=>{g=ctx;C=c;pass='both';far=0;LW=2.6*c.b.line;g.save();g.scale(R/46,R/46);PART.head({ph:t,wind:.2,face,ex:0,ey:0});art('head',false);g.restore()};
return{norm,drawChar,headOnly,poseAt,solve,dims,ANIMS,P0,mix,STARTERS};
})();
"""
open('js/kit.js', 'w', encoding='utf8').write(out); print('js/kit.js', len(out))
