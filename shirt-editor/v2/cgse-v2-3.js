/* Couple shirt editor v2 (step by step). Source: shirt-editor/v2 in the store's GitHub repository. */
(function(){ var CFG = window.CGSE_CFG = window.CGSE_CFG || { variantIds: [] }; CFG.img = CFG.img || {"tee": "https://cdn.shopify.com/s/files/1/0669/1530/3731/files/cgse-tee-v2.jpg?v=1798102664", "model": "https://cdn.shopify.com/s/files/1/0669/1530/3731/files/cgse-model-v2.jpg?v=1798102664", "shade": "https://cdn.shopify.com/s/files/1/0669/1530/3731/files/cgse-shade-v2.jpg?v=1798102664", "shadeModel": "https://cdn.shopify.com/s/files/1/0669/1530/3731/files/cgse-shade-model-v2.jpg?v=1798102664"};
var s = document.createElement("style"); s.textContent = ".sx-buy,#cgse,.sx-modal{--ink:#141413;--gf:#f1e4bf;--gl:#b9944a;--stg:#f3f1ec;--mu:#5f5c55;--ln:#e4e0d6;--bd:#cfc9bb;direction:rtl;font-family:Heebo,Arial,sans-serif;color:var(--ink);box-sizing:border-box;line-height:1.4}\n.sx-buy *,#cgse *,.sx-modal *{box-sizing:border-box}\n.sx-buy button,#cgse button,.sx-modal button{font-family:inherit;cursor:pointer;margin:0;letter-spacing:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation}\n.sx-buy[hidden],.sx-buy [hidden],#cgse [hidden],.sx-modal[hidden]{display:none!important}\n.sx-buy button:focus-visible,#cgse button:focus-visible,#cgse input:focus-visible,.sx-modal button:focus-visible{outline:2px solid var(--gl);outline-offset:2px}\n.sx-buy{display:flex;flex-direction:column;gap:18px;margin:4px 0 20px}\n.sx-size-l{font-size:15px;font-weight:600;margin-bottom:9px}\n.sx-size-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(54px,1fr));gap:8px}\n.sx-size-g button{height:48px;border:1.5px solid var(--bd);border-radius:12px;background:#fff;color:var(--ink);font-size:16px;font-weight:600;padding:0}\n.sx-size-g button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}\n.sx-size-g button[disabled]{opacity:.4;text-decoration:line-through;cursor:not-allowed}\n.sx-cta{height:58px;border:0;border-radius:29px;background:var(--ink);color:var(--gf);font-size:18px;font-weight:600;width:100%}\n.sx-ready{display:flex;align-items:center;gap:14px;background:var(--stg);border-radius:16px;padding:10px 12px}\n.sx-ready canvas{width:92px;height:auto;display:block;border-radius:10px;flex:none}\n.sx-ready strong{display:block;font-size:17px;font-weight:600}\n.sx-ready button{height:44px;border:0;background:none;padding:0;color:var(--ink);font-size:15px;font-weight:500;text-decoration:underline;text-underline-offset:3px}\n.sx-note{font-size:14px;color:#8a4b00;margin-top:-6px}\n.sx-hidden{display:none!important}\nhtml.se-lock,html.se-lock body{overflow:hidden!important}\n#cgse{position:fixed;left:0;right:0;top:0;height:100%;z-index:2147482000;background:#fff;display:none;flex-direction:column;overflow:hidden;overscroll-behavior:contain;text-align:right}\n#cgse.se-show{display:flex}\n#cgse h2,#cgse p{margin:0;color:inherit;letter-spacing:0;text-transform:none;font-family:inherit}\n.sx-head{flex:none;background:#fff;padding:calc(6px + env(safe-area-inset-top,0px)) 16px 4px}\n.sx-top{height:44px;display:flex;align-items:center;gap:8px}\n.sx-st{flex:1;font-size:16px}.sx-st b{font-weight:600}.sx-st span{color:var(--mu)}\n#seClose{width:44px;height:44px;margin-inline-end:-12px!important;border:0;background:none;color:var(--ink);display:flex;align-items:center;justify-content:center;padding:0}\n.sx-prog{display:flex;gap:5px}\n.sx-prog button{flex:1;height:20px;padding:0;border:0;background:none;display:flex;align-items:center}\n.sx-prog button i{display:block;width:100%;height:5px;border-radius:3px;background:var(--ln);transition:background .25s}\n.sx-prog button.d i{background:var(--gl)}.sx-prog button.c i{background:var(--ink)}\n.sx-prog button:not(.d){cursor:default}\n.sx-stage{position:relative;flex:none;overflow:hidden;background:var(--stg);isolation:isolate;transition:height .3s ease;height:300px}\n.sx-tee{position:absolute;left:0;top:0;width:660px;height:710px;transform-origin:0 0;transition:transform .4s cubic-bezier(.3,.7,.2,1);background:var(--stg)}\n.sx-stage.now,.sx-stage.now .sx-tee{transition:none}\n.sx-tee img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;mix-blend-mode:multiply;pointer-events:none;user-select:none}\n.sx-tee canvas{position:absolute;left:24.7%;top:12%;width:48%!important;height:auto!important;max-width:none!important;max-height:none!important;aspect-ratio:3189/4252;mix-blend-mode:screen;cursor:pointer}\n#sxMark{position:absolute;border:2px solid rgba(241,228,191,.95);border-radius:4px;opacity:0;pointer-events:none;transition:opacity .35s}\n#sxMark.on{opacity:1}\n.sx-model{position:absolute;left:0;top:0;width:908px;height:1210px;transform-origin:0 0}\n.sx-model img{position:absolute;left:0;top:0;width:908px!important;height:1210px!important;max-width:none!important}\n.sx-model canvas{position:absolute;left:0;top:0;width:1000px!important;height:1333.3px!important;max-width:none!important;max-height:none!important;transform-origin:0 0;transform:matrix3d(0.3517339,-0.0746431,0.0000000,-0.0001812,0.0726414,0.6754235,0.0000000,0.0002002,0.0000000,0.0000000,1.0000000,0.0000000,134.9030398,359.0683188,0.0000000,1.0000000);mix-blend-mode:screen;pointer-events:none}\n.sx-zoom{position:absolute;left:12px;top:12px;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:var(--ink);box-shadow:0 2px 10px rgba(0,0,0,.14);display:flex;align-items:center;justify-content:center;padding:0}\n.sx-zoom[aria-pressed=true]{background:var(--ink);color:#fff}\n.sx-stage.big{cursor:grab;touch-action:none}\n.sx-panel{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scrollbar-width:none}\n.sx-panel::-webkit-scrollbar,.sx-chips::-webkit-scrollbar{display:none}\n.sx-panel section{padding:16px 16px 12px;display:flex;flex-direction:column;gap:13px}\n#cgse .sx-q h2{font-size:22px;font-weight:700;line-height:1.25}\n#cgse .sx-q p{font-size:15px;color:var(--mu);margin-top:3px}\n.sx-lay{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}\n.sx-lay button{border:1.5px solid var(--ln);border-radius:14px;background:#fff;color:var(--ink);padding:14px 6px 11px;display:flex;flex-direction:column;align-items:center;gap:7px;font-size:16px;font-weight:600}\n.sx-lay button[aria-pressed=true]{border-color:var(--gl);background:#fbf6e8;box-shadow:inset 0 0 0 .5px var(--gl)}\n.sx-add{height:54px;flex:none;border:1px solid var(--gl);border-radius:27px;background:var(--gf);color:var(--ink);display:flex;align-items:center;justify-content:center;gap:8px;font-size:17px;font-weight:600}\n.sx-tiles{display:grid;direction:ltr;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(100%,290px);margin:0 auto}\n.sx-tiles.c2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.se-slot{position:relative;width:100%;padding:0;border:1.5px dashed var(--bd);border-radius:10px;overflow:hidden;background:var(--stg);color:var(--mu);font-size:22px;touch-action:pan-y!important;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n.se-slot.has{border:0;background:#1b1b1a}\n.se-slot canvas{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover;filter:grayscale(1)}\n.se-slot.sel{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--gl)}\n.se-slot b{position:absolute;top:4px;right:4px;min-width:20px;height:20px;border-radius:10px;background:rgba(20,20,19,.72);color:#fff;font-size:12px;font-weight:600;line-height:20px;text-align:center;padding:0 5px}\n.se-slot .w{position:absolute;left:4px;right:4px;bottom:4px;background:#fff3da;color:#7a4300;border-radius:6px;font-size:12px;font-weight:600;line-height:18px;white-space:nowrap;direction:rtl}\n.se-slot.drag{opacity:.35}.se-slot.over{outline:3px solid var(--gl);outline-offset:1px}\n.se-ghost{position:fixed;z-index:2147483600;pointer-events:none;border-radius:10px;box-shadow:0 10px 24px rgba(0,0,0,.45);transform:translate(-50%,-50%) scale(1.06);overflow:hidden}\n.se-ghost canvas{display:block;width:100%;height:100%;object-fit:cover;filter:grayscale(1)}\n.sx-act{display:flex;border-radius:14px;background:var(--stg);flex:none}\n.sx-act button{flex:1;height:52px;border:0;background:none;color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;font-weight:500;padding:0}\n.sx-act button[disabled]{opacity:.35}\n#cgse .sx-hint{font-size:14.5px;color:var(--mu)}\n#cgse .sx-hint a,#seCartErr a{color:#7a5a1c;font-weight:600;text-decoration:underline;text-underline-offset:3px}\n.sx-chips{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;margin:0 -16px;padding:2px 16px}\n.sx-chips button{flex:none;white-space:nowrap;height:44px;border:1px solid var(--bd);border-radius:22px;padding:0 15px;background:#fff;color:var(--ink);font-size:14px;font-weight:600}\n.sx-chips button.on{border-color:var(--gl);background:var(--gf)}\n.sx-row{display:flex;gap:10px;align-items:flex-end}\n#cgse .sx-f{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px;font-size:14px;font-weight:500;color:var(--mu);margin:0}\n.sx-f>span:first-child{display:flex;justify-content:space-between;gap:6px;white-space:nowrap}\n.sx-f em{font-style:normal;font-size:12px;font-weight:400;direction:ltr}\n#cgse input[type=text],#cgse input[type=date]{-webkit-appearance:none;appearance:none;display:block;height:48px;min-height:0;width:100%;min-width:0;max-width:100%;border:1px solid var(--bd);border-radius:12px;padding:0 14px;margin:0;font:600 17px Heebo,Arial,sans-serif;background:#fff;color:var(--ink);box-shadow:none}\n#cgse input[type=text]{text-transform:uppercase;text-align:left}\n#cgse input::placeholder{color:#a5a093;font-weight:500;opacity:1}\n#cgse input:focus{border-color:var(--gl);outline:2px solid rgba(185,148,74,.35);outline-offset:0}\n#cgse input.bad{border-color:#c77a1c}\n.sx-date{position:relative;display:block!important}\n.sx-date u{position:absolute;right:14px;top:0;line-height:48px;font-size:16px;text-decoration:none;color:#77725f;pointer-events:none;display:none}\n.sx-date.e u{display:block}.sx-date.e input{color:transparent!important}\n#cgse input[type=date]::-webkit-date-and-time-value{text-align:right;margin:0}\n#cgse input[type=date]::-webkit-calendar-picker-indicator{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}\n.sx-heart{width:48px;height:48px;flex:none;border:1px solid var(--bd);border-radius:12px;background:#fff;font-size:20px;color:var(--ink);padding:0}\n.sx-tog{display:flex;padding:4px;border-radius:26px;background:var(--stg)}\n.sx-tog button{flex:1;height:44px;border:0;border-radius:22px;background:none;color:var(--ink);font-size:16px;font-weight:600}\n.sx-tog button[aria-pressed=true]{background:var(--ink);color:#fff}\n.sx-eds{display:flex;gap:8px}\n.sx-eds button{flex:1;height:44px;border:1px solid var(--bd);border-radius:22px;background:#fff;color:var(--ink);font-size:14.5px;font-weight:500;padding:0 4px;white-space:nowrap}\n.sx-foot{flex:none;background:#fff;border-top:1px solid var(--ln);padding:10px 16px calc(14px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:8px}\n.sx-msg{font-size:15px;font-weight:600;color:#8a4b00;text-align:center}\n.sx-btns{display:flex;gap:10px}\n.sx-back{height:56px;padding:0 20px;border:1px solid var(--bd);border-radius:28px;background:#fff;color:var(--ink);font-size:16.5px;font-weight:600}\n.sx-next{flex:1;height:56px;border:0;border-radius:28px;background:var(--ink);color:#fff;font-size:17.5px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px;padding:0 10px}\n.sx-next.wait{background:var(--ln);color:#55524b}\n.sx-next s,.sx-cta s{text-decoration:none;color:#e2c98a}.sx-next em{font-style:normal;color:var(--gf)}.sx-cta em{font-style:normal}\n#cgse.kb .sx-q p,#cgse.kb .sx-hint{display:none}\n#cgse.kb .sx-panel section{padding-top:10px;gap:9px}\n#cgse.kb .sx-q h2{font-size:18px}\n#cgse.kb .sx-foot{padding:8px 16px}\n#cgse.kb .sx-btns button{height:46px}\n.sx-modal{position:fixed;inset:0;background:var(--ink);color:#fff;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:calc(env(safe-area-inset-top,0px) + 20px) 20px calc(env(safe-area-inset-bottom,0px) + 20px)}\n.sx-modal .t{font-size:18px;font-weight:600}.sx-modal .s{font-size:15px;color:#d8d4ca;text-align:center}\n.sx-modal canvas{touch-action:none;cursor:grab;max-width:100%;filter:grayscale(1);background:#000;border-radius:6px}\n.sx-modal .w{font-size:14px;color:#f3c98b;min-height:1.4em;text-align:center}\n.sx-fit{display:flex;flex-direction:column;gap:10px}.sx-fit .sx-tog button{font-size:15px;padding:0 4px}.sx-fit .sx-add{height:50px;font-size:16px}\n.sx-modal .h{position:relative;width:min(100%,420px);text-align:center;min-height:44px;display:flex;align-items:center;justify-content:center}\n.sx-modal .h button{position:absolute;left:0;top:0;height:44px;border:0;background:none;color:var(--gf);font-size:16px;font-weight:600;padding:0 6px}\n#seCrop{gap:12px}#seCrop .s{margin-top:-10px}\n.sx-tog.dk{width:min(100%,420px);background:#2b2b29}.sx-tog.dk button{color:#fff;font-size:15px}.sx-tog.dk button[aria-pressed=true]{background:#fff;color:var(--ink)}\n.sx-modal .n{width:min(100%,420px);display:flex;gap:10px}.sx-modal .n .b{flex:1;width:auto}.sx-modal .g{height:54px;padding:0 20px;border:1px solid #6b6860;border-radius:27px;background:none;color:#fff;font-size:16px;font-weight:600}.sx-modal .g[disabled]{opacity:.4}.sx-modal [hidden]{display:none!important}\n.sx-modal .z{width:min(100%,420px);display:flex;align-items:center;gap:12px;font-size:15px;margin:0}\n.sx-modal input[type=range]{flex:1;accent-color:#e2c98a;height:32px}\n.sx-modal .b{width:min(100%,420px);height:54px;border:0;border-radius:27px;background:var(--gf);color:var(--ink);font-size:17px;font-weight:600}\n.sx-spin{width:38px;height:38px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#e2c98a;animation:sxspin 1s linear infinite}\n@keyframes sxspin{to{transform:rotate(360deg)}}\n@media (min-width:900px){\n#cgse.se-show{display:grid;grid-template-columns:minmax(420px,520px) 1fr;grid-template-rows:auto 1fr auto}\n.sx-head{grid-column:1;grid-row:1;padding:16px 28px 6px}.sx-panel{grid-column:1;grid-row:2}.sx-foot{grid-column:1;grid-row:3;padding:14px 28px 20px}\n.sx-panel section{padding:24px 28px;gap:18px}.sx-chips{margin:0;padding:2px 0;flex-wrap:wrap}\n.sx-stage{grid-column:2;grid-row:1/4;height:100%!important}.sx-tiles{width:min(100%,380px)}}\n@media (prefers-reduced-motion:reduce){.sx-stage,.sx-tee{transition:none}}\n.sx-fade{opacity:0!important;pointer-events:none!important;transition:opacity .2s}\n#cgse.kb .sx-prog{display:none}\n"; document.head.appendChild(s); document.currentScript.insertAdjacentHTML("beforebegin", "<div class=\"sx-buy\" id=\"seCard\" hidden><div class=\"sx-size\" id=\"sxSize\" hidden><div class=\"sx-size-l\" id=\"sxSizeL\">מידה</div><div class=\"sx-size-g\" role=\"group\" aria-labelledby=\"sxSizeL\"></div></div><div class=\"sx-ready\" id=\"sxReady\" hidden><canvas id=\"seMini\" aria-hidden=\"true\"></canvas><div><strong id=\"seCardT\">העיצוב שלכם מוכן</strong><button type=\"button\" id=\"sxEdit\">עריכת העיצוב</button></div></div><button type=\"button\" class=\"sx-cta\" id=\"seOpen\">להתחיל לעצב את החולצה</button><div class=\"sx-note\" id=\"sxNote\" hidden></div></div><div id=\"cgse\" role=\"dialog\" aria-modal=\"true\" aria-label=\"עיצוב החולצה\"><div class=\"sx-head\"><div class=\"sx-top\"><span class=\"sx-st\" aria-live=\"polite\"><b id=\"sxNum\"></b><span id=\"sxName\"></span></span><button type=\"button\" id=\"seClose\" aria-label=\"סגירה\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg></button></div><div class=\"sx-prog\" id=\"sxProg\"></div></div><div class=\"sx-stage\" id=\"sxStage\"><div class=\"sx-tee\" id=\"seShirt\"><img id=\"sxTee\" alt=\"\" crossorigin=\"anonymous\"><canvas id=\"seCv\" role=\"img\" aria-label=\"ההדפס על החולצה\"></canvas><i id=\"sxMark\"></i></div><div class=\"sx-model\" id=\"sxModel\" hidden><img id=\"sxMod\" alt=\"\" crossorigin=\"anonymous\"><canvas id=\"sxCvM\" role=\"img\" aria-label=\"החולצה על דוגמן\"></canvas></div><button type=\"button\" class=\"sx-zoom\" id=\"sxZoom\" aria-label=\"הגדלת החולצה\" aria-pressed=\"false\"><svg width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"></circle><path d=\"M15.5 15.5L21 21M10.5 7.8v5.4M7.8 10.5h5.4\"></path></svg></button></div><div class=\"sx-panel\" id=\"sxPanel\"><section data-s=\"1\"><div class=\"sx-q\"><h2>כמה תמונות על החולצה?</h2><p>אפשר לשנות גם אחר כך</p></div><div class=\"sx-lay\" role=\"group\" aria-label=\"כמות תמונות\"><button type=\"button\" data-count=\"4\"><svg width=\"54\" height=\"69\" viewBox=\"0 0 44 56\" aria-hidden=\"true\"><rect width=\"44\" height=\"56\" rx=\"4\" fill=\"#141413\"></rect><path d=\"M7 7h30M7 10.5h30M7 14h30\" stroke=\"#fff\" stroke-width=\"1.8\"></path><rect x=\"7.6\" y=\"17.6\" width=\"13.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"7.6\" y=\"29.6\" width=\"13.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"22.6\" y=\"17.6\" width=\"13.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"22.6\" y=\"29.6\" width=\"13.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><path d=\"M7 45h30M7 49h11\" stroke=\"#fff\" stroke-width=\"1.4\"></path></svg><span>4 תמונות</span></button><button type=\"button\" data-count=\"6\"><svg width=\"54\" height=\"69\" viewBox=\"0 0 44 56\" aria-hidden=\"true\"><rect width=\"44\" height=\"56\" rx=\"4\" fill=\"#141413\"></rect><path d=\"M7 7h30M7 10.5h30M7 14h30\" stroke=\"#fff\" stroke-width=\"1.8\"></path><rect x=\"7.6\" y=\"17.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"7.6\" y=\"29.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"17.6\" y=\"17.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"17.6\" y=\"29.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"27.6\" y=\"17.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><rect x=\"27.6\" y=\"29.6\" width=\"8.8\" height=\"10.8\" fill=\"#cfcac0\"></rect><path d=\"M7 45h30M7 49h11\" stroke=\"#fff\" stroke-width=\"1.4\"></path></svg><span>6 תמונות</span></button><button type=\"button\" data-count=\"9\"><svg width=\"54\" height=\"69\" viewBox=\"0 0 44 56\" aria-hidden=\"true\"><rect width=\"44\" height=\"56\" rx=\"4\" fill=\"#141413\"></rect><path d=\"M7 7h30M7 10.5h30M7 14h30\" stroke=\"#fff\" stroke-width=\"1.8\"></path><rect x=\"7.6\" y=\"17.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"7.6\" y=\"25.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"7.6\" y=\"33.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"17.6\" y=\"17.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"17.6\" y=\"25.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"17.6\" y=\"33.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"27.6\" y=\"17.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"27.6\" y=\"25.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><rect x=\"27.6\" y=\"33.6\" width=\"8.8\" height=\"6.8\" fill=\"#cfcac0\"></rect><path d=\"M7 45h30M7 49h11\" stroke=\"#fff\" stroke-width=\"1.4\"></path></svg><span>9 תמונות</span></button></div></section><section data-s=\"2\" hidden><div class=\"sx-q\"><h2>הוסיפו את התמונות שלכם</h2><p id=\"seSlotMeta\" role=\"status\"></p></div><button type=\"button\" class=\"sx-add\" id=\"seUp\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"></path></svg><span id=\"sxUpT\"></span></button><input type=\"file\" id=\"seFiles\" accept=\"image/*\" multiple hidden><input type=\"file\" id=\"seOne\" accept=\"image/*\" hidden><div class=\"sx-tiles\" id=\"seSlots\"></div><div class=\"sx-act\" id=\"sxAct\" hidden><button type=\"button\" data-a=\"crop\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6.5 2.5v15h15M2.5 6.5h15v15\"></path></svg>התאמה</button><button type=\"button\" data-a=\"rep\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 9h14l-3.5-3.5M20 15H6l3.5 3.5\"></path></svg>החלפה</button><button type=\"button\" data-a=\"del\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13\"></path></svg>מחיקה</button><button type=\"button\" data-a=\"next\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 6l6 6-6 6\"></path></svg>ימינה</button><button type=\"button\" data-a=\"prev\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 6l-6 6 6 6\"></path></svg>שמאלה</button></div><div class=\"sx-fit\" id=\"sxTip\" hidden><div class=\"sx-tog\" role=\"group\" aria-label=\"איך התמונות יושבות במסגרת\"><button type=\"button\" id=\"sxFillAll\">ממלאות את המסגרת</button><button type=\"button\" id=\"sxWholeAll\">שלמות, בלי חיתוך</button></div><button type=\"button\" class=\"sx-add\" id=\"sxFit\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6.5 2.5v15h15M2.5 6.5h15v15\"></path></svg>מעבר והתאמה של כל התמונות</button></div><p class=\"sx-hint\">צריכים עזרה? <a class=\"se-walink\" href=\"#\" target=\"_blank\" rel=\"noopener\">כתבו לנו בוואטסאפ</a></p></section><section data-s=\"3\" hidden><div class=\"sx-q\"><h2>מה יהיה כתוב למעלה?</h2><p>בוחרים כותרת מוכנה או כותבים משלכם</p></div><div class=\"sx-chips\" id=\"seChips\" dir=\"ltr\"><button type=\"button\">GIRLFRIEND</button><button type=\"button\">BOYFRIEND</button><button type=\"button\">WIFE</button><button type=\"button\">HUSBAND</button><button type=\"button\">I LOVE YOU</button></div><label class=\"sx-f\"><span>או כותבים כאן, באנגלית<em id=\"seCTitle\"></em></span><input type=\"text\" id=\"seTitle\" dir=\"ltr\" maxlength=\"16\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\" enterkeyhint=\"done\"></label></section><section data-s=\"4\" hidden><div class=\"sx-q\"><h2>השמות והתאריך שלכם</h2></div><div class=\"sx-row\"><label class=\"sx-f\"><span>שמות באנגלית<em id=\"seCName\"></em></span><input type=\"text\" id=\"seName\" dir=\"ltr\" maxlength=\"12\" placeholder=\"NOA & ADAM\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\" enterkeyhint=\"done\"></label><label class=\"sx-f\"><span>מתי התחלתם?</span><span class=\"sx-date\"><input type=\"date\" id=\"seDate\"><u>בחירת תאריך</u></span></label></div><div class=\"sx-row\"><label class=\"sx-f\"><span>הקדשה (לא חובה)<em id=\"seCD1\"></em></span><input type=\"text\" id=\"seD1\" dir=\"ltr\" maxlength=\"14\" placeholder=\"I ♥ MY\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\" enterkeyhint=\"done\"></label><label class=\"sx-f\"><span>שורה שנייה<em id=\"seCD2\"></em></span><input type=\"text\" id=\"seD2\" dir=\"ltr\" maxlength=\"14\" placeholder=\"BABY\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\" enterkeyhint=\"done\"></label><button type=\"button\" class=\"sx-heart\" id=\"seHeart\" aria-label=\"הוספת לב להקדשה\">♥</button></div></section><section data-s=\"5\" hidden><div class=\"sx-q\"><h2>החולצה שלכם מוכנה</h2><p id=\"sxFin\"></p></div><div class=\"sx-tog\"><button type=\"button\" id=\"seVD\" aria-pressed=\"true\">החולצה</button><button type=\"button\" id=\"seVS\" aria-pressed=\"false\">על דוגמן</button></div><div class=\"sx-eds\"><button type=\"button\" data-go=\"2\">תמונות</button><button type=\"button\" data-go=\"3\">כותרת</button><button type=\"button\" data-go=\"4\">שמות ותאריך</button></div><p class=\"sx-hint\">משהו לא מסתדר? <a class=\"se-walink\" href=\"#\" target=\"_blank\" rel=\"noopener\">כתבו לנו בוואטסאפ</a></p></section></div><div class=\"sx-foot\"><div class=\"sx-msg\" id=\"seCartErr\" role=\"status\" hidden></div><div class=\"sx-btns\"><button type=\"button\" class=\"sx-back\" id=\"sePrev\">חזרה</button><button type=\"button\" class=\"sx-next\" id=\"seNext\"></button><button type=\"button\" class=\"sx-next\" id=\"seAdd\" hidden></button></div></div></div><div class=\"sx-modal\" id=\"seCrop\" hidden role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"seCropT\"><div class=\"h\"><button type=\"button\" id=\"sxEnd\">סיום</button><div class=\"t\" id=\"seCropT\"></div></div><div class=\"s\">מה שבתוך המסגרת יודפס. גוררים כדי להזיז</div><canvas id=\"seCropCv\"></canvas><div class=\"w\" id=\"seCropW\" role=\"status\"></div><label class=\"z\">זום<input type=\"range\" id=\"seZoom\" min=\"1\" max=\"4\" step=\"0.01\" value=\"1\"></label><div class=\"sx-tog dk\" role=\"group\" aria-label=\"התאמה למסגרת\"><button type=\"button\" id=\"sxFillOne\">ממלאת את המסגרת</button><button type=\"button\" id=\"sxWholeOne\">התמונה השלמה</button></div><button type=\"button\" class=\"b\" id=\"seDone\">סיום</button><div class=\"n\" id=\"sxWalk\"><button type=\"button\" class=\"g\" id=\"sxPrevP\">הקודמת</button><button type=\"button\" class=\"b\" id=\"sxNextP\"></button></div></div><div class=\"sx-modal\" id=\"seBusy\" hidden role=\"alertdialog\" aria-live=\"polite\"><div class=\"sx-spin\"></div><div class=\"t\">שומרים את העיצוב שלכם</div><div class=\"s\" id=\"seBusyS\"></div></div>"); })();
(function(){
"use strict";
var CFG = window.CGSE_CFG;
var PW = 3189, PH = 4252, DW = 1000, DH = DW * PH / PW;
var LY = { left: 40, right: 960, tTop: 22, tBot: 262, grid: { x: 40, y: 292, w: 920, h: 716 },
  nameBase: 1068, nameCap: 36, dateBase: 1166, boxes: { x: 40, y: 1186, w: 340, h: 46 },
  graph: { x: 40, y: 1248, w: 340, h: 62 }, ded: { cx: 752, w: 400, b1: 1222, b2: 1282, cap: 36 }, line: 2.4 };
var LAYOUTS = { 4: [2, 2], 6: [3, 2], 9: [3, 3] }, MAXSRC = 1800, F = "CGSE-HZ", FO = "CGSE-HZO";
var MAXTRK = 0.25; /* the most letter spacing a long title (6+ letters) may get to fill the width, as a share of the letter height; short words get normal spacing */
var OUTLINE = 0.06; /* outline thickness of the title, as a share of the letter height */
var st = { title: "BOYFRIEND", name: "", date: "", d1: "I ♥ MY", d2: "", count: 6, photos: [] };
var KEY = "cgse-v1";
try { var sv = JSON.parse(localStorage.getItem(KEY) || "null"); if (sv) ["title","name","date","d1","d2","count"].forEach(function(k){ if (sv[k] != null) st[k] = sv[k]; }); } catch (e) {}
function persist(){ try { localStorage.setItem(KEY, JSON.stringify({ title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count })); } catch (e) {} }
var $ = function(id){ return document.getElementById(id); };
var cv = $("seCv"), ed = $("cgse"), ctx = document.createElement("canvas").getContext("2d");
function cells(n){ var lc = LAYOUTS[n], g = LY.grid, cw = g.w / lc[0], ch = g.h / lc[1], out = [];
  for (var j = 0; j < lc[1]; j++) for (var i = 0; i < lc[0]; i++) out.push({ x: g.x + i * cw, y: g.y + j * ch, w: cw, h: ch }); return out; }
function clampP(p, cw, ch){ var s = Math.max(cw / p.w, ch / p.h) * p.z, hw = cw / 2 / s, hh = ch / 2 / s;
  p.cx = hw * 2 > p.w ? p.w / 2 : Math.min(Math.max(p.cx, hw), p.w - hw); p.cy = hh * 2 > p.h ? p.h / 2 : Math.min(Math.max(p.cy, hh), p.h - hh); return s; }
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
    } else if (opt.preview) { c.fillStyle = "#232323"; c.fillRect(cell.x * k, cell.y * k, cell.w * k, cell.h * k); c.strokeStyle = "#8a8a8a"; c.lineWidth = 3 * k; var X = (cell.x + cell.w / 2) * k, Y = (cell.y + cell.h / 2) * k, r = 16 * k; c.beginPath(); c.moveTo(X - r, Y); c.lineTo(X + r, Y); c.moveTo(X, Y - r); c.lineTo(X, Y + r); c.stroke(); } });
  var gx = Math.floor(g.x * k), gy = Math.floor(g.y * k), gw = Math.ceil(g.w * k) + 1, gh = Math.ceil(g.h * k) + 1;
  var im = c.getImageData(gx, gy, gw, gh), a = im.data;
  for (var q = 0; q < a.length; q += 4) { var v = a[q] * 0.299 + a[q + 1] * 0.587 + a[q + 2] * 0.114; a[q] = a[q + 1] = a[q + 2] = v; }
  c.putImageData(im, gx, gy);
  var lc = LAYOUTS[st.count]; c.strokeStyle = white; c.lineWidth = LY.line * k; c.strokeRect(g.x * k, g.y * k, g.w * k, g.h * k); c.beginPath();
  for (var i = 1; i < lc[0]; i++) { var xx = (g.x + g.w * i / lc[0]) * k; c.moveTo(xx, g.y * k); c.lineTo(xx, (g.y + g.h) * k); }
  for (var j = 1; j < lc[1]; j++) { var yy = (g.y + g.h * j / lc[1]) * k; c.moveTo(g.x * k, yy); c.lineTo((g.x + g.w) * k, yy); }
  c.stroke();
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
function loadFile(f){ return new Promise(function(res, rej){ var url = URL.createObjectURL(f), im = new Image();
  im.onload = function(){ var s = Math.min(1, MAXSRC / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(im.naturalWidth * s)); c.height = Math.max(1, Math.round(im.naturalHeight * s));
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    res({ src: c, w: c.width, h: c.height, ow: im.naturalWidth, oh: im.naturalHeight, z: 1, cx: c.width / 2, cy: c.height / 2 }); };
  im.onerror = function(){ URL.revokeObjectURL(url); rej(f.name); }; im.src = url; }); }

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
function closeEd(quiet){ if (!isOpen()) return; ed.classList.remove("se-show"); document.documentElement.classList.remove("se-lock"); if (histOn && !quiet) { histOn = false; try { history.back(); } catch (e) {} } if (!quiet) schedulePrep(); drawMini(); }
/* the phone's back button goes one step back instead of leaving the page */
window.addEventListener("popstate", function(){ if (!histOn) return; histOn = false; if (!isOpen()) return; if (!$("seCrop").hidden) { closeCrop(); } else if (step > 1) goStep(step - 1); else { closeEd(); return; } histOn = true; try { history.pushState({ cgse: 1 }, ""); } catch (e) {} });
function started(){ return !!(st.name || st.date || st.photos.some(Boolean)); }
function drawMini(){ if (mraf) return; mraf = requestAnimationFrame(function(){ mraf = 0; if (isOpen()) return; var done = complete(); $("sxReady").hidden = !done;
  if (done) { var p = shirtPic(276); if (p) { mini.width = p.width; mini.height = p.height; mini.getContext("2d").drawImage(p, 0, 0); } buyLabel($("seOpen")); } else $("seOpen").textContent = st.photos.some(Boolean) ? "להמשיך לעצב את החולצה" : "להתחיל לעצב את החולצה"; }); }
