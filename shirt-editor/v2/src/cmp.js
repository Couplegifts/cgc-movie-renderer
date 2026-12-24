const {chromium}=require('/home/claude/.npm-global/lib/node_modules/playwright');const http=require('http'),fs=require('fs');
let js='cgse.js';const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/cart.js')return r.end('{"items":[]}');const f=u==='/cgse.js'?js:'t'+(u==='/'?'/index.html':u);fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',f.endsWith('html')?'text/html':f.endsWith('js')?'text/javascript':f.endsWith('jpg')?'image/jpeg':'font/otf');r.end(d)})}).listen(8124);
(async()=>{const b=await chromium.launch();for(const [f,o] of [['cgse.js','new'],['cgse-old.js','old']]){js=f;const p=await (await b.newContext({viewport:{width:390,height:800}})).newPage();let done;const got=new Promise(r=>done=r);
await p.route('**/*.workers.dev/**',async r=>{const q=r.request();if(/print-/.test(q.url())){fs.writeFileSync(`t/print_${o}.png`,q.postDataBuffer());done()}return r.fulfill({json:{ok:true},headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}})});
await p.goto('http://localhost:8124/');await p.waitForTimeout(500);await p.evaluate(()=>{document.querySelector('#seOpen').click();document.querySelector('#cgse [data-count="6"]').click()});
await p.setInputFiles('#seFiles',['p0','p1','p2','p3','p4','p5'].map(x=>`t/${x}.jpg`));await p.waitForTimeout(900);
await p.evaluate(()=>{const s=(i,v)=>{const e=document.getElementById(i);e.value=v;e.dispatchEvent(new Event('input'))};s('seTitle','GIRLFRIEND');s('seName','NOA & ADAM');s('seDate','2023-02-07');s('seD1','I ♥ MY');s('seD2','BABY')});await p.waitForTimeout(500);
await p.evaluate(()=>document.querySelector('form [name=add]').click());await got;}
await b.close();srv.close()})();
