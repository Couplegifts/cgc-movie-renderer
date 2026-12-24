(function(){var s=document.createElement("style");s.textContent="[data-upload-lift],.easify-product-options,#textfieldapp{display:none!important}\n#cgse{--se-bg:#f6f4f1;--se-panel:#fff;--se-ink:#151314;--se-muted:#6c6668;--se-line:#e4dfda;--se-accent:#F4E5B8;--se-accent-ink:#2a2213;--se-accent-line:#b08d3e;--se-warn:#b4540a;--se-ok:#2e7d4f;--se-wa:#1f9d55;\n  direction:rtl;color:var(--se-ink);font-size:15px;line-height:1.5;margin:4px 0 18px;display:flex;flex-direction:column;gap:14px}\n#cgse:not(.se-show){display:none!important}\n#cgse > *{flex-shrink:0!important}\n#cgse *{box-sizing:border-box}\n#cgse [hidden],.se-modal[hidden]{display:none!important}\n#cgse .se-head{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}\n#cgse .se-head strong{display:none}\n#cgse .se-top{display:flex;justify-content:space-between;align-items:center;gap:10px}\n#cgse .se-top strong{font-size:17px}\n#cgse .se-x{border:0;background:var(--se-bg);border-radius:999px;padding:8px 14px;font:600 14px inherit;font-family:inherit;cursor:pointer;color:var(--se-ink);line-height:1.3}\n#cgse.se-full{position:fixed;inset:0;z-index:2147482000;background:#fff;margin:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:0 14px calc(28px + env(safe-area-inset-bottom,0px))}\n#cgse.se-full .se-top{position:sticky;top:0;z-index:3;background:#fff;margin:0 -14px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid var(--se-line)}\nhtml.se-lock,html.se-lock body{overflow:hidden!important}\n#cgse .se-seg{display:inline-flex;background:var(--se-bg);border:1px solid var(--se-line);border-radius:10px;padding:3px;gap:2px}\n#cgse .se-seg button{border:0;background:transparent;color:var(--se-muted);font:600 14px inherit;font-family:inherit;padding:6px 14px;border-radius:8px;cursor:pointer;line-height:1.4}\n#cgse .se-seg button[aria-pressed=\"true\"]{background:var(--se-panel);color:var(--se-ink);box-shadow:0 1px 2px rgba(0,0,0,.12)}\n#cgse .se-stage{border-radius:14px;overflow:hidden}\n#cgse .se-stage.design{background:#000;padding:5%;display:block!important;height:auto!important}\n#cgse .se-stage.design canvas{display:block!important;margin:0 auto!important;width:min(100%,360px,44vh)!important;max-width:none!important;max-height:none!important;height:auto!important;aspect-ratio:3189/4252!important;cursor:pointer}\n#cgse .se-stage.shirt{background:#e9e5e1;padding:4% 6% 2%}\n#cgse .se-shirt{position:relative;width:min(100%,400px,50vh)!important;max-width:none!important;margin:0 auto}\n#cgse .se-shirt svg{display:block;width:100%;height:auto}\n#cgse .se-shirt canvas{position:absolute;left:31.5%;top:16.5%;width:37%;pointer-events:none;height:auto!important;max-width:none!important;max-height:none!important;aspect-ratio:3189/4252!important}\n#cgse .se-hint{color:var(--se-muted);font-size:12.5px}\n#cgse .se-panel{background:var(--se-panel);border:1px solid var(--se-line);border-radius:16px;overflow:clip}\n#cgse .se-tabs{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--se-line)}\n#cgse .se-tab{border:0;background:transparent;color:var(--se-muted);font:600 13px inherit;font-family:inherit;padding:11px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;border-bottom:2px solid transparent;line-height:1.3}\n#cgse .se-tab .n{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--se-bg);font-size:12px}\n#cgse .se-tab[aria-selected=\"true\"]{color:var(--se-ink);border-bottom-color:var(--se-accent-line)}\n#cgse .se-tab[aria-selected=\"true\"] .n{background:var(--se-accent);color:var(--se-accent-ink)}\n#cgse .se-tab.done .n{background:var(--se-ok);color:#fff}\n#cgse .se-step{padding:18px 16px;display:flex;flex-direction:column;gap:14px}\n#cgse .se-step h3{font-size:17px;margin:0;font-weight:800}\n#cgse .se-lead{margin:-8px 0 0;color:var(--se-muted);font-size:14px}\n#cgse label.se-f{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:14px;margin:0}\n#cgse .se-f .se-sub{font-weight:400;color:var(--se-muted);font-size:12.5px}\n#cgse .se-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n#cgse .se-count{color:var(--se-muted);font-weight:400;font-size:12px;margin-inline-start:auto}\n#cgse input[type=text],#cgse input[type=date]{font:500 16px inherit;font-family:inherit;padding:10px 12px;border:1px solid var(--se-line);border-radius:10px;background:var(--se-bg);color:var(--se-ink);display:block!important;width:100%!important;max-width:100%!important;min-height:46px;height:auto;margin:0;box-sizing:border-box!important;-webkit-appearance:none;appearance:none}\n#cgse input[type=date]{text-align:right;direction:rtl;line-height:24px}\n#cgse input[type=date]::-webkit-date-and-time-value{text-align:right;margin:0}\n#cgse input[type=date]::-webkit-calendar-picker-indicator{opacity:.6}\n#cgse input.se-latin{direction:ltr;text-align:left;text-transform:uppercase;letter-spacing:.04em}\n#cgse .se-chip{border:1px solid var(--se-line);background:var(--se-bg);color:var(--se-ink);font:600 13px inherit;font-family:inherit;border-radius:999px;padding:5px 12px;cursor:pointer;direction:ltr}\n#cgse .se-btn{border:0;border-radius:12px;font:700 15px inherit;font-family:inherit;padding:11px 18px;cursor:pointer;background:var(--se-accent);color:var(--se-accent-ink);box-shadow:inset 0 0 0 1px var(--se-accent-line);display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.3}\n#cgse .se-btn.ghost{background:var(--se-bg);color:var(--se-ink);box-shadow:none}\n#cgse .se-btn[disabled]{opacity:.45;cursor:not-allowed}\n#cgse .se-nav{display:flex;justify-content:space-between;gap:10px;padding:0 16px 16px}\n#cgse .se-nav .se-btn{flex:1}\n#cgse .se-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n#cgse .se-slots.c2{grid-template-columns:repeat(2,1fr)}\n#cgse .se-slot{aspect-ratio:1/1;border-radius:10px;border:1.5px dashed var(--se-line);background:var(--se-bg);display:grid;place-items:center;cursor:pointer;position:relative;overflow:hidden;color:var(--se-muted);font-size:22px;padding:0}\n#cgse .se-slot img{width:100%;height:100%;object-fit:cover;filter:grayscale(1)}\n#cgse .se-slot b{position:absolute;top:4px;right:6px;font-size:11px;background:rgba(0,0,0,.6);color:#fff;border-radius:6px;padding:0 6px}\n#cgse .se-slot .w{position:absolute;bottom:4px;left:6px;font-size:11px;background:var(--se-warn);color:#fff;border-radius:6px;padding:0 6px}\n#cgse .se-meta{color:var(--se-muted);font-size:13px;margin:0}\n#cgse .se-msg{font-size:13.5px;border-radius:10px;padding:10px 12px;background:var(--se-bg)}\n#cgse .se-msg.err{color:var(--se-warn);background:#fdf1e6}\n#cgse .se-checks{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px}\n#cgse .se-checks li::before{content:\"✓\";display:inline-block;width:20px;color:var(--se-ok);font-weight:800}\n#cgse .se-checks li.no::before{content:\"•\";color:var(--se-warn)}\n#cgse .se-wa a{color:var(--se-wa);font-weight:700}\n#cgse button:focus-visible,#cgse input:focus-visible,.se-modal button:focus-visible{outline:2px solid var(--se-accent-line);outline-offset:2px}\n.se-modal{position:fixed;inset:0;background:rgba(10,8,9,.88);z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;direction:rtl;font-family:inherit;padding:calc(env(safe-area-inset-top,0px) + 16px) 16px calc(env(safe-area-inset-bottom,0px) + 16px)}\n.se-modal .t{color:#fff;font-weight:700;font-size:16px}\n.se-modal .s{color:#cfc8ca;font-size:13px;margin-top:-10px;text-align:center}\n.se-modal canvas{touch-action:none;background:#111;border-radius:6px;outline:2px solid #fff;max-width:100%;filter:grayscale(1);cursor:grab}\n.se-modal input[type=range]{width:min(320px,80vw);accent-color:#F4E5B8}\n.se-modal .r{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}\n.se-modal .b{border:0;border-radius:12px;font:700 15px inherit;font-family:inherit;padding:11px 16px;cursor:pointer;background:#2a2527;color:#fff}\n.se-modal .b.p{background:#F4E5B8;color:#2a2213}\n.se-modal .b[disabled]{opacity:.4}\n.se-modal .w{color:#ffb46b;font-size:13px;min-height:1.2em;text-align:center}\n.se-spin{width:38px;height:38px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#F4E5B8;animation:sespin 1s linear infinite}\n@keyframes sespin{to{transform:rotate(360deg)}}\n.se-fab{display:none!important}\n.se-card{display:flex;gap:14px;align-items:center;background:#faf8f5;border:1px solid #e4dfda;border-radius:16px;padding:12px;margin:4px 0 16px;direction:rtl;color:#151314}\n.se-card[hidden]{display:none!important}\n.se-card canvas{width:92px!important;height:auto!important;max-width:none!important;max-height:none!important;aspect-ratio:3189/4252!important;border-radius:8px;flex:none;cursor:pointer;background:#000;display:block}\n.se-card .se-cb{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}\n.se-card strong{font-size:16px;line-height:1.3}\n.se-card span{color:#6c6668;font-size:13px;line-height:1.4}\n.se-card button{border:0;border-radius:12px;font:700 15px inherit;font-family:inherit;padding:11px 18px;cursor:pointer;background:#F4E5B8;color:#2a2213;box-shadow:inset 0 0 0 1px #b08d3e;width:100%;margin-top:2px;line-height:1.3}\n.se-card.done{border-color:#2e7d4f}\n.se-card.done strong{color:#2e7d4f}\n.se-card.done button{background:#fff;box-shadow:inset 0 0 0 1px #e4dfda}\n.se-card button:focus-visible,#cgse .se-x:focus-visible{outline:2px solid #b08d3e;outline-offset:2px}";document.head.appendChild(s);document.currentScript.insertAdjacentHTML("beforebegin","<div class='se-card' id='seCard'>\n  <canvas id='seMini' aria-hidden='true'></canvas>\n  <div class='se-cb'>\n    <strong id='seCardT'>עצבו את החולצה שלכם</strong>\n    <span id='seCardS'>4 עד 9 תמונות, כותרת ותאריך · בערך 2 דקות</span>\n    <button type='button' id='seOpen'>עצבו את החולצה</button>\n  </div>\n</div>\n<div id='cgse'>\n  <div class='se-head'>\n    <strong>עצבו את החולצה שלכם</strong>\n    <div class='se-seg' role='group' aria-label='סוג תצוגה'>\n      <button type='button' id='seVD' aria-pressed='true'>העיצוב</button>\n      <button type='button' id='seVS' aria-pressed='false'>על החולצה</button>\n    </div>\n  </div>\n  <div class='se-stage design' id='seStD'><canvas id='seCv' aria-label='תצוגת העיצוב'></canvas></div>\n  <div class='se-stage shirt' id='seStS' hidden>\n    <div class='se-shirt' id='seShirt'>\n      <svg viewBox='0 0 600 640' aria-hidden='true'>\n        <defs><radialGradient id='seFab' cx='50%' cy='38%' r='70%'><stop offset='0' stop-color='#2a2a2c'/><stop offset='.65' stop-color='#151516'/><stop offset='1' stop-color='#0b0b0c'/></radialGradient></defs>\n        <path d='M162 38 L236 16 Q300 58 364 16 L438 38 L588 132 L536 248 L468 214 L470 616 Q300 636 130 616 L132 214 L64 248 L12 132 Z' fill='url(#seFab)'/>\n        <path d='M236 16 Q300 58 364 16 Q356 70 300 74 Q244 70 236 16 Z' fill='#070707'/>\n        <path d='M236 16 Q300 58 364 16' fill='none' stroke='#2f2f31' stroke-width='5'/>\n        <path d='M150 120 Q160 360 140 600 M452 120 Q440 360 460 600' stroke='#000' stroke-opacity='.18' stroke-width='10' fill='none'/>\n      </svg>\n    </div>\n  </div>\n  <div class='se-hint' id='seHint'>לחיצה על משבצת פותחת את התמונה שלה</div>\n  <div class='se-panel'>\n    <div class='se-tabs' role='tablist'>\n      <button type='button' class='se-tab' role='tab' data-step='0' aria-selected='true'><span class='n'>1</span>תמונות</button>\n      <button type='button' class='se-tab' role='tab' data-step='1' aria-selected='false'><span class='n'>2</span>כותרת</button>\n      <button type='button' class='se-tab' role='tab' data-step='2' aria-selected='false'><span class='n'>3</span>פרטים</button>\n      <button type='button' class='se-tab' role='tab' data-step='3' aria-selected='false'><span class='n'>4</span>סיום</button>\n    </div>\n    <div class='se-step' data-panel='0'>\n      <h3>התמונות שלכם</h3>\n      <div class='se-row'><span style='font-weight:600'>כמה תמונות?</span>\n        <div class='se-seg' role='group' aria-label='כמות תמונות'>\n          <button type='button' data-count='4' aria-pressed='false'>4</button>\n          <button type='button' data-count='6' aria-pressed='false'>6</button>\n          <button type='button' data-count='9' aria-pressed='true'>9</button>\n        </div>\n      </div>\n      <div><button type='button' class='se-btn' id='seUp'>העלאת תמונות</button></div>\n      <input type='file' id='seFiles' accept='image/*' multiple hidden>\n      <input type='file' id='seOne' accept='image/*' hidden>\n      <div class='se-slots' id='seSlots'></div>\n      <p class='se-meta' id='seSlotMeta'></p>\n      <div class='se-msg' id='sePhotoMsg' hidden></div>\n      <p class='se-meta'>לחיצה על תמונה פותחת התאמה: גרירה להזזה, צביטה או מחוון לזום, והחלפת מיקום.</p>\n      <p class='se-meta se-wa'>מסתבכים עם התמונות? <a class='se-walink' href='#' target='_blank' rel='noopener'>כתבו לנו בוואטסאפ</a> ונעזור.</p>\n    </div>\n    <div class='se-step' data-panel='1' hidden>\n      <h3>מה כתוב למעלה?</h3>\n      <p class='se-lead'>הכותרת מודפסת שלוש פעמים, תמיד לכל רוחב העיצוב.</p>\n      <label class='se-f' for='seTitle'><span class='se-row'>כותרת <span class='se-count' id='seCTitle'></span></span>\n        <input type='text' id='seTitle' class='se-latin' maxlength='16' autocomplete='off' spellcheck='false'>\n        <span class='se-sub'>אותיות באנגלית, מספרים וסימנים בסיסיים</span>\n      </label>\n      <div class='se-row' id='seChips'>\n        <button type='button' class='se-chip'>BOYFRIEND</button>\n        <button type='button' class='se-chip'>GIRLFRIEND</button>\n        <button type='button' class='se-chip'>HUSBAND</button>\n        <button type='button' class='se-chip'>WIFE</button>\n        <button type='button' class='se-chip'>I LOVE YOU</button>\n      </div>\n    </div>\n    <div class='se-step' data-panel='2' hidden>\n      <h3>שם, תאריך והקדשה</h3>\n      <label class='se-f' for='seName'><span class='se-row'>שם <span class='se-count' id='seCName'></span></span>\n        <input type='text' id='seName' class='se-latin' maxlength='12' autocomplete='off' spellcheck='false'>\n        <span class='se-sub'>מופיע מתחת לתמונות</span>\n      </label>\n      <label class='se-f' for='seDate'>התאריך שלכם\n        <input type='date' id='seDate'>\n        <span class='se-sub'>מודפס כ-SINCE 23/6/25</span>\n      </label>\n      <label class='se-f' for='seD1'><span class='se-row'>הקדשה, שורה 1 <span class='se-count' id='seCD1'></span></span>\n        <input type='text' id='seD1' class='se-latin' maxlength='14' autocomplete='off' spellcheck='false'>\n      </label>\n      <label class='se-f' for='seD2'><span class='se-row'>הקדשה, שורה 2 <span class='se-count' id='seCD2'></span></span>\n        <input type='text' id='seD2' class='se-latin' maxlength='14' autocomplete='off' spellcheck='false'>\n      </label>\n      <div class='se-row'><button type='button' class='se-chip' id='seHeart'>הוספת ♥ לשורה 1</button><span class='se-meta'>אפשר להשאיר שורה ריקה</span></div>\n    </div>\n    <div class='se-step' data-panel='3' hidden>\n      <h3>ככה החולצה שלכם תיראה</h3>\n      <p class='se-lead'>רוצים לשנות משהו? לחיצה על אחד השלבים למעלה מחזירה אליו.</p>\n      <ul class='se-checks' id='seChecks'></ul>\n      <button type='button' class='se-btn' id='seToForm'>סיימתי</button>\n      <p class='se-meta se-wa'>משהו לא עובד? <a class='se-walink' href='#' target='_blank' rel='noopener'>כתבו לנו בוואטסאפ</a></p>\n    </div>\n    <div class='se-nav'>\n      <button type='button' class='se-btn ghost' id='sePrev' hidden>הקודם</button>\n      <button type='button' class='se-btn' id='seNext'>הבא</button>\n    </div>\n  </div>\n  <div class='se-msg err' id='seCartErr' hidden></div>\n</div>\n<a class='se-fab se-walink' id='seFab' href='#' target='_blank' rel='noopener' aria-hidden='true' tabindex='-1'></a>\n<div class='se-modal' id='seCrop' hidden role='dialog' aria-modal='true' aria-labelledby='seCropT'>\n  <div class='t' id='seCropT'>תמונה 1</div>\n  <div class='s'>גוררים כדי להזיז, צובטים או משתמשים במחוון לזום</div>\n  <canvas id='seCropCv'></canvas>\n  <div class='w' id='seCropW'></div>\n  <input type='range' id='seZoom' min='1' max='4' step='0.01' value='1' aria-label='זום'>\n  <div class='r'>\n    <button type='button' class='b' id='seMvP'>הזזה למשבצת הקודמת</button>\n    <button type='button' class='b' id='seMvN'>הזזה למשבצת הבאה</button>\n  </div>\n  <div class='r'>\n    <button type='button' class='b' id='seRep'>החלפה</button>\n    <button type='button' class='b' id='seDel'>הסרה</button>\n    <button type='button' class='b p' id='seDone'>סיום</button>\n  </div>\n</div>\n<div class='se-modal' id='seBusy' hidden role='alertdialog' aria-live='polite'>\n  <div class='se-spin'></div>\n  <div class='t'>שומרים את העיצוב שלכם</div>\n  <div class='s' id='seBusyS'>זה לוקח כמה שניות, לא לסגור את הדף</div>\n</div>\n\n");})();

