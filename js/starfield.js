/* Fondo de estrellas: solo puntos de luz sobre negro (canvas, adaptado al dispositivo). */
(function () {
  const LV = window.LV = window.LV || {};
  const U = LV.util;
  let cv, ctx, W, H, stars = [], raf = 0, last = 0, nextFlash = 0, running = false;
  const COLORS = ['#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ff4d63', '#ff4d63', '#ffd0d8'];

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(U.isLowEnd() ? 120 : 220, Math.round(W * H / 9000));
    stars = [];
    for (let i = 0; i < n; i++) {
      const big = Math.random() < 0.08;
      stars.push({
        x: Math.random() * W, y: Math.random() * H,
        r: big ? U.rand(1.3, 2) : U.rand(.4, 1),
        a: U.rand(.25, big ? .85 : .65), c: U.pick(COLORS),
        ts: U.rand(.4, 1.6), ph: Math.random() * 6.28,
        vx: U.rand(-4, 4), vy: U.rand(-2.5, 2.5), fl: 0
      });
    }
  }
  function draw(now) {
    raf = requestAnimationFrame(draw);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, W, H);
    if (now > nextFlash) { U.pick(stars).fl = .9; nextFlash = now + U.rand(700, 1700); }
    for (const s of stars) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < -3) s.x = W + 3; else if (s.x > W + 3) s.x = -3;
      if (s.y < -3) s.y = H + 3; else if (s.y > H + 3) s.y = -3;
      let a = s.a * (.55 + .45 * Math.sin(now * .001 * s.ts + s.ph));
      if (s.fl > 0) {
        s.fl -= dt; const f = Math.max(0, s.fl / .9), L = 3 + 6 * f;
        a = Math.min(1, a + f * .6);
        ctx.globalAlpha = f * .65; ctx.strokeStyle = s.c; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(s.x - L, s.y); ctx.lineTo(s.x + L, s.y); ctx.moveTo(s.x, s.y - L); ctx.lineTo(s.x, s.y + L); ctx.stroke();
      }
      ctx.globalAlpha = a; ctx.fillStyle = s.c;
      if (s.r > 1) { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill(); }
      else ctx.fillRect(s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
    }
    ctx.globalAlpha = 1;
  }
  LV.stars = {
    init() { cv = document.getElementById('stars'); ctx = cv.getContext('2d'); build(); addEventListener('resize', build); },
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw); },
    stop() { running = false; cancelAnimationFrame(raf); if (ctx) ctx.clearRect(0, 0, W, H); }
  };
})();
