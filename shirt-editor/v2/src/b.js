/* ---------- wizard ---------- */
var STEPS = ["כמה תמונות", "תמונות", "כותרת", "שמות ותאריך", "סיום"], step = 1, view = "tee", big = false, pan = { x: 0, y: 0 }, pick = -1, fromEnd = false;
var IMGS = CFG.img, stage = $("sxStage"), tee = $("seShirt"), teeImg = $("sxTee"), modImg = $("sxMod"), cvM = $("sxCvM"), shFlat = null, shMod = null, RW = 900, RH = Math.round(RW * DH / DW);
function loadShade(u, set){ var i = new Image(); i.crossOrigin = "anonymous"; i.onload = function(){ set(i); render(); }; i.src = u; }
var assetsOn = false;
function assets(){ if (assetsOn) return; assetsOn = true; teeImg.onload = modImg.onload = function(){ render(); drawMini(); }; teeImg.src = IMGS.tee; modImg.src = IMGS.model; loadShade(IMGS.shade, function(i){ shFlat = i; }); loadShade(IMGS.shadeModel, function(i){ shMod = i; }); }
var offA = document.createElement("canvas"), offB = document.createElement("canvas");
/* the print as it looks on the fabric: the design, darkened by the folds of the shirt */
function onFabric(target, w, shade, preview){ var h = Math.round(w * DH / DW), x;
  if (offA.width !== w) { offA.width = w; offA.height = h; } drawDesign(offA.getContext("2d", { willReadFrequently: true }), w / DW, { bg: false, preview: preview });
  if (target.width !== w || target.height !== h) { target.width = w; target.height = h; }
  x = target.getContext("2d"); x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, w, h); x.drawImage(offA, 0, 0); if (!shade) return;
  x.globalCompositeOperation = "multiply"; x.drawImage(shade, 0, 0, w, h); x.globalCompositeOperation = "destination-in"; x.drawImage(offA, 0, 0); x.globalCompositeOperation = "source-over"; }
var raf = 0;
function render(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0; if (isOpen()) { if (view === "model" && step === 5) onFabric(cvM, RW, shMod, false); else onFabric(cv, RW, shFlat, step < 5); } refresh(); drawMini(); }); }
/* tee photo with the print on it, as one picture (cart, product page) */
var SH = { l: .247, t: .12, w: .48 }, CR = { x: .17, y: .06, w: .66, h: .70 };
function shirtPic(W){ if (!teeImg.naturalWidth) return null; var nw = teeImg.naturalWidth, nh = teeImg.naturalHeight, k = W / (CR.w * nw), H = Math.round(CR.h * nh * k), c = document.createElement("canvas"); c.width = W; c.height = H;
  var x = c.getContext("2d"); x.fillStyle = "#f3f1ec"; x.fillRect(0, 0, W, H); x.globalCompositeOperation = "multiply"; x.drawImage(teeImg, CR.x * nw, CR.y * nh, CR.w * nw, CR.h * nh, 0, 0, W, H);
  var dw = Math.round(SH.w * nw * k), d = document.createElement("canvas"); onFabric(d, Math.max(dw, 400), shFlat, false); x.globalCompositeOperation = "screen"; x.drawImage(d, (SH.l - CR.x) * nw * k, (SH.t - CR.y) * nh * k, dw, dw * DH / DW); return c; }
