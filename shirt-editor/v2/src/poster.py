"""The poster version of the editor: the shirt editor's steps, cart, draft and fitting code around the poster's own drawing (poster_art.js)."""
import re, hood
def cutr(s,a,b,new):
    i=s.index(a); j=s.index(b,i); return s[:i]+new+s[j:]
def r(s,a,b):
    assert a in s,a[:90]; return s.replace(a,b)
K='פוסטר'
def words(s):
    for a,b in [('גוררים כדי להזיז','גוררים כדי להזיז')]+hood.W: s=s.replace(a,b.replace('K',K))
    assert 'חולצ' not in s, re.findall('.{30}חולצ.{30}',s); return s
# ---------- markup
def html(h):
    i=h.index('<section data-s="1">'); j=h.index('<section data-s="5"')
    add=re.search(r'<button type="button" class="sx-add" id="seUp">.*?</button>',h,re.S)[0]; act=re.search(r'<div class="sx-act" id="sxAct".*?</div>',h,re.S)[0]; tip=re.search(r'<div class="sx-fit" id="sxTip".*?</div>',h,re.S)[0]
    help_='<p class="sx-hint">צריכים עזרה? <a class="se-walink" href="#" target="_blank" rel="noopener">כתבו לנו בוואטסאפ</a></p>'
    mid=f'''<section data-s="2"><div class="sx-q"><h2 id="sxPhT"></h2><p id="seSlotMeta" role="status"></p><p id="sxS1" hidden></p></div>{add}<input type="file" id="seFiles" accept="image/*" multiple hidden><input type="file" id="seOne" accept="image/*" hidden><div class="sx-tiles" id="seSlots"></div>{act}{tip}{help_}</section>
<section data-s="3" hidden><div class="sx-q"><h2>איך קוראים לסרט שלכם?</h2><p>בוחרים שם מוכן או כותבים משלכם</p></div><div class="sx-chips sx-wrap" id="seChips"></div><label class="sx-f"><span>שם הסרט<em id="seCTitle"></em></span><input type="text" id="seTitle" maxlength="22" autocomplete="off" enterkeyhint="done"></label></section>
<section data-s="4" hidden><div class="sx-q"><h2>התקציר של הסיפור שלכם</h2><p>אפשר להשאיר את הטקסט המוכן או לספר בעצמכם</p></div><label class="sx-f"><span>תקציר<em id="seCName"></em></span><textarea id="seName" maxlength="300" rows="5"></textarea></label><button type="button" class="sx-lnk" id="sxSug">הצעה אחרת</button></section>
'''
    h=h[:i]+mid+h[j:]
    h=r(h,'<div class="sx-shirt" aria-hidden="true"><img id="sxS0" alt=""><i></i><i></i><i></i><i></i><i></i><i></i></div>','<div class="sx-shirt" aria-hidden="true"><canvas id="sxS0" width="400" height="566"></canvas></div>')
    h=r(h,'<span>תמונות, כותרת, שמות ותאריך</span>','<span>תמונות, שם לסרט ותקציר משלכם. מגיע במסגרת שחורה A4</span>')
    h=r(h,'<button type="button" data-go="2">תמונות</button><button type="button" data-go="3">כותרת</button><button type="button" data-go="4">שמות ותאריך</button>','<button type="button" data-go="1">תמונות</button><button type="button" data-go="3">שם הסרט</button><button type="button" data-go="4">תקציר</button>')
    h=r(h,'על דוגמן','על הקיר'); h=h.replace('על הK','על הפוסטר')
    h=r(h,'<img id="sxTee" alt="" crossorigin="anonymous">','')
    h=r(h,'aria-label="ההדפס על החולצה"','aria-label="הפוסטר שלכם"')
    return h
