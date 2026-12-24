/* ---------- order ---------- */
var W = "https://cgc-shirts.gifts-for-couple-collection.workers.dev";
function problems(){ return [[haveN() === st.count, haveN() === st.count ? st.count + " תמונות" : "חסרות " + (st.count - haveN()) + " תמונות", 2], [!!st.title.trim(), "כותרת", 3], [!!st.name.trim(), "שם", 4], [!!st.date, "תאריך", 4]]; }
function complete(){ return problems().every(function(it){ return it[0]; }); }
function waHref(){ return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent("היי, אני מעצב/ת חולצת זוג באתר ואשמח לעזרה.\nכותרת: " + (st.title || "-") + " · שם: " + (st.name || "-") + " · תמונות: " + haveN() + "/" + st.count + " · שלב: " + STEPS[step - 1]); }
function refreshWa(){ var h = waHref(); document.querySelectorAll(".se-walink").forEach(function(a){ a.href = h; }); }
document.addEventListener("pointerdown", function(e){ if (e.target.closest && e.target.closest(".se-walink")) refreshWa(); }, true);
document.addEventListener("focusin", function(e){ if (e.target.closest && e.target.closest(".se-walink")) refreshWa(); });
var card = $("seCard"), mini = $("seMini"), mraf = 0, histOn = false;
document.body.appendChild(ed);
ed.addEventListener("keydown", function(e){ if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); e.target.blur(); } });
function isOpen(){ return ed.classList.contains("se-show"); }
function firstLack(){ for (var s = 2; s < 5; s++) if (lacks(s)) return s; return 5; }
function openEd(n){ assets(); if (!isOpen()) { ed.classList.add("se-show"); document.documentElement.classList.add("se-lock"); if (!histOn) { histOn = true; try { history.pushState({ cgse: 1 }, ""); } catch (e) {} } }
  goStep(n || (complete() ? 5 : haveN() ? firstLack() : 1)); renderSlots(); fitView(); render(); }
function closeEd(quiet){ if (!isOpen()) return; $("sxS1").textContent = "אפשר לשנות גם אחר כך"; ed.classList.remove("se-show"); document.documentElement.classList.remove("se-lock"); if (histOn && !quiet) { histOn = false; try { history.back(); } catch (e) {} } if (!quiet) schedulePrep(); drawMini(); }
/* the phone's back button goes one step back instead of leaving the page */
window.addEventListener("popstate", function(){ if (!histOn) return; histOn = false; if (!isOpen()) return; if (!$("sxView").hidden) closeView(); else if (!$("seCrop").hidden) { closeCrop(); } else if (step > 1) goStep(step - 1); else { closeEd(); return; } histOn = true; try { history.pushState({ cgse: 1 }, ""); } catch (e) {} });
function started(){ return !!(st.name || st.date || st.photos.some(Boolean)); }
function drawMini(){ if (mraf) return; mraf = requestAnimationFrame(function(){ mraf = 0; if (isOpen()) return; var done = complete(), cta = $("seOpen"), more = eligible(); $("sxReady").hidden = !done; $("sxStart").hidden = done;  $("sxToCart").hidden = !added;
  $("seCardT").textContent = added ? "✓ החולצה בעגלה" : "העיצוב שלכם מוכן";
  if (done) { var p = shirtPic(276); if (p) { mini.width = p.width; mini.height = p.height; mini.getContext("2d").drawImage(p, 0, 0); } }
  if (added && !editId) cta.textContent = "לעצב עוד חולצה" + (more ? " ב־" + priceText() : ""); else if (done) buyLabel(cta); else cta.textContent = st.photos.some(Boolean) ? "להמשיך לעצב את החולצה" : more ? "לעצב חולצה שנייה ב־" + priceText() : "להתחיל לעצב את החולצה";
  offer(); $("sxPair").hidden = done || added || more || !!editId || !CFG.second || !priceText(true); if (!$("sxPair").hidden) { $("sxOffer").hidden = true; $("sxPairT").innerHTML = "שתיים ב־<b>" + esc(pairText(CFG.second.off)) + "</b> במקום " + esc(pairText(0)); } }); }
