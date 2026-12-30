// Makes the video-album movies on a server instead of in the studio tab.
// It opens the real studio page in a headless browser and uses the studio's own frame-by-frame renderer,
// so the movie looks exactly like one made in the studio. Two things a Linux server can't do in the
// browser are done with ffmpeg around it: iPhone HEVC clips are turned into H.264 first, and the sound
// (made as Opus) is turned into AAC at the end, which the album player needs.
// Nothing about customers is written to the log: no names, titles or file names – only order numbers.
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const BASE = (process.env.STUDIO_URL || '').replace(/\/+$/, '');
const PASS = process.env.STUDIO_PASS || '';
const ONLY = (process.env.ORDER || '').trim().replace(/^#/, '');
const MODE = (process.env.MODE || 'test').trim() === 'test' ? 'test' : 'real';
const CHECK_ONLY = process.env.CHECK_ONLY === '1';                 // just say whether there is anything to make
const NO_TOP_NAME = ['6533'];                                     // orders whose customer asked for the movie name not to stay at the top all along
const MAX_MINUTES = 150, START = Date.now();
if (!BASE || !PASS) { console.log('Missing STUDIO_URL or the STUDIO_PASS secret.'); process.exit(1); }
const AUTH = 'Basic ' + Buffer.from('cgc:' + PASS, 'utf8').toString('base64');
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'cgc-'));
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const mins = ms => (ms / 60000).toFixed(1) + ' min';

async function api(p, opt = {}) {
  const r = await fetch(`${BASE}/api/movies${p}`, { ...opt, headers: { Authorization: AUTH, ...(opt.headers || {}) } });
  if (r.status === 401) throw new Error('wrong studio password (STUDIO_PASS)');
  if (!r.ok) throw new Error('studio answered ' + r.status);
  return r.json();
}
function run(cmd, args) { return execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20 }).toString(); }
function probe(file) {
  try { return JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file])); } catch (e) { return null; }
}

/* customer files: downloaded once per order; videos the browser can't play here are made into H.264 */
async function getFile(orderId, name, kind, dir) {
  const raw = path.join(dir, 'raw-' + name), ready = path.join(dir, 'ok-' + name.replace(/\.[^.]+$/, '') + (kind === 'video' ? '.mp4' : path.extname(name)));
  if (fs.existsSync(ready)) return ready;
  if (!fs.existsSync(raw)) {
    const r = await fetch(`${BASE}/api/movies/${orderId}/f/${encodeURIComponent(name)}`, { headers: { Authorization: AUTH } });
    if (!r.ok) throw Object.assign(new Error('file missing'), { status: r.status });
    fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
  }
  if (kind !== 'video') { fs.renameSync(raw, ready); return ready; }
  const info = probe(raw), v = info && info.streams.find(s => s.codec_type === 'video');
  const ok = v && v.codec_name === 'h264' && (v.pix_fmt === 'yuv420p' || v.pix_fmt === 'yuvj420p');
  if (ok) { fs.renameSync(raw, ready); return ready; }
  const hdr = v && /arib-std-b67|smpte2084/.test(v.color_transfer || '');
  const base = ['-y', '-v', 'error', '-i', raw, '-map', '0:v:0', '-map', '0:a:0?', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart'];
  const tone = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p';
  try { run('ffmpeg', hdr ? [...base.slice(0, 5), '-vf', tone, ...base.slice(5), ready] : [...base, ready]); }
  catch (e) { run('ffmpeg', [...base, ready]); }          // no tone-mapping filter on this machine: plain conversion
  fs.unlinkSync(raw);
  return ready;
}

/* one order: the studio page makes the movie, ffmpeg fixes the sound, the page saves it to the order */
/* saves a big file to the order: one request up to 90 MB, otherwise in 48 MB parts (the studio's own multipart route) */
async function uploadBig(id, name, file) {
  const buf = fs.readFileSync(file), size = buf.length, url = p => `${BASE}/api/movies/${id}${p}`, H = { Authorization: AUTH };
  const put = async (u, body) => { for (let t = 0; ; t++) { try { const r = await fetch(u, { method: 'PUT', headers: { ...H, 'Content-Type': 'video/mp4', 'Content-Length': String(body.length) }, body }); if (!r.ok) throw new Error('upload answered ' + r.status); return r.json().catch(() => ({})); } catch (e) { if (t >= 3) throw e; await new Promise(z => setTimeout(z, 2000 * (t + 1))); } } };
  if (size <= 90 * 1024 * 1024) return put(url(`/f/${name}`), buf);
  const P = 48 * 1024 * 1024, q = encodeURIComponent;
  const c = await fetch(url(`/mp/create?name=${q(name)}&size=${size}`), { method: 'POST', headers: H }); if (!c.ok) throw new Error('upload start answered ' + c.status);
  const { uploadId } = await c.json(), parts = [];
  for (let i = 0, n = Math.ceil(size / P); i < n; i++) { const r = await put(url(`/mp/part?name=${q(name)}&uploadId=${q(uploadId)}&n=${i + 1}`), buf.subarray(i * P, Math.min(size, (i + 1) * P))); parts.push({ partNumber: r.partNumber, etag: r.etag }); }
  const d = await fetch(url(`/mp/complete?name=${q(name)}&uploadId=${q(uploadId)}`), { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ parts }) });
  if (!d.ok) throw new Error('upload finish answered ' + d.status);
}

