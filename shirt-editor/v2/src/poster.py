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
    add2=add.replace('id="seUp"','id="seUp2"').replace('id="sxUpT"','id="sxUpT2"')
    act=act.replace('התאמה','הזזה')
    mid=f'''<section data-s="1"><input type="file" id="seFiles" accept="image/*" multiple hidden><input type="file" id="seOne" accept="image/*" hidden>
<div class="sx-c" id="sxC1"><div class="sx-ch"><div><h2 id="sxH1"></h2><p id="sxT1"></p></div><button type="button" class="sx-th" id="sxMain" aria-label="הזזת התמונה הראשית" hidden></button></div>{add}<div class="sx-two" id="sxMainB" hidden><button type="button" id="sxMv">הזזה</button><button type="button" id="sxRp">החלפה</button></div></div>
<div class="sx-c" id="sxC2"><div class="sx-ch"><div><h2 id="sxH2"></h2><p id="seSlotMeta" role="status"></p></div><span class="sx-g4" id="sxG4" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div>{add2}<div class="sx-tiles" id="seSlots"></div>{act}</div>{help_}</section>
<section data-s="2" hidden><label class="sx-f"><span>שם הסרט<em id="seCTitle"></em></span><input type="text" id="seTitle" maxlength="22" autocomplete="off" enterkeyhint="done"></label><div class="sx-chips" id="seChips"></div>
<div class="sx-fl">פונט לכותרת</div><div class="sx-chips sx-fonts" id="sxFonts" role="group" aria-label="פונט לכותרת"></div>
<label class="sx-f"><span>תקציר<em id="seCName"></em></span><textarea id="seName" maxlength="380" rows="3" placeholder="כתבו כאן כמה מילים על הסיפור שלכם: איך הכרתם, מה אתם אוהבים לעשות יחד…"></textarea></label><button type="button" class="sx-lnk" id="sxBack" hidden>החזרת הטקסט שכתבתי</button>
<div class="sx-fl">אין רעיון? לחצו על הצעה, ואפשר לשנות אותה</div><div class="sx-sug" id="sxSug"></div></section>
'''
    h=h[:i]+mid+h[j:]
    h=r(h,'<div class="sx-shirt" aria-hidden="true"><img id="sxS0" alt=""><i></i><i></i><i></i><i></i><i></i><i></i></div>','<div class="sx-shirt" aria-hidden="true"><canvas id="sxS0" width="400" height="566"></canvas></div>')
    h=r(h,'<span>תמונות, כותרת, שמות ותאריך</span>','<span>תמונות, שם לסרט ותקציר משלכם. מגיע במסגרת שחורה A4</span>')
    h=r(h,'<button type="button" data-go="2">תמונות</button><button type="button" data-go="3">כותרת</button><button type="button" data-go="4">שמות ותאריך</button>','<button type="button" data-go="1">עריכת התמונות</button><button type="button" data-go="2">עריכת הטקסט</button>')
    h=r(h,'<div class="sx-eds">','<p class="sx-chg"><b>לא אהבתם משהו?</b> לחצו כאן, חזרו לערוך ושנו מה שתרצו:</p><div class="sx-eds">')
    h=r(h,'<section data-s="5"','<section data-s="3"'); h=r(h,'<div class="sx-tog">','<div class="sx-tog" hidden>')
    h=r(h,'על דוגמן','על הקיר'); h=h.replace('על הK','על הפוסטר')
    h=r(h,'<img id="sxTee" alt="" crossorigin="anonymous">','')
    h=r(h,'aria-label="ההדפס על החולצה"','aria-label="הפוסטר שלכם"')
    return h
