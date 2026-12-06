# Un pequeño detalle hecho con cariño — experiencia web romántica

Página 100 % estática (HTML + CSS + JavaScript, sin backend, sin librerías externas, sin módulos ES).

## Ejecutar en Windows
1. Descomprime el ZIP.
2. Doble clic en `index.html` (se abre en Chrome). Funciona también con `file://`.
3. Opcional, servidor local: en la carpeta, `python -m http.server 8000` y abre http://localhost:8000

## Publicar en GitHub Pages
1. Crea un repositorio y sube **el contenido** de esta carpeta (que `index.html` quede en la raíz).
2. Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Todas las rutas son relativas, también vale para Netlify.

## Personalizar
| Qué | Dónde |
|---|---|
| Las 5 imágenes del viaje (PNG/WebP transparente) | `assets/images/` (ver `LEEME.txt`; lista en `js/image-tunnel.js` → `LV.IMAGE_SOURCES`) |
| La canción | `assets/music/cancion.mp3` y/o `cancion.ogg` (bloque `<!-- AQUÍ INSERTAR EL AUDIO PERSONALIZADO -->` en `index.html`) |
| Títulos y textos de los 10 capítulos | `js/chapters.js` |
| Duración del viaje de imágenes | constantes `T_SPAWN`, `T_FADE`, `T_END` en `js/image-tunnel.js` |
| Colores | variables `:root` en `css/main.css` |

Las imágenes actuales son **provisionales** (generadas por código). La música es opcional: sin archivo, todo funciona en silencio.

## Estructura
```
index.html  README.md
css/    main.css  animations.css  responsive.css
js/     utils.js chapters.js audio.js starfield.js bear.js image-tunnel.js loader.js transitions.js main.js
assets/ images/  bear/  music/  fonts/
```

## Notas de diseño
- Fondo `#000000` en todas las escenas; solo hay resplandores rojos.
- Osito: SVG + CSS/WAAPI con partes independientes (cabeza, orejas, ojos, mejillas, brazos, patas, corazón en dos mitades). No hay GIF ni emoji.
- Durante los capítulos el osito es el botón "Siguiente". Se bloquean clics repetidos mientras dura la transición y la animación del osito (la de 2→3 dura ~10 s).
- Rendimiento: canvas con DPR limitado, menos partículas en equipos modestos, `requestAnimationFrame`.
- En la escena final se oculta el botón de música (no debe haber botones).
- Fuentes: pila del sistema (Georgia/Palatino/Segoe UI) para no depender de internet. Si quieres otra, añade un `@font-face` en `css/main.css` apuntando a `assets/fonts/`.