# ---------- styles
def css(s):
    s=re.sub(r'\.sx-shirt i:nth-of-type\(\d\)\{[^}]*\}','',s)
    s+='''.sx-tee{height:933.5px;background:none;box-shadow:0 0 0 13px #161616,0 0 0 14px #2c2c2b,0 14px 34px 8px rgba(0,0,0,.28)}
.sx-tee canvas{left:0;top:0;width:100%!important;height:100%!important;aspect-ratio:auto;mix-blend-mode:normal}
.sx-model{isolation:isolate}.sx-model canvas{left:0;top:0;width:470.6px!important;height:665.6px!important;transform:translate(265.6px,191px);mix-blend-mode:normal}
.sx-shirt{width:122px;aspect-ratio:auto;margin:-24px 4px 0 6px;background:#161616;padding:5px;box-shadow:0 8px 18px -6px rgba(0,0,0,.45)}.sx-shirt canvas{display:block;width:100%;height:auto}
.sx-card:has(.sx-start:not([hidden])){margin-top:24px}
.sx-tiles.p4{direction:rtl;grid-template-columns:repeat(4,minmax(0,1fr));width:100%}.sx-tiles.p1{grid-template-columns:minmax(0,1fr);width:min(38%,150px)}
.sx-chips.sx-wrap{flex-wrap:wrap;overflow:visible;margin:0;padding:0;direction:rtl}
#cgse textarea{display:block;width:100%;border:1px solid var(--bd);border-radius:12px;padding:11px 14px;margin:0;font:400 16px/1.5 Heebo,Arial,sans-serif;background:#fff;color:var(--ink);resize:none;box-shadow:none}#cgse textarea:focus{border-color:var(--gl);outline:2px solid rgba(185,148,74,.35);outline-offset:0}
.sx-lnk#sxSug{align-self:flex-start}
.sx-view .vi>div.sx-tee{overflow:visible}
'''
    return s
