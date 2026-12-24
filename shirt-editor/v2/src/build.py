import json,re,sys
HOOD=len(sys.argv)>1 and sys.argv[1]=='hood'; POSTER=len(sys.argv)>1 and sys.argv[1]=='poster'
L='/home/claude/tee/live/'; a=open(L+'js_a').read(); b=open(L+'js_b').read(); c=open(L+'js_c').read()
def cut(s,x,y): i=s.index(x); return s[i:s.index(y,i)]
def rep(s,x,y): assert x in s,x[:60]; return s.replace(x,y)
g=open('/home/claude/tee/gen2.py').read()
def ic(d,s=22,w=2): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
I=dict(X=ic('<path d="M6 6l12 12M18 6L6 18"></path>',22,1.8),Z=ic('<circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5L21 21M10.5 7.8v5.4M7.8 10.5h5.4"></path>',21,1.8),P=ic('<path d="M12 5v14M5 12h14"></path>',19,2.2),
 C=ic('<path d="M6.5 2.5v15h15M2.5 6.5h15v15"></path>',20,1.8),S=ic('<path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"></path>',20,1.8),D=ic('<path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13"></path>',20,1.8),R=ic('<path d="M10 6l6 6-6 6"></path>',20,1.8),L=ic('<path d="M14 6l-6 6 6 6"></path>',20,1.8))
def mini(n):
    k,r={4:(2,2),6:(3,2),9:(3,3)}[n]; s=''.join(f'<rect x="{7+i*(30/k)+.6:.1f}" y="{17+j*(24/r)+.6:.1f}" width="{30/k-1.2:.1f}" height="{24/r-1.2:.1f}" fill="#cfcac0"></rect>' for i in range(k) for j in range(r))
    return f'<svg width="54" height="69" viewBox="0 0 44 56" aria-hidden="true"><rect width="44" height="56" rx="4" fill="#141413"></rect><path d="M7 7h30M7 10.5h30M7 14h30" stroke="#fff" stroke-width="1.8"></path>{s}<path d="M7 45h30M7 49h11" stroke="#fff" stroke-width="1.4"></path></svg>'