async function renderOne(page, orderId, state) {
  const { movie: m } = await api('/' + orderId);
  const label = m.orderName || ('order ' + String(orderId).slice(-4));
  const dir = path.join(WORK, String(orderId)); fs.mkdirSync(dir, { recursive: true });
  const kinds = {}; (m.media || []).forEach(x => { kinds[x.key] = x.kind; });
  state.order = orderId; state.dir = dir; state.kinds = kinds; state.chunks = [];
  const t0 = Date.now();
  log(`${label}: starting (${(m.media || []).length} photos/videos, ${(m.media || []).filter(x => x.kind === 'video').length} videos)`);

  const res = await page.evaluate(async ({ id, af, noTop }) => {
    window.__overlay = window.__overlay || buildOverlay; buildOverlay = noTop ? () => window.__overlay('') : window.__overlay;
    window.__err = null; window.__out = null;
    let done; const finished = new Promise(r => { done = r; });
    window.onJobDone = (ok, info) => { if (!ok) { window.__err = (info && info.error) || 'failed'; done(); } };
    // files come from the runner (already converted where needed), and the finished movie goes back to it
    fileBlob = async (oid, name) => { const r = await fetch('/__runner/f/' + encodeURIComponent(name)); if (!r.ok) throw new Error('missing file'); return r.blob(); };
    uploadRender = async (mv, blob, ext) => { window.__out = { blob, ext }; done(); };
    // first movie of an order: photos the customer didn't adjust are framed automatically first (saved to the order, so the studio shows them)
    if (af && typeof autoFrameOrder === 'function') { try { window.__framed = await autoFrameOrder(id); } catch (e) { console.warn('auto frame failed', e); } }
    const mv = (await A('/' + id)).movie;
    window.__fast = await fastSupport();
    if (!window.__fast) { const has = ['VideoEncoder', 'AudioEncoder', 'VideoFrame', 'Mp4Muxer', 'OfflineAudioContext'].filter(k => !window[k]);
      let avc = false, op = false; try { avc = (await VideoEncoder.isConfigSupported({ codec: 'avc1.4d0028', width: 1920, height: 1080, bitrate: 1e7, framerate: 30, avc: { format: 'avc' } })).supported; } catch (e) {}
      try { op = (await AudioEncoder.isConfigSupported({ codec: 'opus', sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 })).supported; } catch (e) {}
      return { error: `fast render not available here (missing: ${has.join(',') || 'none'}, h264 ${avc}, opus ${op}, flag ${window.RENDER_FAST})` }; }
    startRenderFor(mv);
    await finished;
    if (window.__err || !window.__out) return { error: window.__err || 'no movie' };
    const b = window.__out.blob;
    for (let i = 0; i < b.size; i += 4 << 20) {             // hand the file to the runner in 4 MB pieces
      const url = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b.slice(i, i + (4 << 20))); });
      await window.__chunk(url.slice(url.indexOf(',') + 1));
    }
    let diag = {}; try { diag = { end: +(window.RENDER_EXPECT || 0).toFixed(2), period: S.beats ? +S.beats.period.toFixed(4) : null, sr: S.song && S.song.sampleRate, start: document.getElementById('songStart').value, shots: (S.media || []).length, cuts: (() => { const P = plan(); return P.cuts.map((c, i) => i ? +(c - P.cuts[i - 1]).toFixed(2) : +c.toFixed(2)).join(' '); })(), vids: (S.media || []).map(x => x.kind === 'video' ? (x.len || '') + '/' + (x.from == null ? '' : x.from) : 'i').join(',') }; } catch (e) {}
    return { size: b.size, ext: window.__out.ext, version: mv.version || 0, diag, framed: window.__framed || 0 };
  }, { id: orderId, af: MODE === 'real' && !m.video, noTop: NO_TOP_NAME.includes(String(m.orderName || '').replace(/^#/, '')) });
  if (res.error) throw new Error('render failed: ' + String(res.error).slice(0, 160));
  const made = Date.now();
  log(`${label}: plan ${JSON.stringify(res.diag)}, photos framed automatically: ${res.framed}`);

  const out = path.join(dir, 'made.' + res.ext), fin = path.join(dir, 'final.mp4');
  fs.writeFileSync(out, Buffer.concat(state.chunks)); state.chunks = [];
  run('ffmpeg', ['-y', '-v', 'error', '-i', out, '-map', '0:v:0', '-map', '0:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', fin]);
  const p = probe(fin), v = p.streams.find(s => s.codec_type === 'video'), a = p.streams.find(s => s.codec_type === 'audio');
  const dur = +p.format.duration, fps = v.nb_frames ? (+v.nb_frames / +v.duration) : 0;
  log(`${label}: made in ${mins(made - t0)} – ${dur.toFixed(1)}s, ${v.codec_name} ${v.width}x${v.height}, ${fps.toFixed(2)} fps, sound ${a ? a.codec_name : 'none'}, ${(fs.statSync(fin).size / 1048576).toFixed(1)} MB`);
  if (res.ext !== 'mp4' || !a || v.codec_name !== 'h264' || Math.abs(fps - 30) > 0.5) throw new Error('the file did not pass the checks – not saved');

  if (MODE === 'test') { log(`${label}: test run – checks passed, nothing saved to the order`); fs.rmSync(dir, { recursive: true, force: true }); return; }
  const name = `movie-v${res.version + 1}.mp4`;
  await uploadBig(orderId, name, fin);     // straight from here – a 100 MB file inside the page can crash it
  log(`${label}: saved as ${name} (${MODE === 'test' ? 'test – the order itself is unchanged' : 'the order\'s new movie'}) – total ${mins(Date.now() - t0)}`);
  fs.rmSync(dir, { recursive: true, force: true });
}

/* a ready video the customer made: one 1920×1080 H.264 file for the album – the picture kept whole, the empty sides filled with a soft blur of itself */
async function fixOwn(m) {
  const id = m.orderId, label = m.orderName || ('order ' + String(id).slice(-4)), key = m.own && m.own.key, t0 = Date.now();
  const dir = path.join(WORK, 'own-' + id); fs.mkdirSync(dir, { recursive: true });
  const raw = path.join(dir, 'in' + path.extname(key || '.mov')), out = path.join(dir, 'album.mp4');
  const r = await fetch(`${BASE}/api/movies/${id}/f/${encodeURIComponent(key)}`, { headers: { Authorization: AUTH } });
  if (!r.ok) throw new Error('the customer video is missing (' + r.status + ')');
  fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
  const info = probe(raw), v = info && info.streams.find(x => x.codec_type === 'video'), dur = +(info && info.format && info.format.duration) || 0;
  if (!v || !dur) throw new Error('could not read the customer video');
  const kbps = Math.max(1500, Math.min(8000, Math.floor(90 * 8 * 1024 / dur) - 192));      // stays under 100 MB, the limit for one upload
  const hdr = /arib-std-b67|smpte2084/.test(v.color_transfer || '');
  const tone = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,';
  const graph = t => `[0:v]${t}split=2[a][b];[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,scale=480:270,boxblur=12:2,scale=1920:1080,eq=brightness=-0.07[bg];[b]scale=1920:1080:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2,fps=30,format=yuv420p[v]`;
  const args = t => ['-y', '-v', 'error', '-i', raw, '-filter_complex', graph(t), '-map', '[v]', '-map', '0:a:0?', '-c:v', 'libx264', '-preset', 'medium', '-b:v', kbps + 'k', '-maxrate', Math.round(kbps * 1.4) + 'k', '-bufsize', kbps * 2 + 'k', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out];
  try { run('ffmpeg', args(hdr ? tone : '')); } catch (e) { if (!hdr) throw e; run('ffmpeg', args('')); }
  const size = fs.statSync(out).size;
  log(`${label}: customer video ${v.width}×${v.height} ${v.codec_name}${hdr ? ' HDR' : ''}, ${dur.toFixed(1)}s → 1920×1080 H.264, ${(size / 1e6).toFixed(1)} MB in ${mins(Date.now() - t0)}`);
  if (MODE === 'test') { log(`${label}: test run – nothing saved`); return; }
  const up = await fetch(`${BASE}/api/movies/${id}/f/movie-v1.mp4`, { method: 'PUT', headers: { Authorization: AUTH, 'Content-Type': 'video/mp4', 'Content-Length': String(size) }, body: fs.readFileSync(out) });
  if (!up.ok) throw new Error('saving the album video failed (' + up.status + ')');
  fs.rmSync(dir, { recursive: true, force: true });
}

(async () => {
  let list, owns = [];
  if (ONLY) {
    const all = (await api('')).movies;
    const m = all.find(x => String(x.orderId) === ONLY || String(x.orderName || '').replace(/^#/, '') === ONLY);
    if (!m) { log('order not found: ' + ONLY); process.exit(1); }
    list = [m.orderId];
  } else {
    // 1) movies the studio asked for (the "create" button), oldest first
    // 2) a first cut for every movie the customer finished: no movie yet, everything needed is there, not failed before
    const all = (await api('')).movies, ready = m => m.style !== 'own' && m.main && m.song && (m.media || []).length;
    const asked = all.filter(m => m.renderReq && ready(m)).sort((a, b) => a.renderReq - b.renderReq);
    const first = all.filter(m => !m.renderReq && m.status === 'submitted' && !m.video && !m.renderErr && ready(m));
    list = [...asked, ...first].map(m => m.orderId);
    // 3) a ready video from the customer, not yet made into an album file
    owns = all.filter(m => m.style === 'own' && m.own && m.own.key && !m.video && !m.renderErr && !m.shipped);
  }
  if (CHECK_ONLY) {
    log(`${list.length} movie(s) and ${owns.length} customer video(s) waiting`);
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `n=${list.length + owns.length}\n`);
    return;
  }
  for (const m of owns) {
    try { await fixOwn(m); }
    catch (e) { log(`${m.orderName || m.orderId}: ${String(e.message).slice(0, 200)}`); if (MODE === 'real') await api('/' + m.orderId, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ renderErr: String(e.message).slice(0, 200) }) }).catch(() => {}); }
  }
  if (!list.length) { log(owns.length ? 'done' : 'nothing to make'); return; }
  const { chromium } = require('playwright');
  log(`${list.length} movie(s) to make, mode: ${MODE}`);

  const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const state = { order: null, dir: null, kinds: {}, chunks: [], final: null };
  await ctx.addInitScript(({ pass }) => {
    try { localStorage.setItem('cgcStudio', JSON.stringify({ pass })); localStorage.setItem('cgcAutoRender', 'off'); localStorage.setItem('cgcAutoRender2', 'off'); localStorage.setItem('cgcConc', '1'); } catch (e) {}
    window.RENDER_FAST = true; window.RENDER_AUDIO_CODEC = 'opus';
    // the song is analysed at the sound card's rate; studio computers run at 48 kHz, a server at 44.1 kHz,
    // which moves the beat-matched cuts – so decode at 48 kHz here too, to get the same movie as the studio
    const AC = window.AudioContext;
    if (AC) { window.AudioContext = window.webkitAudioContext = class extends AC { constructor(o) { super(Object.assign({ sampleRate: 48000 }, o || {})); } }; }
  }, { pass: PASS });
  await ctx.exposeFunction('__chunk', b64 => { state.chunks.push(Buffer.from(b64, 'base64')); });
  await ctx.route(BASE + '/__runner/**', async route => {
    const u = new URL(route.request().url());
    try {
      if (u.pathname === '/__runner/final') return route.fulfill({ path: state.final, contentType: 'video/mp4' });
      const name = decodeURIComponent(u.pathname.slice('/__runner/f/'.length));
      const file = await getFile(state.order, name, state.kinds[name], state.dir);
      const ext = path.extname(file).toLowerCase();
      route.fulfill({ path: file, contentType: ext === '.mp4' || ext === '.mov' ? 'video/mp4' : ext === '.png' ? 'image/png' : ext === '.mp3' ? 'audio/mpeg' : ext === '.m4a' ? 'audio/mp4' : ext === '.wav' ? 'audio/wav' : 'image/jpeg' });
    } catch (e) { route.fulfill({ status: e.status || 500, body: 'missing' }); }
  });
  const openPage = async () => {
    const pg = await ctx.newPage();
    pg.on('pageerror', e => log('page error: ' + String(e.message).slice(0, 160)));
    pg.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') log('page ' + m.type() + ': ' + m.text().replace(/[\u0590-\u05ff]+/g, '…').slice(0, 220)); });
    await pg.goto(BASE + '/studio', { waitUntil: 'load' });
    await pg.waitForFunction(() => typeof startRenderFor === 'function' && typeof putBigFile === 'function', null, { timeout: 60000 });
    return pg;
  };
  let page = await openPage();

  let ok = 0, bad = 0;
  for (const id of list) {
    if ((Date.now() - START) / 60000 > MAX_MINUTES) { log('time is up for this run – the rest wait for the next one'); break; }
    const mark = body => MODE === 'real' ? api('/' + id, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(e => log('could not update the order: ' + e.message)) : null;
    try { await renderOne(page, id, state); ok++; await mark({ renderReq: false, renderErr: null }); }
    catch (e) { bad++; log(`order ${String(id).slice(-4)}: ${String(e.message).slice(0, 200)}`); await mark({ renderReq: false, renderErr: String(e.message).slice(0, 200) });
      try { await page.close().catch(() => {}); page = await openPage(); } catch (x) { log('could not reopen the studio: ' + String(x.message).slice(0, 120)); break; } }   // a fresh page – after a crash the old one is gone
  }
  await browser.close();
  log(`done: ${ok} made, ${bad} failed`);
  if (bad && !ok) process.exit(1);
})().catch(e => { log('stopped: ' + String(e.message).slice(0, 200)); process.exit(1); });