$("seOpen").onclick = function(){ if (complete()) addNow(); else openEd(); }; $("sxEdit").onclick = mini.onclick = function(){ openEd(5); }; $("seClose").onclick = function(){ closeEd(); };
function addNow(){ var f = ourForm(), b = f && f.querySelector("[name=add]"); if (b) b.click(); }
$("seAdd").onclick = addNow;
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && isOpen() && $("seCrop").hidden) closeEd(); });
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
function showErr(node){ var err = $("seCartErr"); err.hidden = false; err.innerHTML = ""; err.appendChild(node); layout(); }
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
    openEd(5); showErr(errNode("שמירת העיצוב נכשלה ולכן הוא הוסר מהעגלה. העיצוב שלכם עדיין כאן: לחצו שוב על הוספה לעגלה, או")); }); }
document.addEventListener("click", function(e){ if (!pending.size) return;
  var el = e.target.closest && e.target.closest('a[href*="/checkout"],button[name="checkout"],input[name="checkout"],[data-checkout],a[href="/cart"]'); if (!el) return;
  var dest = el.tagName === "A" ? el.getAttribute("href") : "/checkout";
  e.preventDefault(); e.stopImmediatePropagation(); busy("רגע, מסיימים לשמור את העיצוב שלכם…");
  Promise.all(Array.from(pending)).then(function(){ busy(null); window.location.href = dest; }, function(){ busy(null); }); }, true);