/* v7: closer shirt preview (only the printed area of the tee), final preview screen with the add-to-cart button */
window.addEventListener('DOMContentLoaded', function(){ var A = window.CGSE_API, ed = document.getElementById('cgse'), sh = document.getElementById('seShirt'), cv = document.getElementById('seCv'), add = document.getElementById('seAdd'); if (!A || !ed || !sh || !cv || !add) return;
  var CR = { x: 0.17, y: 0.06, w: 0.66, h: 0.70 }, TW = 660, TH = 710, SH = { l: 0.247, t: 0.12, w: 0.48 }, p = function(v){ return (v * 100).toFixed(3) + '%'; };
  var css = '#cgse .se-shirt{aspect-ratio:' + (CR.w * TW).toFixed(1) + '/' + (CR.h * TH).toFixed(1) + '!important;overflow:hidden;border-radius:10px}\n' +
    '#cgse .se-shirt img{position:absolute;width:' + p(1 / CR.w) + '!important;left:' + p(-CR.x / CR.w) + ';top:' + p(-CR.y / CR.h) + '}\n' +
    '#cgse .se-shirt canvas{left:' + p((SH.l - CR.x) / CR.w) + '!important;top:' + p((SH.t - CR.y) / CR.h) + '!important;width:' + p(SH.w / CR.w) + '!important}\n' +
    '#cgse .se-shirt{width:min(100%,420px,50vh)!important}\n' +
    '@media (max-width:767px){#cgse.se-full .se-shirt{width:min(88vw,44vh)!important}#cgse.se-full[data-step=\'1\'] .se-shirt,#cgse.se-full[data-step=\'2\'] .se-shirt{width:min(58vw,27vh)!important}}\n' +
    '#cgse .se-nav #seAdd{background:#151314;color:#fff;border-color:#151314}\n' +
    '.se-fin{position:fixed;inset:0;z-index:2147483500;background:#fff;display:flex;flex-direction:column;direction:rtl;font-family:inherit}\n' +
    '.se-fin .ft{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid #e4dfda}\n' +
    '.se-fin .ft b{font-size:16px}\n.se-fin .ft button{border:0;border-radius:999px;background:#f6f4f1;padding:9px 14px;font:600 14px inherit;font-family:inherit;cursor:pointer;color:#151314}\n' +
    '.se-fin .fb{flex:1;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px 14px 8px}\n' +
    '.se-fin .fb img{width:min(100%,560px);height:auto;border-radius:12px;display:block;box-shadow:0 6px 22px rgba(0,0,0,.12)}\n' +
    '.se-fin .fs{font-size:14px;color:#4a4547;text-align:center;line-height:1.5}\n' +
    '.se-fin .fc{padding:12px 16px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid #e4dfda;display:flex;flex-direction:column;gap:8px;align-items:stretch;max-width:600px;width:100%;margin:0 auto;box-sizing:border-box}\n' +
    '.se-fin .buy{min-height:54px;border:0;border-radius:14px;background:#151314;color:#fff;font:700 17px inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}\n' +
    '.se-fin .buy small{font-weight:500;opacity:.85;font-size:15px}\n.se-fin .fn{font-size:12.5px;color:#6c6668;text-align:center}\n';
  var st = document.createElement('style'); st.textContent = css; document.body.appendChild(st);
  function form(){ var ids = (window.CGSE_CFG || {}).variantIds || []; return Array.prototype.find.call(document.querySelectorAll('form'), function(x){ var i = x.querySelector('[name=id]'); return i && ids.indexOf(+i.value) > -1 && x.querySelector('[name=add]'); }); }
  function price(){ var f = form(), id = f && +f.querySelector('[name=id]').value, m = window.ShopifyAnalytics && ShopifyAnalytics.meta && ShopifyAnalytics.meta.product, v = m && m.variants && m.variants.find(function(x){ return x.id === id; });
    return v ? (v.price / 100).toLocaleString('he-IL', { maximumFractionDigits: 2 }) + ' ₪' : ''; }
  function label(){ add.textContent = 'לתצוגה הסופית ›'; }
  label();
  function fmt(d){ var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d || ''); return m ? m[3] + '.' + m[2] + '.' + m[1] : (d || ''); }
  function shirtPic(W){ var tee = sh.querySelector('img'); if (!tee || !tee.naturalWidth) return null; var nw = tee.naturalWidth, nh = tee.naturalHeight, W = W || 1100, k = W / (CR.w * nw), H = Math.round(CR.h * nh * k);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'); x.drawImage(tee, CR.x * nw, CR.y * nh, CR.w * nw, CR.h * nh, 0, 0, W, H);
    var dw = Math.round(SH.w * nw * k), d = document.createElement('canvas'); d.width = dw; d.height = Math.round(dw * A.DH / A.DW); A.draw(d.getContext('2d'), dw / A.DW, { bg: false, preview: false });
    x.globalAlpha = .97; x.drawImage(d, (SH.l - CR.x) * nw * k, (SH.t - CR.y) * nh * k); A.render(); return c; }
  function final(){ var c = shirtPic(); if (!c) { go(); return; } var s = A.st, pr = price();
    var z = document.createElement('div'); z.className = 'se-fin'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'התצוגה הסופית');
    z.innerHTML = "<div class='ft'><b>ככה החולצה שלכם תיראה</b><button type='button' class='bk'>✎ חזרה לעריכה</button></div><div class='fb'><img alt='הדמיה של החולצה עם העיצוב שלכם'><div class='fs'></div></div>" +
      "<div class='fc'><button type='button' class='buy'>הוספה לעגלה" + (pr ? " <small>· " + pr + "</small>" : "") + "</button><div class='fn'>אפשר לחזור ולערוך את העיצוב גם מתוך העגלה</div></div>";
    z.querySelector('img').src = c.toDataURL('image/jpeg', .9);
    z.querySelector('.fs').textContent = [s.title, s.name, fmt(s.date)].filter(Boolean).join(' · ');
    z.querySelector('.bk').onclick = function(){ z.remove(); };
    z.querySelector('.buy').onclick = function(){ var b = this; b.disabled = true; var t = setTimeout(fin, 4000), ok = false; function fin(){ if (ok) return; ok = true; clearTimeout(t); z.remove(); go(); } stash().then(fin, fin); };
    document.body.appendChild(z); z.querySelector('.buy').focus(); }
  function go(){ var f = form(), b = f && f.querySelector('[name=add]'); if (b) b.click(); }
  add.onclick = final;
  /* zoom on the field being edited: aim at the right spot of the closer shirt view (runs after the older handler) */
  var Z = { seTitle: [500, 142], seName: [500, 1050], seDate: [210, 1195], seD1: [752, 1245], seD2: [752, 1245] };
  ed.addEventListener('focusin', function(e){ var z = e.target && Z[e.target.id]; if (!z || document.getElementById('seVS').getAttribute('aria-pressed') !== 'true') return;
    var cw = SH.w / CR.w, cl = (SH.l - CR.x) / CR.w, ct = (SH.t - CR.y) / CR.h, chh = cw * (CR.w * TW) / (CR.h * TH) * (A.DH / A.DW);
    sh.style.transformOrigin = ((cl + cw * z[0] / 1000) * 100) + '% ' + ((ct + chh * z[1] / A.DH) * 100) + '%'; });
  /* keep the design on this device for the cart (picture + everything needed to edit it again); the form may appear or be re-rendered later, so look for it each time */
  var DB = null;
  function db(){ return DB || (DB = new Promise(function(res, rej){ var r = indexedDB.open('cgse', 1); r.onupgradeneeded = function(){ r.result.createObjectStore('d'); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; })); }
  function keep(id){ var s = A.st, pic = shirtPic(560); try { if (pic) localStorage.setItem('cgse-prev-' + id, pic.toDataURL('image/jpeg', .8)); } catch (e) {}
    Promise.all(s.photos.slice(0, s.count).map(function(q){ return q ? new Promise(function(r){ q.src.toBlob(r, 'image/jpeg', .92); }).then(function(b){ return { b: b, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: q.z, cx: q.cx, cy: q.cy }; }) : null; }))
      .then(function(ph){ return db().then(function(d){ d.transaction('d', 'readwrite').objectStore('d').put({ title: s.title, name: s.name, date: s.date, d1: s.d1, d2: s.d2, count: s.count, photos: ph, at: Date.now() }, id); }); }).catch(function(){}); }
  function rec(s, ph){ return { title: s.title, name: s.name, date: s.date, d1: s.d1, d2: s.d2, count: s.count, photos: ph, at: Date.now() }; }
  function blobs(s){ return Promise.all(s.photos.slice(0, s.count).map(function(q){ return q ? new Promise(function(r){ q.src.toBlob(r, 'image/jpeg', .92); }).then(function(b){ return { b: b, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: q.z, cx: q.cx, cy: q.cy }; }) : null; })); }
  function put(key, val){ return db().then(function(d){ return new Promise(function(res, rej){ var t = d.transaction('d', 'readwrite'); t.objectStore('d').put(val, key); t.oncomplete = res; t.onerror = t.onabort = function(){ rej(t.error); }; }); }); }
  function get(key){ return db().then(function(d){ return new Promise(function(res){ var q = d.transaction('d').objectStore('d').get(key); q.onsuccess = function(){ res(q.result); }; q.onerror = function(){ res(null); }; }); }).catch(function(){ return null; }); }
  var lastKey = null;
  function stash(){ var s = A.st, key = 'k' + Date.now(); lastKey = key; try { localStorage.setItem('cgse-last', key); var pic = shirtPic(560); if (pic) localStorage.setItem('cgse-prev-last', pic.toDataURL('image/jpeg', .8)); } catch (e) {}
    return blobs(s).then(function(ph){ return put(key, rec(s, ph)); }); }
  var editId = new URLSearchParams(location.search).get('cgse_edit');
  /* editing from the cart: find the saved design (by its id, or by the save made just before adding); if the photos are not on this device, bring back the texts at least */
  function restore(r){ return Promise.all((r.photos || []).map(function(q){ if (!q) return null; return new Promise(function(res){ var u = URL.createObjectURL(q.b), im = new Image(); im.onload = function(){ var c = document.createElement('canvas'); c.width = q.w; c.height = q.h; c.getContext('2d').drawImage(im, 0, 0, q.w, q.h);
      res({ src: c, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: q.z, cx: q.cx, cy: q.cy, thumb: u }); }; im.onerror = function(){ res(null); }; im.src = u; }); }))
    .then(function(ph){ fill(r); A.st.photos = ph; A.persist(); A.slots(); A.render(); A.open(0); }); }
  function fill(r){ var st = A.st; st.count = r.count || st.count; [['seTitle', 'title'], ['seName', 'name'], ['seDate', 'date'], ['seD1', 'd1'], ['seD2', 'd2']].forEach(function(f){ var el = document.getElementById(f[0]); if (el) { el.value = r[f[1]] || ''; el.dispatchEvent(new Event('input')); } }); }
  function note(t){ var m = document.querySelector('#seCard .se-msg2'); if (!m && t) { m = document.createElement('div'); m.className = 'se-msg2'; var cb = document.querySelector('#seCard .se-cb'); if (cb) cb.appendChild(m); } if (m) { if (t) m.textContent = t; else m.remove(); } }
  if (editId) get(editId).then(function(r){ if (r) return; var k = null; try { k = localStorage.getItem('cgse-key-' + editId); } catch (e) {}
    return (k ? get(k) : Promise.resolve(null)).then(function(r2){ if (r2) { note(null); return restore(r2); }
      return fetch('/cart.js').then(function(x){ return x.json(); }).then(function(c){ var it = c.items.find(function(i){ return i.properties && i.properties['_מזהה עיצוב'] === editId; }); if (!it) return; var p = it.properties, d = /^(\d+)\/(\d+)\/(\d+)$/.exec(p['תאריך'] || ''), dd = (p['הקדשה'] || '').split(' / ');
        fill({ title: p['כותרת'], name: p['שם'], date: d ? '20' + ('0' + d[3]).slice(-2) + '-' + ('0' + d[2]).slice(-2) + '-' + ('0' + d[1]).slice(-2) : '', d1: dd[0], d2: dd[1], count: +p['כמות תמונות'] || 0 }); A.slots(); A.render(); A.open(0);
        note('הטקסטים של העיצוב חזרו. את התמונות צריך להעלות שוב, כי הן לא נשמרו בדפדפן הזה.'); }); }); }).catch(function(){});
  function replaceOld(oldId, newId){ var n = 0;
    (function poll(){ fetch('/cart.js').then(function(r){ return r.json(); }).then(function(c){ var has = c.items.some(function(i){ return i.properties && i.properties['_מזהה עיצוב'] === newId; }), old = c.items.filter(function(i){ return i.properties && i.properties['_מזהה עיצוב'] === oldId; });
      if (!has) { if (++n < 40) setTimeout(poll, 500); return; }
      old.reduce(function(pr, it){ return pr.then(function(){ return fetch('/cart/change.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: it.key, quantity: 0 }) }); }); }, Promise.resolve())
        .then(function(){ location.href = '/cart'; }); }).catch(function(){}); })(); }
  var done = {};
  function check(){ var inp = document.querySelector("form input[name='properties[_מזהה עיצוב]']"); if (!inp || !inp.value || done[inp.value]) return; done[inp.value] = 1; try { if (lastKey) { localStorage.setItem('cgse-key-' + inp.value, lastKey); var pv = localStorage.getItem('cgse-prev-last'); if (pv) localStorage.setItem('cgse-prev-' + inp.value, pv); } } catch (e) {} keep(inp.value);
    if (editId && editId !== inp.value) replaceOld(editId, inp.value); }
  document.addEventListener('submit', function(){ try { check(); } catch (e) {} }, true);
  setInterval(function(){ try { check(); } catch (e) {} }, 600);
});

;
/* v6 (in the html part, runs once the page is parsed): 'adjusted' mark on photos, one photo opens the adjust screen at once, a clear list of what is still missing */
window.addEventListener('DOMContentLoaded', function(){ var A = window.CGSE_API, $ = function(id){ return document.getElementById(id); }, ed = $('cgse'), box = $('seSlots'), crop = $('seCrop'); if (!A || !ed || !box || !crop) return;
  var s = document.createElement('style'); s.textContent = '#cgse .se-slot .adj.ok{background:#2e7d4f}\n#cgse .se-miss{background:#fdf1e6;border:1px solid #f0c8a0;color:#8a3d05;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.5;margin:0 0 10px;width:100%}\n#cgse .se-miss b{display:block;margin-bottom:4px}\n#cgse .se-miss button{border:0;background:#fff;border:1px solid #f0c8a0;border-radius:999px;padding:5px 11px;margin:4px 0 0 6px;font:600 13px inherit;font-family:inherit;color:#8a3d05;cursor:pointer}\n#cgse .se-nav{flex-wrap:wrap}\n#cgse input.se-bad{border-color:#d9822b!important;box-shadow:0 0 0 3px rgba(217,130,43,.18)}\n#cgse .se-slots.se-bad .se-slot:not(:has(img)){border-color:#d9822b}\n'; document.body.appendChild(s);
  /* adjusted mark */
  function marks(){ Array.prototype.forEach.call(box.children, function(b, i){ var a = b.querySelector('.adj'), p = A.st.photos[i]; if (!a || !p) return; a.classList.toggle('ok', !!p.adj); a.textContent = p.adj ? '✓ הותאם' : '✥ התאמה'; }); }
  var snap = null;
  new MutationObserver(function(){ if (!crop.hidden) { var m = /(\d+)/.exec($('seCropT').textContent || ''), p = m && A.st.photos[+m[1] - 1]; if (p && (!snap || snap.p !== p)) snap = { p: p, z: p.z, cx: p.cx, cy: p.cy }; return; }
    if (snap) { var q = snap.p; if (Math.abs(q.z - snap.z) > .01 || Math.abs(q.cx - snap.cx) > 1 || Math.abs(q.cy - snap.cy) > 1) q.adj = true; snap = null; marks(); } }).observe(crop, { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(function(){ setTimeout(marks, 0); }).observe(box, { childList: true, subtree: true });
  /* one photo chosen: open the adjust screen for it straight away */
  var pend = null, pendAt = 0;
  function firstEmpty(){ for (var i = 0; i < A.st.count; i++) if (!A.st.photos[i]) return i; return -1; }
  $('seFiles').addEventListener('change', function(){ var n = (this.files || []).length; pend = n === 1 ? firstEmpty() : null; pendAt = Date.now(); }, true);
  box.addEventListener('click', function(e){ var b = e.target.closest('.se-slot'); if (!b || b.querySelector('img')) return; pend = Array.prototype.indexOf.call(box.children, b); pendAt = Date.now(); }, true);
  new MutationObserver(function(){ if (pend == null || pend < 0 || Date.now() - pendAt > 60000) return; var i = pend; if (!A.st.photos[i]) return; pend = null;
    setTimeout(function(){ var b = box.children[i]; if (b && crop.hidden) b.click(); }, 60); }).observe(box, { childList: true });
  /* keep the adjusted marks with the design kept for the cart */
  var ids = (window.CGSE_CFG || {}).variantIds || [], form = Array.prototype.find.call(document.querySelectorAll('form'), function(x){ var i = x.querySelector('[name=id]'); return i && ids.indexOf(+i.value) > -1 && x.querySelector('[name=add]'); });
  if (form) new MutationObserver(function(){ var inp = form.querySelector("input[name='properties[_מזהה עיצוב]']"); if (!inp) return;
    try { localStorage.setItem('cgse-adj-' + inp.value, JSON.stringify(A.st.photos.map(function(p){ return !!(p && p.adj); }))); } catch (e) {} }).observe(form, { childList: true });
  var eid = new URLSearchParams(location.search).get('cgse_edit');
  if (eid) { var tries = 0; (function wait(){ if (A.st.photos.some(Boolean)) { try { (JSON.parse(localStorage.getItem('cgse-adj-' + eid) || '[]')).forEach(function(v, i){ if (v && A.st.photos[i]) A.st.photos[i].adj = true; }); } catch (e) {} marks(); return; } if (++tries < 60) setTimeout(wait, 250); })(); }
  /* add to cart: say clearly what is missing and take them there */
  var add = $('seAdd'), nav = ed.querySelector('.se-nav'); if (!add || !nav) return; var go = add.onclick, box2 = null;
  function missing(){ var st = A.st, have = 0, out = []; for (var i = 0; i < st.count; i++) if (st.photos[i]) have++;
    if (have < st.count) out.push({ t: st.count - have === 1 ? 'תמונה אחת' : (st.count - have) + ' תמונות', step: 0 });
    if (!(st.title || '').trim()) out.push({ t: 'כותרת', step: 1, id: 'seTitle' });
    if (!(st.name || '').trim()) out.push({ t: 'שם', step: 2, id: 'seName' });
    if (!st.date) out.push({ t: 'תאריך', step: 2, id: 'seDate' }); return out; }
  function goTo(m){ var t = ed.querySelector(".se-tab[data-step='" + m.step + "']"); if (t) t.click();
    setTimeout(function(){ if (m.id) { var el = $(m.id); el.classList.add('se-bad'); el.focus(); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } else { box.classList.add('se-bad'); box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }, 250); }
  ['seTitle', 'seName', 'seDate'].forEach(function(id){ var el = $(id); if (el) el.addEventListener('input', function(){ el.classList.remove('se-bad'); if (box2 && !missing().length) { box2.remove(); box2 = null; } }); });
  new MutationObserver(function(){ var st = A.st, all = true; for (var i = 0; i < st.count; i++) if (!st.photos[i]) all = false; if (all) box.classList.remove('se-bad'); }).observe(box, { childList: true });
  add.onclick = function(){ var m = missing(); if (box2) { box2.remove(); box2 = null; }
    if (!m.length) return go && go();
    box2 = document.createElement('div'); box2.className = 'se-miss'; box2.setAttribute('role', 'alert');
    box2.innerHTML = '<b>כדי להוסיף לעגלה חסר עוד:</b>'; m.forEach(function(x){ var b = document.createElement('button'); b.type = 'button'; b.textContent = x.t + ' ←'; b.onclick = function(){ goTo(x); }; box2.appendChild(b); });
    nav.insertBefore(box2, nav.firstChild); goTo(m[0]); };
});

;(function(){
"use strict";
var CFG = window.CGSE_CFG;
var PW = 3189, PH = 4252, DW = 1000, DH = DW * PH / PW;
var LY = { left: 40, right: 960, tTop: 22, tBot: 262, grid: { x: 40, y: 292, w: 920, h: 716 },
  nameBase: 1068, nameCap: 36, dateBase: 1166, boxes: { x: 40, y: 1186, w: 340, h: 46 },
  graph: { x: 40, y: 1248, w: 340, h: 62 }, ded: { cx: 752, w: 400, b1: 1222, b2: 1282, cap: 36 }, line: 2.4 };
var LAYOUTS = { 4: [2, 2], 6: [3, 2], 9: [3, 3] }, MAXSRC = 1800, F = "CGSE-HZ", FO = "CGSE-HZO";
var MAXTRK = 0.25; /* the most letter spacing a long title (6+ letters) may get to fill the width, as a share of the letter height; short words get normal spacing */
var OUTLINE = 0.06; /* outline thickness of the title, as a share of the letter height */
var st = { title: "BOYFRIEND", name: "", date: "", d1: "I ♥ MY", d2: "", count: 9, photos: [] };
var KEY = "cgse-v1";
try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) ["title","name","date","d1","d2","count"].forEach(function(k){ if (sv[k] != null) st[k] = sv[k]; }); } catch (e) {}
function persist(){ try { localStorage.setItem(KEY, JSON.stringify({ title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count })); } catch (e) {} }
var $ = function(id){ return document.getElementById(id); };
var cv = $("seCv"), ctx = cv.getContext("2d");
function cells(n){ var lc = LAYOUTS[n], g = LY.grid, cw = g.w / lc[0], ch = g.h / lc[1], out = [];
  for (var j = 0; j < lc[1]; j++) for (var i = 0; i < lc[0]; i++) out.push({ x: g.x + i * cw, y: g.y + j * ch, w: cw, h: ch }); return out; }
function clampP(p, cw, ch){ var s = Math.max(cw / p.w, ch / p.h) * p.z, hw = cw / 2 / s, hh = ch / 2 / s;
  p.cx = Math.min(Math.max(p.cx, hw), p.w - hw); p.cy = Math.min(Math.max(p.cy, hh), p.h - hh); return s; }
function upscale(p, cell){ var k = PW / DW; return Math.max(cell.w * k / p.w, cell.h * k / p.h) * p.z * (p.w / p.ow); }
function capRatio(fam){ ctx.font = "100px " + fam; return ctx.measureText("H").actualBoundingBoxAscent / 100; }
function ink(c, t){ var m = c.measureText(t); return { l: m.actualBoundingBoxLeft, w: m.actualBoundingBoxLeft + m.actualBoundingBoxRight }; }
function heart(c, x, base, s){ var w = s * 1.12, r = w / 4, cx = x + w / 2, y0 = base - s;
  c.beginPath(); c.arc(cx - r, y0 + r, r, 0, Math.PI * 2); c.arc(cx + r, y0 + r, r, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.moveTo(x + r * 0.06, y0 + r * 1.25); c.lineTo(x + w - r * 0.06, y0 + r * 1.25); c.lineTo(cx, base); c.closePath(); c.fill(); return w; }
function richW(c, t, cap){ var p = t.split("♥"), w = 0; p.forEach(function(s, i){ w += c.measureText(s).width; if (i < p.length - 1) w += cap * 2.02; }); return w; }
function drawRich(c, t, cx, base, cap){ var x = cx - richW(c, t, cap) / 2, p = t.split("♥");
  p.forEach(function(s, i){ c.fillText(s, x, base); x += c.measureText(s).width; if (i < p.length - 1) { x += cap * 0.45; x += heart(c, x, base, cap); x += cap * 0.45; } }); }
/* x positions that spread the letters so the ink runs exactly from L to R */
function spread(c, t, L, R, maxTr){ var ch = Array.from(t), n = ch.length, adv = ch.map(function(x){ return c.measureText(x).width; });
  var bl = c.measureText(ch[0]).actualBoundingBoxLeft, br = c.measureText(ch[n - 1]).actualBoundingBoxRight, sum = 0;
  for (var i = 0; i < n - 1; i++) sum += adv[i];
  if (n === 1) return { ch: ch, xs: [(L + R) / 2 - (br - bl) / 2] };
  var tr = (R - L - bl - br - sum) / (n - 1), x = L + bl, xs = [];
  if (maxTr != null && tr > maxTr) { tr = maxTr; x = (L + R) / 2 - (bl + br + sum + (n - 1) * tr) / 2 + bl; }   /* short words: no stretching, centered */
  for (var j = 0; j < n; j++) { xs.push(x); x += adv[j] + tr; } return { ch: ch, xs: xs }; }
function fmtDate(d){ if (!d) return ""; var a = d.split("-"); return a.length === 3 ? (+a[2]) + "/" + (+a[1]) + "/" + a[0].slice(2) : ""; }
function drawDesign(c, k, opt){
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
  if (opt.bg) { c.fillStyle = "#000"; c.fillRect(0, 0, DW * k, DH * k); }
  var cs = cells(st.count), g = LY.grid, white = "#fff";
  cs.forEach(function(cell, i){ var p = st.photos[i];
    if (p) { var s = clampP(p, cell.w, cell.h);
      c.save(); c.beginPath(); c.rect(cell.x * k, cell.y * k, cell.w * k, cell.h * k); c.clip();
      c.drawImage(p.src, (cell.x + cell.w / 2 - p.cx * s) * k, (cell.y + cell.h / 2 - p.cy * s) * k, p.w * s * k, p.h * s * k); c.restore();
    } else if (opt.preview) { c.fillStyle = "#1c1c1c"; c.fillRect(cell.x * k, cell.y * k, cell.w * k, cell.h * k);
      c.fillStyle = "#777"; c.font = (40 * k) + "px " + F; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("+", (cell.x + cell.w / 2) * k, (cell.y + cell.h / 2) * k); c.textAlign = "left"; c.textBaseline = "alphabetic"; } });
  var gx = Math.floor(g.x * k), gy = Math.floor(g.y * k), gw = Math.ceil(g.w * k) + 1, gh = Math.ceil(g.h * k) + 1;
  var im = c.getImageData(gx, gy, gw, gh), a = im.data;
  for (var q = 0; q < a.length; q += 4) { var v = a[q] * 0.299 + a[q + 1] * 0.587 + a[q + 2] * 0.114; a[q] = a[q + 1] = a[q + 2] = v; }
  c.putImageData(im, gx, gy);
  var lc = LAYOUTS[st.count]; c.strokeStyle = white; c.lineWidth = LY.line * k; c.strokeRect(g.x * k, g.y * k, g.w * k, g.h * k); c.beginPath();
  for (var i = 1; i < lc[0]; i++) { var xx = (g.x + g.w * i / lc[0]) * k; c.moveTo(xx, g.y * k); c.lineTo(xx, (g.y + g.h) * k); }
  for (var j = 1; j < lc[1]; j++) { var yy = (g.y + g.h * j / lc[1]) * k; c.moveTo(g.x * k, yy); c.lineTo((g.x + g.w) * k, yy); }
  c.stroke();
  if (opt.preview) { c.fillStyle = "#e8890c"; cs.forEach(function(cell, i){ var p = st.photos[i]; if (p && upscale(p, cell) > 2) { c.beginPath(); c.arc((cell.x + cell.w - 16) * k, (cell.y + 16) * k, 9 * k, 0, 7); c.fill(); } }); }
  c.fillStyle = white; c.textAlign = "left"; c.textBaseline = "alphabetic";
  var t = (st.title || "").toUpperCase().trim(), cr = capRatio(F);
  if (t) { var avail = LY.right - LY.left, pitch = 1.17;
    c.font = "100px " + F; var ir = ink(c, t);
    var TRK = 0.05, size = avail / (ir.w / 100 + cr * OUTLINE + (Array.from(t).length - 1) * TRK * cr), maxCap = (LY.tBot - LY.tTop) / (1 + 2 * pitch); if (size * cr > maxCap) size = maxCap / cr;
    var capH = size * cr, lw = capH * OUTLINE, top = LY.tTop + (LY.tBot - LY.tTop - capH * (1 + 2 * pitch)) / 2;
    c.font = (size * k) + "px " + F; var sp = spread(c, t, (LY.left + lw / 2) * k, (LY.right - lw / 2) * k, capH * (Array.from(t).length >= 6 ? MAXTRK : 0.1) * k);   /* full width of the photo frame, unless that needs too much letter spacing */
    c.save(); c.strokeStyle = white; c.lineWidth = lw * k; c.lineJoin = "miter"; c.miterLimit = 3;
    for (var n = 0; n < 3; n++) { var y = (top + capH + n * capH * pitch) * k;
      sp.ch.forEach(function(chr, q){ if (chr === " ") return; if (n === 0) c.fillText(chr, sp.xs[q], y); c.strokeText(chr, sp.xs[q], y); }); }
    c.restore(); }
  var nm = (st.name || "").toUpperCase().trim(), nSize = LY.nameCap / cr; c.font = (nSize * k) + "px " + F;
  var ni = nm ? ink(c, nm) : { l: 0, w: 0 }, maxNW = (LY.right - LY.left) * 0.72 * k;
  if (ni.w > maxNW) { nSize *= maxNW / ni.w; c.font = (nSize * k) + "px " + F; ni = ink(c, nm); }
  var base = LY.nameBase * k, xs = LY.left * k; c.font = (LY.nameCap / cr * k) + "px " + F; var sl = c.measureText("/"), sa = Math.max(1, sl.width);
  c.font = (nSize * k) + "px " + F; if (nm) { c.fillText(nm, xs + ni.l, base); xs += ni.w + sa * 0.35; }
  /* slashes: the last one ends exactly where the photo frame ends */
  c.font = (LY.nameCap / cr * k) + "px " + F; var sL = sl.actualBoundingBoxLeft, sR = sl.actualBoundingBoxRight, end = LY.right * k, span = end - xs - sL - sR;
  if (span > 0) { var cnt = Math.floor(span / sa) + 1, stp = cnt > 1 ? span / (cnt - 1) : 0;
    for (var q = 0; q < cnt; q++) c.fillText("/", xs + sL + q * stp, base); }
  var dt = fmtDate(st.date);
  if (dt) { var dtx = "SINCE " + dt, ds = 40 * k; c.font = ds + "px " + F; var di = ink(c, dtx); ds *= LY.boxes.w * k / di.w; c.font = ds + "px " + F; di = ink(c, dtx);
    c.fillText(dtx, LY.left * k + di.l, LY.dateBase * k); }
  var b = LY.boxes, gap = 10, bw = (b.w - gap * 4) / 5; c.lineWidth = 2.2 * k;
  "OOXOX".split("").forEach(function(tp, i){ var x = (b.x + i * (bw + gap)) * k, y = b.y * k, w = bw * k, h = b.h * k; c.strokeRect(x, y, w, h); c.beginPath();
    if (tp === "O") c.ellipse(x + w / 2, y + h / 2, w / 2 - 4 * k, h / 2 - 4 * k, 0, 0, Math.PI * 2); else { c.moveTo(x, y); c.lineTo(x + w, y + h); c.moveTo(x + w, y); c.lineTo(x, y + h); } c.stroke(); });
  var G = LY.graph; c.strokeRect(G.x * k, G.y * k, G.w * k, G.h * k);
  c.save(); c.lineWidth = 1.3 * k; c.setLineDash([1.6 * k, 4.5 * k]); c.beginPath();
  [0.33, 0.66].forEach(function(f){ c.moveTo((G.x + 6) * k, (G.y + G.h * f) * k); c.lineTo((G.x + G.w - 6) * k, (G.y + G.h * f) * k); }); c.stroke(); c.restore();
  var pts = [[0,.86],[.07,.6],[.13,.78],[.2,.36],[.27,.72],[.33,.5],[.4,.82],[.47,.3],[.54,.58],[.6,.42],[.67,.76],[.74,.2],[.8,.62],[.87,.44],[.93,.7],[1,.5]];
  c.lineWidth = 1.8 * k; c.lineJoin = "round"; c.beginPath();
  pts.forEach(function(p, i){ var x = (G.x + 8 + (G.w - 16) * p[0]) * k, y = (G.y + 6 + (G.h - 12) * p[1]) * k; if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.lineJoin = "miter";
  var D = LY.ded;
  [[st.d1, D.b1], [st.d2, D.b2]].forEach(function(row){ var tx = (row[0] || "").toUpperCase().trim(); if (!tx) return;
    var sz = D.cap / cr; c.font = (sz * k) + "px " + F; var w = richW(c, tx, D.cap * k); if (w > D.w * k) { sz *= D.w * k / w; c.font = (sz * k) + "px " + F; }
    drawRich(c, tx, D.cx * k, row[1] * k, sz * cr * k); });
}
/* hooks for the extras in js_d (reorder, enlarge, cart preview, edit from cart) */
window.CGSE_API = { st: st, draw: function(c, k, o){ drawDesign(c, k, o); }, render: function(){ render(); }, slots: function(){ renderSlots(); }, open: function(n){ openEd(n); }, persist: function(){ persist(); }, DW: DW, DH: DH };
var raf = 0, shirtMode = false, step = 0;
function render(){ if (raf) return; raf = requestAnimationFrame(function(){ raf = 0;
  var w = Math.round((cv.clientWidth || 340) * Math.min(window.devicePixelRatio || 1, 2)), h = Math.round(w * DH / DW);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  drawDesign(ctx, w / DW, { bg: !shirtMode, preview: true }); refreshChecks(); }); }
function setView(sh){ shirtMode = sh; $("seVD").setAttribute("aria-pressed", String(!sh)); $("seVS").setAttribute("aria-pressed", String(sh));
  $("seStD").hidden = sh; $("seStS").hidden = !sh; (sh ? $("seShirt") : $("seStD")).appendChild(cv);
  $("seHint").textContent = sh ? "כך זה ייראה על חולצה שחורה" : "לחיצה על משבצת פותחת את התמונה שלה"; render(); }
$("seVD").onclick = function(){ setView(false); }; $("seVS").onclick = function(){ setView(true); };
window.addEventListener("resize", render);
function goStep(n){ step = Math.max(0, Math.min(3, n));
  document.querySelectorAll("#cgse .se-tab").forEach(function(t){ t.setAttribute("aria-selected", String(+t.dataset.step === step)); });
  document.querySelectorAll("#cgse .se-step").forEach(function(p){ p.hidden = +p.dataset.panel !== step; });
  $("sePrev").hidden = step === 0; $("seNext").hidden = step === 3; setView(step === 3); refreshChecks(); }
document.querySelectorAll("#cgse .se-tab").forEach(function(t){ t.onclick = function(){ goStep(+t.dataset.step); }; });
$("sePrev").onclick = function(){ goStep(step - 1); }; $("seNext").onclick = function(){ goStep(step + 1); };
function clean(v){ return v.replace(/[^A-Za-z0-9 &!?'.,\-♥]/g, "").replace(/\s{2,}/g, " ").toUpperCase(); }
function bind(id, key, cid){ var el = $(id); el.value = st[key];
  var up = function(){ var v = clean(el.value); if (v !== el.value) el.value = v; st[key] = v; $(cid).textContent = v.length + "/" + el.maxLength; persist(); render(); };
  el.addEventListener("input", up); $(cid).textContent = el.value.length + "/" + el.maxLength; }
bind("seTitle", "title", "seCTitle"); bind("seName", "name", "seCName"); bind("seD1", "d1", "seCD1"); bind("seD2", "d2", "seCD2");
$("seDate").value = st.date; $("seDate").addEventListener("input", function(){ st.date = this.value; persist(); render(); });
document.querySelectorAll("#seChips .se-chip").forEach(function(b){ b.onclick = function(){ $("seTitle").value = b.textContent; $("seTitle").dispatchEvent(new Event("input")); }; });
$("seHeart").onclick = function(){ var el = $("seD1"); if (el.value.length < el.maxLength) { el.value = (el.value.trim() + " ♥").trim(); el.dispatchEvent(new Event("input")); } };
function loadFile(f){ return new Promise(function(res, rej){ var url = URL.createObjectURL(f), im = new Image();
  im.onload = function(){ var s = Math.min(1, MAXSRC / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(im.naturalWidth * s)); c.height = Math.max(1, Math.round(im.naturalHeight * s));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    c.toBlob(function(bl){ res({ src: c, w: c.width, h: c.height, ow: im.naturalWidth, oh: im.naturalHeight, z: 1, cx: c.width / 2, cy: c.height / 2, thumb: bl ? URL.createObjectURL(bl) : "" }); }, "image/jpeg", 0.7); };
  im.onerror = function(){ URL.revokeObjectURL(url); rej(f.name); }; im.src = url; }); }
function showMsg(t, err){ var m = $("sePhotoMsg"); m.hidden = !t; m.textContent = t || ""; m.classList.toggle("err", !!err); }
$("seUp").onclick = function(){ $("seFiles").click(); };
$("seFiles").onchange = function(){ var list = Array.prototype.slice.call(this.files || []); this.value = ""; if (!list.length) return; showMsg("מעבדים את התמונות…");
  Promise.all(list.map(function(f){ return loadFile(f).catch(function(){ return null; }); })).then(function(out){
    var bad = out.filter(function(x){ return !x; }).length, extra = 0;
    out.filter(Boolean).forEach(function(p){ var at = -1; for (var i = 0; i < st.count; i++) if (!st.photos[i]) { at = i; break; } if (at < 0) { extra++; return; } st.photos[at] = p; });
    var parts = []; if (bad) parts.push(bad + " קבצים לא נפתחו. נסו JPG או PNG."); if (extra) parts.push(extra + " תמונות לא נכנסו כי כל המשבצות מלאות.");
    showMsg(parts.join(" "), parts.length > 0); renderSlots(); render(); }); };
var oneT = -1;
$("seOne").onchange = function(){ var f = this.files && this.files[0]; this.value = ""; if (!f || oneT < 0) return; var idx = oneT;
  loadFile(f).then(function(p){ st.photos[idx] = p; renderSlots(); render(); if (!$("seCrop").hidden) openCrop(idx); }).catch(function(){ showMsg("הקובץ לא נפתח. נסו JPG או PNG.", true); }); };
function renderSlots(){ var box = $("seSlots"), cs = cells(st.count), have = 0; box.innerHTML = ""; box.classList.toggle("c2", st.count === 4);
  for (var i = 0; i < st.count; i++) (function(i){ var p = st.photos[i], b = document.createElement("button"); b.type = "button"; b.className = "se-slot";
    b.setAttribute("aria-label", p ? "תמונה " + (i + 1) : "הוספת תמונה " + (i + 1));
    if (p) { have++; var im = document.createElement("img"); im.alt = ""; im.src = p.thumb; b.appendChild(im);
      if (upscale(p, cs[i]) > 2) { var w = document.createElement("span"); w.className = "w"; w.textContent = "איכות נמוכה"; b.appendChild(w); } }
    else b.appendChild(document.createTextNode("+"));
    var n = document.createElement("b"); n.textContent = i + 1; b.appendChild(n);
    b.onclick = function(){ if (st.photos[i]) openCrop(i); else { oneT = i; $("seOne").click(); } }; box.appendChild(b); })(i);
  $("seSlotMeta").textContent = "נבחרו " + have + " מתוך " + st.count;
  document.querySelectorAll("#cgse [data-count]").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.count === st.count)); }); }
document.querySelectorAll("#cgse [data-count]").forEach(function(b){ b.onclick = function(){ st.count = +b.dataset.count; persist(); renderSlots(); render(); }; });
var cur = -1, ccv = $("seCropCv"), cctx = ccv.getContext("2d"), ptrs = {}, lastD = 0;
document.body.appendChild($("seCrop")); document.body.appendChild($("seBusy"));
function openCrop(i){ cur = i; var cell = cells(st.count)[i], p = st.photos[i];
  var sc = Math.min((window.innerWidth - 40) / cell.w, Math.min(window.innerHeight * 0.5, 520) / cell.h, 520 / cell.w);
  ccv.style.width = Math.round(cell.w * sc) + "px"; ccv.style.height = Math.round(cell.h * sc) + "px";
  var dpr = Math.min(window.devicePixelRatio || 1, 2); ccv.width = Math.round(cell.w * sc * dpr); ccv.height = Math.round(cell.h * sc * dpr);
  $("seZoom").value = p.z; $("seCropT").textContent = "תמונה " + (i + 1) + " מתוך " + st.count; $("seMvP").disabled = i === 0; $("seMvN").disabled = i === st.count - 1;
  $("seCrop").hidden = false; drawCrop(); }
function drawCrop(){ var p = st.photos[cur]; if (!p) return; var W = ccv.width, H = ccv.height, s = clampP(p, W, H);
  cctx.clearRect(0, 0, W, H); cctx.drawImage(p.src, W / 2 - p.cx * s, H / 2 - p.cy * s, p.w * s, p.h * s);
  $("seCropW").textContent = upscale(p, cells(st.count)[cur]) > 2 ? "התמונה קטנה מדי לזום הזה ועלולה לצאת מטושטשת" : ""; }
function zoomTo(z){ var p = st.photos[cur]; p.z = Math.min(4, Math.max(1, z)); $("seZoom").value = p.z; drawCrop(); render(); }
ccv.addEventListener("pointerdown", function(e){ ccv.setPointerCapture(e.pointerId); ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; lastD = 0; });
ccv.addEventListener("pointermove", function(e){ var o = ptrs[e.pointerId]; if (!o) return; var ids = Object.keys(ptrs);
  if (ids.length === 1) { var p = st.photos[cur], dpr = ccv.width / ccv.clientWidth, s = clampP(p, ccv.width, ccv.height);
    p.cx -= (e.clientX - o.x) * dpr / s; p.cy -= (e.clientY - o.y) * dpr / s; drawCrop(); render(); }
  ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
  if (ids.length >= 2) { var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y); if (lastD) zoomTo(st.photos[cur].z * d / lastD); lastD = d; } });
function up(e){ delete ptrs[e.pointerId]; lastD = 0; } ccv.addEventListener("pointerup", up); ccv.addEventListener("pointercancel", up);
ccv.addEventListener("wheel", function(e){ e.preventDefault(); zoomTo(st.photos[cur].z * (e.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
$("seZoom").addEventListener("input", function(){ zoomTo(+this.value); });
function swap(d){ var j = cur + d; if (j < 0 || j >= st.count) return; var t = st.photos[j]; st.photos[j] = st.photos[cur]; st.photos[cur] = t; renderSlots(); render(); openCrop(j); }
$("seMvP").onclick = function(){ swap(-1); }; $("seMvN").onclick = function(){ swap(1); };
$("seRep").onclick = function(){ oneT = cur; $("seOne").click(); };
$("seDel").onclick = function(){ st.photos[cur] = null; $("seCrop").hidden = true; renderSlots(); render(); };
$("seDone").onclick = function(){ $("seCrop").hidden = true; renderSlots(); };
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !$("seCrop").hidden) { $("seCrop").hidden = true; renderSlots(); } });
cv.addEventListener("click", function(e){ if (shirtMode) return; var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * DW, y = (e.clientY - r.top) / r.height * DH, cs = cells(st.count);
  for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h) { if (step !== 0) goStep(0); if (st.photos[i]) openCrop(i); else { oneT = i; $("seOne").click(); } return; } }
  goStep(y < LY.grid.y ? 1 : 2); });
var W = "https://cgc-shirts.gifts-for-couple-collection.workers.dev";
function problems(){ var have = 0; for (var i = 0; i < st.count; i++) if (st.photos[i]) have++;
  return [[have === st.count, have === st.count ? st.count + " תמונות" : "חסרות " + (st.count - have) + " תמונות", 0], [!!st.title.trim(), "כותרת", 1], [!!st.name.trim(), "שם", 2], [!!st.date, "תאריך", 2]]; }
function complete(){ return problems().every(function(it){ return it[0]; }); }
function refreshChecks(){ var ul = $("seChecks"), list = problems(); ul.innerHTML = "";
  if (complete() && $("seCartErr").textContent.indexOf("כדי") === 0) $("seCartErr").hidden = true;
  list.forEach(function(it){ var li = document.createElement("li"); li.textContent = it[1]; if (!it[0]) li.className = "no"; ul.appendChild(li); });
  document.querySelectorAll("#cgse .se-tab").forEach(function(t){ var s = +t.dataset.step, ok = s === 0 ? list[0][0] : s === 1 ? list[1][0] : s === 2 ? list[2][0] && list[3][0] : false; t.classList.toggle("done", ok && s !== step); }); }
var STEPN = ["תמונות", "כותרת", "פרטים", "סיום"];
function waHref(){ var have = 0; for (var i = 0; i < st.count; i++) if (st.photos[i]) have++;
  return "https://wa.me/" + CFG.whatsapp + "?text=" + encodeURIComponent("היי, אני מעצב/ת חולצת זוג באתר ואשמח לעזרה.\nכותרת: " + (st.title || "-") + " · שם: " + (st.name || "-") + " · תמונות: " + have + "/" + st.count + " · שלב: " + STEPN[step]); }
function refreshWa(){ var h = waHref(); document.querySelectorAll(".se-walink").forEach(function(a){ a.href = h; }); }
document.addEventListener("pointerdown", function(e){ if (e.target.closest && e.target.closest(".se-walink")) refreshWa(); }, true);
document.addEventListener("focusin", function(e){ if (e.target.closest && e.target.closest(".se-walink")) refreshWa(); });
refreshWa();
var ed = $("cgse"), card = $("seCard"), mini = $("seMini"), mctx = mini.getContext("2d"), mraf = 0;
/* place the design card (and the inline editor) after the size choice, right above add to cart */
(function(){ var pf = Array.prototype.find.call(document.querySelectorAll("form"), isOurForm), btn = pf && pf.querySelector("[name=add]"), row = btn && (btn.closest(".d-flex") || btn);
  if (row && row.parentNode) { row.parentNode.insertBefore(card, row); row.parentNode.insertBefore(ed, row); } })();
ed.addEventListener("keydown", function(e){ if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); e.target.blur(); } });
var bar = document.createElement("div"); bar.className = "se-top";
bar.innerHTML = '<strong>עיצוב החולצה</strong><button type="button" class="se-x" id="seClose">סגירה ✕</button>';
ed.insertBefore(bar, ed.firstChild);
function isOpen(){ return ed.classList.contains("se-show"); }
function openEd(stepN){ var full = window.matchMedia("(max-width: 767px)").matches;
  ed.classList.add("se-show"); ed.classList.toggle("se-full", full); card.hidden = true;
  if (full) { document.documentElement.classList.add("se-lock"); ed.scrollTop = 0; }
  if (stepN != null) goStep(stepN); else render();
  if (!full) ed.scrollIntoView({ behavior: "smooth", block: "start" }); }
function closeEd(noPrep){ ed.classList.remove("se-show", "se-full"); document.documentElement.classList.remove("se-lock"); card.hidden = false; drawMini(); if (!noPrep) schedulePrep(); }
function started(){ return !!(st.name || st.date || st.photos.some(Boolean)); }
function drawMini(){ if (mraf) return; mraf = requestAnimationFrame(function(){ mraf = 0;
  if (!card.hidden) { var w = Math.round((mini.clientWidth || 92) * Math.min(window.devicePixelRatio || 1, 2)), h = Math.round(w * DH / DW);
    if (mini.width !== w || mini.height !== h) { mini.width = w; mini.height = h; } drawDesign(mctx, w / DW, { bg: true, preview: true }); }
  var done = complete(); card.classList.toggle("done", done);
  $("seCardT").textContent = done ? "העיצוב שלכם מוכן ✓" : "עצבו את החולצה שלכם";
  $("seCardS").textContent = done ? "אפשר להוסיף לעגלה" : "4 עד 9 תמונות, כותרת ותאריך · בערך 2 דקות";
  $("seOpen").textContent = done ? "עריכת העיצוב" : started() ? "המשך עיצוב" : "עצבו את החולצה"; }); }
var baseRender = render; render = function(){ baseRender(); drawMini(); };
var baseGo = goStep; goStep = function(n){ baseGo(n); if (step === 3) schedulePrep(); };
$("seOpen").onclick = function(){ openEd(); }; mini.onclick = function(){ openEd(); }; $("seClose").onclick = function(){ closeEd(); };
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && isOpen() && ed.classList.contains("se-full") && $("seCrop").hidden) closeEd(); });
var CRC = (function(){ var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u){ var c = 0xffffffff; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function withDpi(buf, dpi){ var u = new Uint8Array(buf), p = 8;
  while (p < u.length) { var len = (u[p] << 24 | u[p + 1] << 16 | u[p + 2] << 8 | u[p + 3]) >>> 0, ty = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]); if (ty === "pHYs") return u; if (ty === "IDAT") break; p += 12 + len; }
  var ppm = Math.round(dpi / 0.0254), ch = new Uint8Array(21), dv = new DataView(ch.buffer); dv.setUint32(0, 9); ch.set([0x70, 0x48, 0x59, 0x73], 4); dv.setUint32(8, ppm); dv.setUint32(12, ppm); ch[16] = 1; dv.setUint32(17, crc32(ch.subarray(4, 17)));
  var out = new Uint8Array(u.length + 21); out.set(u.subarray(0, 33)); out.set(ch, 33); out.set(u.subarray(33), 54); return out; }
function toBlob(c, type, q){ return new Promise(function(res, rej){ c.toBlob(function(b){ b ? res(b) : rej(new Error("render")); }, type, q); }); }
function send(id, name, mime, blob){ return fetch(W + "/u/" + id + "/" + name, { method: "PUT", headers: { "Content-Type": mime }, body: blob })
  .then(function(r){ return r.json(); }).then(function(j){ if (!j.ok) throw new Error(j.error || "upload"); return j; }); }
function retry(fn){ return fn().catch(function(){ return new Promise(function(r){ setTimeout(r, 1200); }).then(fn); }); }
function busy(t){ $("seBusy").hidden = !t; if (t) $("seBusyS").textContent = t; }
function newId(){ var r = ""; for (var i = 0; i < 4; i++) r += "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".charAt(Math.floor(Math.random() * 32)); return "CGC-" + Date.now().toString(36).toUpperCase() + "-" + r; }
function showErr(node){ var err = $("seCartErr"); err.hidden = false; err.innerHTML = ""; err.appendChild(node); }
function errNode(text){ var w = document.createElement("span"); w.appendChild(document.createTextNode(text + " "));
  var a = document.createElement("a"); a.href = waHref(); a.target = "_blank"; a.rel = "noopener"; a.textContent = "כתבו לנו בוואטסאפ"; w.appendChild(a); return w; }
function uid(p){ return p.uid || (p.uid = (Math.random().toString(36).slice(2) + "000000").slice(0, 6).toUpperCase()); }
function sig(){ return JSON.stringify([st.title, st.name, st.date, st.d1, st.d2, st.count, st.photos.slice(0, st.count).map(function(p){ return p && [uid(p), Math.round(p.z * 1000), Math.round(p.cx), Math.round(p.cy)]; })]); }
var up = { id: null, sig: null, job: null, ver: 0 }, prepT = 0, photoQ = [], photoBusy = 0;
function designId(){ return up.id || (up.id = newId()); }
function photoUpload(p, id){ p.ups = p.ups || {}; if (p.ups[id]) return p.ups[id];
  var pr = new Promise(function(res, rej){ photoQ.push(function(){ return retry(function(){ return toBlob(p.src, "image/jpeg", 0.92).then(function(b){ return send(id, "photo-" + uid(p) + ".jpg", "image/jpeg", b); }); }).then(res, function(e){ delete p.ups[id]; rej(e); }); }); pumpPhotos(); });
  pr.catch(function(){}); p.ups[id] = pr; return pr; }
function pumpPhotos(){ while (photoBusy < 3 && photoQ.length) { photoBusy++; photoQ.shift()().then(function(){}, function(){}).then(function(){ photoBusy--; pumpPhotos(); }); } }
var baseSlots = renderSlots; renderSlots = function(){ baseSlots(); if (isOpen()) { var id = designId(); st.photos.forEach(function(p){ if (p) photoUpload(p, id); }); } };
function schedulePrep(){ clearTimeout(prepT); prepT = setTimeout(function(){ if (complete()) prepare().prom.catch(function(e){ console.warn("[cgse] background upload", e); }); }, 700); }
function prepare(){
  var s = sig(); if (up.job && up.sig === s) return up.job;
  var id = designId(), ver = ++up.ver; up.sig = s;
  var photos = st.photos.slice(0, st.count); photos.forEach(function(p){ photoUpload(p, id); });
  var snap = { title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count };
  var printName = "print-v" + ver + ".png", prevName = "preview-v" + ver + ".jpg";
  var pc = document.createElement("canvas"); pc.width = PW; pc.height = PH; drawDesign(pc.getContext("2d"), PW / DW, { bg: false, preview: false });
  var vc = document.createElement("canvas"); vc.width = 900; vc.height = Math.round(900 * DH / DW); drawDesign(vc.getContext("2d"), 0.9, { bg: true, preview: false });
  var meta = { designId: id, version: ver, product: CFG.product, title: snap.title, name: snap.name, date: snap.date, dedication: [snap.d1, snap.d2], count: snap.count, created: new Date().toISOString(),
    printFile: printName, photos: photos.map(function(p){ return { file: "photo-" + uid(p) + ".jpg", w: p.w, h: p.h, z: p.z, cx: p.cx, cy: p.cy }; }) };
  var job = { id: id, snap: snap, links: { print: W + "/d/" + id + "/" + printName, preview: W + "/d/" + id + "/" + prevName + "?view" }, done: false };
  job.prom = (async function(){
    var png = await toBlob(pc, "image/png"); pc.width = pc.height = 1;
    png = new Blob([withDpi(await png.arrayBuffer(), 300)], { type: "image/png" });
    var prev = await toBlob(vc, "image/jpeg", 0.85);
    await Promise.all([ retry(function(){ return send(id, printName, "image/png", png); }), retry(function(){ return send(id, prevName, "image/jpeg", prev); }),
      Promise.all(photos.map(function(p){ return photoUpload(p, id); })) ]);
    await retry(function(){ return send(id, "design-v" + ver + ".json", "application/json", new Blob([JSON.stringify(meta, null, 2)], { type: "application/json" })); });
    job.done = true; return job; })();
  job.prom.catch(function(){ if (up.job === job) { up.job = null; up.sig = null; } });
  up.job = job; return job; }
var pending = new Set();
function cartProps(job){ var s = job.snap;
  return { "כותרת": s.title, "שם": s.name, "תאריך": fmtDate(s.date), "הקדשה": [s.d1, s.d2].filter(Boolean).join(" / "), "כמות תמונות": String(s.count),
    "_מזהה עיצוב": job.id, "_קובץ הדפסה": job.links.print, "_תצוגה": job.links.preview }; }
async function cartLines(id){ var c = await fetch("/cart.js").then(function(r){ return r.json(); }); return c.items.filter(function(it){ return it.properties && it.properties["_מזהה עיצוב"] === id; }); }
function watch(job){ if (job.done) return; var p = job.prom; pending.add(p);
  p.then(function(){ pending.delete(p); }, async function(e){ pending.delete(p); console.error("[cgse] upload", e);
    try { var lines = await cartLines(job.id); for (var i = 0; i < lines.length; i++) await fetch("/cart/change.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: lines[i].key, quantity: 0 }) });
      if (window.refreshCartContents) window.refreshCartContents({ ok: true, url: "" }); } catch (x) {}
    showErr(errNode("שמירת העיצוב נכשלה ולכן הוא הוסר מהעגלה. העיצוב שלכם עדיין כאן: לחצו שוב על הוספה לעגלה, או")); openEd(3); }); }
document.addEventListener("click", function(e){ if (!pending.size) return;
  var el = e.target.closest && e.target.closest('a[href*="/checkout"],button[name="checkout"],input[name="checkout"],[data-checkout],a[href="/cart"]'); if (!el) return;
  var dest = el.tagName === "A" ? el.getAttribute("href") : "/checkout";
  e.preventDefault(); e.stopImmediatePropagation(); busy("רגע, מסיימים לשמור את העיצוב שלכם…");
  Promise.all(Array.from(pending)).then(function(){ busy(null); window.location.href = dest; }, function(){ busy(null); }); }, true);
window.addEventListener("beforeunload", function(e){ if (pending.size) { e.preventDefault(); e.returnValue = ""; } });
function finalize(form){
  var miss = problems().filter(function(it){ return !it[0]; });
  if (miss.length) { openEd(miss[0][2]);
    if (started()) showErr(document.createTextNode("כדי להוסיף לעגלה חסר: " + miss.map(function(m){ return m[1]; }).join(", ")));
    return; }
  $("seCartErr").hidden = true; clearTimeout(prepT);
  var job = prepare(), props = cartProps(job);
  form.querySelectorAll("input[data-cgse]").forEach(function(x){ x.remove(); });
  Object.keys(props).forEach(function(k){ if (!props[k]) return; var x = document.createElement("input"); x.type = "hidden"; x.name = "properties[" + k + "]"; x.value = props[k]; x.setAttribute("data-cgse", "1"); form.appendChild(x); });
  if (isOpen()) closeEd(true);
  clearTimeout(prepT); up = { id: null, sig: null, job: null, ver: 0 };
  watch(job);
  setTimeout(function(){ form.__cgseReady = true; var btn = form.querySelector("[name=add]"); if (form.requestSubmit) form.requestSubmit(btn || undefined); else btn.click(); }, 0); }
function isOurForm(f){ var idEl = f && f.querySelector && f.querySelector("[name=id]"); return !!(idEl && CFG.variantIds.indexOf(+idEl.value) > -1 && f.querySelector("[name=add]")); }
document.addEventListener("submit", function(e){ var f = e.target; if (!isOurForm(f)) return;
  if (f.__cgseReady) { f.__cgseReady = false; return; }
  e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); finalize(f); }, true);
$("seToForm").onclick = function(){ closeEd(); setTimeout(function(){ card.scrollIntoView({ behavior: "smooth", block: "center" }); }, 60); };
renderSlots(); goStep(0);
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("100px " + F), document.fonts.load("100px " + FO)]).then(render, render);
render();
})();
;/* place the design card and the inline editor after the size choice, right above add to cart (runs once the form exists) */
(function(){
  function place(){
    var card = document.getElementById("seCard"), ed = document.getElementById("cgse"), ids = (window.CGSE_CFG || {}).variantIds || [];
    var pf = Array.prototype.find.call(document.querySelectorAll("form"), function(f){ var i = f.querySelector("[name=id]"); return i && ids.indexOf(+i.value) > -1 && f.querySelector("[name=add]"); });
    var btn = pf && pf.querySelector("[name=add]"), row = btn && (btn.closest(".d-flex") || btn);
    if (row && card && ed && row.parentNode) { row.parentNode.insertBefore(card, row); row.parentNode.insertBefore(ed, row); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
})();
/* mobile full screen: the view switch goes into the top bar, the step is mirrored on the editor for the CSS */
(function(){ var ed = document.getElementById("cgse"); if (!ed) return; var head = ed.querySelector(".se-head .se-seg"), home = head && head.parentNode;
  function m(){ var b = ed.querySelector(".se-top"); if (!b || !head) return; var full = ed.classList.contains("se-full");
    if (full && head.parentNode !== b) b.insertBefore(head, b.lastChild); else if (!full && head.parentNode !== home) home.appendChild(head);
    ed.style.setProperty("--se-th", b.offsetHeight + "px");
    var t = ed.querySelector('.se-tab[aria-selected="true"]'); ed.dataset.step = t ? t.dataset.step : "0"; }
  new MutationObserver(function(){ requestAnimationFrame(m); }).observe(ed, { attributes: true, subtree: true, attributeFilter: ["class", "aria-selected"] }); window.addEventListener("resize", m); m(); })();
/* shirt mockup v3: real photo of the back of a black tee, shown while designing; tapping the print works like tapping the design */
(function(){ var ed = document.getElementById("cgse"), sh = document.getElementById("seShirt"), cv = document.getElementById("seCv"); if (!ed || !sh || !cv) return;
  var TEE = "data:image/webp;base64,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";
  var st = document.createElement("style"); st.textContent = "#cgse .se-stage[hidden]{display:none!important}\n#cgse .se-stage.shirt{background:#fff;padding:2% 2% 0}\n#cgse .se-shirt{width:min(100%,460px,56vh)!important;aspect-ratio:660/710}\n#cgse .se-shirt img{display:block;width:100%;height:auto;max-width:none!important;pointer-events:none;user-select:none}\n#cgse .se-shirt canvas{left:24.7%!important;top:12%!important;width:48%!important;opacity:.97;cursor:pointer}\n#cgse .se-shirt{cursor:pointer}\n/* mobile: the view switch sits in the top bar; while typing (title, details) the preview stays on top; next/back stay at the bottom; bigger tap targets */\n@media (max-width:767px){\n #cgse.se-full{padding:0 12px 0}\n #cgse.se-full .se-top .se-seg{margin-inline-start:auto}\n #cgse.se-full .se-top .se-seg button{min-height:36px;padding:6px 12px;font-size:13px}\n #cgse.se-full .se-top strong{font-size:15px}\n #cgse.se-full .se-head{display:none}\n #cgse.se-full[data-step=\"1\"] .se-stage,#cgse.se-full[data-step=\"2\"] .se-stage{position:sticky;top:var(--se-th,56px);z-index:2;margin:0 -12px;border-radius:0;box-shadow:0 10px 14px -14px rgba(0,0,0,.6)}\n #cgse.se-full[data-step=\"1\"] .se-stage.design canvas,#cgse.se-full[data-step=\"2\"] .se-stage.design canvas{width:min(60vw,26vh)!important}\n #cgse.se-full .se-stage.design{padding:10px 0}\n #cgse.se-full .se-stage.design canvas{width:min(78vw,42vh)!important}\n #cgse.se-full .se-stage.shirt{padding:10px 0 6px}\n #cgse.se-full .se-shirt{width:min(92vw,46vh)!important}\n #cgse.se-full .se-hint{text-align:center;margin-top:-6px}\n #cgse.se-full .se-panel{margin-bottom:8px}\n #cgse.se-full .se-nav{position:sticky;bottom:0;z-index:3;background:#fff;margin:0;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--se-line)}\n #cgse.se-full .se-nav .se-btn{min-height:50px;font-size:16px}\n #cgse .se-tab{padding:12px 2px;min-height:58px}\n #cgse .se-chip{padding:9px 14px;font-size:14px;min-height:40px}\n #cgse .se-seg button{min-height:40px;padding:8px 16px}\n #cgse .se-slots{gap:10px}\n #cgse .se-step{padding:16px 14px}\n #cgse .se-btn{min-height:48px}\n .se-modal .b{min-height:48px;padding:12px 18px}\n #cgse.se-full input{scroll-margin-top:36vh;scroll-margin-bottom:90px}\n}\n@media (max-width:767px){\n #cgse.se-full[data-step=\"1\"] .se-shirt,#cgse.se-full[data-step=\"2\"] .se-shirt{width:min(64vw,30vh)!important}\n}\n"; document.body.appendChild(st);
  var old = sh.querySelector("svg"), img = document.createElement("img"); img.src = TEE; img.alt = ""; img.setAttribute("aria-hidden", "true"); if (old) sh.replaceChild(img, old); else sh.insertBefore(img, sh.firstChild);
  var vd = document.getElementById("seVD"), vs = document.getElementById("seVS"), hint = document.getElementById("seHint");
  var shirtOn = function(){ return vs.getAttribute("aria-pressed") === "true"; };
  var toShirt = function(){ if (!shirtOn()) vs.click(); if (hint) hint.textContent = "כך זה ייראה על החולצה · לחיצה על העיצוב פותחת תמונה או טקסט"; };
  /* tap on the print: route the tap to the design canvas, then come back to the shirt */
  sh.addEventListener("click", function(e){ if (!shirtOn()) return; var r = cv.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; vd.click(); var r2 = cv.getBoundingClientRect();
    cv.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: r2.left + fx * r2.width, clientY: r2.top + fy * r2.height })); toShirt(); });
  /* the shirt is the default view: on opening and on every step change */
  var last = null;
  new MutationObserver(function(){ var t = ed.querySelector('.se-tab[aria-selected="true"]'), s = (ed.classList.contains("se-show") ? "o" : "c") + (t ? t.dataset.step : "");
    if (s !== last) { last = s; if (s.charAt(0) === "o") toShirt(); } }).observe(ed, { attributes: true, subtree: true, attributeFilter: ["class", "aria-selected"] });
  if (ed.classList.contains("se-show")) toShirt(); })();