/* ---------- where the shirt sits in the picture area ---------- */
var AREA = { 3: [0, 0, 1000, 285], 4: [0, 880, 1000, 453] }, MAXH = [0, .54, .325, .53, .51, .535];
function layout(now){ if (!isOpen()) return; var wide = window.matchMedia("(min-width:900px)").matches, H = ed.clientHeight, W;
  ed.classList.toggle("kb", !wide && H < 520);
  if (now) stage.classList.add("now");
  if (!wide) { var sec = ed.querySelector('section[data-s="' + step + '"]'), free = H - ed.querySelector(".sx-head").offsetHeight - ed.querySelector(".sx-foot").offsetHeight - sec.offsetHeight;
    stage.style.height = Math.round(Math.max(Math.min(free, H * MAXH[step]), H * (step === 2 ? .27 : .3))) + "px"; } else stage.style.height = "";
  W = stage.clientWidth; var h = wide ? stage.clientHeight : parseFloat(stage.style.height), s, x, y, pw = SH.w * 660, px = SH.l * 660, py = SH.t * 710, a = AREA[step];
  if (a && !big) { var k = pw / DW, cy = py + (a[1] + a[3] / 2) * k; s = Math.min(W * (wide ? .8 : .93) / pw, h * .86 / (a[3] * k), 3); s = Math.max(s, Math.min(h * 1.12 / 660, W / 660)); x = W / 2 - (px + pw / 2) * s; y = h / 2 - cy * s; y = Math.min(y, wide ? 20 : -4); }
  else { var ph = pw * DH / DW; s = wide ? Math.min(W / 660, h / 710) * 1.02 : (step === 2 ? h * 1.26 : h * 1.17) / 660; if (big) s = Math.max(s, W * .98 / pw) * (wide ? 1.25 : 1.35); x = W / 2 - (px + pw / 2) * s; y = big ? h / 2 - (py + ph / 2) * s : wide ? (h - 710 * s) / 2 : -6; }
  if (big) { var lx = Math.max(0, pw * s / 2 - W / 2 + 40), ly = Math.max(0, pw * DH / DW * s / 2 - h / 2 + 40); pan.x = Math.max(-lx, Math.min(lx, pan.x)); pan.y = Math.max(-ly, Math.min(ly, pan.y)); x += pan.x; y += pan.y; }
  tee.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
  var ms = Math.max(W / 908, h / 1210, Math.min(W / 620, h / 800)) * (big ? 1.7 : 1), cx = 372, cyM = 722, mx = W / 2 - cx * ms, my = h / 2 - cyM * ms; if (big) { mx += pan.x; my += pan.y; }
  mx = Math.min(0, Math.max(W - 908 * ms, mx)); my = Math.min(0, Math.max(h - 1210 * ms, my)); $("sxModel").style.transform = "translate(" + mx + "px," + my + "px) scale(" + ms + ")";
  if (now) requestAnimationFrame(function(){ requestAnimationFrame(function(){ stage.classList.remove("now"); }); }); }
function fitView(){ if (!isOpen()) return; var v = window.visualViewport; if (v && v.scale < 1.05) { ed.style.height = v.height + "px"; ed.style.top = v.offsetTop + "px"; } layout(true); var a = document.activeElement; if (ed.classList.contains("kb") && a && a.tagName === "INPUT" && ed.contains(a)) a.scrollIntoView({ block: "nearest" }); }
window.addEventListener("resize", fitView); if (window.visualViewport) { visualViewport.addEventListener("resize", fitView); visualViewport.addEventListener("scroll", fitView); }
function setView(v){ view = v; $("seVD").setAttribute("aria-pressed", String(v !== "model")); $("seVS").setAttribute("aria-pressed", String(v === "model")); tee.hidden = v === "model"; $("sxModel").hidden = v !== "model"; render(); layout(); }
$("seVD").onclick = function(){ setView("tee"); }; $("seVS").onclick = function(){ setView("model"); };
function setBig(b){ big = b; pan.x = pan.y = 0; $("sxZoom").setAttribute("aria-pressed", String(b)); stage.classList.toggle("big", b); layout(); }
$("sxZoom").onclick = function(e){ e.stopPropagation(); setBig(!big); };
var drag = null, dragged = false;
stage.addEventListener("pointerdown", function(e){ dragged = false; if (big && !e.target.closest(".sx-zoom")) { drag = { x: e.clientX - pan.x, y: e.clientY - pan.y, sx: e.clientX, sy: e.clientY }; } });
window.addEventListener("pointermove", function(e){ if (!drag) return; if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) dragged = true; pan.x = e.clientX - drag.x; pan.y = e.clientY - drag.y; layout(true); });
["pointerup", "pointercancel"].forEach(function(n){ window.addEventListener(n, function(){ drag = null; }); });
/* ---------- steps ---------- */
var prog = $("sxProg"); STEPS.forEach(function(n, i){ var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "שלב " + (i + 1) + ": " + n); b.appendChild(document.createElement("i")); b.onclick = function(){ if (i + 1 < step) goStep(i + 1); }; prog.appendChild(b); });
function haveN(){ var n = 0; for (var i = 0; i < st.count; i++) if (st.photos[i]) n++; return n; }
function lacks(s){ return s === 2 ? st.count - haveN() : s === 3 ? (st.title.trim() ? 0 : 1) : s === 4 ? (st.name.trim() && st.date ? 0 : 1) : 0; }
function msg(t){ var m = $("seCartErr"), was = m.hidden; m.textContent = t || ""; m.hidden = !t; if (was !== m.hidden) layout(); }
function priceText(){ var f = ourForm(), id = f && +f.querySelector("[name=id]").value, v = (window.productVariants || []).find(function(x){ return x.id === id; }); if (!v) return "";
  if (window.Shopify && Shopify.currency && Shopify.currency.active !== "ILS" && Shopify.formatMoney) return Shopify.formatMoney(v.price); return (v.price / 100).toLocaleString("he-IL", { maximumFractionDigits: 2 }) + " ₪"; }