window.addEventListener("beforeunload", function(e){ if (pending.size) { e.preventDefault(); e.returnValue = ""; } });

/* ---------- the design kept on this device: picture for the cart, and everything needed to edit it again ---------- */
var DB = null, editId = new URLSearchParams(location.search).get("cgse_edit");
function db(){ return DB || (DB = new Promise(function(res, rej){ var r = indexedDB.open("cgse", 1); r.onupgradeneeded = function(){ r.result.createObjectStore("d"); }; r.onsuccess = function(){ res(r.result); }; r.onerror = function(){ rej(r.error); }; })); }
function dbPut(k, v){ return db().then(function(d){ return new Promise(function(res, rej){ var t = d.transaction("d", "readwrite"); t.objectStore("d").put(v, k); t.oncomplete = res; t.onerror = t.onabort = function(){ rej(t.error); }; }); }); }
function dbGet(k){ return db().then(function(d){ return new Promise(function(res){ var q = d.transaction("d").objectStore("d").get(k); q.onsuccess = function(){ res(q.result); }; q.onerror = function(){ res(null); }; }); }).catch(function(){ return null; }); }
function keep(id){ try { var pic = shirtPic(560); if (pic) localStorage.setItem("cgse-prev-" + id, pic.toDataURL("image/jpeg", .8)); } catch (e) { console.warn("[cgse] picture", e); }
  var s = { title: st.title, name: st.name, date: st.date, d1: st.d1, d2: st.d2, count: st.count, at: Date.now() };
  return Promise.all(st.photos.slice(0, st.count).map(function(q){ return q ? toBlob(q.src, "image/jpeg", .92).then(function(b){ return { b: b, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: q.z, cx: q.cx, cy: q.cy, whole: !!q.whole }; }) : null; })).then(function(ph){ s.photos = ph; return dbPut(id, s); }).catch(function(e){ console.warn("[cgse] keep", e); }); }
