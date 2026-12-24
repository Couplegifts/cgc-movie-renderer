import re,json
V='/home/claude/tee/v2/'
def ic(d,s=22,w=2): return f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
h=open('ui.html').read().replace('{X}',ic('<path d="M6 6l12 12M18 6L6 18"></path>',22,1.8)).replace('{Z}',ic('<circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5L21 21M10.5 7.8v5.4M7.8 10.5h5.4"></path>',21,1.8)); h=re.sub(r'\n\s*','',h)
css=open(V+'ui.css').read().replace('{M3}','1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1'); css=re.sub(r'\.sx-shirt i:nth-of-type\(\d\)\{[^}]*\}','',css)+open('star.css').read()
p=open(V+'cgse-poster.js').read(); i=p.index('var CRC = (function'); j=p.index('function busy(t)'); k=p.index('function rnd(n)'); up=p[i:j]+p[k:p.index('\n',k)+1]
js=open('star.js').read().replace('{DATA}',open('data.json').read(),1).replace('{UPLOAD}',up,1)
F='https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600&family=Bellefair&family=Cormorant+Garamond:ital,wght@0,400;1,400&family=David+Libre:wght@400&family=Frank+Ruhl+Libre:wght@500&family=Gveret+Levin&family=Heebo:wght@400;500;600;700&family=Lato:wght@400&display=swap'
pre='/* Star map editor. Source: shirt-editor/v2/src/star in the store repository. */\n(function(){ var CFG = window.CGSE_CFG = window.CGSE_CFG || { variantIds: [] }; var hf = document.createElement("link"); hf.rel = "stylesheet"; hf.href = %s; window.CGSE_FL = new Promise(function(r){ hf.onload = hf.onerror = r; setTimeout(r, 6000); }); document.head.appendChild(hf);\nvar s = document.createElement("style"); s.textContent = %s; document.head.appendChild(s); document.currentScript.insertAdjacentHTML("beforebegin", %s); })();\n(function(){\n'%tuple(json.dumps(x,ensure_ascii=False) for x in (F,css,h))
open('cgse-star.js','w').write(pre+js); print(len(pre+js))
