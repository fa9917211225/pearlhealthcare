/* Seasonal theme for Pearl Healthcare.
   Switches itself on and off by India date (see WINDOWS). Preview any time with ?theme=xmas or ?theme=ny.
   To remove it completely, delete the <script src="festive.js"> line in index.html. */
(function () {
  "use strict";

  /* MMDD, India time, inclusive. Change these two lines to extend or shorten a theme. */
  var WINDOWS = { xmas: [1220, 1231], ny: [101, 110] };

  var q = /[?&]theme=(xmas|ny|off)\b/.exec(location.search);
  var ist = new Date(Date.now() + 19800000);
  var key = (ist.getUTCMonth() + 1) * 100 + ist.getUTCDate();
  var T = q ? q[1] :
    key >= WINDOWS.xmas[0] && key <= WINDOWS.xmas[1] ? "xmas" :
    key >= WINDOWS.ny[0] && key <= WINDOWS.ny[1] ? "ny" : "off";
  if (T === "off") return;

  var Y = ist.getUTCMonth() === 11 ? ist.getUTCFullYear() + 1 : ist.getUTCFullYear();
  var RM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var d = document, root = d.documentElement;
  root.setAttribute("data-fx", T);

  var FLAKE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M4 7l16 10M20 7L4 17"/><path d="M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>';
  var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z"/></svg>';

  var CSS = `
.fx-bar{position:relative;z-index:25;display:flex;align-items:center;justify-content:center;gap:10px;padding:8px 44px 8px 14px;color:#fff;font-size:13.5px;font-weight:500;line-height:1.35;text-align:center}
.fx-bar svg{flex:none;width:16px;height:16px}
.fx-bar button{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:inherit;font:400 20px/1 inherit;cursor:pointer;opacity:.75}
.fx-bar button:hover{opacity:1;background:rgba(255,255,255,.14)}
.fx-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30}
.fx-hero-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.hero{position:relative}
.hero .wrap{position:relative;z-index:2}
html[data-fx] .hero h1::before{content:attr(data-fx-chip);display:table;font-size:12.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;padding:5px 13px;border-radius:999px;margin-bottom:14px;line-height:1.4}

/* ---------- Christmas ---------- */
html[data-fx=xmas] .fx-bar{background:linear-gradient(90deg,#14573F,#0E3A5C 50%,#14573F)}
html[data-fx=xmas] .fx-bar svg{color:#F4B740}
html[data-fx=xmas] .hero{background:linear-gradient(180deg,#B9E0EC 0,#D3ECF3 50%,#EAF6F9 100%)}
html[data-fx=xmas] .hero .wrap{padding-top:58px;padding-bottom:92px}
html[data-fx=xmas] .hero h1::before{background:#fff;color:#B3262E;border:1px solid #F0C9CC}
html[data-fx=xmas] .pearl{background:radial-gradient(circle at 32% 28%,#fff 0,#FFA39C 15%,#D6342D 55%,#8E1A1A 100%);box-shadow:inset -6px -8px 14px rgba(80,0,0,.4)}
html[data-fx=xmas] .band{border-top:8px solid;border-image:repeating-linear-gradient(135deg,#C8332E 0 10px,#fff 10px 20px) 8}
.fx-lights{position:absolute;left:0;right:0;top:0;height:30px;z-index:1;pointer-events:none;overflow:hidden}
.fx-lights::before{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='76' height='24'%3E%3Cpath d='M0 1Q38 23 76 1' fill='none' stroke='%23255a3b' stroke-width='1.6'/%3E%3C/svg%3E") repeat-x 0 0/76px 24px}
.fx-lights i{position:absolute;width:9px;height:13px;margin-left:-4.5px;border-radius:50% 50% 55% 55%;background:currentColor;box-shadow:0 0 9px 2px currentColor;animation:fxtw 1.7s ease-in-out infinite}
@keyframes fxtw{0%,100%{opacity:1}50%{opacity:.3}}
.fx-drift{position:absolute;left:0;right:0;bottom:-1px;height:46px;z-index:1;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='46' viewBox='0 0 600 46' preserveAspectRatio='none'%3E%3Cpath d='M0 24C60 8 120 8 180 22S300 40 360 26 480 6 540 16 590 30 600 24V46H0Z' fill='%23fff'/%3E%3C/svg%3E") repeat-x bottom/600px 46px}
.fx-snowman{position:absolute;z-index:3;right:max(14px,calc(50% - 548px));bottom:8px;width:98px;pointer-events:none}
.fx-snowman svg{display:block;width:100%;height:auto}
.fx-bubble{position:absolute;right:-4px;top:-36px;white-space:nowrap;background:#fff;border:1.5px solid #A9CFE0;border-radius:14px;padding:5px 11px;font-size:12.5px;font-weight:600;color:var(--navy)}
.fx-bubble::after{content:"";position:absolute;right:38px;bottom:-7px;width:11px;height:11px;background:#fff;border-right:1.5px solid #A9CFE0;border-bottom:1.5px solid #A9CFE0;transform:rotate(45deg)}

/* ---------- New Year ---------- */
html[data-fx=ny] .fx-bar{background:linear-gradient(90deg,#08263D,#123F63 50%,#08263D);color:#FFE9B8}
html[data-fx=ny] .fx-bar svg{color:#F4B740}
html[data-fx=ny] .hero{background:radial-gradient(900px 420px at 78% 38%,#1B527E 0,transparent 62%),linear-gradient(180deg,#08263D,#0E3A5C)}
html[data-fx=ny] .hero h1{color:#fff}
html[data-fx=ny] .hero h1::before{background:linear-gradient(90deg,#F4B740,#FFE9B8);color:#08263D}
html[data-fx=ny] .hero p{color:#CFE6EE}
html[data-fx=ny] .hero .hint{color:#9FC3D3}
html[data-fx=ny] .hero .btn:not(.buy){background:#fff;color:#0E3A5C;border-color:#fff}
html[data-fx=ny] .band{border-top:4px solid #F4B740}
.fx-year{position:absolute;z-index:0;right:2%;top:50%;transform:translateY(-50%);font:800 clamp(120px,17vw,230px)/1 Poppins,system-ui,sans-serif;letter-spacing:.02em;color:transparent;-webkit-text-stroke:2px rgba(244,183,64,.32);pointer-events:none;user-select:none}
.fx-stars{position:absolute;inset:0;z-index:0;pointer-events:none}
.fx-stars i{position:absolute;border-radius:50%;background:#FFE9B8;animation:fxst 3s ease-in-out infinite}
@keyframes fxst{0%,100%{opacity:.9;transform:scale(1)}50%{opacity:.15;transform:scale(.6)}}
@media (max-width:820px){html[data-fx=xmas] .hero .wrap{padding-bottom:158px}.fx-snowman{width:84px}.fx-bubble{font-size:11.5px;top:-32px}}
@media (prefers-reduced-motion:reduce){.fx-lights i,.fx-stars i{animation:none}}
`;
  var st = d.createElement("style"); st.textContent = CSS; d.head.appendChild(st);

  function el(tag, cls, html) { var n = d.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* ---- greeting bar ---- */
  (function bar() {
    try { if (sessionStorage.getItem("fx-bar-x-" + T)) return; } catch (e) {}
    var msg = T === "xmas"
      ? "Merry Christmas from Pearl Healthcare. Wishing you a warm and safe season."
      : "Happy New Year " + Y + "! Wishing you good health and a prosperous year ahead.";
    var b = el("div", "fx-bar", (T === "xmas" ? FLAKE : STAR) + "<span>" + msg + "</span>" + (T === "xmas" ? FLAKE : STAR) + '<button type="button" aria-label="Hide greeting">\u00d7</button>');
    b.setAttribute("role", "note");
    b.querySelector("button").addEventListener("click", function () {
      b.remove(); try { sessionStorage.setItem("fx-bar-x-" + T, "1"); } catch (e) {}
    });
    d.body.insertBefore(b, d.body.firstChild);
  })();

  /* ---- hero decorations ---- */
  var hero = d.querySelector(".hero");
  if (hero) {
    var h1 = hero.querySelector("h1");
    if (h1) h1.setAttribute("data-fx-chip", T === "xmas" ? "Season\u2019s greetings" : "Happy New Year " + Y);
    if (T === "xmas") xmasHero(); else nyHero();
  }

  function xmasHero() {
    var lights = el("div", "fx-lights"); lights.setAttribute("aria-hidden", "true"); hero.appendChild(lights);
    var cols = ["#E5383B", "#F4B740", "#2FA66B", "#4DA3E0"], offs = [[19, 9.25], [38, 12], [57, 9.25]];
    function build() {
      lights.querySelectorAll("i").forEach(function (n) { n.remove(); });
      var arcs = Math.ceil(hero.clientWidth / 76) + 1, k = 0;
      for (var a = 0; a < arcs; a++) offs.forEach(function (o) {
        var i = el("i"); i.style.left = a * 76 + o[0] + "px"; i.style.top = o[1] + "px";
        i.style.color = cols[k % cols.length]; i.style.animationDelay = (-(k % 7) * .27) + "s"; k++; lights.appendChild(i);
      });
    }
    build(); var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(build, 150); });

    var drift = el("div", "fx-drift"); drift.setAttribute("aria-hidden", "true"); hero.appendChild(drift);

    var sm = el("div", "fx-snowman",
      '<div class="fx-bubble">Stay warm, stay safe!</div>' +
      '<svg viewBox="0 0 120 172" aria-hidden="true">' +
      '<ellipse cx="60" cy="167" rx="40" ry="5" fill="rgba(14,58,92,.14)"/>' +
      '<path d="M34 100C18 92 12 80 8 66M12 76l-7-3M14 70l-1-9" stroke="#6B4A2B" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<path d="M86 100C102 92 108 80 112 66M108 76l7-3M106 70l1-9" stroke="#6B4A2B" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<circle cx="60" cy="130" r="38" fill="#fff" stroke="#A9CFE0" stroke-width="2.5"/>' +
      '<circle cx="60" cy="86" r="28" fill="#fff" stroke="#A9CFE0" stroke-width="2.5"/>' +
      '<circle cx="60" cy="46" r="22" fill="#fff" stroke="#A9CFE0" stroke-width="2.5"/>' +
      '<g fill="#1C2B36"><circle cx="52" cy="40" r="2.6"/><circle cx="68" cy="40" r="2.6"/><circle cx="60" cy="100" r="2.6"/><circle cx="60" cy="114" r="2.6"/><circle cx="60" cy="128" r="2.6"/></g>' +
      '<path d="M60 44l19 4-19 3z" fill="#F08A24"/>' +
      '<path d="M44 52h32c1 9-6 16-16 16s-17-7-16-16z" fill="#CDEAF0" stroke="#5E93A8" stroke-width="2"/>' +
      '<path d="M47 57h26M48 62h24" stroke="#5E93A8" stroke-width="1.4"/>' +
      '<path d="M44 53l-8 -4M76 53l8 -4" stroke="#5E93A8" stroke-width="1.6" stroke-linecap="round"/>' +
      '<rect x="38" y="24" width="44" height="9" rx="4.5" fill="#fff" stroke="#E4C9C9" stroke-width="1.5"/>' +
      '<path d="M42 25C44 8 62 -2 84 12C72 12 70 18 78 25z" fill="#C8332E"/>' +
      '<circle cx="85" cy="12" r="5.5" fill="#fff" stroke="#E4C9C9" stroke-width="1.5"/>' +
      '<rect x="38" y="68" width="44" height="10" rx="5" fill="#0C7580"/><rect x="68" y="74" width="10" height="24" rx="3" fill="#0C7580"/>' +
      '<path d="M44 68v10M52 68v10M60 68v10M68 68v10" stroke="#fff" stroke-width="1.6" opacity=".55"/>' +
      '</svg>');
    sm.setAttribute("aria-hidden", "true"); hero.appendChild(sm);

    if (!RM) snow();
  }

  function nyHero() {
    var stars = el("div", "fx-stars"); stars.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 38; i++) {
      var s = el("i"), z = rnd(1.5, 3.2);
      s.style.cssText = "left:" + rnd(1, 99).toFixed(1) + "%;top:" + rnd(2, 96).toFixed(1) + "%;width:" + z.toFixed(1) + "px;height:" + z.toFixed(1) + "px;animation-delay:" + (-rnd(0, 3)).toFixed(2) + "s";
      stars.appendChild(s);
    }
    hero.insertBefore(stars, hero.firstChild);
    var yr = el("div", "fx-year", String(Y)); yr.setAttribute("aria-hidden", "true"); hero.insertBefore(yr, hero.firstChild);
    if (!RM) { confetti(); fireworks(); }
  }

  /* ---- canvases ---- */
  function mkCanvas(cls, parent, before) {
    var c = el("canvas", cls); c.setAttribute("aria-hidden", "true");
    if (before) parent.insertBefore(c, parent.firstChild); else parent.appendChild(c);
    return c;
  }
  function fit(c, w, h) {
    var r = Math.min(window.devicePixelRatio || 1, 1.5);
    c.width = Math.round(w * r); c.height = Math.round(h * r);
    var x = c.getContext("2d"); x.setTransform(r, 0, 0, r, 0, 0); return x;
  }

  function snow() {
    var c = mkCanvas("fx-canvas", d.body), x, W, H, P = [];
    function flake(init) { return { x: rnd(0, W), y: init ? rnd(0, H) : -8, r: rnd(1.3, 3.8), v: rnd(.35, .95), s: rnd(0, 6.28), a: rnd(.55, 1) }; }
    function size() {
      W = innerWidth; H = innerHeight; x = fit(c, W, H);
      var n = Math.round(Math.min(90, W / 15));
      while (P.length < n) P.push(flake(true)); P.length = n;
    }
    size(); addEventListener("resize", size);
    (function tick(t) {
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        p.y += p.v * (.55 + p.r / 4); p.x += Math.sin(t / 1300 + p.s) * .32;
        if (p.y > H + 8) P[i] = p = flake(false);
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832);
        x.fillStyle = "rgba(255,255,255," + p.a + ")"; x.fill();
        x.lineWidth = 1; x.strokeStyle = "rgba(96,160,196," + (p.a * .55) + ")"; x.stroke();
      }
      requestAnimationFrame(tick);
    })(0);
  }

  function confetti() {
    var c = mkCanvas("fx-canvas", d.body), W = innerWidth, H = innerHeight, x = fit(c, W, H), P = [], t0 = performance.now();
    var cols = ["#F4B740", "#FFE9B8", "#CDEAF0", "#4DB6C4", "#E85D4A", "#FFFFFF"];
    for (var i = 0; i < 150; i++) P.push({ x: rnd(0, W), y: rnd(-H * .8, -10), w: rnd(5, 11), h: rnd(3, 7), vy: rnd(1.4, 3.4), vx: rnd(-.7, .7), r: rnd(0, 6.28), vr: rnd(-.14, .14), c: cols[i % cols.length], s: rnd(0, 6.28) });
    (function tick(t) {
      x.clearRect(0, 0, W, H); var live = 0;
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.y += p.vy; p.x += p.vx + Math.sin(t / 500 + p.s) * .5; p.r += p.vr;
        if (p.y < H + 20) live++;
        x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore();
      }
      if (live && t - t0 < 12000) requestAnimationFrame(tick); else c.remove();
    })(t0);
  }

  function fireworks() {
    var c = mkCanvas("fx-hero-canvas", hero, true), x, W = 0, H = 0, S = [], last = 0, cols = ["#F4B740", "#FFE9B8", "#FFFFFF", "#7FD3DE", "#FF8A78"];
    function size() { W = hero.clientWidth; H = hero.clientHeight; if (W) x = fit(c, W, H); }
    size(); addEventListener("resize", size);
    function burst() {
      var bx = rnd(W * .12, W * .88), by = rnd(H * .14, H * .5), col = cols[(Math.random() * cols.length) | 0], n = 44;
      for (var i = 0; i < n; i++) { var a = i / n * 6.2832 + rnd(-.1, .1), v = rnd(1.4, 4.0); S.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, d: rnd(.009, .016), c: Math.random() < .8 ? col : "#fff" }); }
    }
    (function tick(t) {
      if (W && x) {
        x.clearRect(0, 0, W, H);
        if (t - last > 2100) { burst(); last = t; }
        x.globalCompositeOperation = "lighter";
        for (var i = S.length - 1; i >= 0; i--) {
          var p = S[i]; p.vx *= .985; p.vy = p.vy * .985 + .03; p.x += p.vx; p.y += p.vy; p.l -= p.d;
          if (p.l <= 0) { S.splice(i, 1); continue; }
          x.globalAlpha = p.l; x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 1.9, 0, 6.2832); x.fill();
        }
        x.globalAlpha = 1; x.globalCompositeOperation = "source-over";
      } else size();
      requestAnimationFrame(tick);
    })(0);
  }
})();
