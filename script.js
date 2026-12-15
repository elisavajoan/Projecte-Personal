/* =========================================================
   LES HORES EN EL DISSENY · script.js

   1. Utilidades y datos (se leen del HTML)
   2. Texto "decodificado": cada letra se forma con muchos caracteres
      (como el wordmark de aino.agency), recortados con la forma exacta
      de la tipografía, hasta convertirse en la letra real
   3. El viaje: un pasillo de caracteres, como un escaneo de nube de puntos;
      el suelo son 6.486 caracteres, uno por hora, y se recorre con el scroll (canvas).
      Al final, la entrada a la web
   4. Arranque: datos, modo (viaje o web) y aparición al entrar en pantalla
   ========================================================= */

(() => {
  'use strict';

  /* ---------- 1. Utilidades y datos ---------- */

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

  const TAU = Math.PI * 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const suave = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };

  // 1786.61 -> "1.786,61"
  function formato(n, decimales = 2) {
    const [entero, resto] = n.toFixed(decimales).split('.');
    const conPuntos = entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return decimales ? `${conPuntos},${resto}` : conPuntos;
  }

  // Los datos viven en el HTML (data-horas de cada .programa de la web). Aquí solo se leen.
  const programas = $$('.programa[data-horas]').map(el => ({
    el,
    nombre: el.dataset.nombre,
    horas: parseFloat(el.dataset.horas),
  }));
  const totalHoras = programas.reduce((suma, p) => suma + p.horas, 0);
  const maxHoras = Math.max(...programas.map(p => p.horas));

  /* ---------- 2. Texto decodificado ---------- */

  // Escala de símbolos, de más densos a más claros (es la escala de aino.agency).
  // Cada letra recorre esta escala desde el final (blanco) hasta su propio sitio.
  const RAMPA = '$MBNQØW@&R8GD6S9ÖOH#ÉE5UK0ÄÅA2XP34ZC%VIF17YTJL[]?}{()<>|=+\\/^!";*_:~,\'-.·` ';
  // Las minúsculas usan la misma escala sin números ni símbolos raros
  const RAMPA_MIN = RAMPA.toLowerCase().replace(/[0-9@&#$%()[\]{}|\\/?!;*^]/g, '');

  const VACIO = '​';   // espacio de ancho cero: mantiene la altura de la línea
  const suavizar = e => (e < 0.5 ? 2 * e * e : (4 - 2 * e) * e - 1);   // easeInOutQuad

  function rampaDe(letra) {
    const esMinuscula = letra === letra.toLowerCase() && letra !== letra.toUpperCase();
    const rampa = esMinuscula ? RAMPA_MIN : RAMPA;
    return { rampa, indice: rampa.indexOf(esMinuscula ? letra : letra.toUpperCase()) };
  }

  // Símbolo que se ve durante la aparición (h va de 0 a 1)
  function glifoAparicion(letra, h) {
    const { rampa, indice } = rampaDe(letra);
    if (indice === -1) return letra;                       // acentos y signos fuera de la escala: aparecen directos
    return rampa[Math.floor(lerp(rampa.length, indice, h))] ?? VACIO;
  }

  // Convierte el texto de un elemento en letras sueltas (.let) con ancho fijo
  function preparar(el) {
    const completo = el.textContent.replace(/\s+/g, ' ').trim();

    const nodos = [];
    const recorrido = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = recorrido.nextNode(); n; n = recorrido.nextNode()) nodos.push(n);

    // Copia para lectores de pantalla (lo visual va con aria-hidden)
    const lector = document.createElement('span');
    lector.className = 'sr-only';
    lector.textContent = completo;

    const letras = [];
    for (const nodo of nodos) {
      if (!nodo.textContent.trim()) continue;
      const envoltorio = document.createElement('span');
      envoltorio.setAttribute('aria-hidden', 'true');
      nodo.textContent.replace(/\s+/g, ' ').split(' ').forEach((trozo, i) => {
        if (i > 0) envoltorio.append(' ');
        if (!trozo) return;
        const pal = document.createElement('span');
        pal.className = 'pal';
        for (const c of trozo) {
          const s = document.createElement('span');
          s.className = 'let';
          s.dataset.c = c;
          s.textContent = c;
          pal.append(s);
          letras.push(s);
        }
        envoltorio.append(pal);
      });
      nodo.replaceWith(envoltorio);
    }
    el.prepend(lector);

    fijarAnchos(letras);
    for (const s of letras) {
      s.classList.add('oc');
      s._oc = true;
      s._listo = false;
    }
    el.classList.add('dividido');
  }

  // Muestra u oculta la letra real. La letra siempre está en el DOM: solo cambia su color,
  // así el navegador repinta pero no vuelve a maquetar la línea en cada fotograma.
  function verLetra(s, visible) {
    if (s._oc === !visible) return;
    s._oc = !visible;
    s.classList.toggle('oc', !visible);
  }

  // Mide cada letra y fija su ancho (en em, para que siga siendo fluido).
  // Así la línea no se mueve cuando la letra pasa por símbolos más anchos o más estrechos.
  function fijarAnchos(letras) {
    letras.forEach(s => { s.style.width = ''; });
    const anchos = letras.map(s => s.getBoundingClientRect().width);
    const tamanos = letras.map(s => parseFloat(getComputedStyle(s.parentNode.parentNode).fontSize));
    letras.forEach((s, i) => { s.style.width = (anchos[i] / tamanos[i]) + 'em'; });
  }

  /* Hover. El estado NO depende de los eventos de entrada y salida del ratón (los navegadores
     los disparan de más cuando el texto cambia bajo un puntero quieto): mientras el puntero esté
     sobre un texto, cada fotograma se comprueba dónde está y qué letras tiene debajo. */

  const TEXTO_GRANDE = 40;                  // desde este tamaño (px) la palabra solo se activa con el puntero dentro de ella; en texto fino se deja un margen
  const RETARDO_LETRA = 22;                 // ms entre una letra y la siguiente cuando se deshace una palabra
  const puntero = { x: -1, y: -1, dentro: false };
  let versionScroll = 0;                    // sube con cada scroll: las medidas guardadas dejan de valer
  const evaluadores = new Set();
  let bucleHover = false;

  window.addEventListener('mousemove', e => {
    puntero.x = e.clientX; puntero.y = e.clientY; puntero.dentro = true;
  }, { passive: true, capture: true });
  window.addEventListener('mouseout', e => { if (!e.relatedTarget) puntero.dentro = false; });   // el puntero sale de la ventana
  window.addEventListener('blur', () => { puntero.dentro = false; });
  window.addEventListener('scroll', () => { versionScroll++; }, { passive: true });

  function pasoHover() {
    for (const evaluar of [...evaluadores]) evaluar();
    if (evaluadores.size) requestAnimationFrame(pasoHover);
    else bucleHover = false;
  }
  function despertarHover(evaluar) {
    evaluadores.add(evaluar);
    if (!bucleHover) { bucleHover = true; requestAnimationFrame(pasoHover); }
  }

  function activarGlitch(el) {
    if (sinMovimiento || !window.matchMedia('(hover: hover)').matches) return;
    let medidas = [];                       // una entrada por palabra: sus letras y su caja
    let medidoEn = 0;
    let medidoVersion = -1;
    let margen = 0;
    const retenidas = new Set();            // letras que se mantienen deshechas porque el puntero sigue encima

    const medir = () => {
      medidas = $$('.pal', el).map(p => ({ letras: $$('.let', p), r: p.getBoundingClientRect() }));
      medidoEn = performance.now();
      medidoVersion = versionScroll;
      // el texto fino es difícil de acertar: se deja un pequeño margen alrededor de la palabra
      margen = parseFloat(getComputedStyle(el).fontSize) >= TEXTO_GRANDE ? 0 : 4;
    };

    const soltarTodas = () => {
      for (const s of retenidas) soltarMosaico(el, s);
      retenidas.clear();
    };

    // Se ejecuta en cada fotograma mientras el puntero esté sobre este texto
    const evaluar = () => {
      const bajo = puntero.dentro ? document.elementFromPoint(puntero.x, puntero.y) : null;
      if (!bajo || !el.contains(bajo)) {      // el puntero ya no está sobre el texto
        soltarTodas();
        evaluadores.delete(evaluar);
        return;
      }
      if (!medidas.length || medidoVersion !== versionScroll || performance.now() - medidoEn > 300) medir();

      // La palabra que tienes debajo (si los márgenes de dos se pisan, la de centro más cercano)
      const { x, y } = puntero;
      let activa = null, mejor = Infinity;
      for (const w of medidas) {
        const r = w.r;
        if (x < r.left - margen || x >= r.right + margen || y < r.top - margen || y >= r.bottom + margen) continue;
        const d = Math.abs(x - (r.left + r.width / 2));
        if (d < mejor) { mejor = d; activa = w; }
      }

      // Toda la palabra se deshace a la vez (con un pequeño desfase de una letra a otra) y se mantiene mientras sigas encima
      for (const w of medidas) {
        const dentro = w === activa;
        w.letras.forEach((s, i) => {
          if (retenidas.has(s) && !letraRetenida(el, s)) retenidas.delete(s);   // la animación se acabó o la cambió otra: se vuelve a lanzar si sigue debajo
          if (dentro) {
            if (s._listo && !retenidas.has(s) && glitchMosaico(el, s, Math.min(i * RETARDO_LETRA, 220))) retenidas.add(s);
          } else if (retenidas.has(s)) {
            soltarMosaico(el, s);
            retenidas.delete(s);
          }
        });
      }
    };

    // Los eventos solo sirven para "despertar" la comprobación
    el.addEventListener('mouseenter', () => despertarHover(evaluar));
    el.addEventListener('mousemove', () => despertarHover(evaluar));
  }

  // Si la tipografía llega tarde, se vuelven a medir las letras
  function remedirTodo() {
    fijarAnchos($$('.let'));
    medirMosaicos(mosaicos.filter(m => m.medido));
  }

  /* ---------- 2b. Mosaico ----------
     Todo el texto se forma con muchos caracteres, como el wordmark de aino.agency:
     cada letra se dibuja en un canvas, se divide en una rejilla y cada casilla recibe
     un carácter según lo llena que esté (N = llena, 9, ?, +, - y . = casi vacía).
     Una máscara con la forma exacta de la tipografía recorta los caracteres, así que
     nunca sobresalen del perímetro de la letra.
     Los caracteres aparecen pasando por la escala de símbolos, y cuando la letra
     está formada entra la letra real y el mosaico se deshace. */

  // De más llena a más vacía: [cobertura mínima, carácter]
  const NIVELES_MOSAICO = [[.5, 'N'], [.32, '9'], [.18, '?'], [.08, '+'], [.01, '-']];
  const FUENTE_MOSAICO = '"SF Mono", ui-monospace, Menlo, Consolas, "Liberation Mono", "DejaVu Sans Mono", "Courier New", monospace';
  const FILAS_POR_EM = 16;      // filas de caracteres por cada em de texto (más = caracteres más pequeños)
  const CELDA_MIN = 3.5;        // alto mínimo de una casilla, en px
  const MAX_CELDAS = 36000;
  const PROPORCION = 0.56;      // ancho / alto de una casilla (la de una tipografía monoespaciada)

  // En qué momento (fracción de la duración de la letra) pasa cada cosa
  const FASES = {
    aparicion: { forma: .40, oculta: 0,  letra: .70 },   // se forma el mosaico, entra la letra real, el mosaico se deshace
    glitch:    { forma: .30, oculta: .1, letra: .55, sosten: .46 },   // al pasar el ratón: la letra se descompone, se mantiene mientras el puntero esté encima y se recompone al irse
  };

  const mosaicos = [];
  let bucleMosaicos = false;

  // El canvas va dentro del propio elemento; si es "inline" (un enlace dentro de un párrafo),
  // dentro del primer ascendiente que sea un bloque
  function anfitrionDe(el) {
    let a = el;
    while (a.parentElement && getComputedStyle(a).display === 'inline') a = a.parentElement;
    return a;
  }

  function crearMosaico(el) {
    const lienzo = document.createElement('canvas');
    lienzo.className = 'mosaico';
    lienzo.setAttribute('aria-hidden', 'true');
    const m = {
      el, lienzo, ctx: lienzo.getContext('2d'), anfitrion: null,
      letras: $$('.let', el).map((span, i) => {
        span._idx = i;
        return { span, c: span.dataset.c, anim: null, celdas: [], color: '#fff' };
      }),
      atlas: null, mascara: null, medido: false, celdaW: 1, celdaH: 1, dpr: 1,
    };
    el._mosaico = m;
    mosaicos.push(m);
    return m;
  }

  // Atlas de caracteres: todos los glifos de un lienzo dibujados en una sola imagen (16 × 16 huecos).
  // Copiar siempre desde la misma imagen deja que la tarjeta gráfica agrupe miles de copias
  // en unas pocas operaciones, en lugar de cambiar de imagen en cada carácter.
  function crearAtlas(w, h, pintar) {
    const LADO = 16;
    const lienzo = document.createElement('canvas');
    lienzo.width = w * LADO; lienzo.height = h * LADO;
    const c = lienzo.getContext('2d');
    const huecos = new Map();
    return {
      lienzo, w, h,
      // Posición [x, y] del glifo dentro del atlas (se dibuja la primera vez que se pide)
      hueco(clave, ...datos) {
        let pos = huecos.get(clave);
        if (pos === undefined) {
          if (huecos.size >= LADO * LADO) { c.clearRect(0, 0, lienzo.width, lienzo.height); huecos.clear(); }
          const n = huecos.size;
          pos = [(n % LADO) * w, Math.floor(n / LADO) * h];
          c.save();
          c.beginPath(); c.rect(pos[0], pos[1], w, h); c.clip();
          pintar(c, pos[0], pos[1], ...datos);
          c.restore();
          huecos.set(clave, pos);
        }
        return pos;
      },
    };
  }

  // Mide varios textos a la vez: primero se leen todas las medidas y después se escribe.
  // Así el navegador calcula la maquetación una sola vez, y no una vez por cada texto.
  function medirMosaicos(lista) {
    const datos = lista.map(leerMosaico);
    lista.forEach((m, i) => aplicarMosaico(m, datos[i]));
  }
  function medirMosaico(m) { medirMosaicos([m]); }

  // Lee dónde cae cada letra, dibuja las letras en canvas ocultos (la máscara y el raster
  // para medir) y reparte un carácter por casilla. No toca la página.
  function leerMosaico(m) {
    const { el, letras } = m;
    const caja = el.getBoundingClientRect();
    if (!caja.width || !caja.height) return null;

    const host = anfitrionDe(el);
    const hacerRelativo = getComputedStyle(host).position === 'static';
    const cajaHost = host.getBoundingClientRect();

    // Las letras reales siempre están en su sitio (ocultas solo con el color), así que se miden tal cual
    const rango = document.createRange();
    const medidas = letras.map(l => {
      const cs = getComputedStyle(l.span);
      rango.selectNodeContents(l.span);
      const r = rango.getBoundingClientRect();
      const rs = l.span.getBoundingClientRect();
      return {
        fuente: `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`,
        tam: parseFloat(cs.fontSize), color: cs.color,
        x: r.left - caja.left, arriba: r.top - caja.top, alto: r.height,
        x0: rs.left - caja.left, x1: rs.right - caja.left,
        y0: rs.top - caja.top, y1: rs.bottom - caja.top,
      };
    });

    // El canvas sobresale del texto (rabos de la y, etc.)
    const tamMax = Math.max(...medidas.map(d => d.tam));
    const ext = Math.ceil(tamMax * 0.35);
    const W = Math.ceil(caja.width + ext * 2);
    const H = Math.ceil(caja.height + ext * 2);
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    // Las letras tal cual son: sirven para medir la cobertura y, a doble resolución, de máscara
    const pintar = (cv, escala) => {
      const c = cv.getContext('2d', { willReadFrequently: escala === 1 });
      c.scale(escala, escala);
      c.fillStyle = '#fff';
      c.textBaseline = 'alphabetic';
      letras.forEach((l, i) => {
        const d = medidas[i];
        c.font = d.fuente;
        const ascenso = c.measureText(l.c).fontBoundingBoxAscent ?? d.alto * 0.8;
        c.fillText(l.c, ext + d.x, ext + d.arriba + ascenso);
      });
      return c;
    };
    const crudo = document.createElement('canvas');
    crudo.width = W; crudo.height = H;
    const alfa = pintar(crudo, 1).getImageData(0, 0, W, H).data;
    const mascara = document.createElement('canvas');
    mascara.width = Math.round(W * dpr); mascara.height = Math.round(H * dpr);
    pintar(mascara, dpr);

    // Tamaño de las casillas
    let celdaH = Math.max(CELDA_MIN, tamMax / FILAS_POR_EM);
    const celdasDe = h => (W / (h * PROPORCION)) * (H / h);
    if (celdasDe(celdaH) > MAX_CELDAS) celdaH *= Math.sqrt(celdasDe(celdaH) / MAX_CELDAS);
    const celdaW = celdaH * PROPORCION;
    const cols = Math.ceil(W / celdaW);
    const filas = Math.ceil(H / celdaH);

    // Cobertura de cada casilla = media del alfa de sus píxeles
    const suma = new Float32Array(cols * filas);
    const colDe = new Uint16Array(W);
    for (let x = 0; x < W; x++) colDe[x] = Math.min(cols - 1, Math.floor(x / celdaW));
    for (let y = 0; y < H; y++) {
      const base = Math.min(filas - 1, Math.floor(y / celdaH)) * cols;
      const fila = y * W * 4 + 3;
      for (let x = 0; x < W; x++) suma[base + colDe[x]] += alfa[fila + x * 4];
    }

    // Dónde cae la tinta de cada letra. Con el tracking negativo de los titulares el dibujo sobresale
    // de la caja de la letra (la «D» de «Disseny» invade la caja de la «i»), y esa parte tiene que
    // animarse con su letra y no con la vecina.
    const medidor = document.createElement('canvas').getContext('2d');
    medidas.forEach((d, i) => {
      medidor.font = d.fuente;
      const tm = medidor.measureText(letras[i].c);
      d.tintaI = d.x - tm.actualBoundingBoxLeft;
      d.tintaD = d.x + tm.actualBoundingBoxRight;
      d.conTinta = tm.actualBoundingBoxLeft + tm.actualBoundingBoxRight > 0;
    });

    // Dueño de cada casilla: la letra sobre la que cae (con un poco de margen arriba y abajo)
    const dueno = new Int16Array(cols * filas).fill(-1);
    const filasDe = d => {
      const margen = d.tam * 0.12;
      return [Math.max(0, Math.floor((d.y0 - margen + ext) / celdaH)),
              Math.min(filas - 1, Math.floor((d.y1 + margen + ext) / celdaH))];
    };
    medidas.forEach((d, i) => {
      const c0 = Math.max(0, Math.floor((d.x0 + ext) / celdaW));
      const c1 = Math.min(cols - 1, Math.floor((d.x1 + ext) / celdaW));
      const [f0, f1] = filasDe(d);
      for (let f = f0; f <= f1; f++) for (let c = c0; c <= c1; c++) dueno[f * cols + c] = i;
    });
    // Lo que sobresale de la caja pasa a su letra, siempre que esa zona no sea tinta de la letra vecina
    medidas.forEach((d, i) => {
      if (!d.conTinta) return;
      const c0 = Math.max(0, Math.floor((d.tintaI + ext) / celdaW));
      const c1 = Math.min(cols - 1, Math.floor((d.tintaD + ext) / celdaW));
      const f0 = Math.max(0, Math.floor((d.y0 + ext) / celdaH));
      const f1 = Math.min(filas - 1, Math.floor((d.y1 + ext) / celdaH));
      for (let c = c0; c <= c1; c++) {
        const cx = (c + .5) * celdaW - ext;
        if (cx < d.tintaI || cx > d.tintaD) continue;
        for (let f = f0; f <= f1; f++) {
          const k = f * cols + c;
          const j = dueno[k];
          if (j === i) continue;
          if (j >= 0) {
            const dj = medidas[j];
            const cy = (f + .5) * celdaH - ext;
            if (dj.conTinta && cy >= dj.y0 && cy <= dj.y1 && cx >= dj.tintaI && cx <= dj.tintaD) continue;
          }
          dueno[k] = i;
        }
      }
    });

    const celdas = letras.map(() => []);
    const area = celdaW * celdaH * 255;
    for (let f = 0; f < filas; f++) {
      for (let c = 0; c < cols; c++) {
        const cob = suma[f * cols + c] / area;
        const nivel = NIVELES_MOSAICO.find(([min]) => cob >= min);
        if (!nivel) continue;
        let i = dueno[f * cols + c];
        if (i < 0) {                                  // fuera de todas las letras: la más cercana
          const cx = (c + .5) * celdaW - ext;
          const cy = (f + .5) * celdaH - ext;
          let distMin = Infinity;
          for (let j = 0; j < medidas.length; j++) {
            const d = medidas[j];
            const dx = Math.max(d.x0 - cx, 0, cx - d.x1);
            const dy = Math.max(d.y0 - cy, 0, cy - d.y1);
            const dist = dx * dx + dy * dy;
            if (dist < distMin) { distMin = dist; i = j; }
          }
        }
        celdas[i].push({ c, f, car: nivel[1], r1: Math.random(), r2: Math.random() });
      }
    }

    return {
      host, hacerRelativo, celdas, colores: medidas.map(d => d.color),
      dpr, celdaW, celdaH, mascara, W, H,
      left: caja.left - cajaHost.left - host.clientLeft - ext,
      top: caja.top - cajaHost.top - host.clientTop - ext,
    };
  }

  // Coloca el canvas visible en el mismo sitio que el texto, con el margen extra
  function aplicarMosaico(m, d) {
    if (!d) { m.medido = false; return; }
    if (d.hacerRelativo) d.host.style.position = 'relative';
    if (m.lienzo.parentNode !== d.host) d.host.append(m.lienzo);
    m.anfitrion = d.host;
    m.letras.forEach((l, i) => { l.celdas = d.celdas[i]; l.color = d.colores[i]; });
    m.dpr = d.dpr; m.celdaW = d.celdaW; m.celdaH = d.celdaH; m.mascara = d.mascara;
    const aw = Math.max(1, Math.round(d.celdaW * d.dpr));
    const ah = Math.max(1, Math.round(d.celdaH * d.dpr));
    m.atlas = crearAtlas(aw, ah, (c, x, y, car, color) => {
      c.fillStyle = color;
      c.font = `600 ${ah * 0.92}px ${FUENTE_MOSAICO}`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(car, x + aw / 2, y + ah / 2 + ah * 0.04);
    });
    const lz = m.lienzo;
    lz.width = d.mascara.width; lz.height = d.mascara.height;
    lz.style.width = d.W + 'px'; lz.style.height = d.H + 'px';
    lz.style.left = d.left + 'px';
    lz.style.top = d.top + 'px';
    m.medido = true;
  }

  // Cuando termina la animación se libera la memoria del canvas
  function liberarMosaico(m) {
    if (!m.medido) return;
    m.lienzo.width = 0; m.lienzo.height = 0;
    m.mascara = null; m.atlas = null; m.medido = false;
    m.letras.forEach(l => { l.celdas = []; });
  }

  // Dibuja un fotograma. Devuelve true mientras alguna letra siga animándose.
  function dibujarMosaico(m, ahora) {
    if (!m.medido) return false;
    const { ctx, lienzo, dpr, celdaW, celdaH, atlas } = m;
    const aw = atlas.w, ah = atlas.h, fuente = atlas.lienzo;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, lienzo.width, lienzo.height);
    let activo = false;
    for (const l of m.letras) {
      const a = l.anim;
      if (!a) continue;
      activo = true;
      if (ahora < a.inicio) continue;
      const f = FASES[a.modo];
      let p;
      if (a.modo === 'glitch') {
        // Se queda deshecha (en f.sosten) hasta que el puntero se va; entonces sigue hasta recomponerse
        p = a.soltar == null ? Math.min(f.sosten, (ahora - a.inicio) / a.dur) : a.pFijo + (ahora - a.soltar) / a.dur;
      } else {
        p = (ahora - a.inicio) / a.dur;
      }
      const s = l.span;

      if (p >= 1) {                                   // terminó: queda la letra real
        verLetra(s, true);
        s._listo = true; s._glitch = false; l.anim = null;
        continue;
      }
      // La letra real se esconde mientras se forma el mosaico y vuelve cuando toca
      verLetra(s, p >= f.letra || p < f.oculta);

      for (const k of l.celdas) {
        const edad = (p - k.r1 * f.forma) / .16;                       // la casilla aparece
        if (edad <= 0) continue;
        const funde = f.letra + k.r2 * (1 - f.letra - .12);            // y luego se deshace
        const fase = (p - funde) / .12;
        if (fase >= 1) continue;
        let car = k.car;
        if (edad < 1) car = glifoAparicion(k.car, suavizar(edad));
        else if (fase > 0) car = glifoAparicion(k.car, 1 - fase);
        if (!car || car === VACIO || car === ' ') continue;
        const [sx, sy] = atlas.hueco(l.color + car, car, l.color);
        ctx.drawImage(fuente, sx, sy, aw, ah, Math.round(k.c * celdaW * dpr), Math.round(k.f * celdaH * dpr), aw, ah);
      }
    }
    // La máscara deja los caracteres solo dentro del perímetro de las letras
    if (activo) {
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(m.mascara, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
    return activo;
  }

  function pasoMosaicos() {
    const ahora = performance.now();
    let sigue = false;
    for (const m of mosaicos) {
      if (dibujarMosaico(m, ahora)) sigue = true;
      else liberarMosaico(m);
    }
    if (sigue) requestAnimationFrame(pasoMosaicos);
    else bucleMosaicos = false;
  }

  function arrancarMosaicos() {
    if (bucleMosaicos) return;
    bucleMosaicos = true;
    requestAnimationFrame(pasoMosaicos);
  }

  // Aparición. data-velocidad = ms de retraso entre una letra y la siguiente (la ola de izquierda a derecha);
  // data-duracion = ms que tarda cada letra en formarse
  function decodificar(el, retardo = 0) {
    const m = el._mosaico || crearMosaico(el);
    if (!m.medido) medirMosaico(m);
    const velocidad = parseFloat(el.dataset.velocidad) || 1;
    const duracion = parseFloat(el.dataset.duracion) || 400;
    const inicio = performance.now() + retardo;
    m.letras.forEach((l, i) => {
      l.span._glitch = false;
      if (!m.medido) {                                // texto oculto o sin medidas: se muestra directamente
        verLetra(l.span, true); l.span._listo = true; return;
      }
      verLetra(l.span, false);
      l.span._listo = false;
      l.anim = { modo: 'aparicion', inicio: inicio + i * velocidad, dur: duracion };
    });
    if (m.medido) arrancarMosaicos();
  }

  // Varios textos que empiezan a la vez: se miden todos juntos y después arrancan.
  // retardoDe(el, i) dice cuántos ms espera cada uno.
  function decodificarVarios(els, retardoDe) {
    if (!els.length) return;
    const retardos = els.map(retardoDe);              // lecturas antes de escribir nada
    const ms = els.map(el => el._mosaico || crearMosaico(el));
    medirMosaicos(ms.filter(m => !m.medido));
    els.forEach((el, i) => decodificar(el, retardos[i]));
  }

  // Al pasar el ratón, la letra se descompone en caracteres y se mantiene así mientras el puntero siga encima.
  // Devuelve false si no se pudo (todavía no hay medidas, o la letra aún se está formando).
  function glitchMosaico(el, span, retardo = 0) {
    const m = el._mosaico || crearMosaico(el);
    if (!m.medido) medirMosaico(m);
    const l = m.letras[span._idx];
    if (!m.medido || !l) return false;
    if (l.anim && l.anim.modo === 'aparicion') return false;
    span._glitch = true;
    l.anim = { modo: 'glitch', inicio: performance.now() + retardo, dur: 1000, soltar: null, pFijo: 0 };
    arrancarMosaicos();
    return true;
  }

  // ¿Sigue la letra deshecha por el puntero (animación de glitch sin soltar)?
  function letraRetenida(el, span) {
    const m = el._mosaico;
    const l = m && m.letras[span._idx];
    return !!(l && l.anim && l.anim.modo === 'glitch' && l.anim.soltar == null);
  }

  // El puntero se va: la letra deja de estar retenida y se recompone
  function soltarMosaico(el, span) {
    const m = el._mosaico;
    const l = m && m.letras[span._idx];
    const a = l && l.anim;
    if (!a || a.modo !== 'glitch' || a.soltar != null) return;
    const ahora = performance.now();
    if (ahora < a.inicio) { l.anim = null; span._glitch = false; return; }   // el puntero se fue antes de que le tocara: no llegó a deshacerse
    a.pFijo = Math.min(FASES.glitch.sosten, (ahora - a.inicio) / a.dur);
    a.soltar = ahora;
  }

  // Si cambia el tamaño de la ventana, se vuelve a medir
  let tamanoPrevio = window.innerWidth;
  let esperaTamano;
  window.addEventListener('resize', () => {
    if (window.innerWidth === tamanoPrevio) return;       // en móvil, la barra de direcciones no cuenta
    tamanoPrevio = window.innerWidth;
    clearTimeout(esperaTamano);
    esperaTamano = setTimeout(() => medirMosaicos(mosaicos.filter(m => m.medido)), 200);
  });

  // Cada elemento se anima una sola vez, cuando entra en pantalla (como en aino.agency)
  const observador = new IntersectionObserver(entradas => {
    const nuevos = [];
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      const el = e.target;
      observador.unobserve(el);
      el.classList.add('in');
      if (!sinMovimiento && el.hasAttribute('data-decode')) nuevos.push(el);
    }
    decodificarVarios(nuevos, retardoCascada);
  }, { threshold: 0.2 });

  /* ---------- 3. El viaje ----------
     Toda la primera parte de la web es un viaje en primera persona por un pasillo hecho de
     caracteres, como un escaneo 3D de nube de puntos: paredes y techo orgánicos, con baches,
     agujeros y bordes rotos que se deshacen en la oscuridad, y un camino que hace curvas. El
     suelo del camino son las horas de los datos: 6.486 caracteres, uno por hora real. Cada fila
     es un día de 24 horas (las de la noche, más oscuras), y los días van seguidos. Cada programa
     es un tramo del pasillo, tan largo como sus horas y tan alto como sus horas, y su suelo está
     hecho con las letras de su nombre. Con el scroll la cámara avanza por el pasillo.
     Por el camino flotan palabras hechas de caracteres («fàcil», «6.486 h», el nombre de cada
     programa) y aparecen las paradas de texto. Al final, el cartel «La Importància Del Temps» y
     el botón para entrar en la web. Mientras se avanza deprisa, los caracteres se cifran; el ratón
     los aparta y los descifra. */

  const SEP = 0.25;                                  // distancia entre un día (fila) y el siguiente
  const VISTA = 15;                                  // hasta dónde se ve
  const CERCA = 0.14;                                // más cerca, el carácter ya ha pasado por el lado
  const Z_INICIO = -9;                               // la cámara empieza antes de las horas
  const TAM_HORA = 0.07;                             // tamaño de un carácter del suelo (una hora)
  const SUELO = 0.85;                                // a qué distancia por debajo de la cámara está el suelo
  const ANCHO_HORA = 0.085;                          // separación entre dos horas de un mismo día
  const LLUVIA = ':|!:.|';                           // el polvo que cae, como la arena del reloj
  const TAMS = [10, 20, 40, 80, 160];                // tamaños de los atlas (px): se usa el más cercano
  const ADELANTO = 2.5;

  // El camino serpentea: así se nota que se avanza
  const ejeX = z => 0.95 * Math.sin(z * 0.06) + 0.32 * Math.sin(z * 0.16 + 1.3) + 0.06 * Math.sin(z * 0.5);
  const ejeY = z => 0.22 * Math.sin(z * 0.055 + 0.7) + 0.05 * Math.sin(z * 0.31 + 2);

  // Horas enteras de cada programa, que suman exactamente N
  function repartirHoras(N) {
    const cuantos = programas.map(p => Math.floor(p.horas / totalHoras * N));
    let falta = N - cuantos.reduce((a, b) => a + b, 0);
    programas.map((p, i) => [p.horas / totalHoras * N - cuantos[i], i]).sort((a, b) => b[0] - a[0])
      .forEach(([, i]) => { if (falta > 0) { cuantos[i]++; falta--; } });
    return cuantos;
  }

  // Puntos dentro de un texto (Bricolage Bold Oblique): una rejilla con unos «objetivo» puntos.
  // Devuelve x e y con el ancho del texto = 1 y el centro en 0.
  function puntosDeTexto(lineas, objetivo) {
    const familia = getComputedStyle(document.body).fontFamily;
    const t = 160, interlinea = 0.86;
    const c = document.createElement('canvas');
    const g = c.getContext('2d', { willReadFrequently: true });
    const fuente = `italic 800 ${t}px ${familia}`;
    g.font = fuente;
    const ms = lineas.map(l => g.measureText(l));
    const anchoDe = m => m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    const ancho = Math.ceil(Math.max(...ms.map(anchoDe))) + 8;
    const asc = ms[0].actualBoundingBoxAscent, desc = ms[ms.length - 1].actualBoundingBoxDescent;
    const alto = Math.ceil(asc + desc + (lineas.length - 1) * t * interlinea) + 8;
    c.width = ancho; c.height = alto;
    g.font = fuente;
    g.fillStyle = '#fff';
    let y = 4 + asc;
    lineas.forEach((l, k) => {
      g.fillText(l, (ancho - anchoDe(ms[k])) / 2 + ms[k].actualBoundingBoxLeft, y);
      y += t * interlinea;
    });
    const d = g.getImageData(0, 0, ancho, alto).data;
    const contar = (paso, out) => {
      let n = 0;
      for (let yy = paso / 2; yy < alto; yy += paso) {
        for (let xx = paso / 2; xx < ancho; xx += paso) {
          if (d[(Math.floor(yy) * ancho + Math.floor(xx)) * 4 + 3] <= 127) continue;
          n++;
          if (out) out.push((xx - ancho / 2) / ancho, (yy - alto / 2) / ancho);
        }
      }
      return n;
    };
    let lo = 1, hi = 60;
    for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (contar(m) >= objetivo) lo = m; else hi = m; }
    const pts = [];
    contar(lo, pts);
    return { pts: Float32Array.from(pts), n: pts.length / 2, paso: lo / ancho };
  }

  // ---- El mundo: se calcula una sola vez y lo comparten el viaje y la imagen fija de la web
  let mundo = null;
  function crearMundo() {
    if (mundo) return mundo;
    const N = Math.max(1, Math.round(totalHoras));
    const dias = Math.ceil(N / 24), largo = dias * SEP;
    const cuantos = repartirHoras(N);
    const letra = new Uint16Array(N), brillo = new Float32Array(N);
    const tramos = [];
    let i = 0;
    programas.forEach((p, k) => {
      const letras = p.nombre.toUpperCase().replace(/[^A-Z]/g, '') || '?';
      tramos.push({ k, nombre: p.nombre, z0: i / 24 * SEP, z1: (i + cuantos[k]) / 24 * SEP });
      for (let j = 0; j < cuantos[k]; j++, i++) {
        letra[i] = letras.charCodeAt(Math.floor(Math.random() * letras.length));
        const h = i % 24;                            // hora del día: de 0 a 6 es de noche
        brillo[i] = h < 7 ? 0.32 : (h < 9 || h > 21) ? 0.62 : 1;
      }
    });

    // El recorrido: qué parte del scroll lleva a qué punto del camino. Los tramos cortos (Bridge)
    // reciben algo más de scroll del que les toca, para que se puedan leer.
    const P_TUNEL = 0.2, P_FIN_TUNEL = 0.86, P_SALIDA = 0.93;
    const cartelZ = largo + 10;
    const nodos = [[0, Z_INICIO], [P_TUNEL, 0]];
    const pesos = tramos.map(t => 0.35 / tramos.length + 0.65 * (t.z1 - t.z0) / (tramos[tramos.length - 1].z1 || 1));
    let p = P_TUNEL;
    tramos.forEach((t, k) => {
      t.p0 = p;
      p += pesos[k] * (P_FIN_TUNEL - P_TUNEL);
      t.p1 = p;
      nodos.push([p, t.z1]);
    });
    nodos.push([P_SALIDA, largo + 4], [1, cartelZ - 2.6]);
    // Entre punto y punto, una curva suave que nunca retrocede (Fritsch–Carlson): la cámara cambia
    // de velocidad poco a poco entre un tramo y otro, y al final frena delante del cartel.
    const xs = nodos.map(n => n[0]), ys = nodos.map(n => n[1]), nN = nodos.length;
    const pend = [];
    for (let k = 0; k < nN - 1; k++) pend.push((ys[k + 1] - ys[k]) / (xs[k + 1] - xs[k]));
    const tang = xs.map((_, k) => (k === 0 ? pend[0] : k === nN - 1 ? 0 : (pend[k - 1] + pend[k]) / 2));
    for (let k = 0; k < nN - 1; k++) {
      const a = tang[k] / pend[k], b = tang[k + 1] / pend[k], h = a * a + b * b;
      if (h > 9) { const t = 3 / Math.sqrt(h); tang[k] = t * a * pend[k]; tang[k + 1] = t * b * pend[k]; }
    }
    const camara = q => {
      if (q <= xs[0]) return ys[0];
      if (q >= xs[nN - 1]) return ys[nN - 1];
      let k = 0;
      while (q > xs[k + 1]) k++;
      const h = xs[k + 1] - xs[k], t = (q - xs[k]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * ys[k] + (t3 - 2 * t2 + t) * h * tang[k]
        + (-2 * t3 + 3 * t2) * ys[k + 1] + (t3 - t2) * h * tang[k + 1];
    };
    // Al revés: en qué punto del scroll está la cámara en z (la curva siempre sube, así que se busca)
    const enScroll = z => {
      let lo = 0, hi = 1;
      for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; if (camara(mid) < z) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    };
    tramos.forEach(t => { t.p0 = enScroll(t.z0); t.p1 = enScroll(t.z1); });

    // Las palabras que flotan en el camino, hechas de caracteres
    const palabras = [];
    const palabra = (lineas, z, ancho, objetivo, glifos, grueso = 1.35) => {
      const t = puntosDeTexto(lineas, objetivo);
      const g = new Uint16Array(t.n);
      for (let k = 0; k < t.n; k++) g[k] = glifos.charCodeAt(Math.floor(Math.random() * glifos.length));
      palabras.push({ ...t, z, ancho, glifos: g, tam: t.paso * ancho * grueso });
    };
    palabra(['fàcil'], camara(0.125) + 0.5, 1.5, 700, 'FACIL');
    palabra([formato(totalHoras, 0) + ' h'], camara(0.2) + 0.3, 1.45, 800, '0123456789');
    tramos.forEach(t => {
      palabra([t.nombre], t.z0 + Math.min(2, 0.55 * (t.z1 - t.z0)), t.nombre.length > 8 ? 1.6 : 1.25, 650,
        t.nombre.toUpperCase().replace(/[^A-Z]/g, ''));
    });
    palabra(['La Importància', 'Del Temps'], cartelZ, 2.3, 4200, '#&@%$80', 1.6);
    palabras.sort((a, b) => b.z - a.z);              // de lejos a cerca

    // El polvo: caracteres sueltos en el pasillo, que caen despacio
    const P = 1100, z0p = Z_INICIO - 2, z1p = cartelZ + 4;
    const polvo = { n: P, x: new Float32Array(P), y: new Float32Array(P), z: new Float32Array(P), v: new Float32Array(P), g: new Uint16Array(P) };
    const zs = Array.from({ length: P }, () => z0p + Math.random() * (z1p - z0p)).sort((a, b) => a - b);
    for (let k = 0; k < P; k++) {
      polvo.x[k] = (Math.random() * 2 - 1) * 1.2;
      polvo.y[k] = Math.random();                     // de 0 (arriba) a 1 (el suelo)
      polvo.z[k] = zs[k];
      polvo.v[k] = 0.02 + Math.random() * 0.05;
      polvo.g[k] = LLUVIA.charCodeAt(Math.floor(Math.random() * LLUVIA.length));
    }

    // Ruido suave y siempre igual (para que el pasillo no cambie de una visita a otra)
    const azarFijo = (i, j) => {
      let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
    };
    const ondas = (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
      const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
      const a = azarFijo(i, j), b = azarFijo(i + 1, j), c = azarFijo(i, j + 1), d = azarFijo(i + 1, j + 1);
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
    const ruidoSuave = (x, y) => 0.55 * ondas(x, y) + 0.3 * ondas(x * 2.1 + 5.2, y * 2.1 + 1.3) + 0.15 * ondas(x * 4.3 + 9.1, y * 4.3 + 7.7);
    let semilla = 7;
    const azar = () => { semilla = (Math.imul(semilla, 1103515245) + 12345) | 0; return ((semilla >>> 8) & 0xffff) / 65536; };

    // Los baches del camino: cada hora, un poco más arriba o más abajo y un poco de lado
    const bacheY = new Float32Array(N), bacheX = new Float32Array(N);
    for (let k = 0; k < N; k++) {
      const d = Math.floor(k / 24), h = k % 24;
      bacheY[k] = 0.07 * (ruidoSuave(h * 0.35 + 3, d * 0.22) - 0.5) + 0.012 * (azar() - 0.5);
      bacheX[k] = 0.02 * (azar() - 0.5);
    }

    // El pasillo de cada tramo: tan alto como las horas de su programa (y un poco más ancho)
    const largoMax = Math.max(...tramos.map(t => t.z1 - t.z0)) || 1;
    const medida = (z, fuera, dentro) => {
      let v = fuera;
      for (const t of tramos) {
        const q = (t.z1 - t.z0) / largoMax;
        v += (dentro(q) - fuera) * (suave(t.z0 - 0.9, t.z0 + 0.9, z) - suave(t.z1 - 0.9, t.z1 + 0.9, z));
      }
      return v;
    };
    const altoTecho = z => medida(z, 1.0, q => 0.85 + 1.0 * q);
    const anchoPasillo = z => medida(z, 1.3, q => 1.2 + 0.4 * q);

    // La nube de puntos: anillos con forma de pasillo (suelo plano, paredes y techo redondeados),
    // deformados con ruido, con agujeros y con trozos que salen disparados en los bordes de los agujeros.
    // Al principio el pasillo aparece poco a poco; al final se deshace antes del cartel.
    const zMin = Z_INICIO - 1, zMax = cartelZ + VISTA;
    const nx = [], ny = [], nz = [], nb = [];
    const DZN = 0.125, NT = 96;
    for (let zb = zMin; zb < zMax; zb += DZN) {
      const dens = suave(-7.5, -2, zb) * (1 - suave(cartelZ - 3.4, cartelZ - 1.4, zb));
      if (dens <= 0) continue;
      const techo = altoTecho(zb), ancho = anchoPasillo(zb);
      for (let k = 0; k < NT; k++) {
        if (azar() > dens) continue;
        const th = (k + azar()) / NT * TAU, z = zb + azar() * DZN;
        const c = Math.cos(th), sn = Math.sin(th);
        const b = sn > 0 ? SUELO : techo;              // hacia abajo, el suelo; hacia arriba, el techo
        const r0 = 1 / Math.pow(Math.pow(Math.abs(c / ancho), 3.2) + Math.pow(Math.abs(sn / b), 3.2), 1 / 3.2);
        const n = ruidoSuave(c * 1.8 + z * 0.35 + 11, sn * 1.8 - z * 0.27 + 4);
        const suelo = sn > 0.62;
        let x = c * r0, y = sn * r0;
        if (suelo) {
          // El suelo: con baches pero firme; en el camino de horas no hay puntos (allí están las horas)
          if (z >= -0.2 && z <= largo + 0.2 && Math.abs(x) < 1.06) continue;
          y += 0.06 * (n - 0.5);
        } else {
          // Paredes y techo: orgánicos, con agujeros y bordes rotos
          const hueco = ruidoSuave(c * 2.6 + z * 0.42 + 31, sn * 2.6 + z * 0.18 + 7);
          if (hueco < 0.41) continue;
          let f = 1 + 0.55 * (n - 0.5) + 0.05 * (azar() - 0.5);
          if (hueco < 0.5) f += azar() * azar() * 1.1;  // los bordes del agujero se deshacen hacia fuera
          x *= f; y *= f;
        }
        const luz = suelo ? 0.5 + 0.35 * n : sn < -0.55 ? 0.22 + 0.45 * n : 0.3 + 0.55 * n;
        const brillo = Math.min(1, luz * (0.75 + 0.5 * azar()));
        nx.push(x); ny.push(y); nz.push(z); nb.push(brillo);
      }
    }
    // Ordenados por z, con el primer punto de cada fila del camino (de SEP en SEP)
    const orden = Array.from(nz.keys()).sort((i, j) => nz[i] - nz[j]);
    const nn = orden.length;
    const nube = {
      n: nn, x: new Float32Array(nn), y: new Float32Array(nn), z: new Float32Array(nn), b: new Float32Array(nn),
      r0: Math.floor(zMin / SEP), filas: 0, inicio: null,
    };
    orden.forEach((i, k) => { nube.x[k] = nx[i]; nube.y[k] = ny[i]; nube.z[k] = nz[i]; nube.b[k] = nb[i]; });
    nube.filas = Math.ceil(zMax / SEP) - nube.r0 + 2;
    nube.inicio = new Int32Array(nube.filas + 1);
    for (let r = 0, k = 0; r <= nube.filas; r++) {
      const zr = (nube.r0 + r) * SEP - SEP / 2;        // la fila r va de zr a zr + SEP
      while (k < nn && nube.z[k] < zr) k++;
      nube.inicio[r] = k;
    }

    mundo = { N, dias, largo, letra, brillo, bacheX, bacheY, tramos, palabras, polvo, nube, camara, enScroll, cartelZ };
    return mundo;
  }

  // ---- Una vista del mundo en un canvas: el viaje, o la imagen fija de la web
  function crearVista(lienzo) {
    const ctx = lienzo.getContext('2d');
    const m = crearMundo();
    const CIFRADO = RAMPA_ESCENA.slice(1);
    const azar = s => s.charCodeAt(Math.floor(Math.random() * s.length));
    const ruido = new Uint8Array(m.N), cod = new Uint16Array(m.N);   // parpadeo de cada hora
    let W = 0, H = 0, dpr = 1, F = 1, atlas = [];
    // La rejilla de caracteres donde se pinta la nube de puntos (como el reloj de arena de la entrada)
    const G = { cols: 0, filas: 0, cw: 1, ch: 1, tam: 10, prof: null, luz: null, vineta: null, lineas: null };

    function medir() {
      const r = lienzo.getBoundingClientRect();
      W = r.width; H = r.height;
      if (W < 1 || H < 1) return false;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      F = 0.9 * Math.min(W, H * 1.15);               // la distancia focal
      const tamR = W < 720 ? 8.5 : Math.max(10, Math.min(13.5, W / 108));
      ctx.font = `500 ${tamR}px ${FUENTE_MOSAICO}`;
      G.tam = tamR; G.cw = ctx.measureText('M').width; G.ch = tamR * 1.22;
      G.cols = Math.ceil(W / G.cw); G.filas = Math.ceil(H / G.ch);
      G.prof = new Float32Array(G.cols * G.filas); G.luz = new Float32Array(G.cols * G.filas);
      // Hacia los bordes de la pantalla la nube se apaga (allí están la cabecera, el logo y el marcador)
      G.vineta = new Float32Array(G.cols * G.filas);
      for (let f = 0; f < G.filas; f++) {
        for (let c = 0; c < G.cols; c++) {
          const ex = ((c + 0.5) / G.cols - 0.5) * 2, ey = ((f + 0.5) / G.filas - 0.5) * 2;
          G.vineta[f * G.cols + c] = (1 - 0.5 * suave(0.75, 1.3, Math.sqrt(ex * ex * 0.8 + ey * ey))) * (1 - 0.6 * suave(-0.8, -0.95, ey));
        }
      }
      // Una línea de texto por fila y por gris: la fuente es monoespaciada, así cada carácter cae en su casilla
      G.lineas = [0, 1, 2].map(() => new Uint16Array(G.cols));
      atlas = TAMS.map(B => ({
        B, tabla: new Int32Array(256).fill(-1),
        atlas: crearAtlas(B, B, (c, x, y, codigo) => {
          c.fillStyle = '#fff';
          c.font = `500 ${B * 0.9}px ${FUENTE_MOSAICO}`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(String.fromCharCode(codigo), x + B / 2, y + B / 2 + B * 0.04);
        }),
      }));
      return true;
    }

    // Un punto («·») se pinta como un cuadradito: es lo mismo que el carácter y cuesta mucho menos
    function punto(X, Y, s, a) {
      a = Math.round(a * 48) / 48;
      if (a !== alfa) { ctx.globalAlpha = a; alfa = a; }
      const T = Math.max(1, s * 0.13 * dpr);
      ctx.fillRect(X * dpr - T / 2, Y * dpr - T / 2, T, T);
    }

    // Copia un carácter del atlas más parecido a su tamaño
    let alfa = 1;
    function glifo(c, X, Y, s, a) {
      const T = s * dpr;
      let b = 0;
      while (b < TAMS.length - 1 && TAMS[b] < T) b++;
      const at = atlas[b];
      if (c > 255) c = 63;
      let k = at.tabla[c];
      if (k < 0) { const [sx, sy] = at.atlas.hueco(c, c); k = at.tabla[c] = sx | (sy << 16); }
      a = Math.round(a * 48) / 48;
      if (a !== alfa) { ctx.globalAlpha = a; alfa = a; }
      ctx.drawImage(at.atlas.lienzo, k & 0xffff, k >>> 16, at.B, at.B, X * dpr - T / 2, Y * dpr - T / 2, T, T);
    }

    // e = { z, ahora, px, py (puntero, o -1e4), par: {x, y} (paralaje), velocidad, quieto }
    function pintar(e) {
      if (!W) return;
      const cz = e.z, ahora = e.ahora;
      const camX = ejeX(cz) + e.par.x * 0.22, camY = ejeY(cz) + e.par.y * 0.16;
      // La cámara se inclina un poco en las curvas
      const giro = Math.max(-0.2, Math.min(0.2, (ejeX(cz) - ejeX(cz + 2)) * 0.4)) + e.par.x * 0.03;
      const cg = Math.cos(giro), sg = Math.sin(giro);
      const W2 = W / 2, H2 = H / 2;
      const cifra = e.quieto ? 0 : Math.min(0.12, e.velocidad * 0.01);    // el polvo y las palabras, deprisa, se cifran
      const R = W < 720 ? 70 : 110, R2 = R * R;
      const px = e.px, py = e.py;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1; alfa = 1;
      ctx.fillStyle = '#fff';
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);

      // Proyecta un punto del mundo y lo dibuja (devuelve false si no se ve)
      const dibujar = (x, y, z, tam, c, brillo, propio) => {
        const dz = z - cz;
        if (dz < CERCA || dz > VISTA) return;
        if (brillo > 1) brillo = Math.min(1, (5.5 - dz) / 2);   // las palabras aparecen al acercarse
        if (brillo <= 0) return;
        const inv = F / dz;
        const sx = (x - camX) * inv, sy = (y - camY) * inv;
        let X = W2 + sx * cg - sy * sg, Y = H2 + sx * sg + sy * cg;
        const s = Math.min(170, tam * inv);
        if (s < 1 || X < -s || X > W + s || Y < -s || Y > H + s) return;
        let a = brillo * Math.min(1, (VISTA - dz) / (VISTA * 0.55)) * Math.min(1, (dz - CERCA) / 0.5);
        if (a < 0.03) return;
        if (!e.quieto) {
          if (propio >= 0) { if (ruido[propio]) { ruido[propio]--; c = cod[propio]; } }
          else if (cifra && Math.random() < cifra) c = azar(CIFRADO);
          // Cerca del puntero: se apartan y se descifran
          const dx = X - px, dy = Y - py, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const dist = Math.sqrt(d2) || 1, f = 1 - dist / R;
            X += dx / dist * f * f * R * 0.5; Y += dy / dist * f * f * R * 0.5;
            if (Math.random() < 0.4) c = azar(CIFRADO);
            a = Math.max(a, 0.9);
          }
        }
        if (c === 183) punto(X, Y, s, a); else glifo(c, X, Y, s, a);
      };

      // Unos cuantos caracteres del camino parpadean
      if (!e.quieto) {
        const cuantas = 30 + Math.min(260, e.velocidad * 26);       // deprisa, más horas cifradas
        for (let n = 0; n < cuantas; n++) {
          const i = Math.floor(Math.random() * m.N);
          ruido[i] = 3 + Math.floor(Math.random() * 8);
          cod[i] = azar(CIFRADO);
        }
      }

      // 1 · El polvo del pasillo (cae despacio hasta el suelo y vuelve a empezar arriba)
      const P = m.polvo;
      for (let k = 0; k < P.n; k++) {
        const z = P.z[k];
        if (z < cz + CERCA) continue;
        if (z > cz + VISTA) break;
        const caida = e.quieto ? 0 : (ahora / 1000) * P.v[k];
        const y = ((P.y[k] + caida) % 1) * (SUELO + 1) - 1;
        dibujar(P.x[k] + ejeX(z), y + ejeY(z), z, 0.05, P.g[k], 0.45, -1);
      }

      // 2 · La nube de puntos del pasillo, en la rejilla de caracteres. Cada casilla se queda con el
      // punto más cercano (así las paredes tapan lo que hay detrás y se ven sólidas); de cerca, un
      // punto ocupa varias casillas. El carácter sale de la luz: «.» apagado, «N» encendido.
      const M = m.nube;
      G.prof.fill(1e9); G.luz.fill(0);
      const kIni = M.inicio[Math.max(0, Math.floor((cz + CERCA) / SEP) - M.r0)];
      const kFin = M.inicio[Math.min(M.filas, Math.max(0, Math.floor((cz + VISTA) / SEP) - M.r0 + 1))];
      const cols = G.cols, filas = G.filas;
      let filaK = -1, ex = 0, ey = 0;
      for (let k = kIni; k < kFin; k++) {
        const z = M.z[k], dz = z - cz;
        if (dz < CERCA || dz > VISTA) continue;
        const fk = Math.round(z / SEP);                 // el eje del camino, una vez por fila
        if (fk !== filaK) { filaK = fk; ex = ejeX(fk * SEP); ey = ejeY(fk * SEP); }
        const inv = F / dz;
        const sx = (ex + M.x[k] - camX) * inv, sy = (ey + M.y[k] - camY) * inv;
        const X = W2 + sx * cg - sy * sg, Y = H2 + sx * sg + sy * cg;
        const col = Math.floor(X / G.cw), fil = Math.floor(Y / G.ch);
        const rx = Math.min(3, Math.floor(0.045 * inv / G.cw)), ry = Math.min(2, Math.floor(0.045 * inv / G.ch));
        if (col < -rx || col >= cols + rx || fil < -ry || fil >= filas + ry) continue;
        // La luz: la del punto, que se apaga con la distancia (como una linterna) y con la niebla
        const luz = M.b[k] * Math.min(1, (VISTA - dz) / (VISTA * 0.55)) * Math.min(1, (dz - CERCA) / 0.4) * Math.min(1, Math.pow(2.3 / dz, 0.8));
        const f0 = Math.max(0, fil - ry), f1 = Math.min(filas - 1, fil + ry);
        const c0 = Math.max(0, col - rx), c1 = Math.min(cols - 1, col + rx);
        for (let f = f0; f <= f1; f++) {
          for (let q = f * cols + c0, qf = f * cols + c1; q <= qf; q++) {
            if (dz >= G.prof[q]) continue;
            // Cada casilla, un poco distinta, para que un punto grande no repita el mismo carácter;
            // y algunas, vacías, para que de cerca la pared sea porosa como un escaneo
            let v = Math.imul(k ^ Math.imul(q, -1640531535), -2048144789);
            v = Math.imul(v ^ (v >>> 13), -1028477387);
            v = ((v ^ (v >>> 16)) >>> 0) / 4294967296;
            G.prof[q] = dz; G.luz[q] = (rx > 1 && v < 0.25) ? 0 : luz * (0.8 + 0.4 * v);
          }
        }
      }
      // Se pinta fila a fila: una línea de texto por cada gris (apagado, medio y encendido), con espacios
      // donde no hay nada. Cerca del puntero, los caracteres se cifran y se encienden.
      const rampa = RAMPA_ESCENA, NR = rampa.length - 1;
      const pr = R * 0.8, pr2 = pr * pr;
      const conPuntero = !e.quieto && px > -1e3;
      const GRISES = ['#575757', '#9e9e9e', '#ffffff'];
      ctx.globalAlpha = 1; alfa = 1;
      ctx.font = `500 ${G.tam * dpr}px ${FUENTE_MOSAICO}`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const [L0, L1, L2] = G.lineas, Ls = G.lineas;
      const textos = [[], [], []];
      for (let f = 0; f < filas; f++) {
        L0.fill(32); L1.fill(32); L2.fill(32);
        let hay0 = false, hay1 = false, hay2 = false;
        const dy = (f + 0.5) * G.ch - py, dy2 = dy * dy;
        for (let cc = 0, q = f * cols; cc < cols; cc++, q++) {
          const l = G.luz[q] * G.vineta[q];
          if (l < 0.12) continue;
          let nivel = l < 0.25 ? 0 : l < 0.5 ? 1 : 2;
          let c = rampa.charCodeAt(Math.max(1, Math.min(NR, Math.round(Math.pow(l, 0.95) * NR))));
          if (conPuntero && dy2 < pr2) {
            const dx = (cc + 0.5) * G.cw - px;
            if (dx * dx + dy2 < pr2) { nivel = 2; c = azar(CIFRADO); }
          }
          if (cifra && Math.random() < cifra) c = azar(CIFRADO);
          Ls[nivel][cc] = c;
          if (nivel === 0) hay0 = true; else if (nivel === 1) hay1 = true; else hay2 = true;
        }
        if (hay0) textos[0].push(f, String.fromCharCode.apply(null, L0));
        if (hay1) textos[1].push(f, String.fromCharCode.apply(null, L1));
        if (hay2) textos[2].push(f, String.fromCharCode.apply(null, L2));
      }
      for (let nivel = 0; nivel < 3; nivel++) {
        ctx.fillStyle = GRISES[nivel];
        const t = textos[nivel];
        for (let i = 0; i < t.length; i += 2) ctx.fillText(t[i + 1], 0, Math.round((t[i] + 0.5) * G.ch * dpr));
      }
      ctx.fillStyle = '#fff';

      // 3 · El camino de horas y las palabras, fila a fila (de lejos a cerca)
      const rLejos = Math.min(M.r0 + M.filas - 1, Math.floor((cz + VISTA) / SEP));
      const rCerca = Math.max(M.r0, Math.floor((cz + CERCA) / SEP));
      let w = 0;
      const pal = m.palabras;
      const palabrasHasta = zLimite => {
        while (w < pal.length && pal[w].z > zLimite) {
          const p = pal[w++];
          const ox = ejeX(p.z), oy = ejeY(p.z) - 0.18;
          for (let k = 0; k < p.n; k++) {
            dibujar(ox + p.pts[2 * k] * p.ancho, oy + p.pts[2 * k + 1] * p.ancho, p.z, p.tam, p.glifos[k], 2, -1);
          }
        }
      };
      for (let r = rLejos; r >= rCerca; r--) {
        const z = r * SEP;
        palabrasHasta(z);
        const ox = ejeX(z), suelo = ejeY(z) + SUELO;
        // El suelo del camino: las 24 horas del día (fuera de los datos, un suelo de puntos apagado)
        if (r >= 0 && r < m.dias) {
          for (let h = 0; h < 24; h++) {
            const i = r * 24 + h;
            if (i >= m.N) break;
            dibujar(ox + (h - 11.5) * ANCHO_HORA + m.bacheX[i], suelo + m.bacheY[i], z, TAM_HORA, m.letra[i], m.brillo[i], i);
          }
        }
      }
      palabrasHasta(-Infinity);
      ctx.globalAlpha = 1; alfa = 1;
    }

    return { medir, pintar, mundo: m };
  }

  // ---- El viaje: el scroll mueve la cámara, aparecen las paradas y se actualiza el marcador
  let viaje = null;
  function iniciarViatge() {
    const seccion = $('#viatge');
    if (!seccion || !programas.length || viaje) return;
    const escena = $('.viatge__escena', seccion);
    const lienzo = $('.viatge__lienzo', escena);
    const vista = crearVista(lienzo);
    const m = vista.mundo;
    const pantallaFinal = crearPantallaFinal();

    // Cuándo se ve cada parada (fracción del recorrido)
    const paradas = $$('.parada', escena).map(el => {
      const nombre = el.dataset.parada, prog = el.dataset.programa;
      let de = 0, a = 0;
      if (nombre === 'inici') { de = -1; a = 0.045; }
      else if (nombre === 'pregunta') { de = 0.06; a = 0.12; }
      else if (nombre === 'hores') { de = 0.135; a = 0.205; }
      else if (nombre === 'dies') { de = 0.87; a = 0.925; }
      else if (nombre === 'final') { de = 0.945; a = 2; }
      else if (prog) {
        const t = m.tramos.find(x => x.nombre === prog);
        if (t) { de = Math.max(0.215, m.enScroll(t.z0 - ADELANTO)); a = m.enScroll(t.z1 - ADELANTO) - 0.003; }
      }
      return { el, de, a, textos: $$('[data-decode]', el), visible: false };
    });

    const marca = n => $(`[data-marca="${n}"]`, escena);
    const mDia = marca('dia'), mHora = marca('hora'), mBarra = marca('barra'), mProg = marca('programa'), mTotal = marca('total');
    if (mTotal) mTotal.textContent = String(m.N);
    let ultimoMarcador = '';
    function marcador(cz) {
      const horas = Math.max(0, Math.min(m.N, Math.round(cz / SEP * 24)));
      const tramo = m.tramos.find(t => cz + ADELANTO >= t.z0 && cz + ADELANTO < t.z1);
      const llenas = Math.round(horas / m.N * 20);
      const clave = horas + '·' + (tramo ? tramo.k : -1);
      if (clave === ultimoMarcador) return;
      ultimoMarcador = clave;
      mDia.textContent = String(Math.min(m.dias - 1, Math.floor(horas / 24))).padStart(3, '0');
      mHora.textContent = String(horas).padStart(4, '0');
      mBarra.textContent = '[' + '='.repeat(llenas) + '·'.repeat(20 - llenas) + ']';
      mProg.textContent = tramo ? tramo.nombre.toUpperCase() : (cz + ADELANTO >= m.largo ? 'FI' : ' ');
    }

    function mostrarParadas(p) {
      const nuevas = [];
      for (const q of paradas) {
        const ver = p >= q.de && p <= q.a;
        if (ver === q.visible) continue;
        q.visible = ver;
        q.el.classList.toggle('visible', ver);
        if (ver && !sinMovimiento) nuevas.push(...q.textos);
        const nombre = q.el.dataset.parada;
        if (nombre === 'inici') seccion.classList.toggle('al-inici', ver);
        // Al llegar al final sale la pantalla de la cabeza de caracteres; si se vuelve a subir, se va
        if (nombre === 'final' && pantallaFinal) { if (ver) pantallaFinal.mostrar(); else pantallaFinal.ocultar(); }
      }
      if (nuevas.length) decodificarVarios(nuevas, (el, i) => i * 140);
    }

    // Qué parte del viaje se ha recorrido según el scroll
    const progreso = () => {
      const max = seccion.offsetHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, (window.scrollY - seccion.offsetTop) / max)) : 0;
    };

    // El puntero (solo ratón: en el móvil, el dedo hace scroll)
    const raton = { x: -1e4, y: -1e4, t: -1e4 };
    const par = { x: 0, y: 0 };
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      raton.x = e.clientX; raton.y = e.clientY; raton.t = performance.now();
    }, { passive: true });

    let pR = progreso(), zPrevia = m.camara(pR), velocidad = 0, avance = 0, salida = null;
    let enPantalla = true, corriendo = false, previo = 0, terminado = false;

    function cuadro(ahora) {
      if (!enPantalla || terminado) { corriendo = false; return; }
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      const objetivo = progreso();
      pR = Math.abs(objetivo - pR) < 0.00002 ? objetivo : lerp(pR, objetivo, 1 - Math.exp(-dt * 4));
      let z = m.camara(pR);
      // Al entrar en la web desde el final, la cámara se asienta en el cartel (la portada es esta misma
      // pantalla). Si se salta el viaje a medias, la cámara se lanza hacia delante y la escena se funde.
      if (salida && salida.final) {
        const u = Math.min(1, (ahora - salida.t0) / 650);
        pR = salida.desde + (1 - salida.desde) * (1 - Math.pow(1 - u, 3));
        z = m.camara(pR);
      } else if (salida) {
        const u = Math.min(1, (ahora - salida.t0) / 950);
        z += 9 * u * u * u;
      }
      avance = lerp(avance, (z - zPrevia) / dt, 1 - Math.exp(-dt * 6));   // con signo: hacia atrás es negativo
      velocidad = Math.abs(avance);
      zPrevia = z;
      const conRaton = ahora - raton.t < 3000;
      par.x = lerp(par.x, conRaton ? (raton.x / window.innerWidth - 0.5) * 2 : 0, 1 - Math.exp(-dt * 2));
      par.y = lerp(par.y, conRaton ? (raton.y / window.innerHeight - 0.5) * 2 : 0, 1 - Math.exp(-dt * 2));
      vista.pintar({ z, ahora, px: conRaton ? raton.x : -1e4, py: conRaton ? raton.y : -1e4, par, velocidad, quieto: false });
      if (!salida) { mostrarParadas(pR); marcador(z); }
      else if (!salida.hecha && ahora - salida.t0 >= (salida.final ? 650 : 950)) {
        salida.hecha = true;
        salida.fin(salida.final ? { par: { x: par.x, y: par.y } } : null);
      }
      requestAnimationFrame(cuadro);
    }
    function arrancar() {
      if (corriendo || terminado || sinMovimiento) return;
      corriendo = true;
      previo = performance.now();
      requestAnimationFrame(cuadro);
    }

    // Sin movimiento: la cámara salta de parada en parada, sin volar ni girar
    let quietaPrevia = null;
    function repintarQuieto() {
      if (terminado) return;
      const p = progreso();
      let q = paradas[0];
      for (const x of paradas) if (x.de <= p && x.de >= q.de) q = x;
      const ancla = q.de < 0 ? 0 : q.a > 1 ? 1 : (q.de + q.a) / 2;   // el final, en el cartel: igual que la portada
      mostrarParadas(ancla);
      if (q === quietaPrevia) return;
      quietaPrevia = q;
      const z = m.camara(ancla);
      vista.pintar({ z, ahora: 0, px: -1e4, py: -1e4, par: { x: 0, y: 0 }, velocidad: 0, quieto: true });
      marcador(z);
    }

    new ResizeObserver(() => {
      if (!vista.medir()) return;
      if (sinMovimiento) { quietaPrevia = null; repintarQuieto(); }
    }).observe(escena);
    new IntersectionObserver(([e]) => {
      enPantalla = e.isIntersecting;
      if (enPantalla) arrancar();
    }).observe(seccion);

    vista.medir();
    if (sinMovimiento) {
      window.addEventListener('scroll', () => requestAnimationFrame(repintarQuieto), { passive: true });
      repintarQuieto();
    } else {
      arrancar();
    }

    viaje = {
      // Salida hacia la web. Desde el final: la cámara se asienta en el cartel y se pasa a la portada,
      // que es la misma pantalla. Si se salta a medias: la cámara se lanza hacia delante y se funde a negro.
      salir(fin) {
        if (sinMovimiento || !corriendo) { terminado = true; fin(null); return; }
        const final = paradas.some(q => q.el.dataset.parada === 'final' && q.visible);
        seccion.classList.add(final ? 'asentando' : 'saliendo');
        salida = { t0: performance.now(), final, desde: pR, fin: estado => { terminado = true; fin(estado); }, hecha: false };
      },
    };
  }

  // ---- La portada de la web: la misma pantalla del final del viaje
  // La cámara está donde acaba el viaje, delante del cartel, al final del pasillo. El polvo cae y los
  // caracteres se apartan del ratón. Al bajar hacia Investigació, la cámara atraviesa el cartel.
  // desde = { par } si se viene del final del viaje: sigue igual, sin corte.
  let portadaIniciada = false;
  function iniciarPortada(desde) {
    const seccion = $('#portada');
    const lienzo = seccion && $('.portada__lienzo', seccion);
    if (!lienzo || !programas.length || portadaIniciada) return;
    portadaIniciada = true;
    const vista = crearVista(lienzo);
    const z0 = vista.mundo.camara(1);
    const quieta = { z: z0, ahora: 0, px: -1e4, py: -1e4, par: { x: 0, y: 0 }, velocidad: 0, quieto: true };

    if (sinMovimiento) {
      new ResizeObserver(() => { if (vista.medir()) vista.pintar(quieta); }).observe(seccion);
      return;
    }

    const raton = { x: -1e4, y: -1e4, t: -1e4 };
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      raton.x = e.clientX; raton.y = e.clientY; raton.t = performance.now();
    }, { passive: true });

    const par = desde ? desde.par : { x: 0, y: 0 };
    let paso = 0, pasoPrevio = 0, avance = 0;
    let enPantalla = true, corriendo = false, previo = 0;

    // Cuánto se ha bajado desde la portada (0 arriba, 1 cuando ya no se ve)
    const bajada = () => Math.min(1, Math.max(0, window.scrollY / Math.max(1, seccion.offsetHeight)));

    function cuadro(ahora) {
      if (!enPantalla) { corriendo = false; return; }
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      paso = lerp(paso, bajada(), 1 - Math.exp(-dt * 6));
      const z = z0 + 3.2 * paso * paso;
      avance = lerp(avance, (z - pasoPrevio) / dt, 1 - Math.exp(-dt * 6));
      pasoPrevio = z;
      const conRaton = ahora - raton.t < 3000;
      const arriba = lienzo.getBoundingClientRect().top;
      par.x = lerp(par.x, conRaton ? (raton.x / window.innerWidth - 0.5) * 2 : 0, 1 - Math.exp(-dt * 2));
      par.y = lerp(par.y, conRaton ? (raton.y / window.innerHeight - 0.5) * 2 : 0, 1 - Math.exp(-dt * 2));
      vista.pintar({
        z, ahora, par, velocidad: Math.abs(avance), quieto: false,
        px: conRaton ? raton.x : -1e4, py: conRaton ? raton.y - arriba : -1e4,
      });
      requestAnimationFrame(cuadro);
    }
    function arrancar() {
      if (corriendo) return;
      corriendo = true;
      previo = performance.now();
      requestAnimationFrame(cuadro);
    }

    new ResizeObserver(() => { if (vista.medir() && !corriendo) arrancar(); }).observe(seccion);
    new IntersectionObserver(([e]) => {
      enPantalla = e.isIntersecting;
      if (enPantalla) arrancar();
    }).observe(seccion);

    // Se pinta ya, en este mismo fotograma: así no hay ni un fotograma negro al pasar del viaje
    vista.medir();
    pasoPrevio = z0 + 3.2 * Math.pow(bajada(), 2);
    paso = bajada();
    vista.pintar({ z: pasoPrevio, ahora: performance.now(), par, velocidad: 0, quieto: false, px: -1e4, py: -1e4 });
    arrancar();
  }

  // ---- La imagen fija del pasillo en la web (sección Conceptualització)
  function iniciarTunelQuieto() {
    const caja = $('.concepte__tunel');
    if (!caja || !programas.length) return;
    const vista = crearVista($('canvas', caja));
    const pintar = () => {
      if (!vista.medir()) return;
      vista.pintar({ z: 31.3, ahora: 0, px: -1e4, py: -1e4, par: { x: 0, y: 0 }, velocidad: 0, quieto: true });
    };
    new ResizeObserver(pintar).observe(caja);
  }

  /* ---------- 3b. Pantalla de entrada ----------
     Como en aino.agency: una barra de «=» que se llena, una figura 3D hecha de números
     y letras (aquí, desde el 15/12, una cabeza calva de maniquí robot) que se mueve con el ratón, y no se pasa a la web
     hasta hacer clic. Al hacer clic, la figura se deshace de arriba abajo y la portada
     se va formando detrás, en cascada. */

  const RAMPA_ESCENA = ' .-:/+=<>!?I73254689ON';   // de más claro a más denso
  const ONDA_MS = 1900;                            // lo que tarda el frente de la cascada en cruzar la pantalla
  const ONDA_BANDA = 14;                           // filas de caracteres sueltos que van delante del frente
  let cascada = null;                              // { t0, ms, filas, ch, banda } mientras dura la cascada

  // Cuándo (ms desde ahora) llega el frente de la cascada a la altura de un elemento
  function retardoCascada(el) {
    if (!cascada) return 0;
    const fila = Math.max(0, el.getBoundingClientRect().top) / cascada.ch;
    return Math.max(0, cascada.t0 + (fila / (cascada.filas + cascada.banda)) * cascada.ms - performance.now());
  }

  /* La cabeza de caracteres (desde el 15/12, en lugar del reloj de arena): una cabeza calva de maniquí
     robot, sin ojos ni cara, con cuello y hombros. Se calcula con una función de distancia
     (elipsoides fundidos) y se recorre un rayo por casilla; la luz decide el carácter y el gris.
     Las únicas marcas son de robot: una junta que pasa por encima de la cabeza de oreja a oreja,
     dos anillos en el cuello y un disco en lugar de cada oreja.
     dibujar(rejilla, giro, inclina, mitad):
       rejilla = { cols, filas, cw, ch, celdas, tono, nTonos }   (tono: 0 = vacío, 1..nTonos de oscuro a claro)
       giro    = giro sobre su eje (radianes), inclina = cabeceo arriba y abajo
       mitad   = 0 o 1: solo las filas pares o impares (en movimiento); sin ella, todas */
  function crearCabeza() {
    const nRampa = RAMPA_ESCENA.length;
    const LUZ = (() => { const v = [-0.72, 0.5, -0.48]; const n = Math.hypot(v[0], v[1], v[2]); return v.map(x => x / n); })();
    const Y_CENTRO = -0.56;                       // el centro de la figura (de la coronilla, 0.92, a la base, -2.05)
    const R_ESFERA = 2.15;                        // la esfera que la contiene: fuera de ella no se calcula nada
    const Y_BASE = -2.05;
    let r00, r01, r02, r10, r11, r12, r20, r21, r22;   // de la vista al objeto

    // Distancia aproximada a un elipsoide centrado en (cx, cy, cz)
    function elipsoide(x, y, z, cx, cy, cz, rx, ry, rz) {
      x -= cx; y -= cy; z -= cz;
      const ax = x / rx, ay = y / ry, az = z / rz, bx = ax / rx, by = ay / ry, bz = az / rz;
      const k0 = Math.sqrt(ax * ax + ay * ay + az * az);
      const k1 = Math.sqrt(bx * bx + by * by + bz * bz);
      return k1 > 1e-6 ? k0 * (k0 - 1) / k1 : -Math.min(rx, ry, rz);
    }
    // Unión suave: los volúmenes se funden sin arista
    function suave(a, b, k) {
      const h = Math.max(k - Math.abs(a - b), 0) / k;
      return Math.min(a, b) - h * h * k * 0.25;
    }
    // Cilindro vertical con tapas: centro, radio y media altura
    function cilindroY(x, y, z, cx, cy, cz, r, h) {
      const ex = x - cx, ez = z - cz;
      const dx = Math.sqrt(ex * ex + ez * ez) - r, dy = Math.abs(y - cy) - h;
      const px = Math.max(dx, 0), py = Math.max(dy, 0);
      return Math.min(Math.max(dx, dy), 0) + Math.sqrt(px * px + py * py);
    }
    // Cápsula vertical (x = 0) entre (ya, za) y (yb, zb), de radio r
    function capsula(x, y, z, ya, za, yb, zb, r) {
      const vy = yb - ya, vz = zb - za, py = y - ya, pz = z - za;
      const h = Math.min(1, Math.max(0, (py * vy + pz * vz) / (vy * vy + vz * vz)));
      const ey = py - vy * h, ez = pz - vz * h;
      return Math.sqrt(x * x + ey * ey + ez * ez) - r;
    }
    // Disco de lado (eje x), para las orejas
    function discoX(x, y, z, cx, cy, cz, r, h) {
      const ey = y - cy, ez = z - cz;
      const dx = Math.sqrt(ey * ey + ez * ez) - r, dy = Math.abs(x - cx) - h;
      const px = Math.max(dx, 0), py = Math.max(dy, 0);
      return Math.min(Math.max(dx, dy), 0) + Math.sqrt(px * px + py * py);
    }

    // La figura, en coordenadas del objeto (y hacia arriba, z hacia atrás: la cara mira a -z)
    // (Cada grupo, cabeza y torso, cabe en una esfera: si el punto está lejos, basta con la distancia a la esfera)
    function sdf(x, y, z) {
      const ax = Math.abs(x);
      let d;
      const ey = y + 0.1, dc = Math.sqrt(x * x + ey * ey + z * z) - 1.1;
      if (dc > 0.4) d = dc - 0.08;                 // (el margen evita que la unión suave note la diferencia)
      else {
        d = elipsoide(x, y, z, 0, 0.15, 0.06, 0.62, 0.77, 0.74);                // cráneo
        d = suave(d, elipsoide(x, y, z, 0, 0.02, 0.34, 0.54, 0.56, 0.44), 0.25); // nuca
        d = suave(d, elipsoide(x, y, z, 0, -0.3, -0.1, 0.48, 0.6, 0.55), 0.5);   // cara, lisa, sin ojos ni boca
        d = suave(d, elipsoide(x, y, z, 0, -0.62, -0.18, 0.36, 0.26, 0.42), 0.25); // mandíbula
        d = suave(d, elipsoide(x, y, z, 0, -0.8, -0.42, 0.17, 0.14, 0.16), 0.18); // barbilla
        d = suave(d, discoX(ax, y, z, 0.6, -0.12, 0.1, 0.15, 0.05), 0.05);       // orejas: dos discos
      }
      d = suave(d, capsula(x, y, z, -0.62, 0.02, -1.7, 0.18, 0.28), 0.16);     // cuello, un poco inclinado
      let torso;
      const ty = y + 1.8, tz = z - 0.1, dt = Math.sqrt(x * x + ty * ty + tz * tz) - 1.42;
      if (dt > 0.42) torso = dt - 0.1;
      else {
        torso = elipsoide(x, y, z, 0, -1.68, 0.12, 0.8, 0.3, 0.4);               // trapecios, que bajan del cuello
        torso = suave(torso, elipsoide(ax, y, z, 1.02, -1.88, 0.12, 0.32, 0.3, 0.34), 0.34);  // hombros
        torso = suave(torso, elipsoide(x, y, z, 0, -2.08, 0.04, 1.12, 0.42, 0.5), 0.3);       // pecho y espalda
        torso = Math.max(torso, Y_BASE - y);                                   // cortado por abajo, como un busto
      }
      return suave(d, torso, 0.3);
    }
    // La misma, desde la vista (girada e inclinada)
    function sdfVista(x, y, z) {
      return sdf(r00 * x + r01 * y + r02 * z, r10 * x + r11 * y + r12 * z + Y_CENTRO, r20 * x + r21 * y + r22 * z);
    }

    function dibujar(rejilla, giro, inclina, mitad = -1) {
      const { cols, filas, cw, ch, celdas, tono, nTonos } = rejilla;
      // Rotación: primero cabeceo (eje x) y luego giro (eje y); la inversa lleva la vista al objeto
      const cg = Math.cos(giro), sg = Math.sin(giro), ci = Math.cos(inclina), si = Math.sin(inclina);
      // objeto = Ry(-giro) · Rx(-inclina) · vista
      r00 = cg;  r01 = sg * si;  r02 = -sg * ci;
      r10 = 0;   r11 = ci;       r12 = si;
      r20 = sg;  r21 = -cg * si; r22 = cg * ci;
      const aspecto = ch / cw;
      // filas por unidad: la figura mide unas 3 unidades de alto y 2,9 de ancho (en vertical, los hombros
      // pueden salirse por los lados, como un busto recortado)
      const escala = Math.min(filas / 3.05, cols * 1.5 / (2.9 * aspecto));
      const cx = cols / 2, cy = filas / 2;
      const R2 = R_ESFERA * R_ESFERA;
      const c0 = Math.max(0, Math.floor(cx - R_ESFERA * escala * aspecto)), c1 = Math.min(cols - 1, Math.ceil(cx + R_ESFERA * escala * aspecto));
      const f0 = Math.max(0, Math.floor(cy - R_ESFERA * escala)), f1 = Math.min(filas - 1, Math.ceil(cy + R_ESFERA * escala));
      const E = 0.004;
      // Para ir fluido: un rayo cada dos columnas (las casillas son el doble de altas que de anchas) y,
      // en movimiento, la mitad de las filas en cada cuadro (las pares en uno, las impares en el siguiente)
      for (let f = mitad < 0 ? 0 : mitad; f < filas; f += mitad < 0 ? 1 : 2) {
        celdas.fill(0, f * cols, (f + 1) * cols); tono.fill(0, f * cols, (f + 1) * cols);
        if (f < f0 || f > f1) continue;
        const Y = -(f + 0.5 - cy) / escala;
        for (let c = c0; c <= c1; c += 2) {
          const X = (c + 1 - cx) / (escala * aspecto);
          const q = R2 - X * X - Y * Y;
          if (q <= 0) continue;
          const zMax = Math.sqrt(q);
          let z = -zMax, toca = false;
          for (let paso = 0; paso < 64 && z < zMax; paso++) {
            const d = sdfVista(X, Y, z);
            if (d < 0.006) { toca = true; break; }
            z += d * 0.9;
          }
          if (!toca) continue;
          // Normal (en la vista) por diferencias en tetraedro
          const a = sdfVista(X + E, Y - E, z - E), b = sdfVista(X - E, Y - E, z + E);
          const g = sdfVista(X - E, Y + E, z - E), h = sdfVista(X + E, Y + E, z + E);
          let nx = a - b - g + h, ny = -a - b + g + h, nz = -a + b - g + h;
          const nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
          nx /= nl; ny /= nl; nz /= nl;
          const luz = Math.max(0, nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]);
          const borde = Math.pow(1 - Math.min(1, Math.abs(nz)), 3);              // el contorno, un poco más claro
          let v = 0.06 + 0.82 * Math.pow(luz, 1.4) + 0.32 * borde;
          // Juntas de robot (en coordenadas del objeto)
          const ox = r00 * X + r01 * Y + r02 * z, oy = r10 * X + r11 * Y + r12 * z + Y_CENTRO, oz = r20 * X + r21 * Y + r22 * z;
          const junta = (oy > -0.25 && Math.abs(oz - 0.12) < 0.02) ||                      // de oreja a oreja por encima
            (Math.abs(ox) < 0.4 && (Math.abs(oy + 1.05) < 0.018 || Math.abs(oy + 1.32) < 0.018)) || // anillos del cuello
            (Math.abs(ox) > 0.55 && Math.abs(Math.sqrt((oy + 0.12) * (oy + 0.12) + (oz - 0.1) * (oz - 0.1)) - 0.1) < 0.018);       // el borde de las orejas
          if (junta) v *= 0.25;
          v = Math.min(1, v);
          const k = f * cols + c;
          celdas[k] = RAMPA_ESCENA.charCodeAt(1 + Math.min(nRampa - 2, Math.floor(v * (nRampa - 1))));
          tono[k] = 1 + Math.min(nTonos - 1, Math.floor(v * nTonos));      // 0 = vacío
          if (c + 1 < cols) { celdas[k + 1] = celdas[k]; tono[k + 1] = tono[k]; }
        }
      }
    }

    return { dibujar };
  }

  const TEXTO_BOTON = 'CLICA PER ENTRAR A LA WEB';

  /* La pantalla del final del viaje: la antigua pantalla de carga (antes un reloj de arena; desde el 15/12, una cabeza de caracteres que
     gira con el ratón), que desde el 15/12 sale al llegar al final del viaje y no al principio.
     Al hacer clic, una cascada de caracteres descubre la web. Si se vuelve a subir, se va.
     Devuelve { mostrar(), ocultar() }. */
  function crearPantallaFinal() {
    const raiz = $('#entrada');
    if (!raiz) return null;

    const lienzo = $('.entrada__lienzo', raiz);
    const boton = $('.entrada__boton', raiz);
    const ctx = lienzo.getContext('2d');

    // --- Rejilla de caracteres ---
    let cols = 0, filas = 0, cw = 8, ch = 16, dpr = 1, tam = 12;
    let celdas, prof, brillo;                          // código de carácter de cada casilla, profundidad y opacidad (0-255)
    let rejilla = null;
    let atlas = null;                                  // todos los caracteres en una sola imagen

    function medir() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = window.innerWidth, H = window.innerHeight;
      tam = Math.max(10, Math.min(15, W / 120));
      ctx.font = `500 ${tam}px ${FUENTE_MOSAICO}`;
      cw = ctx.measureText('M').width + tam * 0.045;
      ch = tam * 1.32;
      cols = Math.floor(W / cw);
      filas = Math.floor(H / ch);
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      celdas = new Uint16Array(cols * filas);
      prof = new Float32Array(cols * filas);
      brillo = new Uint8Array(cols * filas).fill(255);
      rejilla = { cols, filas, cw, ch, celdas, prof };
      const w = Math.max(1, Math.round(cw * dpr)), h = Math.max(1, Math.round(ch * dpr));
      atlas = crearAtlas(w, h, (c, x, y, cod) => {
        c.fillStyle = '#fff';
        c.font = `500 ${tam * dpr}px ${FUENTE_MOSAICO}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String.fromCharCode(cod), x + w / 2, y + h / 2 + h * 0.04);
      });
    }

    // Copia un carácter del atlas a su casilla
    function pintarCaracter(cod, c, f) {
      const [sx, sy] = atlas.hueco(cod, cod);
      ctx.drawImage(atlas.lienzo, sx, sy, atlas.w, atlas.h, Math.round(c * cw * dpr), Math.round(f * ch * dpr), atlas.w, atlas.h);
    }

    // --- La figura: la cabeza de maniquí robot (ver crearCabeza) ---
    // Va en una rejilla propia, con caracteres de la mitad de tamaño que los textos, para que haya
    // detalle. Al salir la pantalla se descodifica de arriba abajo, entre ruido, y con la cascada se deshace.
    // Se pinta con una línea de texto por fila y tono de gris, como el pasillo, para que vaya fluido.
    const cabeza = crearCabeza();
    const GRISES_CABEZA = ['#3a3a3a', '#5c5c5c', '#808080', '#a6a6a6', '#cfcfcf', '#ffffff'];   // de oscuro a blanco
    const NG = GRISES_CABEZA.length;
    let fina = null, espera = null, fx0 = 0, fy0 = 0, ftam = 6;
    function medirFina() {
      const W = window.innerWidth, H = window.innerHeight;
      ftam = tam * 0.5;
      ctx.font = `500 ${ftam * dpr}px ${FUENTE_MOSAICO}`;
      const fcw = ctx.measureText('M').width / dpr, fch = ftam * 1.3;
      const fFilas = Math.floor((H - 6 * ch) / fch);       // entre la cabecera y el aviso de abajo
      const fCols = Math.floor(W / fcw);
      fx0 = Math.round((W - fCols * fcw) / 2);
      fy0 = Math.round((H - fFilas * fch) / 2);
      fina = { cols: fCols, filas: fFilas, cw: fcw, ch: fch, celdas: new Uint16Array(fCols * fFilas), tono: new Uint8Array(fCols * fFilas), nTonos: NG };
      espera = new Float32Array(fCols * fFilas);
      for (let i = 0; i < espera.length; i++) espera[i] = 200 + (Math.floor(i / fCols) / fFilas) * 1100 + Math.random() * 450;
    }
    function figura(giro, inclina, mitad) {
      celdas.fill(0);
      brillo.fill(255);
      if (fina) cabeza.dibujar(fina, giro, inclina, mitad);
    }
    // Pinta la cabeza. corte: px (CSS) por encima de los cuales ya se ve la web (la cascada); banda: px de la franja
    function pintarCabeza(t, corte = -1, banda = 0) {
      if (!fina) return;
      const { cols: fCols, filas: fFilas, cw: fcw, ch: fch, celdas: fc, tono } = fina;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.font = `500 ${ftam * dpr}px ${FUENTE_MOSAICO}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      const px = raton.cx * cw, py = raton.cy * ch;
      const R2 = Math.pow(7 * ch, 2);                      // el ratón alborota los caracteres cerca
      const linea = GRISES_CABEZA.map(() => new Array(fCols));
      for (let f = 0; f < fFilas; f++) {
        const y = fy0 + f * fch;
        const enBanda = corte >= 0 ? (corte - y) / banda : -1;   // 0..1 dentro de la franja de la cascada
        if (enBanda >= 1) continue;
        let hay = 0;
        const dy2 = (y - py) * (y - py);
        for (let c = 0; c < fCols; c++) {
          const i = f * fCols + c;
          const n = tono[i];
          if (!n) continue;
          const d = t - espera[i];
          if (d < 0) continue;
          if (enBanda > 0 && Math.random() < enBanda) continue;
          if (!(hay & (1 << n))) { linea[n - 1].fill(' '); hay |= 1 << n; }
          const x = fx0 + c * fcw;
          const cerca = dy2 + (x - px) * (x - px) < R2 && Math.random() < 0.4;
          // primero ruido; después, el carácter de su luz (y de vez en cuando vuelve a cifrarse)
          linea[n - 1][c] = d < 380 || cerca || enBanda > 0 || Math.random() < 0.003
            ? RAMPA[Math.floor(Math.random() * 40)] : String.fromCharCode(fc[i]);
        }
        for (let n = 1; n <= NG; n++) {
          if (!(hay & (1 << n))) continue;
          ctx.fillStyle = GRISES_CABEZA[n - 1];
          ctx.fillText(linea[n - 1].join(''), Math.round(fx0 * dpr), Math.round(y * dpr));
        }
      }
    }

    // --- Textos sobre la rejilla ---
    function escribir(texto, fila, col, t, retraso = 0) {
      for (let i = 0; i < texto.length; i++) {
        const c = col + i;
        if (fila < 0 || fila >= filas || c < 0 || c >= cols) continue;
        const letra = texto[i];
        if (letra === ' ') { celdas[fila * cols + c] = 0; continue; }
        brillo[fila * cols + c] = 255;
        // las letras aparecen entre ruido y se asientan una tras otra
        const edad = (t - retraso - i * 28) / 380;
        const cod = edad >= 1 ? letra.charCodeAt(0)
          : edad > 0 ? RAMPA.charCodeAt(Math.floor(Math.random() * 40)) : 0;
        celdas[fila * cols + c] = cod;
      }
    }

    // --- Estado ---
    let fase = 'oculta';                    // oculta → lista → saliendo
    let t0 = 0, tClic = 0, corriendo = false;
    let giro = 0, inclina = 0, cuadros = 0;
    const raton = { x: 0.5, y: 0.5, cx: -99, cy: -99 };
    const DUR_BARRA = 1200;

    window.addEventListener('pointermove', e => {
      raton.x = e.clientX / window.innerWidth; raton.y = e.clientY / window.innerHeight;
      raton.cx = e.clientX / cw; raton.cy = e.clientY / ch;
    }, { passive: true });

    const formato2 = n => String(n).padStart(2, '0');
    const suaveSalida = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

    let ultimo = 0;
    function cuadro(ahora) {
      if (fase === 'oculta') { corriendo = false; return; }
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;
      const t = ahora - t0;

      // La cabeza mira despacio a un lado y al otro; el ratón la hace girar hacia él y cabecear
      // (giro > 0: mira a la izquierda; inclina > 0: mira hacia arriba)
      const giroObjetivo = 0.6 * Math.sin(t / 1000 * 0.4) - (raton.x - 0.5) * 2.2;
      giro = lerp(giro, giroObjetivo, 1 - Math.pow(1 - 0.05, dt * 60));
      inclina = lerp(inclina, (0.5 - raton.y) * 0.3, 1 - Math.pow(1 - 0.05, dt * 60));

      // La figura (se descodifica de arriba abajo al pintarla, ver pintarCabeza)
      figura(giro, inclina, cuadros++ % 2);

      // Caracteres que se alborotan cerca del puntero
      const R = 7;
      for (let f = Math.max(0, Math.floor(raton.cy - R)); f <= Math.min(filas - 1, Math.ceil(raton.cy + R)); f++) {
        for (let c = Math.max(0, Math.floor(raton.cx - R * 1.8)); c <= Math.min(cols - 1, Math.ceil(raton.cx + R * 1.8)); c++) {
          const k = f * cols + c;
          if (!celdas[k]) continue;
          const dx = (c - raton.cx) / 1.8, dy = f - raton.cy;
          if (dx * dx + dy * dy < R * R && Math.random() < 0.4) {
            celdas[k] = RAMPA.charCodeAt(Math.floor(Math.random() * RAMPA.length));
          }
        }
      }

      // La barra llena (el viaje está completo), los textos y el aviso
      const barra = Math.round(suaveSalida(t / DUR_BARRA) * Math.min(40, cols * 0.3));
      for (let i = 0; i < barra; i++) { celdas[i] = 61; brillo[i] = 255; }           // «=»
      escribir('LES HORES EN EL DISSENY', 1, 0, t, 200);
      const hora = new Date();
      const textoHora = `${formato2(hora.getHours())}:${formato2(hora.getMinutes())}:${formato2(hora.getSeconds())}`;
      if (cols > 90) escribir('BCN ' + textoHora, 1, cols - 12, t, 400);
      if (fase === 'lista') {
        const parpadeo = Math.floor(ahora / 520) % 2 === 0;
        escribir(TEXTO_BOTON + (parpadeo ? '_' : ' '), filas - 2, Math.floor((cols - TEXTO_BOTON.length - 1) / 2), t, 600);
      }

      // --- Dibujo ---
      let yFrente = 0;                                    // por encima de esta fila ya se ve la web
      let frente = -1;
      if (fase === 'saliendo') {
        frente = (ahora - tClic) / ONDA_MS * (filas + ONDA_BANDA);
        yFrente = Math.max(0, Math.min(filas, frente - ONDA_BANDA));
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, Math.round(yFrente * ch * dpr), lienzo.width, lienzo.height);   // el negro tapa lo que aún no ha llegado
      let alfaActual = 255;
      for (let f = 0; f < filas; f++) {
        const d = frente - f;                              // cuánto ha pasado el frente por esta fila
        if (fase === 'saliendo' && d >= ONDA_BANDA) continue;
        for (let c = 0; c < cols; c++) {
          let cod = celdas[f * cols + c];
          if (fase === 'saliendo' && d > 0) {              // dentro de la franja: se deshace en caracteres sueltos
            const vivo = 1 - d / ONDA_BANDA;
            if (Math.random() > vivo) continue;
            if (Math.random() < 0.6 || !cod) cod = RAMPA.charCodeAt(Math.floor(Math.random() * RAMPA.length));
          }
          if (!cod || cod === 32) continue;
          const br = brillo[f * cols + c];
          if (br !== alfaActual) { ctx.globalAlpha = br / 255; alfaActual = br; }
          pintarCaracter(cod, c, f);
        }
      }
      ctx.globalAlpha = 1;
      // La cabeza, que se descodifica al salir (y se deshace con la cascada)
      pintarCabeza(t, fase === 'saliendo' ? frente * ch : -1, ONDA_BANDA * ch);

      if (fase === 'saliendo' && frente - filas >= ONDA_BANDA) { terminar(); return; }
      requestAnimationFrame(cuadro);
    }

    // Quieto (con «reducir movimiento»): la figura abierta y el aviso, de una vez
    function pintarQuieto() {
      figura(0.55, 0);
      escribir('LES HORES EN EL DISSENY', 1, 0, 1e6);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
      for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
        const cod = celdas[f * cols + c];
        if (cod && cod !== 32) {
          ctx.globalAlpha = brillo[f * cols + c] / 255;
          pintarCaracter(cod, c, f);
        }
      }
      ctx.globalAlpha = 1;
      pintarCabeza(1e6);
      ctx.fillStyle = '#fff';
      ctx.font = `500 ${tam * dpr}px ${FUENTE_MOSAICO}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(TEXTO_BOTON, lienzo.width / 2, (filas - 1.5) * ch * dpr);
    }

    function terminar() {
      fase = 'oculta';
      raiz.classList.remove('visible');
      cascada = null;
    }

    function mostrar() {
      if (fase !== 'oculta') return;
      medir();
      medirFina();
      fase = 'lista';
      raiz.classList.add('visible');
      boton.disabled = false;
      boton.focus({ preventScroll: true });
      if (sinMovimiento) { pintarQuieto(); return; }
      t0 = ultimo = performance.now();
      if (!corriendo) { corriendo = true; requestAnimationFrame(cuadro); }
    }

    function ocultar() {
      if (fase !== 'lista') return;
      fase = 'oculta';
      boton.disabled = true;
      raiz.classList.remove('visible');
    }

    function entrar() {
      if (fase !== 'lista') return;
      boton.disabled = true;
      if (sinMovimiento) {
        // Sin movimiento: la web aparece de golpe
        fase = 'oculta';
        raiz.classList.remove('visible');
        entrarWeb();
        return;
      }
      fase = 'saliendo';
      tClic = performance.now();
      cascada = { t0: tClic, ms: ONDA_MS, filas, ch, banda: ONDA_BANDA };
      entrarWeb();
    }
    boton.addEventListener('click', entrar);
    window.addEventListener('resize', () => {
      if (fase === 'oculta') return;
      medir();
      medirFina();
      if (sinMovimiento) pintarQuieto();
    });

    return { mostrar, ocultar };
  }

  /* ---------- 3c. Hora en directo del pie (como el reloj de aino.agency) ---------- */

  function iniciarReloj() {
    const marcas = $$('[data-reloj]');
    if (!marcas.length) return;
    const dia = new Intl.DateTimeFormat('ca', { weekday: 'long' });
    const pon = n => String(n).padStart(2, '0');
    const pinta = () => {
      const d = new Date();
      const nombre = dia.format(d);
      const texto = `${nombre.charAt(0).toUpperCase()}${nombre.slice(1)} ${pon(d.getHours())}:${pon(d.getMinutes())}:${pon(d.getSeconds())}`;
      marcas.forEach(m => { m.textContent = texto; });
    };
    pinta();
    setInterval(pinta, 1000);
  }

  /* ---------- 3d. Scroll suave ----------
     Con ratón o trackpad la rueda ya no da saltos: la página se desliza hasta su sitio con inercia.
     Los enlaces internos (#…) llevan a su sección con un movimiento suave en lugar de un salto.
     En pantallas táctiles el scroll sigue siendo el del sistema, que ya es suave.
     El teclado y la barra de scroll funcionan como siempre. */

  const SUAVIDAD = 7;                                       // más alto = llega antes (por segundo)
  const curvaEnlace = t => (t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);   // easeInOutQuart

  function iniciarScrollSuave() {
    if (sinMovimiento) return;
    const raizHtml = document.documentElement;
    const limitar = y => Math.max(0, Math.min(raizHtml.scrollHeight - window.innerHeight, y));
    let actual = window.scrollY, objetivo = actual, escrito = actual;
    let animando = false, previo = 0;
    let viaje = null;                                       // { desde, hasta, inicio, dur } al seguir un enlace

    const parar = () => { animando = false; viaje = null; };

    function paso(ahora) {
      if (!animando) return;
      const dt = Math.min(0.05, Math.max(0, (ahora - previo) / 1000));
      previo = ahora;
      // Si algo más ha movido la página (teclado, barra de scroll, el dedo), se le deja hacer
      if (Math.abs(window.scrollY - escrito) > 3) { parar(); return; }
      if (viaje) {
        const t = Math.min(1, (ahora - viaje.inicio) / viaje.dur);
        actual = lerp(viaje.desde, viaje.hasta, curvaEnlace(t));
        if (t >= 1) { viaje = null; objetivo = actual; }
      } else {
        actual += (objetivo - actual) * (1 - Math.exp(-dt * SUAVIDAD));
        if (Math.abs(objetivo - actual) < 0.4) actual = objetivo;
      }
      window.scrollTo(0, actual);
      escrito = window.scrollY;
      if (!viaje && actual === objetivo) { animando = false; return; }
      requestAnimationFrame(paso);
    }

    function arrancar() {
      if (animando) return;
      animando = true;
      previo = performance.now();
      requestAnimationFrame(paso);
    }

    // Rueda del ratón y trackpad
    window.addEventListener('wheel', e => {
      if (e.ctrlKey || e.defaultPrevented || raizHtml.classList.contains('cargando')) return;   // zoom o pantalla de entrada
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;                                     // gesto horizontal
      e.preventDefault();
      const factor = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1;     // líneas o páginas → px
      if (!animando) { actual = objetivo = escrito = window.scrollY; }
      if (viaje) { viaje = null; objetivo = actual; }                                          // la rueda manda sobre un enlace en curso
      objetivo = limitar(objetivo + e.deltaY * factor);
      arrancar();
    }, { passive: false });

    // Enlaces internos: viaje suave hasta la sección
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const destino = id && document.getElementById(id);
      if (!destino) return;
      e.preventDefault();
      const desde = window.scrollY;
      const hasta = limitar(destino.getBoundingClientRect().top + desde);
      const distancia = Math.abs(hasta - desde);
      if (distancia < 1) return;
      actual = escrito = desde;
      objetivo = hasta;
      viaje = { desde, hasta, inicio: performance.now(), dur: Math.min(1900, 650 + distancia * 0.14) };
      arrancar();
      history.pushState(null, '', '#' + id);
    });
  }

  /* ---------- 4. Arranque ---------- */

  const raizHtml = document.documentElement;
  const enWeb = () => raizHtml.classList.contains('en-web');
  const NUMEROS = ['zero', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou', 'deu'];

  // La web (portada, datos, concepto y pie): sus textos y sus relojes empiezan cuando se ve
  let webEmpezada = false;
  function empezarWeb(desde) {
    if (webEmpezada) return;
    webEmpezada = true;
    // Lo que estaba escondido durante el viaje se mide ahora que ya se ve
    remedirTodo();
    const dentroDeWeb = el => !el.closest('.viatge');
    $$('[data-decode]').filter(el => !el.hasAttribute('data-manual') && dentroDeWeb(el)).forEach(el => observador.observe(el));
    $$('[data-reveal]').forEach(el => observador.observe(el));
    iniciarPortada(desde);
    iniciarTunelQuieto();
  }

  // Del viaje a la web: al acabar el viaje se cambia de modo y se sube arriba
  function entrarWeb() {
    if (enWeb()) return;
    const cambiar = desde => {
      raizHtml.classList.remove('en-viatge');
      raizHtml.classList.add('en-web');
      window.scrollTo(0, 0);
      history.replaceState(null, '', '#web');
      empezarWeb(desde);
      const titulo = $('.portada h1');
      if (titulo) titulo.focus({ preventScroll: true });
    };
    if (viaje) viaje.salir(cambiar); else cambiar(null);
  }

  function iniciar() {
    // Los números se calculan con los datos (data-horas de cada programa)
    const N = Math.round(totalHoras);
    $$('[data-total]').forEach(el => { el.textContent = formato(totalHoras); });
    $$('[data-total-enter]').forEach(el => { el.textContent = formato(N, 0); });
    $$('[data-dias]').forEach(el => { el.textContent = Math.floor(N / 24); });
    $$('[data-horas-n]').forEach(el => { el.textContent = String(N); });
    const nota = $('[data-nota-dias]');
    if (nota) {
      const cuantos = NUMEROS[programas.length] || programas.length;
      nota.textContent = `hores en ${cuantos} programes de disseny. Són ${Math.floor(N / 24)} dies seguits, de dia i de nit.`;
    }
    for (const p of programas) {
      p.el.style.setProperty('--parte', (p.horas / maxHoras).toFixed(4));   // la barra de cada programa
      $$(`[data-hores-de="${p.nombre}"]`).forEach(el => { el.textContent = formato(p.horas); });
      $$(`[data-pct-de="${p.nombre}"]`).forEach(el => { el.textContent = formato(p.horas / totalHoras * 100, 1); });
      $$(`[data-dies-de="${p.nombre}"]`).forEach(el => { el.textContent = Math.round(p.horas / 24); });
    }

    // Textos decodificados
    const textos = $$('[data-decode]');
    const detalles = $$('.programa__interior dt, .programa__interior dd');
    if (sinMovimiento) {
      textos.forEach(el => el.classList.add('dividido'));
    } else {
      textos.forEach(preparar);
      detalles.forEach(preparar);
      // El efecto al pasar el ratón vale para cualquier texto de la página
      [...textos, ...detalles].forEach(activarGlitch);
      if (document.fonts && document.fonts.addEventListener) {
        document.fonts.addEventListener('loadingdone', remedirTodo);
      }
    }

    // Enlaces que llevan directo a la web (data-entrar)
    document.addEventListener('click', e => {
      const boton = e.target.closest && e.target.closest('[data-entrar]');
      if (!boton) return;
      e.preventDefault();
      entrarWeb();
    }, true);

    // Filas desplegables de los programas: solo una abierta a la vez
    $$('.programa__cabecera').forEach(cabecera => {
      cabecera.addEventListener('click', () => {
        const fila = cabecera.closest('.programa');
        const abrir = !fila.classList.contains('abierto');
        $$('.programa.abierto').forEach(otra => {
          otra.classList.remove('abierto');
          $('.programa__cabecera', otra).setAttribute('aria-expanded', 'false');
        });
        fila.classList.toggle('abierto', abrir);
        cabecera.setAttribute('aria-expanded', String(abrir));
        // El detalle se decodifica al abrirse, un dato detrás de otro
        if (abrir && !sinMovimiento) decodificarVarios($$('dt, dd', fila), (el, i) => i * 90);
      });
    });

    // Desde el 15/12 no hay pantalla de carga al principio: el viaje (o la web) empieza directamente
    iniciarReloj();
    iniciarScrollSuave();
    if ('scrollRestoration' in history && !enWeb()) history.scrollRestoration = 'manual';
    if (enWeb()) empezarWeb();
    else { window.scrollTo(0, 0); iniciarViatge(); }
  }

  // Esperamos a la tipografía (máximo 2,5 s) para medir bien las letras
  const tipografia = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([tipografia, new Promise(ok => setTimeout(ok, 2500))]).then(iniciar);
})();
