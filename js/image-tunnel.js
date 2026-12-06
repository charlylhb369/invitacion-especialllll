/* ESCENA 2: viaje de imágenes en el espacio (canvas 2D con proyección en perspectiva real). */
(function () {
  const LV = window.LV = window.LV || {};
  const U = LV.util;

  /* ===== LAS 5 POSICIONES DE IMAGEN =====
     Sustituye estos archivos (PNG o WebP con transparencia real) por los tuyos,
     conservando el nombre, o cambia las rutas aquí. Los actuales son PROVISIONALES. */
  LV.IMAGE_SOURCES = [
    'assets/images/img-01-gatito.png',                // 1) gatito tierno
    'assets/images/img-02-gatito-corazon.png',        // 2) gatito abrazando un corazón
    'assets/images/img-03-osito-corazon.png',         // 3) osito con corazón
    'assets/images/img-04-ilustracion-romantica.png', // 4) ilustración romántica
    'assets/images/img-05-corazon.png'                // 5) dibujo de corazón
  ];

  const T_SPAWN = 11000, T_FADE = 13500, T_END = 16500;  // ms
  const ZF = 7, ZN = .22;                                  // profundidad lejana / cercana

  LV.tunnel = {
    play() {
      return new Promise(resolve => {
        const cv = document.getElementById('tunnel'), ctx = cv.getContext('2d');
        let W, H, dpr;
        const resize = () => {
          dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
          cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize(); addEventListener('resize', resize);
        const imgs = LV.assets.images.length ? LV.assets.images : [];
        const low = U.isLowEnd(), N = low ? 26 : 40, D = low ? 45 : 80;
        let cnt = Math.floor(Math.random() * 5);

        function spawn(s, initial) {
          const ang = Math.random() * 6.283;
          const r = Math.pow(Math.random(), .75) * 1.7 + .08;      // algunos atraviesan el centro, otros pasan por los lados
          s.x = Math.cos(ang) * r * 1.15; s.y = Math.sin(ang) * r * .8;
          s.z = initial ? U.rand(1.2, ZF) : ZF + U.rand(0, 1.5);
          s.img = imgs[(cnt++ + (Math.random() < .35 ? 2 : 0)) % imgs.length];
          s.size = U.rand(.12, .3); s.rot = U.rand(-.5, .5); s.vr = U.rand(-.12, .12);
          s.flip = Math.random() < .5 ? -1 : 1; s.sp = U.rand(.8, 1.25); s.dead = false;
          return s;
        }
        const sprites = Array.from({ length: N }, () => spawn({}, true));
        const dust = Array.from({ length: D }, () => ({ x: U.rand(-2.2, 2.2), y: U.rand(-1.6, 1.6), z: U.rand(.6, ZF), s: U.rand(1, 2.6) }));

        let t0 = null, last = 0, raf = 0;
        function frame(now) {
          if (t0 === null) { t0 = now; last = now; }
          const t = now - t0, dt = Math.min(.05, (now - last) / 1000); last = now;
          const speedMul = 1 + (t > T_SPAWN ? Math.min(1.6, (t - T_SPAWN) / 4000 * 1.6) : 0);
          const g = U.smooth(0, 1400, t) * (1 - U.smooth(T_FADE, T_END, t));
          ctx.clearRect(0, 0, W, H);
          const cx = W / 2 + Math.sin(t * .00035) * W * .025, cy = H / 2 + Math.cos(t * .0003) * H * .02;
          const md = Math.min(W, H), vz = .55 * speedMul;

          ctx.fillStyle = '#ff2a44';
          for (const d of dust) {
            d.z -= vz * dt * 1.3;
            if (d.z < ZN) { if (t < T_SPAWN) { d.z = ZF; d.x = U.rand(-2.2, 2.2); d.y = U.rand(-1.6, 1.6); } else continue; }
            const k = 1 / d.z, sx = cx + d.x * k * W * .5, sy = cy + d.y * k * H * .5;
            if (sx < 0 || sx > W || sy < 0 || sy > H) continue;
            ctx.globalAlpha = Math.min(1, k * .6) * g * .75;
            const sz = d.s * Math.min(2.2, k + .4); ctx.fillRect(sx, sy, sz, sz);
          }
          sprites.sort((a, b) => b.z - a.z);
          for (const s of sprites) {
            if (s.dead) continue;
            s.z -= vz * dt * s.sp;
            const k = 1 / s.z, sx = cx + s.x * k * W * .5, sy = cy + s.y * k * H * .5, w = s.size * md * k;
            if (s.z < ZN || sx < -w || sx > W + w || sy < -w || sy > H + w) { if (t < T_SPAWN) spawn(s, false); else s.dead = true; continue; }
            const a = U.smooth(0, 1.6, ZF - s.z) * U.smooth(ZN, ZN + .4, s.z) * g;
            if (a <= .01) continue;
            const iw = s.img.naturalWidth || s.img.width, ih = s.img.naturalHeight || s.img.height, h = w * ih / iw;
            ctx.save(); ctx.translate(sx, sy); ctx.rotate(s.rot + s.vr * t / 1000); ctx.scale(s.flip, 1);
            ctx.globalAlpha = a; ctx.drawImage(s.img, -w / 2, -h / 2, w, h); ctx.restore();
          }
          ctx.globalAlpha = 1;
          if (t >= T_END) { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); removeEventListener('resize', resize); resolve(); return; }
          raf = requestAnimationFrame(frame);
        }
        raf = requestAnimationFrame(frame);
      });
    }
  };
})();