# ---------- styles
def css(s):
    s=re.sub(r'\.sx-shirt i:nth-of-type\(\d\)\{[^}]*\}','',s)
    s+='''.sx-tee{height:933.5px;background:none;box-shadow:0 10px 30px 2px rgba(0,0,0,.26)}
.sx-tee canvas{left:0;top:0;width:100%!important;height:100%!important;aspect-ratio:auto;mix-blend-mode:normal}
.sx-model{isolation:isolate}.sx-model canvas{left:0;top:0;width:470.6px!important;height:665.6px!important;transform:translate(265.6px,191px);mix-blend-mode:normal}
.sx-shirt{width:122px;aspect-ratio:auto;margin:-24px 4px 0 6px;box-shadow:0 8px 18px -6px rgba(0,0,0,.45)}.sx-shirt canvas{display:block;width:100%;height:auto}
.sx-card:has(.sx-start:not([hidden])){margin-top:24px}
form[action*="/cart/add"] .btn-buy{display:none!important}
.sx-c{display:flex;flex-direction:column;gap:14px}.sx-c+.sx-c{border-top:1px solid var(--ln);padding-top:15px}
.sx-ch{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0}#cgse .sx-c h2{font-size:18px;font-weight:700;line-height:1.25;margin:0}#cgse .sx-c.now h2{font-size:24px}#cgse .sx-c p{font-size:16px;line-height:1.4;color:#57534b;margin:4px 0 0}
.sx-c .sx-add{height:58px;border-radius:29px;background:var(--ink);border-color:var(--ink);color:#fff;font-size:18px;font-weight:700}
.sx-c.done{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}.sx-c.done .sx-ch{flex-direction:row-reverse}
.sx-th{width:50px;height:63px;flex:none;border:0;border-radius:10px;overflow:hidden;padding:0;background:#1b1b1a}.sx-th canvas{display:block;width:100%;height:100%}
.sx-two{display:flex;gap:8px;flex:none}.sx-two button{height:44px;border:1px solid var(--bd);border-radius:22px;background:#fff;color:var(--ink);font-size:15px;font-weight:600;padding:0 15px}
.sx-g4{display:flex;gap:5px;direction:rtl}.sx-g4 i{width:25px;height:30px;border-radius:6px;background:#e9e4d8}
#cgse .sx-stage{background:#f5efe2}
.sx-tiles.p4{direction:rtl;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;width:100%;margin:0}.sx-tiles .se-slot canvas,.sx-modal canvas,.se-ghost canvas,.sx-tee canvas,.sx-view canvas{filter:none!important}
.sx-tiles.p4 .se-slot.has{cursor:grab;transition:transform .15s}.sx-tiles.p4 .se-slot.over{transform:scale(1.07)}
#cgse .sx-chg{font-size:16px;line-height:1.4;color:#57534b;margin:2px 0 -4px}#cgse .sx-chg b{display:block;color:var(--ink);font-weight:700;font-size:17px}#cgse .sx-eds button{height:48px;border-radius:24px;border-color:var(--ink);font-size:15.5px;font-weight:600}
.sx-sug{display:flex;align-items:stretch;gap:8px;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding:0 16px;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:2px 16px;direction:rtl}.sx-sug::-webkit-scrollbar{display:none}.sx-sug button{flex:0 0 240px;scroll-snap-align:start;border:1px solid var(--bd);border-radius:14px;background:#fff;color:var(--ink);padding:10px 13px;font-size:14px;font-weight:400;line-height:1.4;text-align:right;display:flex;align-items:flex-start}.sx-sug button span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.sx-sug button.on{border-color:var(--gl);background:var(--gf)}
@media(min-width:900px){.sx-sug{margin:0;padding:2px 0 6px;scroll-padding:0;scrollbar-width:thin}.sx-sug::-webkit-scrollbar{display:block;height:6px}.sx-sug::-webkit-scrollbar-thumb{background:var(--bd);border-radius:3px}}
#cgse #seTitle{text-align:right;direction:rtl}#cgse textarea{text-align:right;direction:rtl}#cgse textarea::placeholder{color:#8d887b;opacity:1}
#cgse #seChips,#cgse #sxFonts{direction:rtl}.sx-fl{font-size:14px;font-weight:500;color:var(--mu);margin-bottom:-7px}.sx-fonts button{height:52px!important;font-size:22px!important;font-weight:400;border-radius:14px!important;line-height:1!important}
#cgse textarea{display:block;width:100%;border:1px solid var(--bd);border-radius:12px;padding:11px 14px;margin:0;font:400 16px/1.5 Heebo,Arial,sans-serif;background:#fff;color:var(--ink);resize:none;box-shadow:none}#cgse textarea:focus{border-color:var(--gl);outline:2px solid rgba(185,148,74,.35);outline-offset:0}
.sx-lnk#sxBack{align-self:flex-start}
.sx-view .vi>div.sx-tee{overflow:visible}
'''
    return s