function buyLabel(b){ var p = priceText(); b.textContent = ""; var a = document.createElement("span"); a.textContent = "הוספה לעגלה"; b.appendChild(a); if (p) { b.appendChild(document.createTextNode(" ")); var d = document.createElement("s"), e = document.createElement("em"); d.textContent = "•"; e.textContent = p; b.appendChild(d); b.appendChild(document.createTextNode(" ")); b.appendChild(e); } }
function refresh(){ var end = fromEnd && step < 5 && complete(), have = haveN(), n = $("seNext");
  n.textContent = end ? "חזרה לחולצה המוכנה" : step === 4 ? "לראות את החולצה המוכנה" : "הבא: " + (STEPS[step] || ""); n.classList.toggle("wait", lacks(step) > 0);
  $("sxUpT").textContent = have ? "הוספת עוד " + (st.count - have === 1 ? "תמונה אחת" : (st.count - have) + " תמונות") : "הוספת תמונות מהטלפון"; $("seUp").hidden = have === st.count;
  $("seSlotMeta").textContent = have === 0 ? "בוחרים " + st.count + " תמונות ביחד מהגלריה" : have < st.count ? "נבחרו " + have + " מתוך " + st.count : "לוחצים על תמונה כדי להחליף, למחוק או להזיז";
  var ph = st.photos.slice(0, st.count).filter(Boolean); $("sxFillAll").setAttribute("aria-pressed", String(ph.length > 0 && ph.every(function(p){ return !p.whole; }))); $("sxWholeAll").setAttribute("aria-pressed", String(ph.length > 0 && ph.every(function(p){ return p.whole; })));
  $("sxTip").hidden = !(have === st.count && pick < 0); $("sxAct").hidden = pick < 0; if (pick >= 0) { $("sxAct").querySelector("[data-a=prev]").disabled = pick === 0; $("sxAct").querySelector("[data-a=next]").disabled = pick === st.count - 1; }
  document.querySelectorAll("#seChips button").forEach(function(b){ b.classList.toggle("on", b.textContent === st.title); });
  document.querySelector("#cgse .sx-date").classList.toggle("e", !st.date); }
