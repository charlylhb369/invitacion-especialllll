/* Navegación por capítulos, transiciones de texto y escena final. */
(function () {
  const LV = window.LV = window.LV || {};
  const U = LV.util, $ = LV.$;
  const el = { box: $('#box'), welcome: $('#welcome'), chapter: $('#chapter'), title: $('#chTitle'), text: $('#chText'), count: $('#chCount'), start: $('#startBtn'), wrap: $('#bearWrap'), ily: $('#iloveyou'), fx: $('#fx') };
  let idx = 0, locked = true, started = false, finalState = false;

  /* FLIP: mueve el osito suavemente entre dos posiciones de maquetación */
  function flip(node, mutate, dur) {
    const a = node.getBoundingClientRect(); mutate(); const b = node.getBoundingClientRect();
    return U.play(node, [
      { transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width},${a.height / b.height})` },
      { transformOrigin: '0 0', transform: 'none' }], { duration: dur, easing: 'cubic-bezier(.65,0,.25,1)' });
  }
  function setWords(t) {
    el.text.textContent = '';
    const frag = document.createDocumentFragment(), words = t.split(/\s+/);
    words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s); if (i < words.length - 1) frag.appendChild(document.createTextNode(' ')); });
    el.text.appendChild(frag);
  }
  async function reveal(i) {
    const c = LV.CHAPTERS[i];
    el.title.textContent = c.title; setWords(c.text);
    el.count.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(LV.CHAPTERS.length).padStart(2, '0');
    el.text.removeAttribute('style');
    const words = Array.from(el.text.children);
    await Promise.all([
      U.keep(el.title, [{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 800 }),
      ...words.map((w, k) => U.keep(w, [{ opacity: 0, transform: 'translateY(8px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], { duration: 600, delay: k * 20, easing: 'ease-out' }))
    ]);
  }
  async function hideText() {
    await Promise.all([
      U.keep(el.title, [{ opacity: 1 }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 650 }),
      U.keep(el.text, [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(6px)', transform: 'translateY(-6px)' }], { duration: 650 })
    ]);
  }

  async function startStory() {
    if (started) return; started = true; el.start.disabled = true;
    if (LV.audio) LV.audio.start();
    el.welcome.classList.remove('on');
    await flip(el.wrap, () => el.box.classList.replace('mode-welcome', 'mode-story'), 1300);
    LV.bear.cls('show-label', true);
    el.chapter.classList.add('on');
    await reveal(0);
    locked = false;
  }

  async function next() {
    if (!started || locked || finalState) return;
    locked = true;
    const B = LV.bear;
    if (idx >= LV.CHAPTERS.length - 1) { await finale(); return; }
    B.setBusy(true); B.stopIdle();
    const seq = B.sequences[idx]().catch(e => console.error(e));
    await hideText(); await reveal(idx + 1);      // ~1.9 s; el osito se anima en paralelo
    await seq;
    idx++; B.setBusy(false); locked = false; B.startIdle();
  }

  /* ---------- ESCENA FINAL ---------- */
  function placeFinal(anim, dur) {
    const w = el.wrap; w.style.transform = '';
    const r = w.getBoundingClientRect();
    const targetH = Math.min(innerHeight * .56, innerWidth * .8 * 1.15), s = targetH / r.height;
    const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight * .6 - (r.top + r.height / 2);
    if (!anim) { w.style.transform = `translate(${dx}px,${dy}px) scale(${s})`; return Promise.resolve(); }
    const m = (f, sc) => `translate(${dx * f}px,${dy * f}px) scale(${1 + (s - 1) * sc})`;
    return U.keep(w, [
      { transform: 'none' }, { transform: 'scale(1.18,.92)', offset: .1 }, { transform: 'scale(1.1)', offset: .2 },
      { transform: m(.12, .2), offset: .38 }, { transform: m(.3, .38), offset: .52 }, { transform: m(.75, .85), offset: .8 }, { transform: m(1, 1) }
    ], { duration: dur, easing: 'ease-in-out' });
  }

  async function finale() {
    finalState = true;
    const B = LV.bear, wrap = el.wrap;
    B.stopIdle(); B.setBusy(true); wrap.style.pointerEvents = 'none'; wrap.style.cursor = 'default';
    // 1-2. desaparecen texto y título, luego el marco y las estrellas
    el.chapter.classList.remove('on');
    await U.sleep(800);
    el.box.classList.add('frame-out');
    const st = $('#stars'); st.style.transition = 'opacity 3.6s linear'; st.style.opacity = 0;
    setTimeout(() => LV.stars.stop(), 3800);
    if (LV.audio) LV.audio.hide();
    await U.sleep(2200);
    el.count.style.display = 'none';

    // 3-7. aparece la poción, el osito la toma y simula beberla
    const br = B.rect(), pw = Math.max(46, br.width * .28), ph = pw * 1.5;
    const potion = document.createElement('div'); potion.className = 'potion';
    potion.style.cssText = `width:${pw}px;height:${ph}px;left:${br.left - pw * 1.3}px;top:${br.top + br.height * .3}px;opacity:0;transform-origin:50% 60%`;
    potion.innerHTML = '<svg viewBox="0 0 60 90"><rect x="22" y="0" width="16" height="9" rx="3" fill="#ffb3c1"/><path class="liquid" d="M10 56C14 50 20 58 30 54C40 50 46 58 52 54C54 64 52 72 48 76C44 84 16 84 12 76C9 72 8 64 10 56Z" fill="#ff1f3d"/><path d="M24 9V30C6 38 4 62 12 76C16 84 44 84 48 76C56 62 54 38 36 30V9Z" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="56" r="2" fill="#fff" opacity=".8"/><path d="M36 12l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#ffb3c1" transform="translate(8 -10) scale(.8)"/></svg>';
    el.fx.appendChild(potion);
    await U.keep(potion, [{ opacity: 0, transform: 'translateY(-140px) scale(.5) rotate(-20deg)' }, { opacity: 1, transform: 'translateY(6px) scale(1.05) rotate(4deg)', offset: .7 }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'ease-out' });
    await U.sleep(500);
    B.cls('drinking', true); await U.sleep(450);
    const m = wrap.querySelector('.b-muzzle').getBoundingClientRect(), pr = potion.getBoundingClientRect();
    const O = { x: pr.left + pr.width / 2, y: pr.top + pr.height * .6 }, T = { x: m.left + m.width * .12, y: m.top + m.height * .75 };
    const tr = th => { const a = th * Math.PI / 180, vx = 0, vy = -pr.height * .6, nx = vx * Math.cos(a) - vy * Math.sin(a), ny = vx * Math.sin(a) + vy * Math.cos(a); return `translate(${T.x - O.x - nx}px,${T.y - O.y - ny}px) rotate(${th}deg)`; };
    await U.keep(potion, [{ transform: 'none' }, { transform: tr(55) }], { duration: 1000 });
    B.cls('gulp', true);
    const liquid = potion.querySelector('.liquid');
    await Promise.all([
      U.keep(potion, [{ transform: tr(55) }, { transform: tr(115) }], { duration: 1600 }),
      U.keep(liquid, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.04)' }], { duration: 1500, delay: 100 })
    ]);
    await U.keep(potion, [{ opacity: 1 }, { opacity: 0, transform: tr(115) + ' scale(.7)' }], { duration: 600 });
    potion.remove(); B.cls('drinking', false); B.cls('gulp', false); B.around(6);
    await U.sleep(400);

    // 8-10. crece progresivamente y se desplaza al centro
    await placeFinal(true, 4800);

    // 11-12. sostiene el corazón y éste se abre en dos
    B.cls('final', true);
    await U.sleep(500);
    const hc = B.heartCenter();
    const ring = document.createElement('div');
    ring.style.cssText = `position:absolute;left:${hc.x - 10}px;top:${hc.y - 10}px;width:20px;height:20px;border:2px solid #ff1f3d;border-radius:50%`;
    el.fx.appendChild(ring);
    U.play(ring, [{ transform: 'scale(1)', opacity: .9 }, { transform: 'scale(16)', opacity: 0 }], { duration: 1500, easing: 'ease-out' }).then(() => ring.remove());
    B.cls('open', true);
    await U.sleep(1100);

    // 13. aparece desde su interior la frase "I LOVE YOU"
    const ily = el.ily; ily.innerHTML = '';
    'I LOVE YOU'.split('').forEach((ch, i) => {
      const s = document.createElement('span');
      if (ch === ' ') s.className = 'sp'; else { s.textContent = ch; if (i >= 2 && i <= 5) s.className = 'love'; }
      ily.appendChild(s);
    });
    ily.style.visibility = 'visible';
    const spans = Array.from(ily.children).filter(s => !s.classList.contains('sp'));
    await Promise.all(spans.map((s, k) => {
      const r = s.getBoundingClientRect();
      const dx = hc.x - (r.left + r.width / 2), dy = hc.y - (r.top + r.height / 2);
      return U.keep(s, [
        { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(.1) rotate(${U.rand(-120, 120)}deg)`, filter: 'blur(10px)' },
        { opacity: 1, transform: 'translate(0,0) scale(1) rotate(0deg)', filter: 'blur(0px)' }
      ], { duration: 1500, delay: k * 110, easing: 'cubic-bezier(.2,1.5,.35,1)' });
    }));
    ily.classList.add('glow');
  }

  addEventListener('resize', () => { if (finalState && el.wrap.style.transform) placeFinal(false); });
  el.start.addEventListener('click', startStory);
  el.wrap.addEventListener('click', () => { if (el.box.classList.contains('mode-story')) next(); });
  el.wrap.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && el.box.classList.contains('mode-story')) { e.preventDefault(); next(); } });
  LV.story = { start: startStory, next, ready: () => started && !locked && !finalState, index: () => idx, finished: () => !!el.ily.classList.contains('glow') };
})();
