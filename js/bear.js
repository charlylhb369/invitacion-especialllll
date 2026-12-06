/* OSITO BLANCO: personaje original en SVG + CSS (sin GIF, sin emoji).
   Partes independientes: cabeza, orejas, ojos, mejillas, brazos, patas, corazón (dos mitades).
   Las secuencias de las 9 transiciones están al final de este archivo. */
(function () {
  const LV = window.LV = window.LV || {};
  const U = LV.util;
  const E = '#ecd3d9', PINK = '#ffc2cd', HP = U.heartPath;
  const LEFT = 'M0 30C-45 -2 -38 -38 -14 -34C-6 -33 0 -26 0 -20Z';
  const RIGHT = 'M0 30C45 -2 38 -38 14 -34C6 -33 0 -26 0 -20Z';

  const SVG = `<svg class="bear-svg" viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="b-legL"><ellipse cx="70" cy="204" rx="25" ry="18" fill="#fff" stroke="${E}" stroke-width="1.5"/><ellipse cx="68" cy="209" rx="11" ry="8" fill="${PINK}"/></g>
  <g class="b-legR"><ellipse cx="130" cy="204" rx="25" ry="18" fill="#fff" stroke="${E}" stroke-width="1.5"/><ellipse cx="132" cy="209" rx="11" ry="8" fill="${PINK}"/></g>
  <g class="b-torso"><ellipse cx="100" cy="156" rx="55" ry="55" fill="#fff" stroke="${E}" stroke-width="1.5"/><ellipse cx="100" cy="166" rx="34" ry="32" fill="#fff4f6"/></g>
  <g class="b-head">
    <g class="b-ears">
      <circle cx="56" cy="30" r="21" fill="#fff" stroke="${E}" stroke-width="1.5"/><circle cx="56" cy="31" r="11" fill="${PINK}"/>
      <circle cx="144" cy="30" r="21" fill="#fff" stroke="${E}" stroke-width="1.5"/><circle cx="144" cy="31" r="11" fill="${PINK}"/>
    </g>
    <ellipse cx="100" cy="62" rx="57" ry="49" fill="#fff" stroke="${E}" stroke-width="1.5"/>
    <ellipse class="b-blush" cx="62" cy="76" rx="10" ry="6" fill="#ff8fa3"/>
    <ellipse class="b-blush" cx="138" cy="76" rx="10" ry="6" fill="#ff8fa3"/>
    <ellipse class="b-muzzle" cx="100" cy="76" rx="22" ry="16" fill="#fff1f3" stroke="${E}" stroke-width="1.2"/>
    <path d="M93 69Q100 65 107 69Q104 77 100 78Q96 77 93 69Z" fill="#4a1a24"/>
    <path d="M100 78V83M100 83Q93 89 88 84M100 83Q107 89 112 84" fill="none" stroke="#4a1a24" stroke-width="2" stroke-linecap="round"/>
    <g class="b-eyes">
      <g class="b-eye"><circle cx="78" cy="56" r="5.4" fill="#1f1418"/><circle cx="79.9" cy="54.1" r="1.8" fill="#fff"/></g>
      <g class="b-eye"><circle cx="122" cy="56" r="5.4" fill="#1f1418"/><circle cx="123.9" cy="54.1" r="1.8" fill="#fff"/></g>
    </g>
    <g class="b-hearteyes">
      <g transform="translate(78 56) scale(.19)" style="--tx:78px;--ty:56px"><path d="${HP}" fill="#ff1f3d"/></g>
      <g transform="translate(122 56) scale(.19)" style="--tx:122px;--ty:56px"><path d="${HP}" fill="#ff1f3d"/></g>
    </g>
  </g>
  <g transform="translate(100 146) scale(1.3)"><g class="b-heart-in">
    <g class="b-inner"><circle cx="0" cy="-8" r="26" fill="#ff1f3d" opacity=".4"/><circle cx="0" cy="-8" r="16" fill="#ff1f3d" opacity=".6"/><circle cx="0" cy="-8" r="6" fill="#fff" opacity=".9"/></g>
    <g class="b-hl"><path d="${LEFT}" fill="#e4102f" stroke="#e4102f" stroke-width=".8"/><path d="M-24 -22Q-27 -12 -21 -5" fill="none" stroke="#ff8fa0" stroke-width="2.6" stroke-linecap="round"/></g>
    <g class="b-hr"><path d="${RIGHT}" fill="#e4102f" stroke="#e4102f" stroke-width=".8"/></g>
  </g></g>
  <g class="b-armL"><ellipse cx="62" cy="152" rx="14" ry="27" transform="rotate(-33 62 152)" fill="#fff" stroke="${E}" stroke-width="1.5"/></g>
  <g class="b-armR"><ellipse cx="138" cy="152" rx="14" ry="27" transform="rotate(33 138 152)" fill="#fff" stroke="${E}" stroke-width="1.5"/></g>
  <g transform="translate(100 146) scale(1.3)"><text class="b-label" x="0" y="2" text-anchor="middle">Siguiente</text></g>
</svg>`;

  const CHAIR = `<svg class="bear-chair" viewBox="0 -110 224 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g fill="#7a0f1f" stroke="#ff3b57" stroke-width="2" stroke-linejoin="round">
    <rect x="168" y="-92" width="12" height="94" rx="5"/><circle cx="174" cy="-94" r="9"/>
    <rect x="54" y="14" width="10" height="44" rx="4"/><rect x="160" y="14" width="10" height="44" rx="4"/>
    <rect x="54" y="38" width="116" height="6" rx="3"/>
    <rect x="44" y="0" width="136" height="15" rx="7"/>
  </g></svg>`;

  const fx = () => document.getElementById('fx');
  function spawnHeart(x, y, size, color, kf, dur, delay) {
    const f = fx(); if (f.childElementCount > 40) return;
    const d = document.createElement('div');
    d.style.cssText = `position:absolute;left:${x - size / 2}px;top:${y - size / 2}px;opacity:0;will-change:transform,opacity`;
    d.innerHTML = U.heartSVG(color, size); f.appendChild(d);
    const a = d.animate(kf, { duration: dur, delay: delay || 0, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' });
    a.onfinish = a.oncancel = () => d.remove();
  }
  const COL = ['#ff1f3d', '#ff6b81', '#ffb3c1'];

  const B = LV.bear = {
    wrap: null, anim: null, chair: null, noteEl: null, idle: false, busy: false,
    init(wrap) {
      this.wrap = wrap;
      wrap.innerHTML = CHAIR + '<div class="bear-anim">' + SVG + '</div><div class="bear-note">I love you <svg viewBox="-40 -42 80 76" width="12" height="11" style="vertical-align:-1px"><path d="' + HP + '" fill="#ff1f3d"/></svg></div>';
      this.anim = wrap.querySelector('.bear-anim');
      this.chair = wrap.querySelector('.bear-chair');
      this.noteEl = wrap.querySelector('.bear-note');
      wrap.style.perspective = '700px';
    },
    rect() { return this.wrap.getBoundingClientRect(); },
    heartCenter() { const r = this.wrap.querySelector('.b-heart-in').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; },
    cls(n, on) { this.wrap.classList.toggle(n, on !== false); },
    async timed(n, ms) { this.cls(n, true); await U.sleep(ms); this.cls(n, false); },
    setBusy(v) { this.busy = v; this.cls('busy', v); },

    /* Corazoncitos alrededor del osito */
    around(n) {
      const r = this.rect();
      for (let i = 0; i < n; i++) {
        const a = U.rand(0, 6.283), s = U.rand(.09, .17) * r.width;
        spawnHeart(r.left + r.width / 2 + Math.cos(a) * r.width * .62, r.top + r.height * .5 + Math.sin(a) * r.height * .55, s, U.pick(COL),
          [{ transform: 'translate(0,0) scale(.3)', opacity: 0 }, { opacity: .95, offset: .25 },
           { transform: `translate(${U.rand(-20, 20)}px,${-U.rand(40, 90)}px) scale(1)`, opacity: 0 }], U.rand(1800, 2600), i * 160);
      }
    },
    /* Lanza corazones desde su corazón */
    throwHearts(n) {
      const c = this.heartCenter(), r = this.rect();
      for (let i = 0; i < n; i++) {
        const dx = -U.rand(60, 340), dy = -U.rand(90, 260), s = U.rand(.1, .18) * r.width;
        spawnHeart(c.x, c.y, s, U.pick(COL),
          [{ transform: 'translate(0,0) scale(.4) rotate(0)', opacity: 1 },
           { transform: `translate(${dx * .7}px,${dy * 1.1}px) scale(1) rotate(${U.rand(-30, 30)}deg)`, opacity: .95, offset: .65 },
           { transform: `translate(${dx}px,${dy * .8}px) scale(.8) rotate(${U.rand(-50, 50)}deg)`, opacity: 0 }], U.rand(1500, 2100), i * 90);
      }
    },
    /* Mensaje "I love you" */
    async note() {
      const n = this.noteEl;
      await U.keep(n, [{ opacity: 0, transform: 'translate(-50%,40%) scale(.2)' }, { opacity: 1, transform: 'translate(-50%,-8%) scale(1.08)', offset: .6 }, { opacity: 1, transform: 'translate(-50%,0) scale(1)' }], { duration: 700, easing: 'cubic-bezier(.2,1.3,.4,1)' });
      await U.sleep(2200);
      await U.keep(n, [{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-30%) scale(.9)' }], { duration: 500 });
      n.style.opacity = 0; n.style.transform = 'translate(-50%,0)';
    },
    startIdle() {
      if (this.idle) return; this.idle = true;
      (async () => {
        while (this.idle) {
          await U.sleep(U.rand(4500, 8000));
          if (!this.idle || this.busy || document.hidden) continue;
          const k = Math.random();
          if (k < .35) this.timed('blushing', 2200); else if (k < .7) this.around(5); else this.note();
        }
      })();
    },
    stopIdle() { this.idle = false; }
  };

  const hop = (h, d) => U.play(B.anim, [
    { transform: 'translateY(0) scale(1,1)' }, { transform: 'translateY(0) scale(1.08,.9)', offset: .15 },
    { transform: `translateY(-${h}%) scale(.95,1.08)`, offset: .5 }, { transform: 'translateY(0) scale(1.08,.92)', offset: .85 },
    { transform: 'translateY(0) scale(1,1)' }], { duration: d || 800, easing: 'ease-out' });

  /* ===== 9 animaciones de transición (capítulo n -> n+1) ===== */
  B.sequences = [
    /* 1 -> 2: pequeño salto de alegría (dos saltitos) */
    async () => { await hop(16, 700); await hop(10, 600); B.around(4); },

    /* 2 -> 3: corre a la derecha, sale de su posición y regresa corriendo (~10 s) */
    async () => {
      const w = B.wrap, r = B.rect(), out = innerWidth - r.left + 60;
      B.cls('running', true);
      await U.play(w, [{ transform: 'translateX(0)' }, { transform: `translateX(${out}px)` }], { duration: 4200, easing: 'cubic-bezier(.5,0,.9,.6)' });
      w.style.visibility = 'hidden'; await U.sleep(1600);
      B.cls('flip', true);                       // regresa mirando hacia la izquierda
      w.style.visibility = 'visible';
      await U.play(w, [{ transform: `translateX(${out}px)` }, { transform: 'translateX(0)' }], { duration: 3800, easing: 'cubic-bezier(.1,.5,.4,1)' });
      B.cls('running', false); B.cls('flip', false);
      await hop(12, 700);
    },

    /* 3 -> 4: saca una silla de detrás de su cuerpo, la coloca y se sienta */
    async () => {
      const c = B.chair;
      await U.keep(c, [{ opacity: 0, transform: 'translate(40%,-12%) scale(.15)' }, { opacity: 1, transform: 'translate(-72%,-4%) scale(1)' }], { duration: 1100, easing: 'cubic-bezier(.2,1.2,.4,1)' });
      await U.sleep(250);
      const p1 = U.keep(c, [{ transform: 'translate(-72%,-4%)' }, { transform: 'translate(0,0)' }], { duration: 900 });
      const p2 = U.play(B.anim, [{ transform: 'translateY(0)' }, { transform: 'translateY(-14%)', offset: .5 }, { transform: 'translateY(0) scale(1.06,.92)', offset: .85 }, { transform: 'translateY(0)' }], { duration: 1100 });
      await Promise.all([p1, p2]);
      B.cls('sitting', true);                    // se queda sentado durante el capítulo 4
    },

    /* 4 -> 5: se levanta (la silla vuelve detrás de él) y abraza su corazón con fuerza */
    async () => {
      B.cls('sitting', false);
      const p1 = hop(14, 900);
      await U.sleep(250);
      await U.keep(B.chair, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(40%,-12%) scale(.15)', opacity: 0 }], { duration: 900 });
      await p1; B.chair.style.transform = ''; B.chair.style.opacity = 0;
      await B.timed('hug', 2700);
    },

    /* 5 -> 6: lanza pequeños corazones */
    async () => {
      B.cls('throw', true); B.cls('blushing', true);
      for (let k = 0; k < 3; k++) { B.throwHearts(5); await U.sleep(520); }
      await U.sleep(500); B.cls('throw', false); B.cls('blushing', false);
    },

    /* 6 -> 7: ojos de corazón y sonrojo */
    async () => {
      B.cls('hearteyes', true); B.cls('blushing', true); B.cls('giggle', true); B.around(7);
      await hop(8, 700); await U.sleep(2300); B.around(5); await U.sleep(600);
      B.cls('hearteyes', false); B.cls('blushing', false); B.cls('giggle', false);
    },

    /* 7 -> 8: giro de emoción */
    async () => {
      await U.play(B.anim, [{ transform: 'translateY(0) rotateY(0deg)' }, { transform: 'translateY(-12%) rotateY(360deg)', offset: .5 }, { transform: 'translateY(0) rotateY(720deg) scale(1.06,.93)', offset: .92 }, { transform: 'translateY(0) rotateY(720deg)' }], { duration: 1700, easing: 'ease-in-out' });
      B.around(5);
    },

    /* 8 -> 9: abraza su corazón con mucha ternura */
    async () => {
      B.cls('hug', true); B.cls('eyes-closed', true); B.cls('blushing', true); B.cls('tender', true);
      B.around(4); await U.sleep(1700); B.around(4); await U.sleep(1700);
      B.cls('hug', false); B.cls('eyes-closed', false); B.cls('blushing', false); B.cls('tender', false);
    },

    /* 9 -> 10: pequeño baile de alegría */
    async () => {
      B.cls('dancing', true); B.cls('blushing', true);
      await U.sleep(900); B.note(); B.around(5);
      await U.sleep(2300); B.cls('dancing', false); B.cls('blushing', false);
      await U.sleep(300);
    }
  ];
})();