# ---------- wizard
def b(s):
    s=r(s,'["כמה תמונות", "תמונות", "כותרת", "שמות ותאריך", "סיום"]','["התמונה הראשית", "4 רגעים", "שם הסרט", "תקציר", "סיום"]')
    s=r(s,'tee = $("seShirt"), teeImg = $("sxTee"),','tee = $("seShirt"), teeImg = null,'); s=r(s,'RW = 900','RW = 1000')
    s=cutr(s,'function assets(){','var offA','function assets(){ if (assetsOn) return; assetsOn = true; loadArt(); modImg.src = IMGS.model; }\n')
    s=cutr(s,'var offA','var raf = 0','''function onFabric(target, w, wall){ var h = Math.round(w * DH / DW); if (target.width !== w || target.height !== h) { target.width = w; target.height = h; } var x = target.getContext("2d"); drawDesign(x, w / DW, {});
  if (wall) { [[0, 0, 0, h * .03, .5], [0, 0, w * .035, 0, .42]].forEach(function(a){ var g = x.createLinearGradient(a[0], a[1], a[2], a[3]); g.addColorStop(0, "rgba(0,0,0," + a[4] + ")"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }); } }
''')
    s=r(s,'onFabric(cvM, RW, shMod, false); else onFabric(cv, RW, shFlat, step < 5);','onFabric(cvM, RW, true); else onFabric(cv, RW, false);')
    s=cutr(s,'/* tee photo with the print','/* ---------- where the shirt sits','''/* the framed poster as one picture (cart, product page) */
function shirtPic(W){ if (!artReady) return null; var m = Math.round(W * .035), w = W - 2 * m, c = document.createElement("canvas"), d = document.createElement("canvas"); onFabric(d, w, false); c.width = W; c.height = d.height + 2 * m; var x = c.getContext("2d"); x.fillStyle = "#161616"; x.fillRect(0, 0, W, c.height); x.drawImage(d, m, m); return c; }
/* the product page: a sample poster that fills up, photo after photo */
var demoP = null, demoN = 5, demoT = 0;
function demo(){ var c = $("sxS0"); if (!c || !artReady || demoT) return; demoT = 1; Promise.all(IMGS.demo.map(function(u){ return new Promise(function(res){ var i = new Image(); i.crossOrigin = "anonymous"; i.onload = function(){ res({ src: i, w: i.width, h: i.height, ow: 9999, oh: 9999, z: 1, cx: i.width / 2, cy: i.height * .5 }); }; i.onerror = function(){ res(null); }; i.src = u; }); })).then(function(p){ demoP = p; demoDraw(); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) setInterval(function(){ if (document.hidden || isOpen() || $("sxStart").hidden) return; demoN = (demoN + 1) % 10; demoDraw(); }, 650); }); }
function demoDraw(){ var c = $("sxS0"); drawDesign(c.getContext("2d"), c.width / DW, {}, { title: TITLES[0], name: SYNS[0], photos: demoP.slice(0, Math.min(5, demoN)) }); }
/* the wall picture: its width, and where the frame is on it (middle, top, bottom) */
var MB = { w: 1000, x: 501, t: 172, b: 876 };
''')
    s=cutr(s,'var AREA = {','function layout(',''' /* part of the poster to show in each step, in poster coordinates */
function area(){ if (step === 2) return [0, 1440, DW, 560]; if (step === 3) { var t = synTop(); return [470, t - 430, 944, 470]; } if (step === 4) { var q = synTop(); return [390, q - 110, 1024, SYN.bottom - q + 190]; } return [-40, -40, DW + 80, DH + 80]; }
var MAXH = [0, .56, .36, .46, .36, .6];
''')
    s=cutr(s,'  W = stage.clientWidth; var h = wide','  tee.style.transform =','''  W = stage.clientWidth; var h = wide ? stage.clientHeight : parseFloat(stage.style.height), a = area(), k = 660 / DW, s = Math.min(W * .95 / (a[2] * k), h * (step === 1 || step === 5 ? .95 : .9) / (a[3] * k)), x = W / 2 - (a[0] + a[2] / 2) * k * s, y = h / 2 - (a[1] + a[3] / 2) * k * s;
''')
    s=s.replace('m ? MB.w : 660, h = m ? 1333 : 710','m ? MB.w : 660, h = m ? 1333 : 933.5'); s=r(s,'Math.min(W * 1.12 / w, H / h)','Math.min(W * .94 / w, H * .95 / h)')
    s=r(s,'onFabric(n.querySelector("canvas"), 1500, m ? shMod : shFlat, false)','onFabric(n.querySelector("canvas"), 1500, m)')
    s=r(s,'function haveN(){','/* step 1 is the main photo (place 0), step 2 the four moments (places 1 to 4) */\nfunction rng(){ return step === 1 ? [0, 1] : [1, 5]; }\nfunction haveR(){ var q = rng(), n = 0; for (var i = q[0]; i < q[1]; i++) if (st.photos[i]) n++; return n; }\nfunction fourN(){ var n = 0; for (var i = 1; i < 5; i++) if (st.photos[i]) n++; return n; }\nfunction haveN(){')
    s=cutr(s,'function lacks(s){','function msg(','function lacks(s){ return s === 1 ? (st.photos[0] ? 0 : 1) : s === 2 ? 4 - fourN() : s === 3 ? (st.title.trim() ? 0 : 1) : s === 4 ? (!st.name.trim() ? 1 : synLines(st.name) > SYN.maxLines ? 2 : 0) : 0; }\n')
    s=r(s,'have = haveN(), n = $("seNext");','have = haveR(), need = step === 1 ? 1 : 4, n = $("seNext");')
    s=cutr(s,'  $("sxUpT").textContent = have ?','  document.querySelectorAll("#seChips button")','''  $("sxPhT").textContent = step === 1 ? "התמונה הראשית של הפוסטר" : "4 רגעים יפים שלכם";
  $("sxUpT").textContent = step === 1 ? "בחירת תמונה מהטלפון" : have ? "הוספת עוד " + (need - have === 1 ? "תמונה אחת" : (need - have) + " תמונות") : "בחירת 4 תמונות מהטלפון"; $("seUp").hidden = have === need;
  $("seSlotMeta").textContent = step === 1 ? (have ? "אפשר להזיז, להגדיל או להחליף" : "עדיף תמונה לאורך, שרואים בה את שניכם") : have === 0 ? "בוחרים 4 תמונות ביחד מהגלריה" : have < 4 ? "נבחרו " + have + " מתוך 4" : "לוחצים על תמונה כדי להחליף, למחוק או להזיז";
  $("sxTip").hidden = !(step === 2 && have === 4 && pick < 0); $("sxAct").hidden = pick < 0; ["prev", "next"].forEach(function(a){ $("sxAct").querySelector("[data-a=" + a + "]").hidden = step === 1; }); if (pick >= 0) { $("sxAct").querySelector("[data-a=prev]").disabled = pick === 4; $("sxAct").querySelector("[data-a=next]").disabled = pick === 1; }
''')
    s=cutr(s,'  document.querySelector("#cgse .sx-date")','function goStep(',' }\n')
    s=r(s,'if (step === 5) fromEnd = true; pick = -1;','if (step === 5) fromEnd = true; pick = step === 1 && st.photos[0] ? 0 : -1;')
    s=r(s,'p.hidden = +p.dataset.s !== step;','p.hidden = +p.dataset.s !== (step === 1 ? 2 : step);')
    s=r(s,'sz ? "מידה " + sz + " ·" : ""','"גודל A4, מגיע במסגרת שחורה"'); s=r(s,'if (step === 2) renderSlots();','if (step < 3) renderSlots();')
    s=r(s,' moreOffer(); schedulePrep(); }',' moreOffer(); }')
    s=cutr(s,'  if (m) { msg(step === 2','  if (document.activeElement','  if (m) { msg(step === 1 ? "בחרו תמונה ראשית כדי להמשיך" : step === 2 ? (m === 1 ? "חסרה עוד תמונה אחת כדי להמשיך" : "חסרות עוד " + m + " תמונות כדי להמשיך") : step === 3 ? "כתבו שם לסרט או בחרו אחד מההצעות" : m === 2 ? "התקציר ארוך מדי לפוסטר, קצרו קצת" : "כתבו תקציר קצר"); return; }\n')
    i=s.index('function clean(v)'); j=s.index('/* ---------- photos ---------- */')
    s=s[:i]+'''function bind(id, key, cid){ var el = $(id); el.value = st[key]; var cnt = function(){ $(cid).textContent = el.value.length + "/" + el.maxLength; };
  el.addEventListener("input", function(){ st[key] = el.value; cnt(); msg(key === "name" && synLines(st.name) > SYN.maxLines ? "התקציר ארוך מדי לפוסטר, קצרו קצת" : ""); persist(); saveDraft(); refresh(); layout(); render(); }); cnt(); }
TITLES.forEach(function(t){ var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = function(){ $("seTitle").value = t; $("seTitle").dispatchEvent(new Event("input")); }; $("seChips").appendChild(b); });
bind("seTitle", "title", "seCTitle"); bind("seName", "name", "seCName");
$("sxSug").onclick = function(){ $("seName").value = SYNS[(SYNS.indexOf(st.name) + 1) % SYNS.length]; $("seName").dispatchEvent(new Event("input")); };
'''+s[j:]
    s=r(s,'''section[data-s="' + step + '"]''','''section[data-s="' + (step === 1 ? 2 : step) + '"]''')
    s=r(s,'if (!list.length) return;','if (!list.length) return; var q = rng(); if (step === 1) list = list.slice(0, 1);')
    s=r(s,'for (var i = 0; i < st.count; i++) if (!st.photos[i]) { at = i; break; }','for (var i = q[0]; i < q[1]; i++) if (!st.photos[i]) { at = i; break; }')
    s=cutr(s,'    if (haveN() === st.count) { var n = 0;',' if ($("seCrop").hidden) fadeMsg();','    if (step === 1) { if (st.photos[0] && !st.photos[0].seen) { pick = 0; openCrop(0); } } else if (fourN() === 4) { var n = 1; while (n < 4 && st.photos[n].seen) n++; if (!st.photos[n].seen) openCrop(n, true); }')
    s=r(s,'if (haveN() < st.count) $("seFiles").click(); return; } pick = pick === i ? -1 : i;','$("seFiles").click(); return; } pick = pick === i && step !== 1 ? -1 : i;')
    s=r(s,'box.classList.toggle("c2", st.count === 4);','box.className = "sx-tiles " + (step === 1 ? "p1" : "p4"); var q = rng();')
    s=r(s,'  for (var i = 0; i < st.count; i++) (function(i){','  for (var i = q[0]; i < q[1]; i++) (function(i){'); s=r(s,'n.textContent = i + 1; b.appendChild(n);','n.textContent = i; if (i) b.appendChild(n);')
    s=r(s,'"תמונה " + (i + 1) + (low','(i ? "תמונה " + i : "התמונה הראשית") + (low'); s=r(s,'"הוספת תמונה " + (i + 1)','"הוספת תמונה"')
    s=cutr(s,'  document.querySelectorAll("#cgse [data-count]")','  if (isOpen()) { var id','')
    s=re.sub(r'document\.querySelectorAll\("#cgse \[data-count\]"\)[^\n]*\n','',s)
    s=r(s,'j < 0 || j >= st.count','j < 1 || j > 4'); s=r(s,'pick + (a === "next" ? 1 : -1)','pick + (a === "next" ? -1 : 1)')
    s=r(s,'swap(i, j); pick = -1;','swap(i + 1, j + 1); pick = -1;'); s=r(s,'if (!el || !el.querySelector("canvas")) return;','if (!el || step === 1 || !el.querySelector("canvas")) return;')
    return s
