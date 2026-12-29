
/* the extra opening of a movie (intro2): the only thing added here is keeping this one setting with the order; everything else goes to the studio's own code untouched */
const cgcIntro2 = v => { if (!v || typeof v !== 'object') return null; const n = (x, a, b) => Number.isFinite(+x) ? Math.min(b, Math.max(a, +x)) : a;
  return { on: !!v.on, p: (Array.isArray(v.p) ? v.p : []).filter(x => x && /^[\w.-]{1,90}$/.test(String(x.k))).slice(0, 4).map(x => x.fx == null ? { k: String(x.k) } : { k: String(x.k), fx: n(x.fx, 0, 1), fy: n(x.fy, 0, 1), z: n(x.z, 1, 4) }) }; };
export default { ...cgcMain, async fetch(req, env, ctx) {
  const m = req.method === 'PATCH' && /^\/api\/movies\/([^/]+)$/.exec(new URL(req.url).pathname); if (!m) return cgcMain.fetch(req, env, ctx);
  let b = null; try { b = await req.clone().json(); } catch (e) {}
  const res = await cgcMain.fetch(req, env, ctx); if (!b || !('intro2' in b) || res.status !== 200) return res;      // wrong password or no such order: nothing is saved
  const key = `movies/${decodeURIComponent(m[1])}/state.json`, o = await env.BUCKET.get(key); if (!o) return res;
  const st = await o.json(); st.intro2 = cgcIntro2(b.intro2); await env.BUCKET.put(key, JSON.stringify(st), { httpMetadata: { contentType: 'application/json' } });
  const j = await res.json(); if (j.movie) j.movie.intro2 = st.intro2; const h = new Headers(res.headers); h.delete('content-length'); return new Response(JSON.stringify(j), { status: 200, headers: h });
} };