# ---------- wizard
def b(s):
    s=r(s,'["כמה תמונות", "תמונות", "כותרת", "שמות ותאריך", "סיום"]','["תמונות", "כותרת ותקציר", "סיום"]')
    s=r(s,'tee = $("seShirt"), teeImg = $("sxTee"),','tee = $("seShirt"), teeImg = null,'); s=r(s,'RW = 900','RW = 1000')
    s=cutr(s,'function assets(){','var offA','function assets(){ if (assetsOn) return; assetsOn = true; loadArt(); }\n')
    s=cutr(s,'var offA','var raf = 0','''function onFabric(target, w, wall){ var h = Math.round(w * DH / DW); if (target.width !== w || target.height !== h) { target.width = w; target.height = h; } var x = target.getContext("2d"); drawDesign(x, w / DW, {});
  if (wall) { [[0, 0, 0, h * .03, .5], [0, 0, w * .035, 0, .42]].forEach(function(a){ var g = x.createLinearGradient(a[0], a[1], a[2], a[3]); g.addColorStop(0, "rgba(0,0,0," + a[4] + ")"); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h); }); } }
''')
    s=r(s,'onFabric(cvM, RW, shMod, false); else onFabric(cv, RW, shFlat, step < 5);','onFabric(cvM, RW, true); else { onFabric(cv, RW, false); if (step === 1) guide(cv.getContext("2d"), RW / DW); }')
    s=r(s,'stage.addEventListener("click", function(){ openView(); });','stage.addEventListener("click", function(){ if (step === 1 && haveN() < 5) gallery(st.photos[0] ? 1 : 0); else openView(); });')
    s=cutr(s,'/* tee photo with the print','/* ---------- where the shirt sits','''/* the framed poster as one picture (cart, product page) */
function shirtPic(W){ if (!artReady) return null; var c = document.createElement("canvas"); onFabric(c, W, false); return c; }
/* the product page: a sample poster that fills up, photo after photo */
var demoP = null, demoN = 5, demoT = 0;
function demo(){ var c = $("sxS0"); if (!c || !artReady || demoT) return; demoT = 1; Promise.all(IMGS.demo.map(function(u, n){ return new Promise(function(res){ var i = new Image(); i.crossOrigin = "anonymous"; i.onload = function(){ var o = samplePhoto(i); if (n) { o.cy = i.height * [0, .74, .6, .52, .55][n]; o.free = false; } res(o); }; i.onerror = function(){ res(null); }; i.src = u; }); })).then(function(p){ demoP = p; demoDraw(); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) setInterval(function(){ if (document.hidden || isOpen() || $("sxStart").hidden) return; demoN = (demoN + 1) % 10; demoDraw(); }, 650); }); }
function demoDraw(){ var c = $("sxS0"); drawDesign(c.getContext("2d"), c.width / DW, {}, { title: TITLES[0], name: SYNS[0], photos: demoP.slice(0, Math.min(5, demoN)) }); }
/* the wall picture: its width, and where the frame is on it (middle, top, bottom) */
var MB = { w: 1000, x: 501, t: 172, b: 876 };
''')
    s=cutr(s,'var AREA = {','function layout(',''' /* part of the poster to show in each step, in poster coordinates */
function area(){ if (step === 2) { var t = synTop(); return [30, t - 390, DW - 60, SYN.bottom - t + 400]; } return [-30, -30, DW + 60, DH + 60]; }
var MAXH = [0, .5, .34, .7];
''')
    s=cutr(s,'  W = stage.clientWidth; var h = wide','  tee.style.transform =','''  W = stage.clientWidth; var h = wide ? stage.clientHeight : parseFloat(stage.style.height), a = area(), k = 660 / DW, s = Math.min(W * .95 / (a[2] * k), h * .95 / (a[3] * k)), x = W / 2 - (a[0] + a[2] / 2) * k * s, y = h / 2 - (a[1] + a[3] / 2) * k * s;
''')
    s=s.replace('m ? MB.w : 660, h = m ? 1333 : 710','m ? MB.w : 660, h = m ? 1333 : 933.5'); s=r(s,'Math.min(W * 1.12 / w, H / h)','Math.min(W * .94 / w, H * .95 / h)')
    s=r(s,'onFabric(n.querySelector("canvas"), 1500, m ? shMod : shFlat, false)','onFabric(n.querySelector("canvas"), 1500, m)')
    s=r(s,'function haveN(){','/* place 0 is the main photo, places 1 to 4 are the moments; grp = which of them the phone gallery was opened for */\nvar grp = 0;\nfunction gallery(g){ grp = g; $("seFiles").multiple = g === 1; $("seFiles").click(); }\nfunction fourN(){ var n = 0; for (var i = 1; i < 5; i++) if (st.photos[i]) n++; return n; }\nfunction haveN(){')
    s=cutr(s,'function lacks(s){','function msg(','function lacks(s){ return s === 1 ? 5 - haveN() : s === 2 ? (!st.title.trim() ? 1 : !st.name.trim() ? 2 : synLines(st.name) > SYN.maxLines ? 3 : 0) : 0; }\n')
    s=cutr(s,'  $("sxUpT").textContent = have ?','  document.querySelectorAll("#seChips button")','''  var main = !!st.photos[0], m4 = fourN(), all4 = m4 === 4;
  $("sxC1").className = "sx-c" + (main ? " done" : " now"); $("sxC2").className = "sx-c" + (!main ? " later" : all4 ? "" : " now"); $("sxG4").style.display = main ? "none" : ""; $("sxZoom").hidden = step === 1 && !main;
  $("sxH1").textContent = main ? "תמונה ראשית ✓" : "בוחרים תמונה ראשית"; $("sxT1").textContent = main ? "" : "תמונה אחת של שניכם, הכי טוב לאורך"; $("sxT1").hidden = main;
  $("sxUpT").textContent = "בחירת תמונה מהטלפון"; $("seUp").hidden = main; $("sxMain").hidden = $("sxMainB").hidden = !main;
  $("sxH2").textContent = !main ? "אחר כך 4 תמונות קטנות" : all4 ? "4 תמונות קטנות ✓" : "עכשיו בוחרים 4 תמונות קטנות";
  $("seSlotMeta").textContent = !main ? "לשורה שלמטה בפוסטר" : all4 ? "גוררים כדי להחליף מקום, לוחצים כדי לשנות" : m4 ? "נשארו עוד " + (m4 === 3 ? "תמונה אחת" : (4 - m4) + " תמונות") : "לשורה שלמטה. אפשר לסמן את כולן ביחד";
  $("sxUpT2").textContent = m4 ? "הוספת עוד " + (m4 === 3 ? "תמונה אחת" : (4 - m4) + " תמונות") : "בחירת 4 תמונות מהטלפון"; $("seUp2").hidden = !main || all4; $("seSlots").hidden = !m4;
  $("sxAct").hidden = pick < 1; if (pick > 0) { $("sxAct").querySelector("[data-a=prev]").disabled = pick === 4; $("sxAct").querySelector("[data-a=next]").disabled = pick === 1; }
''')
    s=cutr(s,'  document.querySelector("#cgse .sx-date")','function goStep(','  Array.prototype.forEach.call($("sxFonts").children, function(b, i){ b.classList.toggle("on", i === st.font); b.setAttribute("aria-pressed", String(i === st.font)); }); Array.prototype.forEach.call($("sxSug").children, function(b, i){ b.classList.toggle("on", SYNS[i] === st.name); }); }\n')
    s=r(s,'if (step === 5) fromEnd = true; pick = -1;','if (step === 5) fromEnd = true; pick = -1;')
    s=r(s,'sz ? "מידה " + sz + " ·" : ""','"גודל A4, מגיע במסגרת שחורה"'); s=r(s,'if (step === 2) renderSlots();','if (step === 1) renderSlots();')
    s=r(s,' moreOffer(); schedulePrep(); }',' moreOffer(); }')
    s=cutr(s,'  if (m) { msg(step === 2','  if (document.activeElement','  if (m) { msg(step === 1 ? (!st.photos[0] ? "חסרה התמונה הראשית" : m === 1 ? "חסרה עוד תמונה אחת כדי להמשיך" : "חסרות עוד " + m + " תמונות כדי להמשיך") : m === 1 ? "כתבו שם לסרט או בחרו אחד מההצעות" : m === 2 ? "כתבו תקציר קצר, או בחרו אחת מההצעות" : "התקציר ארוך מדי לפוסטר, קצרו קצת"); return; }\n')
    i=s.index('function clean(v)'); j=s.index('/* ---------- photos ---------- */')
    s=s[:i]+'''function bind(id, key, cid){ var el = $(id); el.value = st[key]; var cnt = function(){ $(cid).textContent = el.value.length + "/" + el.maxLength; };
  el.addEventListener("input", function(){ st[key] = el.value; cnt(); msg(key === "name" && synLines(st.name) > SYN.maxLines ? "התקציר ארוך מדי לפוסטר, קצרו קצת" : ""); persist(); saveDraft(); refresh(); layout(); render(); }); cnt(); }
TITLES.forEach(function(t){ var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = function(){ $("seTitle").value = t; $("seTitle").dispatchEvent(new Event("input")); }; $("seChips").appendChild(b); });
FONTS.forEach(function(f, i){ var b = document.createElement("button"); b.type = "button"; b.style.setProperty("font-family", "'" + f[1] + "', Heebo, sans-serif", "important"); b.style.setProperty("font-weight", f[2], "important"); b.textContent = f[0]; b.onclick = function(){ st.font = i; persist(); saveDraft(); refresh(); render(); }; $("sxFonts").appendChild(b); });
bind("seTitle", "title", "seCTitle"); bind("seName", "name", "seCName");
var mine = ""; function setSyn(t){ $("seName").value = t; $("seName").dispatchEvent(new Event("input")); }
SYNS.forEach(function(t){ var b = document.createElement("button"); b.type = "button"; var sp = document.createElement("span"); sp.textContent = t; b.appendChild(sp); b.onclick = function(){ var v = st.name.trim(); if (v && SYNS.indexOf(v) < 0) mine = st.name; setSyn(t); $("sxBack").hidden = !mine; }; $("sxSug").appendChild(b); });
$("sxBack").onclick = function(){ setSyn(mine); mine = ""; this.hidden = true; };
'''+s[j:]
    s=r(s,'if (!list.length) return;','if (!list.length) return; var g0 = grp, q = g0 ? [1, 5] : [0, 1]; if (!g0) list = list.slice(0, 1);')
    s=r(s,'for (var i = 0; i < st.count; i++) if (!st.photos[i]) { at = i; break; }','for (var i = q[0]; i < q[1]; i++) if (!st.photos[i]) { at = i; break; }')
    s=cutr(s,'    if (haveN() === st.count) { var n = 0;',' if ($("seCrop").hidden) fadeMsg();','    if (!g0) { if (st.photos[0] && !st.photos[0].seen) openCrop(0); } else if (fourN() === 4) { var n = 1; while (n < 4 && st.photos[n].seen) n++; if (!st.photos[n].seen) openCrop(n, true); }')
    s=r(s,'if (haveN() < st.count) $("seFiles").click(); return; } pick = pick === i ? -1 : i;','gallery(i ? 1 : 0); return; } pick = pick === i ? -1 : i;')
    s=r(s,'$("seUp").onclick = function(){ $("seFiles").click(); };','$("seUp").onclick = function(){ gallery(0); }; $("seUp2").onclick = function(){ gallery(1); }; $("sxMain").onclick = $("sxMv").onclick = function(){ openCrop(0); }; $("sxRp").onclick = function(){ oneT = 0; $("seOne").click(); };')
    s=r(s,'$("sxUpT").textContent = "מעבדים','$(g0 ? "sxUpT2" : "sxUpT").textContent = "מעבדים')
    s=r(s,'if (D.touch) { clearTimeout(D.tm); D = null; return; }','if (D.touch) { clearTimeout(D.tm); if (Math.abs(e.clientY - D.y) >= Math.abs(e.clientX - D.x)) { D = null; return; } }')
    s=r(s,'if (i < 0 || j < 0 || i === j) return; swap(i, j);','if (i < 0 || j < 0 || i === j) return; swap(i + 1, j + 1);')
    s=r(s,'box.classList.toggle("c2", st.count === 4);','box.className = "sx-tiles p4"; $("sxMain").innerHTML = ""; if (st.photos[0]) $("sxMain").appendChild(thumb(st.photos[0], cs[0]));')
    s=r(s,'  for (var i = 0; i < st.count; i++) (function(i){','  for (var i = 1; i < 5; i++) (function(i){'); s=r(s,'n.textContent = i + 1; b.appendChild(n);','n.textContent = i; if (i) b.appendChild(n); else { var e0 = document.createElement("em"); e0.textContent = "ראשית"; b.appendChild(e0); }')
    s=r(s,'"תמונה " + (i + 1) + (low','(i ? "תמונה " + i : "התמונה הראשית") + (low'); s=r(s,'"הוספת תמונה " + (i + 1)','(i ? "הוספת תמונה " + i : "הוספת תמונה ראשית")')
    s=r(s,'else b.appendChild(document.createTextNode("+"));','else { b.appendChild(document.createTextNode("+")); if (!i) { var e1 = document.createElement("em"); e1.textContent = "תמונה ראשית"; b.appendChild(e1); } }')
    s=cutr(s,'  document.querySelectorAll("#cgse [data-count]")','  if (isOpen()) { var id','')
    s=re.sub(r'document\.querySelectorAll\("#cgse \[data-count\]"\)[^\n]*\n','',s)
    s=r(s,'j < 0 || j >= st.count','j < 1 || j > 4'); s=r(s,'pick + (a === "next" ? 1 : -1)','pick + (a === "next" ? -1 : 1)')
    s=cutr(s,'step === 5 ? Math.min(H * .5','+ "px"; }','step === 5 ? H * (H < 700 ? .38 : .47) : 0)) ')
    s=r(s,'"שלב " + step + " מתוך 5"','"שלב " + step + " מתוך 3"'); s=r(s,'Math.min(5, n)','Math.min(3, n)'); s=s.replace('step === 5','step === 3').replace('step < 5','step < 3').replace('step !== 5','step !== 3').replace('? 5 : step + 1','? 3 : step + 1'); s=r(s,'step === 4 ? "לראות','step === 2 ? "לראות'); s=r(s,'step === 3 || step === 4;','step === 2;')
    return s
