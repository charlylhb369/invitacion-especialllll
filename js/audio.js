/* Música de fondo: empieza tras pulsar "Comenzar", no se reinicia entre capítulos. */
(function () {
  const LV = window.LV = window.LV || {};
  const a = document.getElementById('bgm');
  const btn = document.getElementById('audioBtn');
  let muted = false, started = false, fadeT = null;
  const TARGET = 0.7;

  function fadeTo(v, ms) {
    clearInterval(fadeT);
    const from = a.volume, t0 = performance.now();
    fadeT = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (v - from) * k));
      if (k >= 1) clearInterval(fadeT);
    }, 50);
  }
  LV.audio = {
    async start() {
      btn.classList.add('on');
      if (started) return;
      started = true;
      a.volume = 0;
      try { await a.play(); if (!muted) fadeTo(TARGET, 2500); }
      catch (e) { /* sin archivo o bloqueado: el proyecto sigue funcionando en silencio */ }
    },
    toggle() {
      muted = !muted;
      btn.classList.toggle('muted', muted);
      if (muted) fadeTo(0, 300); else fadeTo(TARGET, 400);
    },
    hide() { btn.classList.add('gone'); }
  };
  btn.addEventListener('click', () => LV.audio.toggle());
  /* Si falta el archivo, silenciar errores en consola no es posible; el 404 es inocuo. */
})();
