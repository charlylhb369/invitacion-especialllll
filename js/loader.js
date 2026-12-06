/* ESCENA 1: carga real. El porcentaje avanza según los recursos realmente cargados
   (imágenes de assets/images + fuentes), con un ritmo máximo para que la animación sea fluida. */
(function () {
  const LV = window.LV = window.LV || {};
  const $ = LV.$;
  function fallback(i) {           // si falta una imagen, se dibuja un corazón provisional
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); g.translate(128, 138); g.scale(3.2, 3.2);
    g.fillStyle = ['#ff1f3d', '#ff6b81', '#ffb3c1', '#ff4d63', '#e4102f'][i % 5];
    g.fill(new Path2D(LV.util.heartPath)); return c;
  }
  LV.loader = {
    run() {
      return new Promise(resolve => {
        const fg = $('#ringFg'), pct = $('#pct'), C = 2 * Math.PI * 54;
        fg.style.strokeDasharray = C;
        const srcs = LV.IMAGE_SOURCES, total = srcs.length + 1, imgs = new Array(srcs.length);
        let done = 0;
        srcs.forEach((src, i) => {
          const im = new Image();
          im.onload = () => { imgs[i] = im; done++; };
          im.onerror = () => { imgs[i] = fallback(i); done++; };
          im.src = src;
        });
        const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        fonts.then(() => done++, () => done++);
        let shown = 0, last = performance.now();
        (function tick(now) {
          const dt = Math.min(.1, (now - last) / 1000); last = now;
          shown = Math.min(done / total, shown + dt * .5);
          fg.style.strokeDashoffset = C * (1 - shown);
          pct.textContent = Math.round(shown * 100) + '%';
          if (shown >= 1) { LV.assets.images = imgs; setTimeout(resolve, 450); }
          else requestAnimationFrame(tick);
        })(last);
      });
    }
  };
})();