I['LAY']=''.join(f'<button type="button" data-count="{n}">{mini(n)}<span>{n} תמונות</span></button>' for n in (4,6,9))
h=open('ui.html').read()
if POSTER: import poster; h=poster.html(h)
for k,v in I.items(): h=h.replace('{'+k+'}',v)
h=re.sub(r'\n\s*','',h)
H=json.load(open('hmodel.json' if HOOD else 'model2.json'))
css=rep(open('ui.css').read(),'{M3}',','.join(f'{v:.7f}' for v in [H[0][0],H[1][0],0,H[2][0],H[0][1],H[1][1],0,H[2][1],0,0,1,0,H[0][2],H[1][2],0,1]))
# --- base: drawing engine unchanged, except: 6 photos as the start, clearer empty places, no orange dot in the preview
a=a[:a.index('/* hooks for the extras')]
a=rep(a,'count: 9, photos','count: 6, photos')
i=a.index('} else if (opt.preview) {'); j=a.index('c.textBaseline = "alphabetic"; } });',i)+len('c.textBaseline = "alphabetic"; } });')
a=a[:i]+'} else if (opt.preview) { c.fillStyle = "#232323"; c.fillRect(cell.x * k, cell.y * k, cell.w * k, cell.h * k); c.strokeStyle = "#8a8a8a"; c.lineWidth = 3 * k; var X = (cell.x + cell.w / 2) * k, Y = (cell.y + cell.h / 2) * k, r = 16 * k; c.beginPath(); c.moveTo(X - r, Y); c.lineTo(X + r, Y); c.moveTo(X, Y - r); c.lineTo(X, Y + r); c.stroke(); } });'+a[j:]
i=a.index('  if (opt.preview) { c.fillStyle = "#e8890c"'); a=a[:i]+a[a.index('\n',i)+1:]
a=rep(a,'var cv = $("seCv"), ctx = cv.getContext("2d");','var cv = $("seCv"), ed = $("cgse"), ctx = document.createElement("canvas").getContext("2d");')
a=rep(a,'p.cx = Math.min(Math.max(p.cx, hw), p.w - hw); p.cy = Math.min(Math.max(p.cy, hh), p.h - hh); return s; }','p.cx = hw * 2 > p.w ? p.w / 2 : Math.min(Math.max(p.cx, hw), p.w - hw); p.cy = hh * 2 > p.h ? p.h / 2 : Math.min(Math.max(p.cy, hh), p.h - hh); return s; }')
b2=open('b.js').read(); c2=open('c.js').read()
if POSTER: b2=poster.b(b2)
lf=cut(b,'function loadFile(f)','function showMsg')
lf=re.sub(r'    c\.toBlob\(function\(bl\)\{ res\((\{.*?), thumb: .*?\}\); \}, "image/jpeg", 0\.7\); \};',r'    res(\1 }); };',lf); assert 'toBlob' not in lf
cr=open('crop.js').read()
if POSTER: cr=poster.crop(cr)
b2=rep(rep(b2,'{LOADFILE}',lf),'{CROP}',cr)
u=cut(c,'var CRC = (function','function finalize(form)')
i=u.index('var baseSlots = renderSlots;'); u=u[:i]+u[u.index('\n',i)+1:]
u=rep(u,'function showErr(node){ var err = $("seCartErr"); err.hidden = false; err.innerHTML = ""; err.appendChild(node); }','function showErr(node){ var err = $("seCartErr"); err.hidden = false; err.innerHTML = ""; err.appendChild(node); layout(); }')
u=rep(u,'''showErr(errNode("שמירת העיצוב נכשלה ולכן הוא הוסר מהעגלה. העיצוב שלכם עדיין כאן: לחצו שוב על הוספה לעגלה, או")); openEd(3);''','''openEd(5); showErr(errNode("שמירת העיצוב נכשלה ולכן הוא הוסר מהעגלה. העיצוב שלכם עדיין כאן: לחצו שוב על הוספה לעגלה, או"));''')
c2=rep(c2,'{UPLOAD}',u)
if POSTER: c2=poster.c(c2)
css0=css
V=json.load(open('img-hood.json' if HOOD else 'img-poster.json' if POSTER else 'img.json'))
pre='''/* Couple shirt editor v2 (step by step). Source: shirt-editor/v2 in the store's GitHub repository. */
(function(){ var CFG = window.CGSE_CFG = window.CGSE_CFG || { variantIds: [] }; CFG.img = CFG.img || %s;
var s = document.createElement("style"); s.textContent = %s; document.head.appendChild(s); document.currentScript.insertAdjacentHTML("beforebegin", %s); })();
'''%(json.dumps(V),json.dumps(css,ensure_ascii=False),json.dumps(h,ensure_ascii=False))
POSTER=len(sys.argv)>1 and sys.argv[1]=='poster'
if HOOD:
    import hood; css2=hood.css(css); pre=pre.replace(json.dumps(css,ensure_ascii=False),json.dumps(css2,ensure_ascii=False)); pre,a,b2,c2=[hood.words(x) for x in (pre,a,b2,c2)]; b2=hood.geo(b2); c2=hood.keys(c2); a=hood.base(a)
if POSTER:
    css=poster.css(css); a=open('poster_art.js').read(); pre=pre.replace('var s = document.createElement("style"); s.textContent = '+json.dumps(css0,ensure_ascii=False),poster.PRE+'var s = document.createElement("style"); s.textContent = '+json.dumps(css,ensure_ascii=False)); pre,b2,c2=[poster.words(x) for x in (pre,b2,c2)]
open('cgse-hood.js' if HOOD else 'cgse-poster.js' if POSTER else 'cgse.js','w').write(pre+a+b2+c2); print(len(pre+a+b2+c2))