/* ---------- a second shirt for less: the discount itself is a Shopify automatic discount, here it is only shown ---------- */
var added = false, inCart = 0;
function eligible(){ return !!(CFG.second && (inCart - (editId ? 1 : 0)) % 2 === 1); }
function esc(t){ return String(t).replace(/</g, "&lt;"); }
function offer(){ var o = $("sxOffer"), full = priceText(true); o.hidden = !CFG.second || !full || !!editId || (added && !eligible()); if (o.hidden) return; var low = eligible() ? priceText() : lessText();
  o.innerHTML = eligible() ? "החולצה השנייה ב־<b>" + esc(low) + "</b> במקום <s>" + esc(full) + "</s>. ההנחה יורדת לבד בעגלה" : "חולצה שנייה ב־<b>" + esc(low) + "</b> במקום <s>" + esc(full) + "</s>"; }
function lessText(){ var k = inCart, e = editId; inCart = 1; editId = null; var t = priceText(); inCart = k; editId = e; return t; }
function pairText(off){ var f = ourForm(), id = f && +f.querySelector("[name=id]").value, v = (window.productVariants || []).find(function(x){ return x.id === id; }); return v ? money(v.price * 2 - off * 100) : ""; }
function countCart(){ if (!CFG.second) return Promise.resolve(); return fetch("/cart.js").then(function(r){ return r.json(); }).then(function(c){ inCart = c.items.reduce(function(n, i){ return n + (CFG.variantIds.indexOf(i.variant_id) > -1 ? i.quantity : 0); }, 0);
  if (added && lastId && !c.items.some(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === lastId; })) { added = false; if (editId === lastId) editId = null; lastId = null; saveDraft(); } drawMini(); inDrawer(); }).catch(function(){}); }
function inDrawer(){ var body = document.querySelector("#offcanvas-cart .offcanvas-body"); if (!body) return; var old = body.querySelector(".sx-second"); if (old) old.remove(); if (!eligible()) return;
  var d = document.createElement("div"); d.className = "sx-second"; d.innerHTML = "<strong>רוצים גם חולצה לבן או לבת הזוג?</strong><span>החולצה השנייה ב־<b>" + esc(priceText()) + "</b> במקום <s>" + esc(priceText(true)) + "</s>, עם תמונות וכיתוב משלה</span><button type='button'>לעצב עוד חולצה</button>";
  d.querySelector("button").onclick = function(){ var oc = document.getElementById("offcanvas-cart"); if (window.bootstrap && bootstrap.Offcanvas) bootstrap.Offcanvas.getOrCreateInstance(oc).hide(); setTimeout(newShirt, 350); }; body.insertBefore(d, body.firstChild); }
