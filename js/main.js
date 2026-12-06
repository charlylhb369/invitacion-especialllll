/* Orquestador de escenas: carga -> viaje de imágenes -> bienvenida -> capítulos -> final. */
(async function () {
  const LV = window.LV, U = LV.util, $ = LV.$;
  try {
    LV.bear.init($('#bearWrap'));
    LV.stars.init();
    await LV.loader.run();                       // escena 1 (progreso real)
    $('#loader').classList.add('out');
    await U.sleep(900);
    $('#loader').style.display = 'none';
    $('#tunnel').style.opacity = 1;
    await LV.tunnel.play();                      // escena 2
    $('#tunnel').style.display = 'none';
    LV.stars.start();                            // escena 3
    const st = $('#stars'); st.style.transition = 'opacity 2.6s ease'; st.style.opacity = 1;
    $('#box').classList.add('show');
    $('#welcome').classList.add('on');
    LV.bear.startIdle();
  } catch (e) { console.error('Error al iniciar la experiencia:', e); }
})();