function fill(r){ st.count = LAYOUTS[r.count] ? r.count : st.count; [["seTitle", "title"], ["seName", "name"], ["seDate", "date"], ["seD1", "d1"], ["seD2", "d2"]].forEach(function(f){ var el = $(f[0]); el.value = r[f[1]] || ""; el.dispatchEvent(new Event("input")); }); }
function restore(r){ return Promise.all((r.photos || []).map(function(q){ if (!q) return null; return new Promise(function(res){ var u = URL.createObjectURL(q.b), im = new Image(); im.onload = function(){ var c = document.createElement("canvas"); c.width = q.w; c.height = q.h; c.getContext("2d").drawImage(im, 0, 0, q.w, q.h); URL.revokeObjectURL(u); res({ src: c, w: q.w, h: q.h, ow: q.ow, oh: q.oh, z: q.z, cx: q.cx, cy: q.cy, whole: !!q.whole }); }; im.onerror = function(){ res(null); }; im.src = u; }); }))
  .then(function(ph){ fill(r); st.photos = ph; persist(); openEd(); }); }
if (editId) { var oldKey = null; try { oldKey = localStorage.getItem("cgse-key-" + editId); } catch (e) {}
  dbGet(editId).then(function(r){ return r || (oldKey ? dbGet(oldKey) : null); }).then(function(r){ if (r) return restore(r);
    return fetch("/cart.js").then(function(x){ return x.json(); }).then(function(c){ var it = c.items.find(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === editId; }); if (!it) return; var p = it.properties, d = /^(\d+)\/(\d+)\/(\d+)$/.exec(p["תאריך"] || ""), dd = (p["הקדשה"] || "").split(" / ");
      fill({ title: p["כותרת"], name: p["שם"], date: d ? "20" + ("0" + d[3]).slice(-2) + "-" + ("0" + d[2]).slice(-2) + "-" + ("0" + d[1]).slice(-2) : "", d1: dd[0], d2: dd[1], count: +p["כמות תמונות"] || 0 }); openEd(2);
      msg("הטקסטים חזרו. את התמונות צריך להעלות שוב, כי הן לא נשמרו בדפדפן הזה."); }); }).catch(function(e){ console.warn("[cgse] edit", e); }); }