/* v4: no "finish" step, add to cart inside the editor, zoom on the part being edited, photo thumbnails show the chosen crop, no sideways scrolling */
(function(){ var ed = document.getElementById("cgse"), sh = document.getElementById("seShirt"), cv = document.getElementById("seCv"); if (!ed || !sh || !cv) return;
  var $ = function(id){ return document.getElementById(id); };
  var st = document.createElement("style"); st.textContent = "#cgse.se-full{overflow-x:hidden;max-width:100vw}\n#cgse.se-full .se-top{margin:0 -12px!important;padding-left:12px!important;padding-right:12px!important;gap:8px;max-width:100vw}\n#cgse.se-full .se-top .se-seg{flex-shrink:1;min-width:0}\n#cgse .se-tabs{grid-template-columns:repeat(3,1fr)!important}\n#cgse .se-tab[data-step=\"3\"]{display:none!important}\n#cgse .se-shirt,#cgse #seCv{transition:transform .35s ease;will-change:transform}\n#cgse .se-slot canvas.th{width:100%;height:100%;display:block}\n#cgse .se-nav #seAdd{flex:1.4}\n"; document.body.appendChild(st);
  /* the add-to-cart button lives in the editor, on the last step */
  var nav = ed.querySelector(".se-nav"), next = $("seNext"), add = document.createElement("button");
  add.type = "button"; add.className = "se-btn"; add.id = "seAdd"; add.textContent = "הוספה לעגלה"; add.hidden = true; nav.appendChild(add);
  add.onclick = function(){ var ids = (window.CGSE_CFG || {}).variantIds || [];
    var f = Array.prototype.find.call(document.querySelectorAll("form"), function(x){ var i = x.querySelector("[name=id]"); return i && ids.indexOf(+i.value) > -1 && x.querySelector("[name=add]"); });
    var b = f && f.querySelector("[name=add]"); if (b) b.click(); };
  function onStep(){ var t = ed.querySelector('.se-tab[aria-selected="true"]'), s = t ? +t.dataset.step : 0;
    if (s === 3) { var t2 = ed.querySelector('.se-tab[data-step="2"]'); if (t2) t2.click(); return; }
    next.hidden = s >= 2; add.hidden = s !== 2; }
  new MutationObserver(onStep).observe(ed, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] }); onStep();
  /* zoom into the part being edited */
  var Z = { seTitle: [500, 142, 1.5], seName: [500, 1050, 2.3], seDate: [210, 1195, 2.6], seD1: [752, 1245, 2.6], seD2: [752, 1245, 2.6] };
  var SH = { l: 0.247, t: 0.12, w: 0.48 }, DH = 4252 / 3189 * 1000;
  function unzoom(){ sh.style.transform = cv.style.transform = ""; }
  function zoom(id){ var z = Z[id]; if (!z) return unzoom(); unzoom(); var shirt = $("seVS").getAttribute("aria-pressed") === "true", el = shirt ? sh : cv, ox, oy;
    if (shirt) { var hc = SH.w * 660 / 710 * DH / 1000; ox = (SH.l + SH.w * z[0] / 1000) * 100; oy = (SH.t + hc * z[1] / DH) * 100; }
    else { ox = z[0] / 10; oy = z[1] / DH * 100; }
    el.style.transformOrigin = ox + "% " + oy + "%"; el.style.transform = "scale(" + z[2] + ")"; }
  var zt = 0;
  ed.addEventListener("focusin", function(e){ clearTimeout(zt); if (e.target && Z[e.target.id]) zoom(e.target.id); });
  ed.addEventListener("focusout", function(){ clearTimeout(zt); zt = setTimeout(function(){ var a = document.activeElement; if (!a || !Z[a.id]) unzoom(); }, 200); });
  $("seVD").addEventListener("click", unzoom); $("seVS").addEventListener("click", unzoom);
  /* photo thumbnails: copy each cell from the design, so they show the crop the customer chose */
  var G = { x: 40, y: 292, w: 920, h: 716 }, LAY = { 4: [2, 2], 6: [3, 2], 9: [3, 3] };
  function sync(){ var box = $("seSlots"); if (!box) return; var slots = Array.prototype.slice.call(box.children), L = LAY[slots.length]; if (!L || !cv.width) return;
    var cw = G.w / L[0], ch = G.h / L[1], k = cv.width / 1000;
    slots.forEach(function(b, i){ b.style.aspectRatio = cw + "/" + ch; var im = b.querySelector("img"), c = b.querySelector("canvas.th"); if (!im) { if (c) c.remove(); return; }
      if (!c) { c = document.createElement("canvas"); c.className = "th"; b.insertBefore(c, b.firstChild); } im.style.display = "none";
      var x = G.x + (i % L[0]) * cw + 1.5, y = G.y + Math.floor(i / L[0]) * ch + 1.5, w = cw - 3, h = ch - 3;
      c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
      c.getContext("2d").drawImage(cv, x * k, y * k, w * k, h * k, 0, 0, c.width, c.height); }); }
  function later(){ requestAnimationFrame(function(){ requestAnimationFrame(sync); }); }
  var box = $("seSlots"); if (box) new MutationObserver(later).observe(box, { childList: true });
  ["seCropCv", "seZoom", "seDone", "seMvP", "seMvN"].forEach(function(id){ var el = $(id); if (el) ["pointerup", "input", "click", "wheel"].forEach(function(ev){ el.addEventListener(ev, later); }); });
  window.addEventListener("resize", later); later(); })();
