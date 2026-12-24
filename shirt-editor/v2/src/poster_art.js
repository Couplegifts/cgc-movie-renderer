(function(){
"use strict";
var CFG = window.CGSE_CFG, WK = "https://cgc-shirts.gifts-for-couple-collection.workers.dev", ABASE = CFG.art || WK + "/p/";
/* the poster: 1414 x 2000 is the template (A4); the print file itself is made on the server from the saved design */
var PW = 2480, PH = 3508, DW = 1414, DH = 2000, PHOTO_H = 1775, MAXSRC = 2400, LAYOUTS = { 5: 1 };
var CELLS = [[0, 0, DW, PHOTO_H], [1050, 1620, 282, 324], [733, 1620, 282, 324], [404, 1620, 282, 324], [73, 1620, 282, 324]].map(function(r){ return { x: r[0], y: r[1], w: r[2], h: r[3] }; });
var TITLE = { right: 1342, dy: -228, min: 60 }, SYN = { right: 1338, bottom: 1425, line: 50, size: 37, maxW: 1264, maxLines: 5 }, SPR = { top10: [830, -200], match: [1020, -88] };
/* the fonts a customer can pick for the title: name, weight, biggest size, widest line, slant */
var FONTS = [["כתב יד", "CGP-Title", 700, 150, 900, .18], ["מודגש", "Secular One", 400, 132, 1000, 0], ["קולנוע", "Karantina", 700, 205, 1000, 0], ["קלאסי", "Frank Ruhl Libre", 900, 138, 1000, 0], ["עגול", "Rubik", 900, 124, 1000, 0], ["דק", "Amatic SC", 700, 190, 1000, 0], ["רטרו", "Suez One", 400, 128, 1000, 0]];
function fontCss(f, z){ return f[2] + " " + z + "px '" + f[1] + "', 'Heebo', sans-serif"; }
var FB = "'Heebo', sans-serif";
var TITLES = ["הנצח מתחיל איתך", "הסיפור שלנו", "רק את ואני", "לנצח שלך", "אהבה ממבט ראשון"];
var SYNS = ["הסרט מספר על שני אנשים שנפגשו ברגע אחד קטן, והפכו אותו לסיפור של חיים שלמים. בין צחוקים, טיולים והרגעים הקטנים של היום־יום, הם מגלים שהדבר הכי יפה שקרה להם – זה אחד את השנייה.",
  "הם הכירו במקרה, ומאז כל יום הוא פרק חדש בסדרה הכי אהובה שלהם. מסע של צחוק, הרפתקאות ואהבה – עם הרבה פרקים שעוד לא נכתבו.",
  "סיפור אהבה מרגש על שניים שבחרו זה בזו שוב ושוב. בין רגעים גדולים לקטנים, הם מוכיחים שהאהבה האמיתית היא זו שגדלה עם הזמן."];
var st = { title: TITLES[0], name: "", font: 0, count: 5, photos: [] }, KEY = "cgse-poster-v2";
try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) { ["title", "name"].forEach(function(k){ if (sv[k]) st[k] = sv[k]; }); if (FONTS[sv.font]) st.font = sv.font; } } catch (e) {}
function persist(){ try { localStorage.setItem(KEY, JSON.stringify({ title: st.title, name: st.name, font: st.font })); } catch (e) {} }
var $ = function(id){ return document.getElementById(id); };
var cv = $("seCv"), ed = $("cgse"), ctx = document.createElement("canvas").getContext("2d");
function cells(){ return CELLS; }
function clampP(p, cw, ch){ var s = Math.max(cw / p.w, ch / p.h) * p.z, hw = cw / 2 / s, hh = ch / 2 / s;
  p.cx = hw * 2 > p.w ? p.w / 2 : Math.min(Math.max(p.cx, hw), p.w - hw); var lo = p.h - hh + (p === st.photos[0] ? .27 * ch / s : 0); p.cy = hh * 2 > p.h ? p.h / 2 : Math.min(Math.max(p.cy, hh), lo); return s; }