function goStep(n){ step = Math.max(1, Math.min(5, n)); if (step === 5) fromEnd = true; pick = -1; big = false; pan.x = pan.y = 0; $("sxZoom").setAttribute("aria-pressed", "false"); stage.classList.remove("big");
  $("sxNum").textContent = "שלב " + step + " מתוך 5"; $("sxName").textContent = " · " + STEPS[step - 1];
  Array.prototype.forEach.call(prog.children, function(b, i){ b.className = i + 1 < step ? "d" : i + 1 === step ? "c" : ""; b.tabIndex = i + 1 < step ? 0 : -1; if (i + 1 === step) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
  document.querySelectorAll("#cgse section").forEach(function(p){ p.hidden = +p.dataset.s !== step; }); $("sxPanel").scrollTop = 0;
  $("sePrev").hidden = step === 1; $("seNext").hidden = step === 5; $("seAdd").hidden = step !== 5; $("seCartErr").hidden = true;
  if (step === 5) { buyLabel($("seAdd")); var sz = sizeNow(); $("sxFin").textContent = (sz ? "מידה " + sz + " · " : "") + "רוצים לתקן משהו? לוחצים וחוזרים לשלב"; schedulePrep(); }
  $("sxZoom").hidden = step === 3 || step === 4; if (step === 2) renderSlots(); refresh(); setView("tee"); }
$("sePrev").onclick = function(){ goStep(step - 1); };
$("seNext").onclick = function(){ var m = lacks(step);
  if (m) { msg(step === 2 ? (m === 1 ? "חסרה עוד תמונה אחת כדי להמשיך" : "חסרות עוד " + m + " תמונות כדי להמשיך") : step === 3 ? "כתבו כותרת או בחרו אחת מההצעות" : !st.name.trim() && !st.date ? "חסרים השמות והתאריך" : !st.name.trim() ? "חסרים השמות" : "חסר התאריך");
    if (step === 4) { $("seName").classList.toggle("bad", !st.name.trim()); $("seDate").classList.toggle("bad", !st.date); } return; }
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); goStep(fromEnd && complete() ? 5 : step + 1); };
document.querySelectorAll("#cgse [data-go]").forEach(function(b){ b.onclick = function(){ goStep(+b.dataset.go); }; });
/* a tap on the shirt marks the part for a moment and goes to its step (only to steps already reached) */
stage.addEventListener("click", function(e){ if (dragged || view === "model" || e.target.closest(".sx-zoom")) return; var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * DW, y = (e.clientY - r.top) / r.height * DH; if (x < 0 || y < 0 || x > DW || y > DH) return;
  var q = y < 280 ? [3, 28, 8, 944, 266] : y < 1015 ? [2, 28, 280, 944, 740] : y < 1090 ? [4, 28, 1022, 944, 58] : x < 460 ? [4, 28, 1122, 364, 200] : [4, 540, 1170, 424, 130]; if (q[0] > step) return;
  var m = $("sxMark"); m.style.left = (SH.l + SH.w * q[1] / DW) * 100 + "%"; m.style.width = SH.w * q[3] / DW * 100 + "%"; m.style.top = (SH.t * 710 + q[2] / DW * SH.w * 660) + "px"; m.style.height = q[4] / DW * SH.w * 660 + "px"; m.classList.add("on"); clearTimeout(m.t); m.t = setTimeout(function(){ m.classList.remove("on"); }, 700);
  if (q[0] === 2 && step === 2) { cells(st.count).forEach(function(c, i){ if (x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h) tapSlot(i); }); return; } if (q[0] < step) setTimeout(function(){ goStep(q[0]); }, 180); });
/* ---------- texts ---------- */
function clean(v){ return v.replace(/[’‘]/g, "'").replace(/[^A-Za-z0-9 &!?'.,\-♥]/g, "").replace(/\s{2,}/g, " ").toUpperCase(); }
function bind(id, key, cid){ var el = $(id); el.value = st[key]; var cnt = function(){ $(cid).textContent = el.value.length + "/" + el.maxLength; };
  el.addEventListener("input", function(e){ if (e.isComposing) return; var raw = el.value, v = clean(raw); if (v !== raw) { el.value = v; } st[key] = v; cnt(); el.classList.remove("bad"); msg(/[\u0590-\u05ff]/.test(raw) ? "ההדפס באנגלית: כותבים באותיות באנגלית" : ""); persist(); render(); });
  el.addEventListener("compositionend", function(){ el.dispatchEvent(new Event("input")); }); cnt(); }
bind("seTitle", "title", "seCTitle"); bind("seName", "name", "seCName"); bind("seD1", "d1", "seCD1"); bind("seD2", "d2", "seCD2");
$("seDate").max = new Date().getFullYear() + 1 + "-12-31"; $("seDate").value = st.date; ["input", "change"].forEach(function(n){ $("seDate").addEventListener(n, function(){ st.date = this.value; this.classList.remove("bad"); msg(""); persist(); render(); }); });
$("seDate").addEventListener("click", function(){ try { if (this.showPicker && !/iP(hone|ad)/.test(navigator.userAgent)) this.showPicker(); } catch (e) {} });
document.querySelectorAll("#seChips button").forEach(function(b){ b.onclick = function(){ $("seTitle").value = b.textContent; $("seTitle").dispatchEvent(new Event("input")); }; });
var dedEl = $("seD1"); [$("seD1"), $("seD2")].forEach(function(x){ x.addEventListener("focus", function(){ dedEl = x; }); });
$("seHeart").onclick = function(){ var el = dedEl; if (el.value.length < el.maxLength) { el.value = (el.value.trim() + " ♥").trim(); el.dispatchEvent(new Event("input")); } };
/* ---------- photos ---------- */
{LOADFILE}
$("seUp").onclick = function(){ $("seFiles").click(); };
$("seFiles").onchange = function(){ var list = Array.prototype.slice.call(this.files || []); this.value = ""; if (!list.length) return; $("sxUpT").textContent = "מעבדים את התמונות…";
  Promise.all(list.map(function(f){ return loadFile(f).catch(function(){ return null; }); })).then(function(out){
    var bad = out.filter(function(x){ return !x; }).length, extra = 0;
    out.filter(Boolean).forEach(function(p){ var at = -1; for (var i = 0; i < st.count; i++) if (!st.photos[i]) { at = i; break; } if (at < 0) { extra++; return; } st.photos[at] = p; });
    var parts = []; if (bad) parts.push(bad === 1 ? "קובץ אחד לא נפתח, נסו JPG או PNG." : bad + " קבצים לא נפתחו, נסו JPG או PNG."); if (extra) parts.push(extra === 1 ? "תמונה אחת לא נכנסה, כל המקומות מלאים." : extra + " תמונות לא נכנסו, כל המקומות מלאים.");
    renderSlots(); refresh(); msg(parts.join(" ")); render(); layout(); if (parts.length) { var t = $("seCartErr").textContent; setTimeout(function(){ if ($("seCartErr").textContent === t) msg(""); }, 5000); } }); };
var oneT = -1;
$("seOne").onchange = function(){ var f = this.files && this.files[0]; this.value = ""; if (!f || oneT < 0) return; var idx = oneT;
  loadFile(f).then(function(p){ st.photos[idx] = p; msg(""); renderSlots(); render(); layout(); }).catch(function(){ msg("הקובץ לא נפתח, נסו JPG או PNG."); }); };
/* the smallest zoom: the whole photo inside its frame */
function zMin(p, cell){ var a = cell.w / p.w, b = cell.h / p.h; return Math.min(a, b) / Math.max(a, b); }
function thumb(p, cell){ var c = document.createElement("canvas"), k = 220 / cell.w; c.width = 220; c.height = Math.round(cell.h * k); var s = clampP(p, c.width, c.height); c.getContext("2d").drawImage(p.src, c.width / 2 - p.cx * s, c.height / 2 - p.cy * s, p.w * s, p.h * s); return c; }
function tapSlot(i){ if (!st.photos[i]) { if (haveN() < st.count) $("seFiles").click(); return; } pick = pick === i ? -1 : i; renderSlots(); refresh(); layout(); if (pick >= 0) $("sxAct").scrollIntoView({ block: "nearest", behavior: "smooth" }); }
function renderSlots(){ var box = $("seSlots"), cs = cells(st.count); box.innerHTML = ""; box.classList.toggle("c2", st.count === 4); if (pick >= st.count || (pick >= 0 && !st.photos[pick])) pick = -1;
  st.photos.forEach(function(p, i){ if (p && p.whole) p.z = zMin(p, cs[0]); });
  for (var i = 0; i < st.count; i++) (function(i){ var p = st.photos[i], b = document.createElement("button"), low = p && upscale(p, cs[i]) > 2; b.type = "button"; b.className = "se-slot" + (p ? " has" : "") + (pick === i ? " sel" : "");
    b.setAttribute("aria-label", p ? "תמונה " + (i + 1) + (low ? ", איכות נמוכה" : "") : "הוספת תמונה " + (i + 1)); if (p) b.setAttribute("aria-pressed", String(pick === i)); b.style.aspectRatio = cs[i].w + "/" + cs[i].h;
    if (p) { b.appendChild(thumb(p, cs[i])); var n = document.createElement("b"); n.textContent = i + 1; b.appendChild(n); if (low) { var w = document.createElement("span"); w.className = "w"; w.textContent = "איכות נמוכה"; b.appendChild(w); } } else b.appendChild(document.createTextNode("+"));
    b.onclick = function(){ tapSlot(i); }; box.appendChild(b); })(i);
  document.querySelectorAll("#cgse [data-count]").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.count === st.count)); });
  if (isOpen()) { var id = designId(); st.photos.slice(0, st.count).forEach(function(p){ if (p) photoUpload(p, id); }); } }