/* editing from the cart: once the new design is in the cart, the old line goes */
function replaceOld(oldId, newId){ var n = 0; (function poll(){ fetch("/cart.js").then(function(r){ return r.json(); }).then(function(c){ var P = function(id){ return c.items.filter(function(i){ return i.properties && i.properties["_מזהה עיצוב"] === id; }); };
  if (!P(newId).length) { if (++n < 40) setTimeout(poll, 500); return; }
  P(oldId).reduce(function(pr, it){ return pr.then(function(){ return fetch("/cart/change.js", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: it.key, quantity: 0 }) }); }); }, Promise.resolve()).then(function(){ var go = function(){ location.href = "/cart"; }; Promise.all(Array.from(pending)).then(go, function(){}); }); }).catch(function(){}); })(); }
var adding = false;
function finalize(form){ if (adding) return;
  var miss = problems().filter(function(it){ return !it[0]; });
  if (miss.length) { openEd(started() ? miss[0][2] : 1); if (started()) msg("כדי להוסיף לעגלה חסר: " + miss.map(function(m){ return m[1]; }).join(", ")); return; }
  adding = true; clearTimeout(prepT); $("seAdd").disabled = $("seOpen").disabled = true;
  var job = prepare(), props = cartProps(job);
  form.querySelectorAll("input[data-cgse]").forEach(function(x){ x.remove(); });
  Object.keys(props).forEach(function(k){ if (!props[k]) return; var x = document.createElement("input"); x.type = "hidden"; x.name = "properties[" + k + "]"; x.value = props[k]; x.setAttribute("data-cgse", "1"); form.appendChild(x); });
  up = { id: null, sig: null, job: null, ver: 0 }; watch(job);
  Promise.race([keep(job.id), new Promise(function(r){ setTimeout(r, 4000); })]).then(function(){ adding = false; $("seAdd").disabled = $("seOpen").disabled = false; closeEd(true); clearTimeout(prepT); fromEnd = false;
    form.__cgseReady = true; var btn = form.querySelector("[name=add]"); if (form.requestSubmit) form.requestSubmit(btn || undefined); else btn.click(); if (editId && editId !== job.id) { replaceOld(editId, job.id); editId = null; } }); }
