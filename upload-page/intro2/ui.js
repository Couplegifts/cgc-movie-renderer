/* the extra opening in the studio: on/off, which four photos, and where each one is cut */
document.head.insertAdjacentHTML('beforeend', `<style>.in2{grid-column:1/-1;border:1px solid var(--line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:12px;background:var(--card)}.in2-h{display:flex;align-items:center;gap:12px;cursor:pointer}.in2-h span{flex:1;display:flex;flex-direction:column;gap:2px}.in2-h b{font-size:15px}.in2-h small{color:var(--mut);font-weight:400;font-size:13px}.in2-h input{position:absolute;opacity:0}.in2-h i{width:44px;height:26px;border-radius:13px;background:var(--dim);position:relative;flex:none;transition:background .15s}.in2-h i::after{content:'';position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:10px;background:#fff;transition:transform .15s}.in2-h input:checked+i{background:var(--green,#1E8E4E)}.in2-h input:checked+i::after{transform:translateX(-18px)}.in2-h input:focus-visible+i{outline:3px solid var(--pri);outline-offset:2px}.in2-b{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:14px;align-items:start}.in2 canvas{width:100%;aspect-ratio:16/9;border-radius:10px;background:#000;display:block;touch-action:none;cursor:pointer}.in2-s{display:flex;flex-direction:column;gap:9px}.in2-s p{margin:0;color:var(--mut);font-size:13px;line-height:1.5}.in2-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:6px;max-height:210px;overflow:auto}.in2-g button{padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;aspect-ratio:1;background:var(--sub);cursor:pointer}.in2-g button.on{border-color:var(--pri)}.in2-g img,.in2-g video{width:100%;height:100%;object-fit:cover;display:block}@media(max-width:900px){.in2-b{grid-template-columns:1fr}}</style>`);
$('#eTrans').closest('.fld').insertAdjacentHTML('afterend', `<div class='in2' id='in2'><label class='in2-h'><input type='checkbox' id='in2On'><i></i><span><b>פתיח נוסף: 4 תמונות ולחיצת עכבר</b><small>נכנס אחרי האנימציה של נטפליקס ולפני מסך התקציר. מוסיף 4 שניות. רק ללקוחות שביקשו.</small></span></label>
<div class='in2-b' hidden><canvas width='1920' height='1080' aria-label='תצוגה של הפתיח הנוסף'></canvas><div class='in2-s'><button class='ghost' data-play='1'>▶ ניגון הפתיח</button><p class='in2-t'></p><div class='in2-g'></div></div></div></div>`);
const IN2 = { id: null, p: [], im: {}, sq: [], sel: 0, raf: 0, gen: 0, drag: null };
const in2Saved = () => (EM && EM.intro2) || {};
function in2Paint(t) {
  const cv = $('#in2 canvas'), c = cv.getContext('2d'), still = t == null; in2Draw(c, still ? 1.7 : t, IN2.sq);
  if (still) { const off = (4 - IN2.p.length) * 156; c.strokeStyle = '#fff'; c.lineWidth = 6; if (IN2.p.length) c.strokeRect(IN2_X[IN2.sel] + off - 8, IN2_Y - 8, IN2_S + 16, IN2_S + 16); }
}
function in2Side() {
  $('#in2 .in2-t').innerHTML = IN2.p.length ? `<b>תמונה ${IN2.sel + 1} מתוך ${IN2.p.length}</b><br>לחצו על תמונה אחרת כאן למטה כדי להחליף אותה. אפשר גם לגרור את התמונה בתוך הריבוע כדי למקם.` : 'הלקוח עוד לא העלה תמונות.';
  const used = IN2.p.map(x => x.k), cur = used[IN2.sel];
  $('#in2 .in2-g').innerHTML = (EM.media || []).filter(x => !(EM.missing || []).includes(x.key) && (x.key === cur || !used.includes(x.key))).map(x => `<button data-k="${esc(x.key)}" class="${x.key === cur ? 'on' : ''}" title="בחירה">${x.kind === 'video' ? `<video src="${pubURL(EM, x.key)}#t=${(x.from || 0) + 0.5}" muted preload="metadata" playsinline></video>` : `<img src="${pubURL(EM, x.key)}" alt="" loading="lazy">`}</button>`).join('');
}
async function in2Load(i) {
  const p = IN2.p[i], g = IN2.gen; if (!p) return;
  try { const x = EM.media.find(y => y.key === p.k), sig = p.k + '|' + (x.rot || 0); let im = IN2.im[sig]; if (!im) { const b = await fileBlob(EM.orderId, p.k); im = IN2.im[sig] = await in2Img(x, new File([b], p.k, { type: b.type })); }
    if (p.fx == null) { const f = await in2Auto(im); if (g !== IN2.gen || IN2.p[i] !== p) return; Object.assign(p, { fx: +f.fx.toFixed(4), fy: +f.fy.toFixed(4), z: +f.z.toFixed(3) }); }
    if (g !== IN2.gen || IN2.p[i] !== p) return; IN2.sq[i] = in2Square(im, p); if (!IN2.raf) in2Paint(); }
  catch (e) { if (g === IN2.gen) $('#in2 .in2-t').textContent = 'תמונה אחת לא נפתחה – בחרו אחרת.'; }
}
async function in2Save(note) {
  const want = { on: $('#in2On').checked, p: IN2.p.map(x => Object.assign({}, x)) }, id = EM.orderId; await patchMovie({ intro2: want }, note);
  if (EM && EM.orderId === id && !!in2Saved().on !== want.on && !/^לא נשמר/.test($('#eSaved').textContent)) { $('#eSaved').textContent = 'לא נשמר: השרת לא קיבל את הפתיח הנוסף'; $('#in2On').checked = !want.on; $('#in2 .in2-b').hidden = want.on; }
}
async function in2Open() {                          // photos are only downloaded when the extra opening is on
  const g = ++IN2.gen; cancelAnimationFrame(IN2.raf); IN2.raf = 0; IN2.sel = 0; IN2.sq = []; IN2.p = in2Pick(EM.media, in2Saved(), EM.missing).map(x => Object.assign({}, x)); IN2.sq = IN2.p.map(() => null);
  await in2Logo(); if (g !== IN2.gen) return; in2Paint(); in2Side(); await Promise.all(IN2.p.map((_, i) => in2Load(i)));
}
const in2Sig = () => EM.orderId + '|' + !!in2Saved().on + '|' + (EM.media || []).map(x => x.key + (x.rot || 0)).sort().join();
function in2Sync() {
  const on = !!in2Saved().on, sig = in2Sig(); $('#in2On').checked = on; $('#in2 .in2-b').hidden = !on;
  if (IN2.id === sig) return; if (String(IN2.id).split('|')[0] !== String(EM.orderId)) IN2.im = {}; IN2.id = sig; if (on) in2Open(); else IN2.gen++;
}
$('#in2On').onchange = async e => { const on = e.target.checked, id = EM.orderId, same = () => EM && EM.orderId === id; $('#in2 .in2-b').hidden = !on; const got = on ? in2Open() : null, mark = () => { if (same()) IN2.id = in2Sig(); };
  await in2Save(on ? 'הפתיח הנוסף נוסף לסרט' : 'הפתיח הנוסף הוסר'); mark(); if (!on || !in2Saved().on) return; const g = IN2.gen; await got; if (same() && g === IN2.gen && $('#in2On').checked) await in2Save('הפתיח הנוסף נוסף לסרט'); };