/* where the main photo ends above the bottom, it melts into the black */
function fade(c, yb, bottom, x, w, u){ var gap = bottom - yb; if (gap <= .5) return; var len = Math.min(380 * u, gap * 2.4), g = c.createLinearGradient(0, yb - len, 0, yb); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(x, yb - len, w, len + 1); c.fillStyle = "#000"; c.fillRect(x, yb - 1, w, gap + 2); }
function upscale(p, cell){ var k = PW / DW; return Math.max(cell.w * k / p.w, cell.h * k / p.h) * p.z * (p.w / p.ow); }
/* the fixed layer, the badge line and the match line are the ones the server prints with */
var ART = {}, artReady = false;
function loadArt(){ if (ART.on) return; ART.on = true; Promise.all([["ov", "overlay"], ["top10", "top10"], ["match", "match"]].map(function(a){ return new Promise(function(res){ var i = new Image(); i.crossOrigin = "anonymous"; i.onload = function(){ ART[a[0]] = i; res(); }; i.onerror = res; i.src = ABASE + a[1] + ".png"; }); }))
  .then(function(){ artReady = !!ART.ov; render(); drawMini(); demo(); }); }
function wrap(c, text, maxW){ var out = []; String(text || "").split("\n").forEach(function(para){ var line = ""; para.split(/\s+/).filter(Boolean).forEach(function(w){ var t = line ? line + " " + w : w; if (c.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }); out.push(line); }); return out.filter(function(l, i, a){ return l || i < a.length - 1; }); }
var EMPTY = 3; /* an empty synopsis keeps the room of three lines */
function synLines(text){ ctx.font = "400 " + SYN.size + "px " + FB; return wrap(ctx, text, SYN.maxW).length; }
function synTop(){ return SYN.bottom - (st.name.trim() ? Math.min(SYN.maxLines, synLines(st.name)) : EMPTY) * SYN.line; }
function cell1(c, p, r, k){ var s = clampP(p, r.w, r.h); c.save(); c.beginPath(); c.rect(r.x * k, r.y * k, r.w * k, r.h * k); c.clip(); c.drawImage(p.src, (r.x + r.w / 2 - p.cx * s) * k, (r.y + r.h / 2 - p.cy * s) * k, p.w * s * k, p.h * s * k); if (r === CELLS[0]) fade(c, (r.y + r.h / 2 + (p.h - p.cy) * s) * k, (r.y + r.h) * k, r.x * k, r.w * k, k); c.restore(); }
function plus(c, r, k, sz){ var X = (r.x + r.w / 2) * k, Y = (r.y + r.h / 2) * k, q = sz * k; c.strokeStyle = "#a9a59c"; c.lineWidth = sz / 7 * k; c.beginPath(); c.moveTo(X - q, Y); c.lineTo(X + q, Y); c.moveTo(X, Y - q); c.lineTo(X, Y + q); c.stroke(); }
function drawDesign(c, k, opt, S){ S = S || st; if (!opt.over) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#000"; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore(); } if (!artReady) return;
  c.imageSmoothingQuality = "high"; var ph = S.photos;
  if (opt.over) ph = []; else if (ph[0]) cell1(c, ph[0], CELLS[0], k); else sample(c, k);
  c.drawImage(ART.ov, 0, 0, DW * k, DH * k);
  for (var i = 1; i < 5; i++) { var r = CELLS[i]; if (ph[i]) cell1(c, ph[i], r, k); else { c.fillStyle = "#2b2b2a"; c.fillRect(r.x * k, r.y * k, r.w * k, r.h * k); plus(c, r, k, 30); } }
  c.save(); c.font = "400 " + SYN.size * k + "px " + FB; var lines = wrap(c, S.name, SYN.maxW * k).slice(0, SYN.maxLines), blank = !String(S.name || "").trim(), top = SYN.bottom - (blank ? EMPTY : lines.length) * SYN.line; c.restore();
  ["top10", "match"].forEach(function(n){ var a = ART[n], q = SPR[n]; if (a) c.drawImage(a, q[0] * k, (top + q[1]) * k, a.width * k, a.height * k); });
  c.save(); c.direction = "rtl"; c.textAlign = "right"; c.textBaseline = "alphabetic"; var t = (S.title || "").trim();
  if (t) { var f = FONTS[S.font || 0], z = f[3]; c.font = fontCss(f, z * k); while (c.measureText(t).width > f[4] * k && z > TITLE.min) { z -= 2; c.font = fontCss(f, z * k); }
    c.save(); c.translate(TITLE.right * k, (top + TITLE.dy) * k); c.transform(1, 0, -f[5], 1, 0, 0); c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 16 * k; c.shadowOffsetY = 4 * k; c.fillStyle = "#fff"; c.fillText(t, 0, 0); c.restore(); }
  c.font = "400 " + SYN.size * k + "px " + FB; c.fillStyle = "#fff"; c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 6 * k; lines.forEach(function(l, i){ c.fillText(l, SYN.right * k, (top + SYN.size + i * SYN.line) * k); }); c.restore();
  if (blank) { c.save(); c.fillStyle = "rgba(255,255,255,.3)"; [1150, 1210, 620].forEach(function(w, i){ c.fillRect((SYN.right - w) * k, (top + 12 + i * SYN.line) * k, w * k, 17 * k); }); c.restore(); }
  if (opt.mark) { c.save(); c.translate(DW / 2 * k, DH / 2 * k); c.rotate(-Math.PI / 6); c.font = "700 " + 46 * k + "px " + FB; c.textAlign = "center"; c.fillStyle = "rgba(255,255,255,.22)"; for (var y = -1500; y <= 1500; y += 230) for (var x = -1400; x <= 1400; x += 700) c.fillText("תצוגה מקדימה · Couple Gift Collection", (x + ((y / 230) % 2 ? 350 : 0)) * k, y * k); c.restore(); } }
/* the empty main place: a drawn couple at sunset, so it is clear what goes there */
var P1 = new Path2D("M-62 210C-66 120-58 78-34 62c-14-10-20-26-18-42 3-22 18-34 36-33 20 1 33 16 32 37-1 16-8 28-18 36 12 6 20 16 26 30l4 120z"), P2 = new Path2D("M20 210c-2-70 2-108 24-122-16-8-26-24-26-42 0-24 16-38 34-38 24 0 40 18 38 46 6 22 4 46 14 62-6 4-12 4-18 2 12 22 14 52 12 92z");
function sample(c, k){ var g = c.createLinearGradient(0, 200 * k, 0, 1300 * k); [[0, "#f6bd84"], [.42, "#e07a62"], [.8, "#6d3557"], [1, "#2a1530"]].forEach(function(s){ g.addColorStop(s[0], s[1]); }); c.save(); c.fillStyle = g; c.fillRect(0, 0, DW * k, PHOTO_H * k); c.fillStyle = "#ffeac2"; c.beginPath(); c.arc(1010 * k, 545 * k, 165 * k, 0, 7); c.fill(); c.translate(640 * k, 395 * k); c.scale(4.1 * k, 4.1 * k); c.fillStyle = "#27142f"; c.fill(P1); c.fill(P2); c.restore(); }
function rr(c, x, y, w, h, q){ c.beginPath(); c.moveTo(x + q, y); c.arcTo(x + w, y, x + w, y + h, q); c.arcTo(x + w, y + h, x, y + h, q); c.arcTo(x, y + h, x, y, q); c.arcTo(x, y, x + w, y, q); c.closePath(); }
/* while choosing photos: a real button on the part of the poster that is filled now */
function guide(c, k){ if (!artReady) return; c.save();
  if (!st.photos[0]) { var w = 830, h = 190, x = (DW - w) / 2, y = 700; c.shadowColor = "rgba(0,0,0,.35)"; c.shadowBlur = 40 * k; c.shadowOffsetY = 12 * k; c.fillStyle = "#fff"; rr(c, x * k, y * k, w * k, h * k, h / 2 * k); c.fill(); c.shadowColor = "transparent";
    c.fillStyle = "#141413"; c.beginPath(); c.arc((x + w - 95) * k, (y + 95) * k, 62 * k, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 13 * k; c.lineCap = "round"; [[0, 30], [30, 0]].forEach(function(d){ c.beginPath(); c.moveTo((x + w - 95 - d[0]) * k, (y + 95 - d[1]) * k); c.lineTo((x + w - 95 + d[0]) * k, (y + 95 + d[1]) * k); c.stroke(); });
    c.direction = "rtl"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#141413"; c.font = "700 " + 92 * k + "px " + FB; c.fillText("תמונה ראשית", (x + (w - 165) / 2) * k, (y + 100) * k); }
  else for (var i = 1; i < 5; i++) if (!st.photos[i]) { var q = CELLS[i], X = (q.x + q.w / 2) * k, Y = (q.y + q.h / 2) * k; c.fillStyle = "#f1e4bf"; c.fillRect(q.x * k, q.y * k, q.w * k, q.h * k); c.fillStyle = "#141413"; c.beginPath(); c.arc(X, Y, 72 * k, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 14 * k; c.lineCap = "round"; c.beginPath(); c.moveTo(X - 32 * k, Y); c.lineTo(X + 32 * k, Y); c.moveTo(X, Y - 32 * k); c.lineTo(X, Y + 32 * k); c.stroke(); }
  c.restore(); }
/* top edge of the title, in poster units: faces should stay above it */
function titleTop(){ return synTop() + TITLE.dy - 140; }