function isOurForm(f){ var idEl = f && f.querySelector && f.querySelector("[name=id]"); return !!(idEl && CFG.variantIds.indexOf(+idEl.value) > -1 && f.querySelector("[name=add]")); }
function ourForm(){ return Array.prototype.find.call(document.querySelectorAll("form"), isOurForm); }
document.addEventListener("submit", function(e){ var f = e.target; if (!isOurForm(f)) return;
  if (f.__cgseReady) { f.__cgseReady = false; return; }
  e.preventDefault(); e.stopImmediatePropagation(); e.stopPropagation(); finalize(f); }, true);
/* ---------- product page: size buttons (they drive the store's own size field) and one clear button ---------- */
function sizeSel(){ var f = ourForm(); return f && f.querySelector("select.product-option"); }
function sizeNow(){ var s = sizeSel(); return s ? s.value : ""; }
function place(){ var f = ourForm(); if (!f || card.dataset.on) return; var btn = f.querySelector("[name=add]"), row = btn.closest(".d-flex") || btn, sels = f.querySelectorAll("select.product-option"), s = sels[0];
  card.dataset.on = "1"; row.parentNode.insertBefore(card, row); card.hidden = false; row.classList.add("sx-hidden");
  if (sels.length === 1 && s.options.length < 9) { var g = card.querySelector(".sx-size-g"), wrap = s.closest(".product-options") || s.parentNode; wrap.classList.add("sx-hidden"); $("sxSize").hidden = false;
    var sync = function(){ Array.prototype.forEach.call(g.children, function(b){ b.setAttribute("aria-pressed", String(b.dataset.v === s.value)); }); drawMini(); };
    Array.prototype.forEach.call(s.options, function(o){ var b = document.createElement("button"), v = (window.productVariants || []).find(function(x){ return x.options && x.options[0] === o.value; }); b.type = "button"; b.dataset.v = o.value; b.textContent = o.textContent.trim(); b.disabled = !!(v && !v.available); b.onclick = function(){ s.value = o.value; s.dispatchEvent(new Event("change", { bubbles: true })); sync(); }; g.appendChild(b); });
    s.addEventListener("change", sync); sync(); }
  drawMini(); floats(); }