def crop(s):
    s=r(s,'"תמונה " + (i + 1) + " מתוך " + st.count','"תמונה " + i + " מתוך 4"'); s=r(s,'.disabled = i === 0;','.disabled = i === 1;'); s=r(s,'i === st.count - 1 ? "סיום"','i === 4 ? "סיום"')
    s=r(s,': "התאמה למסגרת";',': i ? "הזזה וזום" : "הפנים שלכם צריכות להיות מעל הקו"; document.querySelector("#seCrop .s").textContent = i ? "מה שבתוך המסגרת יודפס. גוררים כדי להזיז" : "גוררים את התמונה למעלה או למטה, כדי שהטקסט לא יסתיר";')
    s=r(s,'layout(); fadeMsg(); }','layout(); fadeMsg(); if (cur === 0 && fourN() < 4) setTimeout(function(){ $("sxC2").scrollIntoView({ block: "end", behavior: "smooth" }); }, 60); }')
    s=r(s,'M = .13;','M = i ? .13 : .04;')
    s=r(s,'$("sxFit").onclick = function(){ openCrop(0, true); };','')
    s=r(s,'if (cur > 0)','if (cur > 1)'); s=r(s,'if (cur < st.count - 1)','if (cur < 4)'); pass
    s=r(s,'  cctx.strokeStyle = "#fff";','''  /* the main photo: the poster's own text lies on it while it is being placed, with a line that faces should stay above */
  if (cur === 0) { var f = FR.w / DW, ty = FR.y + titleTop() * f; cctx.save(); cctx.beginPath(); cctx.rect(FR.x, FR.y, FR.w, FR.h); cctx.clip(); fade(cctx, y + p.h * s, FR.y + FR.h, FR.x, FR.w, f); cctx.translate(FR.x, FR.y); drawDesign(cctx, f, { over: true }); cctx.restore();
    cctx.save(); cctx.strokeStyle = "#f3cf6f"; cctx.lineWidth = Math.max(2, W / 260); cctx.setLineDash([W / 45, W / 70]); cctx.beginPath(); cctx.moveTo(FR.x, ty); cctx.lineTo(FR.x + FR.w, ty); cctx.stroke(); cctx.restore(); }
  cctx.strokeStyle = "#fff";'''); return s