def crop(s):
    s=r(s,'"תמונה " + (i + 1) + " מתוך " + st.count','"תמונה " + i + " מתוך 4"'); s=r(s,'.disabled = i === 0;','.disabled = i === 1;'); s=r(s,'i === st.count - 1 ? "סיום"','i === 4 ? "סיום"')
    s=r(s,'if (cur > 0)','if (cur > 1)'); s=r(s,'if (cur < st.count - 1)','if (cur < 4)'); s=r(s,'openCrop(0, true); };','openCrop(1, true); };')
    s=r(s,'  cctx.strokeStyle = "#fff";','''  /* the main photo: the dark parts and the text of the poster lie on it, so they are shown while fitting */
  if (cur === 0 && ART.ov) { cctx.save(); cctx.beginPath(); cctx.rect(FR.x, FR.y, FR.w, FR.h); cctx.clip(); cctx.globalAlpha = .8; cctx.drawImage(ART.ov, FR.x, FR.y, FR.w, FR.w * DH / DW); cctx.globalAlpha = 1; cctx.fillStyle = "#2b2b2a"; for (var q = 1; q < 5; q++) { var z = CELLS[q], f = FR.w / DW; cctx.fillRect(FR.x + z.x * f, FR.y + z.y * f, z.w * f, z.h * f); } cctx.restore(); }
  cctx.strokeStyle = "#fff";'''); return s
