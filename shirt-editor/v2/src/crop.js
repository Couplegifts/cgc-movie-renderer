/* ---------- fitting photos to their frame: one photo, or all of them one after the other ---------- */
var cur = -1, walk = false, ccv = $("seCropCv"), cctx = ccv.getContext("2d"), ptrs = {}, lastD = 0, FR = { x: 0, y: 0, w: 1, h: 1 };
document.body.appendChild($("seCrop")); document.body.appendChild($("seBusy"));
function openCrop(i, all){ if (!st.photos[i]) return; cur = i; walk = !!all; var cell = cells(st.count)[i], W = Math.min(window.innerWidth - 24, 520), H = Math.min(window.innerHeight - 372, 520), M = .13;
  var sc = Math.min(W / (cell.w * (1 + 2 * M)), Math.max(H, 170) / (cell.h * (1 + 2 * M))), cw = Math.round(cell.w * sc * (1 + 2 * M)), ch = Math.round(cell.h * sc * (1 + 2 * M)), dpr = Math.min(window.devicePixelRatio || 1, 2);
  ccv.style.width = cw + "px"; ccv.style.height = ch + "px"; ccv.width = Math.round(cw * dpr); ccv.height = Math.round(ch * dpr);
  FR.w = cell.w * sc * dpr; FR.h = cell.h * sc * dpr; FR.x = (ccv.width - FR.w) / 2; FR.y = (ccv.height - FR.h) / 2;
  $("seCropT").textContent = walk ? "תמונה " + (i + 1) + " מתוך " + st.count : "התאמה למסגרת"; $("sxWalk").hidden = !walk; $("seDone").hidden = walk; $("sxEnd").hidden = !walk;
  $("sxPrevP").disabled = i === 0; $("sxNextP").textContent = i === st.count - 1 ? "סיום" : "לתמונה הבאה"; $("seCrop").hidden = false; drawCrop(); }
function drawCrop(){ var p = st.photos[cur]; if (!p) return; var W = ccv.width, H = ccv.height, s = clampP(p, FR.w, FR.h), x = W / 2 - p.cx * s, y = H / 2 - p.cy * s, z = $("seZoom"), mn = zMin(p, cells(st.count)[cur]);
  cctx.fillStyle = "#000"; cctx.fillRect(0, 0, W, H); cctx.globalAlpha = .3; cctx.drawImage(p.src, x, y, p.w * s, p.h * s); cctx.globalAlpha = 1;
  cctx.save(); cctx.beginPath(); cctx.rect(FR.x, FR.y, FR.w, FR.h); cctx.clip(); cctx.fillStyle = "#1b1b1a"; cctx.fillRect(FR.x, FR.y, FR.w, FR.h); cctx.drawImage(p.src, x, y, p.w * s, p.h * s); cctx.restore();
  cctx.strokeStyle = "#fff"; cctx.lineWidth = Math.max(2, W / 220); cctx.strokeRect(FR.x, FR.y, FR.w, FR.h);
  z.min = mn; z.value = p.z; $("sxFillOne").setAttribute("aria-pressed", String(!p.whole)); $("sxWholeOne").setAttribute("aria-pressed", String(!!p.whole));
  $("seCropW").textContent = upscale(p, cells(st.count)[cur]) > 2 ? "איכות נמוכה: התמונה עלולה לצאת מטושטשת" : ""; }
function zoomTo(z){ var p = st.photos[cur]; if (!p) return; var mn = zMin(p, cells(st.count)[cur]); p.z = Math.min(4, Math.max(mn, z)); p.whole = p.z <= mn + .004; drawCrop(); render(); }
function whole(p, on, cell){ p.whole = on; if (on) { p.z = zMin(p, cell); p.cx = p.w / 2; p.cy = p.h / 2; } else if (p.z < 1) p.z = 1; }
$("sxFillOne").onclick = function(){ whole(st.photos[cur], false, cells(st.count)[cur]); drawCrop(); render(); };
$("sxWholeOne").onclick = function(){ whole(st.photos[cur], true, cells(st.count)[cur]); drawCrop(); render(); };
ccv.addEventListener("pointerdown", function(e){ try { ccv.setPointerCapture(e.pointerId); } catch (x) {} ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; lastD = 0; });
ccv.addEventListener("pointermove", function(e){ var o = ptrs[e.pointerId], p = st.photos[cur]; if (!o || !p) return; var ids = Object.keys(ptrs);
  if (ids.length === 1) { var dpr = ccv.width / ccv.clientWidth, s = clampP(p, FR.w, FR.h); p.cx -= (e.clientX - o.x) * dpr / s; p.cy -= (e.clientY - o.y) * dpr / s; drawCrop(); render(); }
  ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
  if (ids.length >= 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y); if (lastD) zoomTo(p.z * d / lastD); lastD = d; } });
function upP(e){ delete ptrs[e.pointerId]; lastD = 0; } ccv.addEventListener("pointerup", upP); ccv.addEventListener("pointercancel", upP);
ccv.addEventListener("wheel", function(e){ e.preventDefault(); zoomTo(st.photos[cur].z * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
$("seZoom").addEventListener("input", function(){ zoomTo(+this.value); });
function closeCrop(){ $("seCrop").hidden = true; ptrs = {}; pick = walk ? -1 : pick; renderSlots(); refresh(); render(); layout(); }
$("seDone").onclick = $("sxEnd").onclick = closeCrop;
$("sxPrevP").onclick = function(){ if (cur > 0) openCrop(cur - 1, true); }; $("sxNextP").onclick = function(){ if (cur < st.count - 1) openCrop(cur + 1, true); else closeCrop(); };
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !$("seCrop").hidden) { e.stopImmediatePropagation(); closeCrop(); } });
/* all the photos at once */
$("sxFit").onclick = function(){ openCrop(0, true); };
function allFit(on){ var cs = cells(st.count); st.photos.forEach(function(p, i){ if (p) whole(p, on, cs[Math.min(i, cs.length - 1)]); }); renderSlots(); render(); refresh(); }
$("sxFillAll").onclick = function(){ allFit(false); }; $("sxWholeAll").onclick = function(){ allFit(true); };