$('#in2 .in2-g').onclick = async e => { const b = e.target.closest('button'); if (!b || !IN2.p[IN2.sel] || IN2.p[IN2.sel].k === b.dataset.k) return; const i = IN2.sel; IN2.p[i] = { k: b.dataset.k }; in2Side(); await in2Load(i); in2Save('התמונה הוחלפה'); };
$('#in2 [data-play]').onclick = () => { cancelAnimationFrame(IN2.raf); const t0 = performance.now(); try { const a = new Audio(blobURL(IN2_SND)); setTimeout(() => a.play().catch(() => {}), 1800); } catch (e) {} const go = () => { const t = (performance.now() - t0) / 1000; if (t >= IN2_LEN) { IN2.raf = 0; in2Paint(); return; } in2Paint(t); IN2.raf = requestAnimationFrame(go); }; IN2.raf = requestAnimationFrame(go); };
{ const cv = $('#in2 canvas'), at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.width]; };
  cv.onpointerdown = e => { const [x, y] = at(e), off = (4 - IN2.p.length) * 156, i = IN2.p.findIndex((_, j) => x >= IN2_X[j] + off && x <= IN2_X[j] + off + IN2_S && y >= IN2_Y && y <= IN2_Y + IN2_S); if (i < 0) return; if (i !== IN2.sel) { IN2.sel = i; in2Side(); if (!IN2.raf) in2Paint(); } const p = IN2.p[i], im = Object.keys(IN2.im).find(k => k.split('|')[0] === p.k); if (p.fx == null || !im) return; IN2.drag = { i, x, y, fx: p.fx, fy: p.fy, im: IN2.im[im], mv: 0 }; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e => { const d = IN2.drag; if (!d) return; const [x, y] = at(e), p = IN2.p[d.i], [w, h] = sizeOf(d.im), s = Math.min(w, h) / (p.z || 1), k = s / IN2_S; if (Math.hypot(x - d.x, y - d.y) > 6) d.mv = 1; if (!d.mv) return; p.fx = +clamp(clamp(d.fx, s / 2 / w, 1 - s / 2 / w) - (x - d.x) * k / w, s / 2 / w, 1 - s / 2 / w).toFixed(4); p.fy = +clamp(clamp(d.fy, s / 2 / h, 1 - s / 2 / h) - (y - d.y) * k / h, s / 2 / h, 1 - s / 2 / h).toFixed(4); IN2.sq[d.i] = in2Square(d.im, p); if (!IN2.raf) in2Paint(); };
  cv.onpointerup = cv.onpointercancel = () => { const d = IN2.drag; IN2.drag = null; if (d && d.mv) in2Save('המיקום נשמר'); }; }
