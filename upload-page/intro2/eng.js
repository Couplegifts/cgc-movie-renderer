/* an extra opening some customers ask for: four of their photos and a mouse click, between the opening animation and the synopsis screen */
const IN2_LEN = 3.9, IN2_X = [348, 657, 967, 1284], IN2_Y = 427, IN2_S = 282;
const IN2_LOGO = '{LOGO}', IN2_SND = '{SND}';
let IN2_LG = null;
const in2Len = () => S.intro2 ? IN2_LEN : 0;
function in2Pick(media, saved, skip) {              // the four photos: the chosen ones that still exist, then others spread along the movie
  const ok = (media || []).filter(x => !(skip || []).includes(x.key)), out = [], has = k => out.some(p => p.k === k);
  ((saved && saved.p) || []).forEach(p => { if (p && out.length < 4 && !has(p.k) && ok.some(x => x.key === p.k)) out.push(p); });
  for (const kind of ['image', 'video']) { const l = ok.filter(x => x.kind === kind && !has(x.key)), n = 4 - out.length; if (n > 0) for (let i = 0; i < Math.min(n, l.length); i++) out.push({ k: l[Math.floor(i * l.length / Math.min(n, l.length))].key }); }
  return out;
}
async function in2Img(x, file) {                    // upright picture; from a video – a still from the part that is in the movie
  if (x.kind === 'image') return rotated(await loadBitmap(file), x.rot || 0);
  const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = URL.createObjectURL(file);
  await new Promise(r => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 12000); }); if (!v.videoWidth) throw new Error('video');
  await new Promise(r => { v.onseeked = r; v.currentTime = (x.from || 0) + 0.5; setTimeout(r, 4000); });
  const c = mk(v.videoWidth, v.videoHeight); c.getContext('2d').drawImage(v, 0, 0); URL.revokeObjectURL(v.src); return rotated(c, x.rot || 0);
}
async function in2Auto(img) {                       // where to cut the square: around the faces
  const [w, h] = sizeOf(img), mn = Math.min(w, h); let E = null; try { E = faceBox(await findFaces(img), w, h); } catch (e) {}
  const side = E ? clamp(Math.max(E.x1 - E.x0, E.y1 - E.y0), mn * 0.8, mn) : mn;
  return { fx: E ? (E.x0 + E.x1) / 2 / w : 0.5, fy: E ? (E.y0 + E.y1) / 2 / h : 0.42, z: mn / side };
}
function in2Square(img, f) { const [w, h] = sizeOf(img), s = Math.min(w, h) / (f.z || 1), c = mk(564, 564), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(img, clamp(f.fx * w - s / 2, 0, w - s), clamp(f.fy * h - s / 2, 0, h - s), s, s, 0, 0, 564, 564); return c; }
async function in2Logo() { if (!IN2_LG) IN2_LG = await loadImg(IN2_LOGO); }
async function in2Prep() {
  await in2Logo(); const out = [];
  for (const p of in2Pick(S.media, S.intro2)) try { const x = S.media.find(y => y.key === p.k), img = await in2Img(x, x.file); out.push(in2Square(img, p.fx == null ? await in2Auto(img) : p)); } catch (e) { console.warn('extra opening: a photo was left out'); }
  return out;
}
function in2Draw(c, t, pics) {
  const at = k => { let i = 1; while (i < k.length - 1 && t > k[i][0]) i++; const a = k[i - 1], b = k[i], u = clamp((t - a[0]) / (b[0] - a[0]), 0, 1); return a.map((v, j) => v + (b[j] - v) * u); };
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  const ga = ease(ramp(t, 0, 0.25)) * (1 - ease(ramp(t, IN2_LEN - 0.3, IN2_LEN))); c.globalAlpha = ga; c.imageSmoothingQuality = 'high';
  if (IN2_LG) c.drawImage(IN2_LG, 68, 85);
  const off = (4 - pics.length) * 156; pics.forEach((p, i) => { if (p) c.drawImage(p, IN2_X[i] + off, IN2_Y, IN2_S, IN2_S); });
  if (t > 1.83 && t < 2.6) { const r = at([[1.83, 12, 14, 1], [1.9, 20, 13, 1], [2, 28, 12, 1], [2.1, 52, 7, 1], [2.2, 64, 4, 1], [2.3, 71, 2.4, 1], [2.4, 75, 1.6, 0.9], [2.6, 80, 1, 0]]); c.globalAlpha = ga * r[3]; c.strokeStyle = '#fff'; c.lineWidth = r[2]; c.beginPath(); c.arc(1112, 793, r[1], 0, Math.PI * 2); c.stroke(); c.globalAlpha = ga; }
  if (t < 3.35) { const m = at([[0, 822, 1090], [0.17, 918, 978], [0.33, 1002, 900], [0.5, 1044, 858], [0.67, 1068, 828], [0.83, 1086, 814], [1, 1098, 803], [1.3, 1108, 796], [1.6, 1112, 793], [2.1, 1112, 793], [2.35, 1114, 797], [2.5, 1119, 804], [2.67, 1129, 818], [2.83, 1148, 844], [3, 1184, 884], [3.17, 1254, 972], [3.35, 1360, 1100]]);
    c.fillStyle = '#fff'; c.beginPath(); [[0, 0], [54, 59], [31, 65], [46, 109], [34, 114], [17, 68], [-6, 82]].forEach(([a, b], i) => i ? c.lineTo(m[1] + a, m[2] + b) : c.moveTo(m[1] + a, m[2] + b)); c.closePath(); c.fill(); }
  c.globalAlpha = 1;
}
async function in2Sound(ac, out, at) { try { const s = ac.createBufferSource(); s.buffer = await ac.decodeAudioData(await (await fetch(blobURL(IN2_SND))).arrayBuffer()); s.connect(out); return () => s.start(at() + 1.8); } catch (e) { return () => {}; } }