document.querySelectorAll("#cgse [data-count]").forEach(function(b){ b.onclick = function(){ st.count = +b.dataset.count; persist(); renderSlots(); render(); }; });
function swap(i, j){ var t = st.photos[j]; st.photos[j] = st.photos[i]; st.photos[i] = t; }
$("sxAct").addEventListener("click", function(e){ var b = e.target.closest("button"), a = b && b.dataset.a; if (!a || pick < 0) return;
  if (a === "crop") return openCrop(pick); if (a === "rep") { oneT = pick; $("seOne").click(); return; }
  if (a === "del") { st.photos[pick] = null; pick = -1; } else { var j = pick + (a === "next" ? 1 : -1); if (j < 0 || j >= st.count) return; swap(pick, j); pick = j; } renderSlots(); render(); refresh(); layout(); });
/* drag to reorder: a mouse drags at once, a finger holds for a moment first (so the page still scrolls) */
(function(){ var box = $("seSlots"), D = null, block = false;
  function at(x, y){ var el = document.elementFromPoint(x, y); el = el && el.closest && el.closest(".se-slot"); return el && el.parentNode === box ? el : null; }
  function start(){ D.on = true; D.el.classList.add("drag"); var r = D.el.getBoundingClientRect(), g = document.createElement("div"), c = D.el.querySelector("canvas"), c2 = document.createElement("canvas"); g.className = "se-ghost"; g.style.width = r.width + "px"; g.style.height = r.height + "px"; c2.width = c.width; c2.height = c.height; c2.getContext("2d").drawImage(c, 0, 0); g.appendChild(c2); document.body.appendChild(g); D.g = g; move(D.x, D.y); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} }
  function move(x, y){ if (!D || !D.g) return; D.g.style.left = x + "px"; D.g.style.top = y + "px"; var t = at(x, y); Array.prototype.forEach.call(box.children, function(b){ b.classList.toggle("over", b === t && b !== D.el); }); D.t = t; }
  function end(){ if (!D) return; clearTimeout(D.tm); var d = D; D = null; if (d.g) d.g.remove(); Array.prototype.forEach.call(box.children, function(b){ b.classList.remove("over", "drag"); }); if (!d.on) return; block = true; setTimeout(function(){ block = false; }, 350);
    var kids = Array.prototype.slice.call(box.children), i = kids.indexOf(d.el), j = d.t ? kids.indexOf(d.t) : -1; if (i < 0 || j < 0 || i === j) return; swap(i, j); pick = -1; renderSlots(); render(); }
  box.addEventListener("pointerdown", function(e){ var el = e.target.closest(".se-slot"); if (!el || !el.querySelector("canvas")) return; D = { el: el, x: e.clientX, y: e.clientY, on: false, touch: e.pointerType !== "mouse" }; if (D.touch) D.tm = setTimeout(function(){ if (D && !D.on) start(); }, 300); });
  window.addEventListener("pointermove", function(e){ if (!D) return; if (!D.on) { if (Math.hypot(e.clientX - D.x, e.clientY - D.y) > 8) { if (D.touch) { clearTimeout(D.tm); D = null; return; } D.x = e.clientX; D.y = e.clientY; start(); } return; } e.preventDefault(); move(e.clientX, e.clientY); }, { passive: false });
  window.addEventListener("pointerup", end); window.addEventListener("pointercancel", function(){ if (D && D.on) return; end(); });
  box.addEventListener("touchmove", function(e){ if (D && D.on) { e.preventDefault(); var t = e.touches[0]; move(t.clientX, t.clientY); } }, { passive: false });
  box.addEventListener("touchend", function(e){ if (D && D.on) { var t = e.changedTouches[0]; move(t.clientX, t.clientY); end(); } });
  box.addEventListener("contextmenu", function(e){ if (D) e.preventDefault(); }); box.addEventListener("click", function(e){ if (block) { e.preventDefault(); e.stopPropagation(); } }, true); })();
{CROP}