window.addEventListener("updated.ecomify.cart", countCart);
/* a clean start for the next shirt: the title turns to the other half of the couple, the date stays */
var OTHER = { GIRLFRIEND: "BOYFRIEND", BOYFRIEND: "GIRLFRIEND", WIFE: "HUSBAND", HUSBAND: "WIFE" };
/* step 5: the same offer, before the first shirt goes to the cart */
function moreOffer(){ var full = priceText(true); $("sxMore").hidden = !CFG.second || !full || !!editId || eligible(); $("sxMoreT").innerHTML = "השנייה ב־<b>" + esc(lessText()) + "</b> במקום <s>" + esc(full) + "</s>. החולצה הזאת תיכנס לעגלה"; }
$("sxMoreB").onclick = function(){ var f = ourForm(); if (f) finalize(f, true); };
$("sxChg").onclick = function(){ var h = $("sxSize2").hidden; $("sxSize2").hidden = !h; this.setAttribute("aria-expanded", String(h)); layout(); };
function newShirt(){ editId = null; if (added || !st.photos.some(Boolean)) { var d = st.date; added = false; fromEnd = false; pick = -1; st.photos = []; fill({ title: OTHER[st.title] || st.title, name: "", date: d, d1: st.d1, d2: st.d2, count: st.count }); persist(); renderSlots(); } openEd(st.photos.some(Boolean) ? undefined : 1); }
function openDrawer(){ var oc = document.getElementById("offcanvas-cart"); if (!oc || !window.bootstrap || !bootstrap.Offcanvas) return false; bootstrap.Offcanvas.getOrCreateInstance(oc).show(); return true; }
$("sxToCart").onclick = function(e){ if (openDrawer()) e.preventDefault(); };
$("seOpen").onclick = function(){ if (added) newShirt(); else if (complete()) addNow(); else { pair = false; openEd(); } }; /* a shirt that is already in the cart: change it there instead of adding another one */
$("sxEdit").onclick = mini.onclick = function(){ if (added && lastId) editId = lastId; openEd(5); }; $("seClose").onclick = function(){ closeEd(); };
/* started from "a pair": after the first shirt goes to the cart, the second one opens by itself */
var pair = false;
$("sxPair").onclick = function(){ pair = true; openEd(); };
function addNow(){ var f = ourForm(), two = pair && !!CFG.second && !editId && !eligible(); if (!f) return; if (complete()) pair = false; finalize(f, two); }
$("seAdd").onclick = addNow;
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && isOpen() && $("seCrop").hidden) closeEd(); });
{UPLOAD}
/* ---------- the design kept on this device: picture for the cart, and everything needed to edit it again ---------- */
var DB = null, lastId = null, draftOn = false, draftT = 0, editId = new URLSearchParams(location.search).get("cgse_edit");
function db(){ return DB || (DB = new Promise(function(res, rej){ var r = indexedDB.open("cgse", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("d"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; })); }
function dbPut(k, v){ return db().then(function(d){ return new Promise(function(res, rej){ var t = d.transaction("d", "readwrite"); t.objectStore("d").put(v, k); t.oncomplete = res; t.onerror = t.onabort = function(){ rej(t.error); }; }); }); }
function dbGet(k){ return db().then(function(d){ return new Promise(function(res){ var q = d.transaction("d").objectStore("d").get(k); q.onsuccess = function(){ res(q.result); }; q.onerror = function(){ res(null); }; }); }).catch(function(){ return null; }); }
function keep(id){ try { var pic = shirtPic(560); if (pic) localStorage.setItem("cgse-prev-" + id, pic.toDataURL("image/jpeg", .8)); } catch (e) { console.warn("[cgse] picture", e); }
  return dbPut2(id).catch(function(e){ console.warn("[cgse] keep", e); }); }
/* photos are kept as plain bytes (iPhones do not always keep image files in the browser's storage); each photo is packed once */
function bytes(q){ return q.bytes || (q.bytes = toBlob(q.src, "image/jpeg", .92).then(function(b){ return b.arrayBuffer(); })); }
function dbPut2(key, more){ var s = Object.assign({ title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count, size: sizeNow(), at: Date.now() }, more || {}), list = st.photos.slice(0, st.count).map(function(q){ return q && { q: q, z: q.z, cx: q.cx, cy: q.cy }; });
  return Promise.all(list.map(function(o){ return o ? bytes(o.q).then(function(b){ return { b: b, w: o.q.w, h: o.q.h, ow: o.q.ow, oh: o.q.oh, z: o.z, cx: o.cx, cy: o.cy, seen: !!o.q.seen }; }) : null; })).then(function(ph){ s.photos = ph; return dbPut(key, s); }); }
/* the design in progress, so leaving for the cart (or closing the page) does not lose the photos */
function saveDraft(){ if (!draftOn) return; clearTimeout(draftT); draftT = setTimeout(function(){ draftT = 0; dbPut2("draft", { added: added, lastId: lastId, editId: editId }).catch(function(e){ console.warn("[cgse] draft", e); }); }, 350); }
window.addEventListener("pagehide", function(){ if (draftT) { clearTimeout(draftT); draftT = 0; dbPut2("draft", { added: added, lastId: lastId, editId: editId }).catch(function(){}); } });
window.addEventListener("pageshow", function(e){ if (e.persisted) countCart(); });
function fill(r){ st.count = LAYOUTS[r.count] ? r.count : st.count; [["seTitle", "title"], ["seName", "name"], ["seDate", "date"], ["seD1", "d1"], ["seD2", "d2"]].forEach(function(f){ var el = $(f[0]); el.value = r[f[1]] || ""; el.dispatchEvent(new Event("input")); }); }
function restore(r){ return Promise.all((r.photos || []).map(function(q){ if (!q) return null; return new Promise(function(res){ var u = URL.createObjectURL(q.b instanceof Blob ? q.b : new Blob([q.b], { type: "image/jpeg" })), im = new Image(); im.onload = function(){ var c = document.createElement("canvas"); c.width = q.w; c.height = q.h; c.getContext("2d").drawImage(im, 0, 0, q.w, q.h); URL.revokeObjectURL(u); res({ src: c, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: Math.max(1, q.z), cx: q.cx, cy: q.cy, seen: q.seen !== false }); }; im.onerror = function(){ res(null); }; im.src = u; }); }))
  .then(function(ph){ fill(r); st.photos = ph; persist(); renderSlots(); render(); drawMini(); }); }
/* the address keeps no "edit" mark, so a reload does not start the edit again */
function cleanUrl(){ try { var u = new URL(location.href); u.searchParams.delete("cgse_edit"); history.replaceState(history.state, "", u); } catch (e) {} }
if (!editId) dbGet("draft").then(function(r){ if (!r || Date.now() - r.at > 14 * 864e5 || !(r.photos || []).some(Boolean) || st.photos.some(Boolean)) return; added = !!r.added; lastId = r.lastId || null; editId = r.editId || null; return ready().then(function(){ setSize(r.size); return restore(r); }).then(countCart); }).catch(function(e){ console.warn("[cgse] draft", e); }).then(function(){ draftOn = true; if (st.photos.some(Boolean)) saveDraft(); });
if (editId) { lastId = editId; added = true; draftOn = true; cleanUrl(); var oldKey = null; try { oldKey = localStorage.getItem("cgse-key-" + editId); } catch (e) {}
  dbGet(editId).then(function(r){ return r || (oldKey ? dbGet(oldKey) : null); }).then(function(r){ if (r) return ready().then(function(){ setSize(r.size); return restore(r); }).then(function(){ openEd(5); countCart(); });
    return fetch("/cart.js").then(function(x){ return x.json(); }).then(function(c){ var it = c.items.find(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === editId; }); if (!it) return; var p = it.properties, d = /^(\d+)\/(\d+)\/(\d+)$/.exec(p["תאריך"] || ""), dd = (p["הקדשה"] || "").split(" / ");
      fill({ title: p["כותרת"], name: p["שם"], date: d ? "20" + ("0" + d[3]).slice(-2) + "-" + ("0" + d[2]).slice(-2) + "-" + ("0" + d[1]).slice(-2) : "", d1: dd[0], d2: dd[1], count: +p["כמות תמונות"] || 0 }); openEd(2);
      msg("הטקסטים חזרו. את התמונות צריך להעלות שוב, כי הן לא נשמרו בדפדפן הזה."); }); }).catch(function(e){ console.warn("[cgse] edit", e); }); }
/* editing from the cart: once the new design is in the cart, the old line goes */
function replaceOld(oldId, newId){ var n = 0; (function poll(){ fetch("/cart.js").then(function(r){ return r.json(); }).then(function(c){ var P = function(id){ return c.items.filter(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === id; }); };
  if (!P(newId).length) { if (++n < 40) setTimeout(poll, 500); return; }
  P(oldId).reduce(function(pr, it){ return pr.then(function(){ return fetch("/cart/change.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: it.key, quantity: 0 }) }); }); }, Promise.resolve()).then(function(){ if (window.refreshCartContents) window.refreshCartContents({ ok: true, url: "" }); }); }).catch(function(){}); })(); }
var adding = false;
function finalize(form, more){ if (adding) return;
  var miss = problems().filter(function(it){ return !it[0]; });
  if (miss.length) { openEd(started() ? miss[0][2] : 1); if (started()) msg("כדי להוסיף לעגלה חסר: " + miss.map(function(m){ return m[1]; }).join(", ")); return; }
  adding = true; clearTimeout(prepT); $("seAdd").disabled = $("seOpen").disabled = $("sxMoreB").disabled = true; if (more) $("sxMoreB").textContent = "מוסיפים לעגלה…";
  var job = prepare(), props = cartProps(job);
  form.querySelectorAll("input[data-cgse]").forEach(function(x){ x.remove(); });
  Object.keys(props).forEach(function(k){ if (!props[k]) return; var x = document.createElement("input"); x.type = "hidden"; x.name = "properties[" + k + "]"; x.value = props[k]; x.setAttribute("data-cgse", "1"); form.appendChild(x); });
  up = { id: null, sig: null, job: null, ver: 0 }; watch(job);
  var was = editId, idle = function(){ adding = false; $("seAdd").disabled = $("seOpen").disabled = $("sxMoreB").disabled = false; $("sxMoreB").textContent = "לעצב עוד חולצה"; };
  Promise.race([keep(job.id), new Promise(function(r){ setTimeout(r, 4000); })]).then(function(){ clearTimeout(prepT);
    return addForm(form).then(function(res){ inCart++; added = true; lastId = job.id; editId = null; idle(); fromEnd = false;
      if (window.refreshCartContents) window.refreshCartContents(res);
      /* "one more shirt": this one went in quietly, go straight to the next */
      if (more) { newShirt(); $("sxS1").textContent = "✓ החולצה הראשונה בעגלה. עכשיו מעצבים את השנייה"; layout(); return; }
      closeEd(true); clearTimeout(prepT); saveDraft(); drawMini(); if (!openDrawer()) { if (pending.size) Promise.all(Array.from(pending)).then(function(){ location.href = "/cart"; }); else location.href = "/cart"; } if (was && was !== job.id) replaceOld(was, job.id); })
      .catch(function(e){ console.warn("[cgse] add", e); idle(); if (!isOpen()) openEd(5); msg("ההוספה לעגלה לא הצליחה, נסו שוב"); }); }); }
/* straight to the cart: the old option fields of the product (their app hides behind the editor) are left out */
function addForm(form){ var d = new FormData(form); form.querySelectorAll(".easify-product-options [name],#textfieldapp [name],[data-upload-lift] [name]").forEach(function(x){ if (!x.hasAttribute("data-cgse")) d.delete(x.name); }); Array.from(d.keys()).forEach(function(k){ if (/^properties\[_tpo|^tpo_/.test(k)) d.delete(k); });
  form.querySelectorAll("input[data-cgse]").forEach(function(x){ d.set(x.name, x.value); });
  return fetch("/cart/add.js", { method: "POST", body: d }).then(function(res){ if (!res.ok) throw new Error("add " + res.status); return res; }); }
function isOurForm(f){ var idEl = f && f.querySelector && f.querySelector("[name=id]"); return !!(idEl && CFG.variantIds.indexOf(+idEl.value) > -1 && f.querySelector("[name=add]")); }
function ourForm(){ return Array.prototype.find.call(document.querySelectorAll("form"), isOurForm); }
document.addEventListener("submit", function(e){ var f = e.target; if (!isOurForm(f)) return;
  e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); finalize(f); }, true);
/* ---------- product page: size buttons (they drive the store's own size field) and one clear button ---------- */
function sizeSel(){ var f = ourForm(); return f && f.querySelector("select.product-option"); }
function setSize(v){ var s = sizeSel(); if (!s || !v || s.value === v || !Array.prototype.some.call(s.options, function(o){ return o.value === v; })) return; s.value = v; s.dispatchEvent(new Event("change", { bubbles: true })); }
function ready(){ return document.readyState === "loading" ? new Promise(function(r){ document.addEventListener("DOMContentLoaded", r); }) : Promise.resolve(); }
function sizeNow(){ var s = sizeSel(); return s ? s.value : ""; }
function place(){ var f = ourForm(); if (!f || card.dataset.on) return; var btn = f.querySelector("[name=add]"), row = btn.closest(".d-flex") || btn, sels = f.querySelectorAll("select.product-option"), s = sels[0];
  card.dataset.on = "1"; $("sxS0").src = IMGS.start0; $("sxP0").src = IMGS.pair; card.style.setProperty("--full", "url(" + IMGS.start + ")"); row.parentNode.insertBefore(card, row); card.hidden = false; row.classList.add("sx-hidden");
  if (sels.length === 1 && s.options.length < 9) { var g = card.querySelector(".sx-size-g"), wrap = s.closest(".product-options") || s.parentNode; wrap.classList.add("sx-hidden"); $("sxSize").hidden = false;
    var g2 = $("sxSize2"), sync = function(){ [g, g2].forEach(function(q){ Array.prototype.forEach.call(q.children, function(b){ b.setAttribute("aria-pressed", String(b.dataset.v === s.value)); }); }); $("sxSizeL").innerHTML = "מידה:<b>" + esc(s.value) + "</b>"; $("sxFin").textContent = "מידה " + s.value + " ·"; saveDraft(); drawMini(); };
    [g, g2].forEach(function(g){ Array.prototype.forEach.call(s.options, function(o){ var b = document.createElement("button"), v = (window.productVariants || []).find(function(x){ return x.options && x.options[0] === o.value; }); b.type = "button"; b.dataset.v = o.value; b.textContent = o.textContent.trim(); b.disabled = !!(v && !v.available); b.onclick = function(){ s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true })); sync(); }; g.appendChild(b); }); });
    s.addEventListener("change", sync); sync(); }
  drawMini(); floats(); countCart(); }
/* the floating WhatsApp and accessibility buttons do not sit on top of the size and design buttons on phones */
function floats(){ if (!window.matchMedia("(max-width:767px)").matches) return; var t = 0;
  function run(){ t = 0; var r = card.getBoundingClientRect(), hits = function(b){ return r.top < b.bottom && r.bottom > b.top; };
    document.querySelectorAll(".wa-popup ~ div").forEach(function(w){ var b = w.getBoundingClientRect(); if (getComputedStyle(w).position === "fixed" && b.width > 30 && b.width < 90 && b.height < 90) w.classList.toggle("sx-fade", hits(b)); });
    var a = document.getElementById("enable-toolbar-trigger"); if (!a) return; var b = a.getBoundingClientRect(), up = +a.dataset.sxUp || 0, box = { top: b.top + up, bottom: b.bottom + up }, n = 0; [$("seOpen").parentNode, $("sxSize")].forEach(function(q){ var z = q.getBoundingClientRect(), t = q === $("sxSize") ? z.top : $("seOpen").getBoundingClientRect().top; if (z.height && t < box.bottom - n && z.bottom > box.top - n) n = Math.round(box.bottom - t + 6); });
    if (n !== up) { a.dataset.sxUp = n; a.style.setProperty("translate", n ? "0 -" + n + "px" : "none", "important"); } }
  function q(){ if (!t) t = requestAnimationFrame(run); } window.addEventListener("scroll", q, { passive: true }); window.addEventListener("resize", q); [0, 1500, 4000, 8000].forEach(function(d){ setTimeout(q, d); }); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
window.addEventListener("load", place);
if ("requestIdleCallback" in window) requestIdleCallback(function(){ assets(); }, { timeout: 4000 }); else setTimeout(assets, 2500);
renderSlots(); goStep(1); refreshWa();
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("100px " + F), document.fonts.load("100px " + FO)]).then(function(){ render(); drawMini(); }, render);
window.CGSE_API = { st: st, open: openEd, step: goStep, render: render, slots: renderSlots, pic: shirtPic, DW: DW, DH: DH };
})();