# ---------- order
def c(s):
    s=cutr(s,'function problems(){','function complete(){','function problems(){ var n = fourN(); return [[!!st.photos[0], "תמונה ראשית", 1], [n === 4, (4 - n) + " תמונות לרגעים", 1], [!!st.title.trim(), "שם הסרט", 2], [!!st.name.trim() && synLines(st.name) <= SYN.maxLines, st.name.trim() ? "תקציר קצר יותר" : "תקציר", 2]]; }\n')
    s=r(s,'''היי, אני מעצב/ת חולצת זוג באתר ואשמח לעזרה.\\nכותרת: " + (st.title || "-") + " · שם: " + (st.name || "-") + " · תמונות: "''','''היי, אני מעצב/ת פוסטר באתר ואשמח לעזרה.\\nשם הסרט: " + (st.title || "-") + " · תמונות: "''')
    s=r(s,'for (var s = 2; s < 5; s++)','for (var s = 1; s < 3; s++)'); s=r(s,'return 5; }','return 3; }'); s=s.replace('openEd(5)','openEd(3)').replace('complete() ? 5','complete() ? 3')
    s=r(s,'$("sxS1").textContent = "אפשר לשנות גם אחר כך"; ',''); s=r(s,'if (!quiet) schedulePrep(); ','')
    s=r(s,'return !!(st.name || st.date || st.photos.some(Boolean));','return st.photos.some(Boolean);')
    s=cutr(s,'  offer(); $("sxPair").hidden','}); }\n','  $("sxPair").hidden = $("sxOffer").hidden = true; ')
    s=r(s,'fill({ title: OTHER[st.title] || st.title, name: "", date: d, d1: st.d1, d2: st.d2, count: st.count });','fill({ title: TITLES[0], name: "", font: 0 });')
    s=r(s,'$("sxS0").src = IMGS.start0; $("sxP0").src = IMGS.pair; card.style.setProperty("--full", "url(" + IMGS.start + ")");','assets();')
    # upload: the names, numbers and files the poster studio and the print page already use
    s=cutr(s,'function newId(){','function showErr','''function rnd(n){ return Array.from(crypto.getRandomValues(new Uint8Array(n)), function(b){ return "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".charAt(b % 32); }).join(""); }
function newId(){ return "CGC-POS" + rnd(6) + "-" + rnd(4); }
''')
    s=cutr(s,'function sig(){','var up = {','function sig(){ return JSON.stringify([st.title, st.name, st.font, st.photos.map(function(p){ return p && [uid(p), Math.round(p.z * 1000), Math.round(p.cx), Math.round(p.cy)]; })]); }\n')
    s=cutr(s,'function schedulePrep(){','var pending = new Set','''function prepare(){ var sg = sig(); if (up.job && up.sig === sg) return up.job; if (up.sig) up = { id: null, sig: null, job: null, ver: 0 };   /* one saved version for each number */
  var id = designId(), photos = st.photos.slice(0, 5); up.sig = sg; photos.forEach(function(p){ clampP(p, CELLS[photos.indexOf(p)].w, CELLS[photos.indexOf(p)].h); photoUpload(p, id); });
  var files = photos.map(function(p){ return { file: "photo-" + uid(p) + ".jpg", w: p.w, h: p.h, z: p.z, cx: p.cx, cy: p.cy }; }), snap = { title: st.title.trim(), name: st.name.trim(), font: st.font };
  var vc = document.createElement("canvas"); vc.width = 900; vc.height = Math.round(900 * DH / DW); drawDesign(vc.getContext("2d"), 900 / DW, { mark: true });
  /* the print file: A4 at 300 DPI, exactly what the customer saw */
  var pc = document.createElement("canvas"); pc.width = PW; pc.height = PH; drawDesign(pc.getContext("2d"), PW / DW, {});
  var meta = { designId: id, version: 1, product: "poster", printFile: "print-v1.png", font: FONTS[st.font][1], layout: 2, title: snap.title, synopsis: snap.name, created: new Date().toISOString(), main: files[0], thumbs: files.slice(1) };
  var job = { id: id, snap: snap, done: false };
  job.prom = (async function(){ var png = await toBlob(pc, "image/png"); pc.width = pc.height = 1; png = new Blob([withDpi(await png.arrayBuffer(), 300)], { type: "image/png" }); var prev = await toBlob(vc, "image/jpeg", .82);
    await Promise.all([retry(function(){ return send(id, "print-v1.png", "image/png", png); }), retry(function(){ return send(id, "preview-v1.jpg", "image/jpeg", prev); }), Promise.all(photos.map(function(p){ return photoUpload(p, id); }))]);
    await retry(function(){ return send(id, "design-v1.json", "application/json", new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" })); }); job.done = true; return job; })();
  job.prom.catch(function(){ if (up.job === job) { up.job = null; up.sig = null; } }); up.job = job; return job; }
''')
    s=cutr(s,'function cartProps(job){','async function cartLines','function cartProps(job){ return { "שם הסרט": job.snap.title, "תקציר": job.snap.name, "_פונט": FONTS[job.snap.font][0], "_מזהה עיצוב": job.id, "_קובץ הדפסה": W + "/d/" + job.id + "/print-v1.png" }; }\n')
    s=r(s,'clearTimeout(prepT); $("seAdd")','$("seAdd")'); s=s.replace('clearTimeout(prepT); ','').replace('clearTimeout(prepT);','')
    s=r(s,'title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count, size: sizeNow()','title: st.title, name: st.name, font: st.font, count: 5, size: ""')
    s=r(s,'function fill(r){ ','function fill(r){ if (FONTS[r.font]) st.font = r.font; ')
    s=r(s,'[["seTitle", "title"], ["seName", "name"], ["seDate", "date"], ["seD1", "d1"], ["seD2", "d2"]]','[["seTitle", "title"], ["seName", "name"]]')
    s=cutr(s,'var p = it.properties, d = /^','      msg("הטקסטים חזרו.','var p = it.properties; fill({ title: p["שם הסרט"], name: p["תקציר"], font: FONTS.findIndex(function(f){ return f[0] === p["_פונט"]; }) }); openEd(1);\n')
    s=s.replace('"draft"','"draft-poster2"')
    s=r(s,'$("sxS1").textContent = "✓ החולצה הראשונה בעגלה. עכשיו מעצבים את השנייה"; ','')
    s=cutr(s,'if (document.fonts && document.fonts.load)','window.CGSE_API','if (document.fonts && document.fonts.load) (window.CGSE_FL || Promise.resolve()).then(function(){ return Promise.all(FONTS.map(function(f){ return document.fonts.load(f[2] + " 40px \'" + f[1] + "\'", "אבג").catch(function(){}); }).concat([document.fonts.load("400 20px Heebo", "אבג"), document.fonts.load("700 20px Heebo", "אבג")])); }).then(function(){ render(); drawMini(); if (demoP) demoDraw(); layout(); }, render);\n')
    s=r(s,'renderSlots(); goStep(1); refreshWa();','renderSlots(); goStep(1); refreshWa(); if (artReady) demo();')
    return s
PRE='''var hf = document.createElement("link"); hf.rel = "stylesheet"; hf.href = "https://fonts.googleapis.com/css2?family=Amatic+SC:wght@700&family=Frank+Ruhl+Libre:wght@900&family=Heebo:wght@400;500;600;700&family=Karantina:wght@700&family=Rubik:wght@900&family=Secular+One&family=Suez+One&display=swap"; window.CGSE_FL = new Promise(function(r){ hf.onload = hf.onerror = r; setTimeout(r, 6000); }); document.head.appendChild(hf);
var tf = document.createElement("style"); tf.textContent = "@font-face{font-family:'CGP-Title';font-weight:700;font-display:block;src:url(" + (CFG.art || "https://cgc-shirts.gifts-for-couple-collection.workers.dev/p/") + "title.woff2) format('woff2')}"; document.head.appendChild(tf); '''