# ---------- order
def c(s):
    s=cutr(s,'function problems(){','function complete(){','function problems(){ var n = fourN(); return [[!!st.photos[0], "תמונה ראשית", 1], [n === 4, (4 - n) + " תמונות לרגעים", 2], [!!st.title.trim(), "שם הסרט", 3], [!lacks(4), st.name.trim() ? "תקציר קצר יותר" : "תקציר", 4]]; }\n')
    s=r(s,'''היי, אני מעצב/ת חולצת זוג באתר ואשמח לעזרה.\\nכותרת: " + (st.title || "-") + " · שם: " + (st.name || "-") + " · תמונות: "''','''היי, אני מעצב/ת פוסטר באתר ואשמח לעזרה.\\nשם הסרט: " + (st.title || "-") + " · תמונות: "''')
    s=r(s,'for (var s = 2; s < 5; s++)','for (var s = 1; s < 5; s++)')
    s=r(s,'$("sxS1").textContent = "אפשר לשנות גם אחר כך"; ',''); s=r(s,'if (!quiet) schedulePrep(); ','')
    s=r(s,'return !!(st.name || st.date || st.photos.some(Boolean));','return st.photos.some(Boolean);')
    s=cutr(s,'  offer(); $("sxPair").hidden','}); }\n','  $("sxPair").hidden = $("sxOffer").hidden = true; ')
    s=r(s,'fill({ title: OTHER[st.title] || st.title, name: "", date: d, d1: st.d1, d2: st.d2, count: st.count });','fill({ title: TITLES[0], name: SYNS[0] });')
    s=r(s,'$("sxS0").src = IMGS.start0; $("sxP0").src = IMGS.pair; card.style.setProperty("--full", "url(" + IMGS.start + ")");','assets();')
    # upload: the names, numbers and files the poster studio and the print page already use
    s=cutr(s,'function newId(){','function showErr','''function rnd(n){ return Array.from(crypto.getRandomValues(new Uint8Array(n)), function(b){ return "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".charAt(b % 32); }).join(""); }
function newId(){ return "CGC-POS" + rnd(6) + "-" + rnd(4); }
''')
    s=cutr(s,'function sig(){','var up = {','function sig(){ return JSON.stringify([st.title, st.name, st.photos.map(function(p){ return p && [uid(p), Math.round(p.z * 1000), Math.round(p.cx), Math.round(p.cy)]; })]); }\n')
    s=cutr(s,'function schedulePrep(){','var pending = new Set','''function prepare(){ var sg = sig(); if (up.job && up.sig === sg) return up.job; if (up.sig) up = { id: null, sig: null, job: null, ver: 0 };   /* one saved version for each number */
  var id = designId(), photos = st.photos.slice(0, 5); up.sig = sg; photos.forEach(function(p){ clampP(p, CELLS[photos.indexOf(p)].w, CELLS[photos.indexOf(p)].h); photoUpload(p, id); });
  var files = photos.map(function(p){ return { file: "photo-" + uid(p) + ".jpg", w: p.w, h: p.h, z: p.z, cx: p.cx, cy: p.cy }; }), snap = { title: st.title.trim(), name: st.name.trim() };
  var vc = document.createElement("canvas"); vc.width = 900; vc.height = Math.round(900 * DH / DW); drawDesign(vc.getContext("2d"), 900 / DW, { mark: true });
  var meta = { designId: id, version: 1, product: "poster", title: snap.title, synopsis: snap.name, created: new Date().toISOString(), main: files[0], thumbs: files.slice(1) };
  var job = { id: id, snap: snap, done: false };
  job.prom = (async function(){ var prev = await toBlob(vc, "image/jpeg", .82);
    await Promise.all([retry(function(){ return send(id, "preview-v1.jpg", "image/jpeg", prev); }), Promise.all(photos.map(function(p){ return photoUpload(p, id); }))]);
    await retry(function(){ return send(id, "design-v1.json", "application/json", new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" })); }); job.done = true; return job; })();
  job.prom.catch(function(){ if (up.job === job) { up.job = null; up.sig = null; } }); up.job = job; return job; }
''')
    s=cutr(s,'function cartProps(job){','async function cartLines','function cartProps(job){ return { "שם הסרט": job.snap.title, "תקציר": job.snap.name, "_מזהה עיצוב": job.id, "_קובץ הדפסה": W + "/print/" + job.id }; }\n')
    s=r(s,'clearTimeout(prepT); $("seAdd")','$("seAdd")'); s=s.replace('clearTimeout(prepT); ','').replace('clearTimeout(prepT);','')
    s=r(s,'title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count, size: sizeNow()','title: st.title, name: st.name, count: 5, size: ""')
    s=r(s,'[["seTitle", "title"], ["seName", "name"], ["seDate", "date"], ["seD1", "d1"], ["seD2", "d2"]]','[["seTitle", "title"], ["seName", "name"]]')
    s=cutr(s,'var p = it.properties, d = /^','      msg("הטקסטים חזרו.','var p = it.properties; fill({ title: p["שם הסרט"], name: p["תקציר"] }); openEd(1);\n')
    s=s.replace('"draft"','"draft-poster"')
    s=r(s,'$("sxS1").textContent = "✓ החולצה הראשונה בעגלה. עכשיו מעצבים את השנייה"; ','')
    s=cutr(s,'if (document.fonts && document.fonts.load)','window.CGSE_API','if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("700 40px \'CGP-Title\'", "אבג"), document.fonts.load("400 20px Heebo", "אבג"), document.fonts.load("700 20px Heebo", "אבג")]).then(function(){ render(); drawMini(); if (demoP) demoDraw(); layout(); }, render);\n')
    s=r(s,'renderSlots(); goStep(1); refreshWa();','renderSlots(); goStep(1); refreshWa(); if (artReady) demo();')
    return s
PRE='''if (!document.querySelector('link[href*="family=Heebo"]')) { var hf = document.createElement("link"); hf.rel = "stylesheet"; hf.href = "https://fonts.googleapis.com/css2?family=Heebo:wght@400;700&display=swap"; document.head.appendChild(hf); }
var tf = document.createElement("style"); tf.textContent = "@font-face{font-family:'CGP-Title';font-weight:700;font-display:block;src:url(" + (CFG.art || "https://cgc-shirts.gifts-for-couple-collection.workers.dev/p/") + "title.woff2) format('woff2')}"; document.head.appendChild(tf); '''