/* the floating WhatsApp and accessibility buttons do not sit on top of the size and design buttons on phones */
function floats(){ if (!window.matchMedia("(max-width:767px)").matches) return; var t = 0;
  function run(){ t = 0; var r = card.getBoundingClientRect(), hits = function(b){ return r.top < b.bottom && r.bottom > b.top; };
    document.querySelectorAll(".wa-popup ~ div").forEach(function(w){ var b = w.getBoundingClientRect(); if (getComputedStyle(w).position === "fixed" && b.width > 30 && b.width < 90 && b.height < 90) w.classList.toggle("sx-fade", hits(b)); });
    var a = document.getElementById("enable-toolbar-trigger"); if (!a) return; var b = a.getBoundingClientRect(), up = +a.dataset.sxUp || 0, box = { top: b.top + up, bottom: b.bottom + up }, n = hits(box) ? Math.round(box.bottom - r.top + 6) : 0;
    if (n !== up) { a.dataset.sxUp = n; a.style.setProperty("translate", n ? "0 -" + n + "px" : "none", "important"); } }
  function q(){ if (!t) t = requestAnimationFrame(run); } window.addEventListener("scroll", q, { passive: true }); window.addEventListener("resize", q); [0, 1500, 4000, 8000].forEach(function(d){ setTimeout(q, d); }); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", place); else place();
window.addEventListener("load", place);
if ("requestIdleCallback" in window) requestIdleCallback(function(){ assets(); }, { timeout: 4000 }); else setTimeout(assets, 2500);
renderSlots(); goStep(1); refreshWa();
if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("100px " + F), document.fonts.load("100px " + FO)]).then(function(){ render(); drawMini(); }, render);
window.CGSE_API = { st: st, open: openEd, step: goStep, render: render, slots: renderSlots, pic: shirtPic, DW: DW, DH: DH };
})();