/* v5: drag to reorder photos, clearer photo hints, enlarged preview, design kept for the cart (preview + edit from the cart) */
(function(){ var A = window.CGSE_API, ed = document.getElementById("cgse"), sh = document.getElementById("seShirt"), cv = document.getElementById("seCv"); if (!A || !ed || !sh || !cv) return;
  var $ = function(id){ return document.getElementById(id); }, SH = { l: 0.247, t: 0.12, w: 0.48 };
  var css = "#cgse .se-slot{touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n#cgse .se-slot .adj{position:absolute;bottom:4px;right:4px;font-size:10.5px;background:rgba(0,0,0,.65);color:#fff;border-radius:6px;padding:1px 6px;pointer-events:none}\n#cgse .se-slot.drag{opacity:.35}\n#cgse .se-slot.over{outline:3px solid var(--se-accent-line);outline-offset:1px}\n.se-ghost{position:fixed;z-index:2147483600;pointer-events:none;border-radius:10px;box-shadow:0 10px 24px rgba(0,0,0,.45);transform:translate(-50%,-50%) scale(1.06);overflow:hidden}\n.se-ghost canvas,.se-ghost img{display:block;width:100%;height:100%;object-fit:cover}\n#cgse .se-tip{font-size:13px;background:#fbf6e6;border:1px solid #ecdcae;border-radius:10px;padding:8px 10px;color:#5a4a1f;line-height:1.45}\n#cgse .se-stage{position:relative}\n#cgse .se-big{position:absolute;bottom:8px;left:8px;z-index:3;border:0;border-radius:999px;background:rgba(255,255,255,.92);color:#151314;font:700 13px inherit;font-family:inherit;padding:7px 12px;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer}\n#cgse .se-stage.design .se-big{background:rgba(255,255,255,.85)}\n.se-zoom{position:fixed;inset:0;z-index:2147483500;background:#fff;display:flex;flex-direction:column;direction:rtl}\n.se-zoom .zt{display:flex;justify-content:space-between;align-items:center;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;border-bottom:1px solid #e4dfda;gap:8px}\n.se-zoom .zt b{font-size:15px}\n.se-zoom .zt button{border:0;border-radius:999px;background:#f6f4f1;padding:8px 14px;font:600 14px inherit;font-family:inherit;cursor:pointer}\n.se-zoom .zb{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;display:flex;align-items:flex-start;justify-content:center;padding:10px}\n.se-zoom .zb img{width:min(100%,760px);height:auto;cursor:zoom-in;display:block}\n.se-zoom.z2 .zb img{width:220%;max-width:none;cursor:zoom-out}\n.se-zoom .zh{text-align:center;color:#6c6668;font-size:12.5px;padding:6px 10px calc(10px + env(safe-area-inset-bottom,0px))}\n#seCard .se-msg2{font-size:13px;color:#b4540a;margin-top:4px}\n";
  var stl = document.createElement("style"); stl.textContent = css; document.body.appendChild(stl);
  /* clearer hint above the photos */
  var box = $("seSlots"), tip = document.createElement("div"); tip.className = "se-tip";
  tip.textContent = "לחיצה על תמונה: הזזה והגדלה של מה שרואים במשבצת · החזקה וגרירה: שינוי הסדר"; box.parentNode.insertBefore(tip, box);
  function badges(){ Array.prototype.forEach.call(box.children, function(b){ var has = !!b.querySelector("img"), a = b.querySelector(".adj"); if (has && !a) { a = document.createElement("span"); a.className = "adj"; a.textContent = "✥ התאמה"; b.appendChild(a); } if (!has && a) a.remove(); }); }
  new MutationObserver(badges).observe(box, { childList: true }); badges();
  /* drag to reorder: mouse drags at once, a finger holds for a moment first (so the page still scrolls) */
  var D = null, block = false;
  function slotAt(x, y){ var el = document.elementFromPoint(x, y); el = el && el.closest && el.closest(".se-slot"); return el && el.parentNode === box ? el : null; }
  function startDrag(){ D.on = true; D.el.classList.add("drag"); var r = D.el.getBoundingClientRect(), g = document.createElement("div"); g.className = "se-ghost";
    g.style.width = r.width + "px"; g.style.height = r.height + "px"; var c = D.el.querySelector("canvas.th"), im = D.el.querySelector("img");
    if (c) { var c2 = document.createElement("canvas"); c2.width = c.width; c2.height = c.height; c2.getContext("2d").drawImage(c, 0, 0); g.appendChild(c2); } else if (im) g.appendChild(im.cloneNode());
    document.body.appendChild(g); D.g = g; move(D.x, D.y); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} }
  function move(x, y){ if (!D || !D.g) return; D.g.style.left = x + "px"; D.g.style.top = y + "px"; var t = slotAt(x, y);
    Array.prototype.forEach.call(box.children, function(b){ b.classList.toggle("over", b === t && b !== D.el); }); D.t = t; }
  function end(){ if (!D) return; clearTimeout(D.tm); var d = D; D = null; if (d.g) d.g.remove(); Array.prototype.forEach.call(box.children, function(b){ b.classList.remove("over", "drag"); });
    if (!d.on) return; block = true; setTimeout(function(){ block = false; }, 350);
    var kids = Array.prototype.slice.call(box.children), i = kids.indexOf(d.el), j = d.t ? kids.indexOf(d.t) : -1;
    if (i < 0 || j < 0 || i === j) return; var P = A.st.photos, tmp = P[i]; P[i] = P[j]; P[j] = tmp; A.slots(); A.render(); }
  box.addEventListener("pointerdown", function(e){ var el = e.target.closest(".se-slot"); if (!el || !el.querySelector("img")) return;
    D = { el: el, x: e.clientX, y: e.clientY, on: false, touch: e.pointerType !== "mouse" };
    if (D.touch) D.tm = setTimeout(function(){ if (D && !D.on) startDrag(); }, 300); });
  window.addEventListener("pointermove", function(e){ if (!D) return; var dx = e.clientX - D.x, dy = e.clientY - D.y;
    if (!D.on) { if (Math.hypot(dx, dy) > 8) { if (D.touch) { clearTimeout(D.tm); D = null; return; } D.x = e.clientX; D.y = e.clientY; startDrag(); } return; }
    e.preventDefault(); move(e.clientX, e.clientY); }, { passive: false });
  window.addEventListener("pointerup", end); window.addEventListener("pointercancel", function(){ if (D && D.on) return; end(); });
  box.addEventListener("touchmove", function(e){ if (D && D.on) { e.preventDefault(); var t = e.touches[0]; move(t.clientX, t.clientY); } }, { passive: false });
  box.addEventListener("touchend", function(e){ if (D && D.on) { var t = e.changedTouches[0]; move(t.clientX, t.clientY); end(); } });
  box.addEventListener("contextmenu", function(e){ if (D) e.preventDefault(); });
  box.addEventListener("click", function(e){ if (block) { e.preventDefault(); e.stopPropagation(); } }, true);
  /* the shirt picture as a finished image: the photo of the tee with the print on it */
  function shirtImage(W){ var tee = sh.querySelector("img"); if (!tee || !tee.naturalWidth) return null; var H = Math.round(W * tee.naturalHeight / tee.naturalWidth);
    var c = document.createElement("canvas"); c.width = W; c.height = H; var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); x.drawImage(tee, 0, 0, W, H);
    var dw = Math.round(W * SH.w), d = document.createElement("canvas"); d.width = dw; d.height = Math.round(dw * A.DH / A.DW); A.draw(d.getContext("2d"), dw / A.DW, { bg: false, preview: false });
    x.globalAlpha = .97; x.drawImage(d, W * SH.l, H * SH.t); x.globalAlpha = 1; A.render(); return c; }
  function designImage(W){ var d = document.createElement("canvas"); d.width = W; d.height = Math.round(W * A.DH / A.DW); A.draw(d.getContext("2d"), W / A.DW, { bg: true, preview: false }); A.render(); return d; }
  /* enlarge button on the preview */
  function bigOpen(){ var shirt = $("seVS").getAttribute("aria-pressed") === "true", c = shirt ? shirtImage(1320) : designImage(1300); if (!c) return;
    var z = document.createElement("div"); z.className = "se-zoom"; z.setAttribute("role", "dialog");
    z.innerHTML = '<div class="zt"><b>' + (shirt ? "ככה זה ייראה על החולצה" : "העיצוב שלכם") + '</b><button type="button">סגירה ✕</button></div><div class="zb"><img alt=""></div><div class="zh">לחיצה על התמונה מגדילה עוד · אפשר לגלול</div>';
    z.querySelector("img").src = c.toDataURL("image/jpeg", .9); z.querySelector(".zt button").onclick = function(){ z.remove(); };
    z.querySelector("img").onclick = function(){ z.classList.toggle("z2"); }; document.body.appendChild(z); }
  ["seStS", "seStD"].forEach(function(id){ var s = $(id); if (!s) return; var b = document.createElement("button"); b.type = "button"; b.className = "se-big"; b.textContent = "🔍 הגדלה";
    b.addEventListener("click", function(e){ e.stopPropagation(); bigOpen(); }); s.appendChild(b); });
  /* keep the finished design on this device: a picture for the cart and everything needed to edit it again */
  var DB = null;
  function db(){ return DB || (DB = new Promise(function(res, rej){ var r = indexedDB.open("cgse", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("d"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; })); }
  function idb(mode, fn){ return db().then(function(d){ return new Promise(function(res, rej){ var t = d.transaction("d", mode), q = fn(t.objectStore("d")); t.oncomplete = function(){ res(q && q.result); }; t.onerror = function(){ rej(t.error); }; }); }); }
  function blobOf(c){ return new Promise(function(r){ c.toBlob(r, "image/jpeg", .92); }); }
  function keep(id){ var st = A.st, pic = shirtImage(560); try { if (pic) localStorage.setItem("cgse-prev-" + id, pic.toDataURL("image/jpeg", .8)); } catch (e) {}
    Promise.all(st.photos.slice(0, st.count).map(function(p){ return p ? blobOf(p.src).then(function(b){ return { b: b, w: p.w, h: p.h, ow: p.ow, oh: p.oh, z: p.z, cx: p.cx, cy: p.cy }; }) : null; }))
      .then(function(ph){ return idb("readwrite", function(s){ return s.put({ title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count, photos: ph, at: Date.now() }, id); }); }).catch(function(){}); }
  var ids = (window.CGSE_CFG || {}).variantIds || [], form = Array.prototype.find.call(document.querySelectorAll("form"), function(x){ var i = x.querySelector("[name=id]"); return i && ids.indexOf(+i.value) > -1 && x.querySelector("[name=add]"); });
  var q = new URLSearchParams(location.search), editId = q.get("cgse_edit");
  if (form) new MutationObserver(function(){ var inp = form.querySelector('input[name="properties[_מזהה עיצוב]"]'); if (!inp || inp.dataset.kept === inp.value) return; inp.dataset.kept = inp.value; keep(inp.value);
      if (editId && editId !== inp.value) replaceOld(editId, inp.value); }).observe(form, { childList: true });
  /* editing from the cart: once the new design is in the cart, the old line goes */
  function replaceOld(oldId, newId){ var n = 0;
    (function poll(){ fetch("/cart.js").then(function(r){ return r.json(); }).then(function(c){ var has = c.items.some(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === newId; }), old = c.items.filter(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === oldId; });
      if (!has) { if (++n < 40) setTimeout(poll, 500); return; }
      old.reduce(function(p, it){ return p.then(function(){ return fetch("/cart/change.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: it.key, quantity: 0 }) }); }); }, Promise.resolve())
        .then(function(){ location.href = "/cart"; }); }).catch(function(){}); })(); }
  if (editId) idb("readonly", function(s){ return s.get(editId); }).then(function(rec){
    if (!rec) { var m = document.createElement("div"); m.className = "se-msg2"; m.textContent = "את העיצוב הזה אפשר לערוך רק מהמכשיר שבו הוא נוצר. כתבו לנו בוואטסאפ ונתקן בשבילכם."; var cb = document.querySelector("#seCard .se-cb"); if (cb) cb.appendChild(m); return; }
    return Promise.all(rec.photos.map(function(p){ if (!p) return null; return new Promise(function(res){ var u = URL.createObjectURL(p.b), im = new Image(); im.onload = function(){ var c = document.createElement("canvas"); c.width = p.w; c.height = p.h; c.getContext("2d").drawImage(im, 0, 0, p.w, p.h);
        res({ src: c, w: p.w, h: p.h, ow: p.ow, oh: p.oh, z: p.z, cx: p.cx, cy: p.cy, thumb: u }); }; im.onerror = function(){ res(null); }; im.src = u; }); }))
      .then(function(ph){ var st = A.st; st.count = rec.count; st.photos = ph;
        [["seTitle", "title"], ["seName", "name"], ["seDate", "date"], ["seD1", "d1"], ["seD2", "d2"]].forEach(function(f){ var el = $(f[0]); if (el) { el.value = rec[f[1]] || ""; el.dispatchEvent(new Event("input")); } });
        A.persist(); A.slots(); A.render(); A.open(0); }); }).catch(function(){});
})();
