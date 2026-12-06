/* Utilidades compartidas. Todo el proyecto usa scripts clásicos (sin módulos ES)
   para que funcione abriendo index.html con doble clic (file://) y en GitHub Pages. */
(function () {
  const LV = window.LV = window.LV || {};
  LV.assets = { images: [] };
  LV.$ = (s, c) => (c || document).querySelector(s);
  LV.util = {
    sleep: ms => new Promise(r => setTimeout(r, ms)),
    rand: (a, b) => a + Math.random() * (b - a),
    pick: arr => arr[Math.floor(Math.random() * arr.length)],
    smooth(a, b, v) { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); },
    isLowEnd: () => (navigator.hardwareConcurrency || 4) <= 4 || Math.min(innerWidth, innerHeight) < 600,
    /* Anima y espera (sin dejar estilos). */
    play(el, kf, opt) {
      try { const a = el.animate(kf, Object.assign({ easing: 'ease-in-out', fill: 'none' }, opt)); return a.finished.catch(() => {}); }
      catch (e) { return Promise.resolve(); }
    },
    /* Anima y deja el estado final aplicado. */
    async keep(el, kf, opt) {
      try {
        const a = el.animate(kf, Object.assign({ easing: 'ease-in-out', fill: 'forwards' }, opt));
        await a.finished;
        try { a.commitStyles(); } catch (e) {}
        a.cancel();
      } catch (e) {}
    },
    heartPath: 'M0 30C-45 -2 -38 -38 -14 -34C-6 -33 0 -26 0 -20C0 -26 6 -33 14 -34C38 -38 45 -2 0 30Z',
    heartSVG(color, size) {
      return '<svg viewBox="-40 -42 80 76" width="' + size + '" height="' + (size * .95) + '" style="display:block;overflow:visible"><path d="' + this.heartPath + '" fill="' + color + '"/></svg>';
    }
  };
})();
