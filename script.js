/* =========================================================
   LES HORES EN EL DISSENY · script.js

   1. Utilidades y datos (se leen del HTML)
   2. Texto "decodificado": cada letra se forma con muchos caracteres
      (como el wordmark de aino.agency), recortados con la forma exacta
      de la tipografía, hasta convertirse en la letra real
   3. El viaje, calcado de The state of the gallery (Mesh 3D): un valle de humo
      hecho de caracteres azules (donde ellos usan el verde), con el mismo valle girado encima,
      polvo, ondas y un túnel en espiral al final; por el fondo van las 3.243 horas, un carácter
      por hora, y se recorre con el scroll (canvas). Al fondo del túnel, el reloj de arena de
      siempre (de caracteres, acanalado y retorcido) y la entrada a la web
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
    decodificarVarios(nuevos, () => 0);
  }, { threshold: 0.2 });

  /* ---------- 3. El viaje ----------
     Desde el 15/12, calcado del viaje de The state of the gallery (Mesh 3D): la cámara vuela bajo,
     con el scroll, por un valle de humo. El terreno son caracteres en grises, con vetas que fluyen
     como seda, una niebla blanca por encima, polvo que sube y ondas que avanzan; el ratón lo levanta,
     lo enciende y deja un rastro, y al clicar sale una onda. Por el suelo del valle, las 3.243 horas
     de los datos: un carácter por hora y una fila por día (las de la noche, más oscuras).
     Por el camino: las cifras se forman con partículas que salen del suelo («fàcil?», «3.243 h»),
     cada programa es un panel de cuadraditos que entra girando y se deshace al salir, y al final
     se entra en un túnel en espiral. Desde el 15/12, el valle tiene una copia de sí mismo arriba,
     girada: el camino es como un túnel con la forma del valle. Al fondo del túnel espera el reloj
     de arena de siempre (el de caracteres, acanalado y retorcido, que gira con el ratón), que se
     ve venir de lejos; al clicar, la cámara lo atraviesa hasta el cartel
     «La Importància Del Temps», que es la portada de la web. */

  const SEP = 0.25;                                  // distancia entre un día (fila de 24 horas) y el siguiente
  const VISTA = 14;                                  // hasta dónde se ve
  const DZ_RELOJ = 3.2;                              // al final, la cámara se para a esta distancia del reloj
  const CERCA = 0.14;                                // más cerca, el carácter ya ha pasado por el lado
  const Z_INICIO = -14;                              // la cámara empieza antes de las horas
  const TAM_HORA = 0.042;                            // tamaño de un carácter del suelo (una hora)
  const SUELO = 0.6;                                 // a qué distancia por debajo de la cámara está el fondo del valle
  const TECHO = 1.5;                                 // y por encima, el fondo del valle de arriba (el mismo valle, girado)
  const LUZ_TECHO = 0.62;                            // el valle de arriba brilla menos: manda el de abajo
  const ANCHO_HORA = 0.08;                           // separación entre dos horas de un mismo día
  const TAMS = [10, 20, 40, 80, 160];                // tamaños de los atlas (px): se usa el más cercano
  // El color del viaje: azul eléctrico, como Mesh 3D usa el verde (terreno, humo, partículas y paneles).
  // Desde el 15/12 el viaje puede ser de noche o de día (lo pidió Joan): de noche, el fondo es negro, la
  // luz es azul claro y los textos son blancos; de día, el fondo es claro, la luz es tinta azul (lo que de
  // noche brilla más, de día es más oscuro) y los textos son negros. Los textos van sin sombra.
  // azules: de la luz más baja a la más alta. claro: partículas, horas, polvo y paneles.
  // humo: su color (RGB) y su opacidad. reloj: el reloj de arena del final (blanco o negro, como siempre).
  const PALETAS = {
    nit: { azules: ['#0b2370', '#1c45c9', '#3a72ff', '#a8c6ff'], claro: '#a8c6ff', humo: [36, 92, 255], alfaHumo: 165, reloj: '#ffffff' },
    dia: { azules: ['#b4c3f0', '#6d8cf2', '#2a55f5', '#0b2bb8'], claro: '#1238d6', humo: [64, 108, 255], alfaHumo: 80, reloj: '#000000' },
  };
  // ¿Es de día? Lo decide el script del <head> (la hora de quien mira) y lo cambia el botón DIA / NIT.
  const esDia = () => document.documentElement.classList.contains('dia');
  const ADELANTO = 1;
  const DZ_TERRENO = 0.1, DX_TERRENO = 0.075, X_TERRENO = 4.6;   // la malla del terreno
  const LARGO_TUNEL = 17;

  // El valle serpentea un poco: así se nota que se avanza
  const ejeX = z => 0.5 * Math.sin(z * 0.06) + 0.18 * Math.sin(z * 0.16 + 1.3);
  const ejeY = z => 0.1 * Math.sin(z * 0.055 + 0.7) + 0.03 * Math.sin(z * 0.31 + 2);

  // Ruido suave y siempre igual (para que el valle no cambie de una visita a otra)
  function azarFijo(i, j) {
    let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }
  function ondas(x, y) {
    const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = azarFijo(i, j), b = azarFijo(i + 1, j), c = azarFijo(i, j + 1), d = azarFijo(i + 1, j + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  }
  const ruidoSuave = (x, y) => 0.55 * ondas(x, y) + 0.3 * ondas(x * 2.1 + 5.2, y * 2.1 + 1.3) + 0.15 * ondas(x * 4.3 + 9.1, y * 4.3 + 7.7);

  // Horas enteras de cada programa, que suman exactamente N
  function repartirHoras(N) {
    const cuantos = programas.map(p => Math.floor(p.horas / totalHoras * N));
    let falta = N - cuantos.reduce((a, b) => a + b, 0);
    programas.map((p, i) => [p.horas / totalHoras * N - cuantos[i], i]).sort((a, b) => b[0] - a[0])
      .forEach(([, i]) => { if (falta > 0) { cuantos[i]++; falta--; } });
    return cuantos;
  }

  // Puntos dentro de un texto: una rejilla con unos «objetivo» puntos.
  // Devuelve x e y con el ancho del texto = 1 y el centro en 0.
  function puntosDeTexto(lineas, objetivo, estilo = 'italic 800') {
    const familia = getComputedStyle(document.body).fontFamily;
    const t = 160, interlinea = 0.86;
    const c = document.createElement('canvas');
    const g = c.getContext('2d', { willReadFrequently: true });
    const fuente = `${estilo} ${t}px ${familia}`;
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

  // Las dos letras de cada programa, como en sus iconos
  const CODIGOS = { 'Figma': 'Fg', 'Photoshop': 'Ps', 'Illustrator': 'Ai', 'Premiere Pro': 'Pr', 'After Effects': 'Ae', 'InDesign': 'Id', 'Bridge': 'Br' };
  const PANEL_CX = 22, PANEL_CY = 20;                // cuadraditos del panel de cada programa

  // El panel de cada programa: el logo del programa hecho con cuadraditos. Se dibuja en grande y se
  // mide cuánta luz cae en cada cuadradito. Figma: sus cinco piezas (cada una con un gris distinto,
  // como sus cinco colores). Los de Adobe: el cuadrado redondeado con sus dos letras.
  function logoEnCuadros(nombre, CX, CY) {
    const S = 12, c = document.createElement('canvas');
    c.width = CX * S; c.height = CY * S;
    const g = c.getContext('2d', { willReadFrequently: true });
    const gris = v => { const n = Math.round(v * 255); return `rgb(${n},${n},${n})`; };
    const caja = (x, y, w, h, radios) => {
      g.beginPath();
      if (g.roundRect) g.roundRect(x, y, w, h, radios); else g.rect(x, y, w, h);
      g.fill();
    };
    g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    const lado = Math.min(c.width, c.height) * 0.84;   // alrededor, un margen de cristal que se difumina
    if (nombre === 'Figma') {
      // Cinco piezas de 19 × 19 en una caja de 38 × 57
      const u = lado / 57, x0 = c.width / 2 - 19 * u, y0 = c.height / 2 - 28.5 * u, r = 9.5 * u, gap = 1.6 * u;
      const pieza = (cx, cy, radios, v) => { g.fillStyle = gris(v); caja(x0 + cx * u + gap / 2, y0 + cy * u + gap / 2, 19 * u - gap, 19 * u - gap, radios); };
      pieza(0, 0, [r, 0, 0, r], 0.95);                 // arriba a la izquierda
      pieza(19, 0, [0, r, r, 0], 0.7);                 // arriba a la derecha
      pieza(0, 19, [r, 0, 0, r], 0.5);                 // en medio a la izquierda
      pieza(0, 38, [r, 0, r, r], 0.68);                // abajo: la gota
      g.fillStyle = gris(1);                           // el círculo
      g.beginPath(); g.arc(x0 + 28.5 * u, y0 + 28.5 * u, r - gap / 2, 0, TAU); g.fill();
    } else {
      // El cuadrado redondeado y las dos letras, como los iconos de Adobe
      const x0 = (c.width - lado) / 2, y0 = (c.height - lado) / 2;
      g.fillStyle = gris(0.36);
      caja(x0, y0, lado, lado, lado * 0.2);
      g.fillStyle = '#fff';
      g.font = `800 ${lado * 0.56}px ${getComputedStyle(document.body).fontFamily}`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(CODIGOS[nombre] || nombre.slice(0, 2), c.width / 2, c.height / 2 + lado * 0.03);
    }
    const d = g.getImageData(0, 0, c.width, c.height).data;
    const v = new Float32Array(CX * CY);
    for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) {
      let suma = 0;
      for (let yy = 1; yy < S; yy += 2) for (let xx = 1; xx < S; xx += 2) suma += d[((j * S + yy) * c.width + i * S + xx) * 4];
      v[j * CX + i] = 0.05 + 0.95 * suma / (36 * 255);   // fuera del logo, el cristal casi apagado
    }
    return v;
  }

  // ---- El mundo: se calcula una sola vez y lo comparten el viaje, la portada y la imagen fija de la web
  let mundo = null;
  function crearMundo() {
    if (mundo) return mundo;
    const N = Math.max(1, Math.round(totalHoras));
    const dias = Math.ceil(N / 24), largo = dias * SEP;
    const cuantos = repartirHoras(N);
    const letra = new Uint16Array(N), brillo = new Float32Array(N), brilloDia = new Float32Array(N);
    const tramos = [];
    let i = 0;
    programas.forEach((p, k) => {
      const letras = p.nombre.toUpperCase().replace(/[^A-Z]/g, '') || '?';
      tramos.push({ k, nombre: p.nombre, z0: i / 24 * SEP, z1: (i + cuantos[k]) / 24 * SEP });
      for (let j = 0; j < cuantos[k]; j++, i++) {
        letra[i] = letras.charCodeAt(Math.floor(Math.random() * letras.length));
        const h = i % 24;                            // hora del día: de 0 a 6 es de noche
        brillo[i] = h < 7 ? 0.32 : (h < 9 || h > 21) ? 0.62 : 1;
        brilloDia[i] = h < 7 ? 1 : (h < 9 || h > 21) ? 0.74 : 0.5;   // de día, las de la noche llevan más tinta
      }
    });
    const zTunel = largo + 1.5;                      // donde el valle se cierra y empieza el túnel
    const cartelZ = zTunel + LARGO_TUNEL;
    const zReloj = cartelZ - 4;                      // el reloj, en medio del túnel
    const zPortada = cartelZ - 2.6;                  // la cámara de la portada: delante del cartel, ya pasado el reloj

    // El recorrido: qué parte del scroll lleva a qué punto del camino. Los tramos cortos (Bridge)
    // reciben algo más de scroll del que les toca, para que se puedan leer. Después de las horas, la
    // cámara entra despacio en el túnel (la parada «135 dies») y, con el reloj ya a la vista a lo lejos,
    // se acerca hasta quedarse delante de él.
    // (desde el 15/12, el camino empieza más tarde: antes van los comentarios y «el que no es veu»)
    const P_HORAS = 0.42, P_FIN_HORAS = 0.84, P_RELOJ = 0.93;
    const nodos = [[0, Z_INICIO], [P_HORAS, 0]];
    const pesos = tramos.map(t => 0.35 / tramos.length + 0.65 * (t.z1 - t.z0) / (tramos[tramos.length - 1].z1 || 1));
    let p = P_HORAS;
    tramos.forEach((t, k) => { p += pesos[k] * (P_FIN_HORAS - P_HORAS); nodos.push([p, t.z1]); });
    nodos.push([P_RELOJ, zReloj - 12.5], [1, zReloj - DZ_RELOJ]);
    // Entre punto y punto, una curva suave que nunca retrocede (Fritsch–Carlson)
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

    // Las paradas: cuándo se ve cada una (fracción del recorrido) y qué la acompaña en la escena
    const estaciones = [
      // Desde el 15/12: tres paradas con lo que suelen decir a quien estudia diseño, y lo que no se ve
      // (separadas: cada una se ve más de una pantalla de scroll y entre una y otra hay casi media pantalla)
      { clave: 'comentari-1', tipo: 'texto', de: 0.055, a: 0.115 },
      { clave: 'comentari-2', tipo: 'texto', de: 0.135, a: 0.195 },
      { clave: 'pregunta', tipo: 'cifra', de: 0.215, a: 0.275, lineas: ['fàcil?'], glifos: 'FACIL?' },
      { clave: 'no-es-veu', tipo: 'texto', de: 0.295, a: 0.355 },
      { clave: 'hores', tipo: 'cifra', de: 0.37, a: 0.415, lineas: [formato(totalHoras, 0) + ' h'], glifos: '0123456789' },
    ];
    tramos.forEach(t => {
      estaciones.push({
        clave: t.nombre, tipo: 'panel', de: Math.max(P_HORAS + 0.005, enScroll(t.z0 - ADELANTO)), a: enScroll(t.z1 - ADELANTO) - 0.003,
        valores: logoEnCuadros(t.nombre, PANEL_CX, PANEL_CY),
      });
    });
    estaciones.push({ clave: 'dies', tipo: 'texto', de: 0.865, a: 0.93 });
    estaciones.push({ clave: 'final', tipo: 'texto', de: 0.97, a: 2 });
    let semilla = 7;
    const azar = () => { semilla = (Math.imul(semilla, 1103515245) + 12345) | 0; return ((semilla >>> 8) & 0xffff) / 65536; };
    estaciones.forEach(st => {
      if (st.tipo === 'cifra') {
        Object.assign(st, puntosDeTexto(st.lineas, W_CIFRA_PUNTOS()));
        st.semillas = new Float32Array(st.n * 4);
        for (let k = 0; k < st.semillas.length; k++) st.semillas[k] = azar();
        st.g = new Uint16Array(st.n);
        for (let k = 0; k < st.n; k++) st.g[k] = st.glifos.charCodeAt(Math.floor(azar() * st.glifos.length));
      }
      if (st.tipo === 'panel') {
        st.semillas = new Float32Array(PANEL_CX * PANEL_CY * 4);
        for (let k = 0; k < st.semillas.length; k++) st.semillas[k] = azar();
      }
    });

    // El cartel del fondo del túnel (también es la portada de la web)
    const cartel = puntosDeTexto(['La Importància', 'Del Temps'], 4200);
    cartel.g = new Uint16Array(cartel.n);
    for (let k = 0; k < cartel.n; k++) cartel.g[k] = '#&@%$80'.charCodeAt(Math.floor(azar() * 7));
    cartel.ancho = 2.3; cartel.tam = cartel.paso * cartel.ancho * 1.6;

    // ---- El terreno: una malla con el valle en el centro (las paredes suben a los lados), lomas y
    // baches. Cerca del túnel, las paredes se cierran. Se guarda la altura, la luz y la fase de las vetas.
    // La misma malla, girada media vuelta, es el valle de arriba (ver «1 · El terreno» en crearVista).
    const zT0 = Z_INICIO - 1, zT1 = zTunel + 4;
    const NXT = Math.round(2 * X_TERRENO / DX_TERRENO) + 1;
    const filasT = Math.ceil((zT1 - zT0) / DZ_TERRENO) + 1;
    const nT = filasT * NXT;
    const tU = new Float32Array(nT), tH = new Float32Array(nT), tL = new Float32Array(nT), tF = new Float32Array(nT);
    const alto = (u, z) => {
      const au = Math.abs(u);
      const cierre = suave(zTunel - 3, zTunel + 1.5, z);
      const pared = (1.75 + 1.4 * cierre) * (1 - Math.exp(-Math.pow(Math.max(0, au - 0.75 + 0.35 * cierre) / 1.5, 1.85)));
      const lomas = (ruidoSuave(u * 0.42 + 3.1, z * 0.21 + 1.7) - 0.5) * (0.1 + 0.42 * Math.min(1, au / 2.2));
      const baches = (ruidoSuave(u * 1.9 + 8.3, z * 1.3 + 2.2) - 0.5) * 0.07;
      return pared + lomas + baches;
    };
    for (let r = 0; r < filasT; r++) {
      const z = zT0 + r * DZ_TERRENO;
      for (let k = 0; k < NXT; k++) {
        const q = r * NXT + k;
        const u = -X_TERRENO + k * DX_TERRENO + (azar() - 0.5) * DX_TERRENO * 0.7;
        tU[q] = u; tH[q] = alto(u, z);
      }
    }
    const LUZ = (() => { const v = [-0.45, 0.6, -0.65]; const n = Math.hypot(v[0], v[1], v[2]); return v.map(x => x / n); })();
    for (let r = 0; r < filasT; r++) {
      const z = zT0 + r * DZ_TERRENO;
      for (let k = 0; k < NXT; k++) {
        const q = r * NXT + k;
        const kA = Math.max(0, k - 1), kB = Math.min(NXT - 1, k + 1);
        const dhdu = (tH[r * NXT + kB] - tH[r * NXT + kA]) / ((tU[r * NXT + kB] - tU[r * NXT + kA]) || 1);
        const rA = Math.max(0, r - 1), rB = Math.min(filasT - 1, r + 1);
        const dhdz = (tH[rB * NXT + k] - tH[rA * NXT + k]) / (((rB - rA) * DZ_TERRENO) || 1);
        let nx = -dhdu, ny = 1, nz = -dhdz;
        const nl = Math.sqrt(nx * nx + ny * ny + nz * nz);
        nx /= nl; ny /= nl; nz /= nl;
        tL[q] = Math.max(0, nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]);
        // Las vetas siguen las curvas de nivel, un poco onduladas: parecen hilos de seda o de humo
        tF[q] = tH[q] * 6.5 + 1.2 * ruidoSuave(tU[q] * 0.7 + 2, z * 0.35 + 5);
      }
    }
    const terreno = { zT0, filas: filasT, nx: NXT, u: tU, h: tH, l: tL, f: tF };

    // La altura del fondo del valle en cada hora (para que las horas se apoyen en el terreno)
    const bacheX = new Float32Array(N), altoHora = new Float32Array(N);
    for (let k = 0; k < N; k++) {
      const d = Math.floor(k / 24), h = k % 24, z = d * SEP;
      bacheX[k] = 0.02 * (azar() - 0.5);
      altoHora[k] = alto((h - 11.5) * ANCHO_HORA + bacheX[k], z) + 0.012;
    }

    // ---- El túnel del final: anillos de caracteres en espiral, con hilos retorcidos
    const tun = [];
    const NA = 84;
    for (let z = zTunel - 1; z < cartelZ + 7; z += 0.09) {
      const entrada = suave(zTunel - 1, zTunel + 3, z);
      for (let k = 0; k < NA; k++) {
        if (azar() > 0.4 + 0.6 * entrada) continue;
        const th = (k + azar()) / NA * TAU;
        const n = ruidoSuave(Math.cos(th) * 1.5 + z * 0.3, Math.sin(th) * 1.5 - z * 0.2);
        const hilo = Math.abs(((th / TAU * 28 - z * 0.42) % 1 + 1) % 1 - 0.5);   // 0.5 en el centro del hilo
        tun.push(z, th, 1.95 * (1 + 0.16 * (n - 0.5)) + 2.2 * (1 - entrada), (0.18 + 0.4 * n) * entrada, hilo > 0.43 ? 1 : 0);
      }
    }
    const tunel = { n: tun.length / 5, d: Float32Array.from(tun), z0: zTunel - 1 };

    // ---- El polvo: puntos que flotan por encima del valle y suben despacio
    const P = 1500, z0p = Z_INICIO - 2, z1p = cartelZ + 6;
    const polvo = { n: P, x: new Float32Array(P), y: new Float32Array(P), z: new Float32Array(P), v: new Float32Array(P), s: new Float32Array(P) };
    const zs = Array.from({ length: P }, () => z0p + azar() * (z1p - z0p)).sort((a, b) => a - b);
    for (let k = 0; k < P; k++) {
      polvo.x[k] = (azar() * 2 - 1) * 3.4;
      polvo.y[k] = azar();
      polvo.z[k] = zs[k];
      polvo.v[k] = 0.02 + azar() * 0.05;
      polvo.s[k] = azar();
    }

    mundo = { N, dias, largo, letra, brillo, brilloDia, bacheX, altoHora, tramos, estaciones, cartel, terreno, tunel, polvo, camara, enScroll, cartelZ, zTunel, zReloj, zPortada };
    return mundo;
  }
  // Cuántos puntos tiene una cifra de partículas (menos en el móvil)
  const W_CIFRA_PUNTOS = () => (window.innerWidth < 720 ? 650 : 1100);

  // ---- Una vista del mundo en un canvas: el viaje, la portada o la imagen fija de la web
  function crearVista(lienzo) {
    const ctx = lienzo.getContext('2d');
    const m = crearMundo();
    const CIFRADO = RAMPA_ESCENA.slice(1);
    const azar = s => s.charCodeAt(Math.floor(Math.random() * s.length));
    const ruido = new Uint8Array(m.N), cod = new Uint16Array(m.N);   // parpadeo de cada hora
    let W = 0, H = 0, dpr = 1, F = 1, atlas = [], movil = false;
    let P = PALETAS[esDia() ? 'dia' : 'nit'];          // los colores de ahora (de noche o de día)
    // La rejilla de caracteres donde se pinta el terreno y el túnel
    const G = { cols: 0, filas: 0, cw: 1, ch: 1, tam: 10, prof: null, luz: null, vineta: null, lineas: null };
    // El humo: una imagen pequeña con la luz del terreno, borrosa, que se estira a toda la pantalla.
    // Va en su propio lienzo, detrás del de los caracteres, y lo estira el navegador: pintarlo a
    // pantalla completa en cada cuadro costaba la mitad de los fps en pantallas retina.
    const HUMO = 10;                                 // tamaño aproximado de cada casilla del humo (px)
    const humo = { w: 0, h: 0, cx: HUMO, cy: HUMO, v: null, t: null, lienzo: document.createElement('canvas'), img: null };
    const hctx = humo.lienzo.getContext('2d');
    humo.lienzo.setAttribute('aria-hidden', 'true');
    humo.lienzo.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none';
    if (lienzo.parentNode) lienzo.parentNode.insertBefore(humo.lienzo, lienzo);
    // El rastro del ratón y las ondas de los clics, en la misma resolución que el humo
    let rastro = null;
    const clics = [];
    const estado = new Map();                         // cómo va la animación de cada parada
    let previo = 0;
    // El reloj de arena del fondo del túnel (el de siempre, ver crearRelojArena), en la misma rejilla que
    // el valle: RJ es su rejilla y fig, el carácter que pone en cada casilla. De lejos, uno con menos puntos.
    // RR: dónde cae en la pantalla y el óvalo que apaga lo que tiene detrás.
    const relojFino = crearRelojArena(170, 320, 36), relojLigero = crearRelojArena(60, 120, 14);
    const RJ = { cols: 0, filas: 0, cw: 1, ch: 1, celdas: null, prof: null, fig: null };
    const RR = { aura: false, dz: 0, Xc: 0, Yc: 0, ax: 1, ay: 1, u: 0 };
    let giroR = 0, giroVelR = 0.5, inclinaR = 0.3;   // como en la pantalla de antes: el ratón lo gira y lo inclina

    function medir() {
      const r = lienzo.getBoundingClientRect();
      W = r.width; H = r.height;
      if (W < 1 || H < 1) return false;
      movil = W < 720;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      F = 0.9 * Math.min(W, H * 1.15);               // la distancia focal
      const tamR = movil ? 8.5 : Math.max(10, Math.min(13, W / 112));
      ctx.font = `500 ${tamR}px ${FUENTE_MOSAICO}`;
      G.tam = tamR; G.cw = ctx.measureText('M').width; G.ch = tamR * 1.22;
      G.cols = Math.ceil(W / G.cw); G.filas = Math.ceil(H / G.ch);
      G.prof = new Float32Array(G.cols * G.filas); G.luz = new Float32Array(G.cols * G.filas);
      // Hacia los bordes de la pantalla se apaga un poco (allí están los textos pequeños)
      G.vineta = new Float32Array(G.cols * G.filas);
      for (let f = 0; f < G.filas; f++) {
        for (let c = 0; c < G.cols; c++) {
          const ex = ((c + 0.5) / G.cols - 0.5) * 2, ey = ((f + 0.5) / G.filas - 0.5) * 2;
          G.vineta[f * G.cols + c] = (1 - 0.45 * suave(0.8, 1.35, Math.sqrt(ex * ex * 0.8 + ey * ey))) * (1 - 0.6 * suave(-0.82, -0.97, ey));
        }
      }
      G.lineas = [0, 1, 2, 3, 4].map(() => new Uint16Array(G.cols));   // los cuatro azules y el reloj (blanco)
      Object.assign(RJ, { cols: G.cols, filas: G.filas, cw: G.cw, ch: G.ch });
      RJ.celdas = new Uint16Array(G.cols * G.filas); RJ.prof = new Float32Array(G.cols * G.filas);
      RJ.fig = new Uint16Array(G.cols * G.filas);
      humo.w = Math.ceil(W / HUMO); humo.h = Math.ceil(H / HUMO);
      humo.cx = W / humo.w; humo.cy = H / humo.h;    // así el humo cubre justo la pantalla
      humo.v = new Float32Array(humo.w * humo.h); humo.t = new Float32Array(humo.w * humo.h);
      humo.lienzo.width = humo.w; humo.lienzo.height = humo.h;
      humo.img = hctx.createImageData(humo.w, humo.h);
      rastro = new Float32Array(humo.w * humo.h);
      juego = color => TAMS.map(B => ({
        B, tabla: new Int32Array(256).fill(-1),
        atlas: crearAtlas(B, B, (c, x, y, codigo) => {
          c.fillStyle = color;
          c.font = `500 ${B * 0.9}px ${FUENTE_MOSAICO}`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(String.fromCharCode(codigo), x + B / 2, y + B / 2 + B * 0.04);
        }),
      }));
      atlas = juego(P.claro);
      return true;
    }
    // De noche o de día: cambia los colores (y los caracteres del atlas, que llevan el color dentro)
    let juego = null;
    function cambiarModo() {
      P = PALETAS[esDia() ? 'dia' : 'nit'];
      if (juego) atlas = juego(P.claro);
    }

    // Un punto («·») se pinta como un cuadradito: es lo mismo que el carácter y cuesta mucho menos
    let alfa = 1;
    function punto(X, Y, s, a) {
      a = Math.round(a * 48) / 48;
      if (a !== alfa) { ctx.globalAlpha = a; alfa = a; }
      const T = Math.max(1, s * dpr);
      ctx.fillRect(X * dpr - T / 2, Y * dpr - T / 2, T, T);
    }
    // Copia un carácter del atlas más parecido a su tamaño
    function glifo(c, X, Y, s, a, juego = atlas) {
      const T = s * dpr;
      let b = 0;
      while (b < TAMS.length - 1 && TAMS[b] < T) b++;
      const at = juego[b];
      if (c > 255) c = 63;
      let k = at.tabla[c];
      if (k < 0) { const [sx, sy] = at.atlas.hueco(c, c); k = at.tabla[c] = sx | (sy << 16); }
      a = Math.round(a * 48) / 48;
      if (a !== alfa) { ctx.globalAlpha = a; alfa = a; }
      ctx.drawImage(at.atlas.lienzo, k & 0xffff, k >>> 16, at.B, at.B, X * dpr - T / 2, Y * dpr - T / 2, T, T);
    }

    // Una onda que sale de donde se ha clicado
    function onda(x, y) {
      clics.push({ x, y, t: performance.now() });
      if (clics.length > 4) clics.shift();
    }

    // e = { z, p, ahora, px, py (puntero, o -1e4), par: {x, y} (paralaje), velocidad, quieto }
    function pintar(e) {
      if (!W) return;
      const cz = e.z, ahora = e.ahora, t = ahora / 1000;
      const dt = previo ? Math.min(0.1, Math.max(0, (ahora - previo) / 1000)) : 0;
      previo = ahora;
      const camX = ejeX(cz) + e.par.x * 0.18, camY = ejeY(cz) + e.par.y * 0.1;
      // La cámara se inclina un poco en las curvas y se mece despacio
      const giro = Math.max(-0.16, Math.min(0.16, (ejeX(cz) - ejeX(cz + 2)) * 0.35)) + e.par.x * 0.03 + (e.quieto ? 0 : 0.015 * Math.sin(t * 0.35));
      const cg = Math.cos(giro), sg = Math.sin(giro);
      const W2 = W / 2, H2 = H * 0.45;                // el horizonte, un poco por encima del centro
      const cifra = e.quieto ? 0 : Math.min(0.12, e.velocidad * 0.012);    // deprisa, los caracteres se cifran
      const R = movil ? 80 : 130, R2 = R * R;
      const px = e.px, py = e.py;
      const conPuntero = !e.quieto && px > -1e3;
      const proyectar = (x, y, dz) => {
        const inv = F / dz;
        const sx = (x - camX) * inv, sy = (y - camY) * inv;
        return [W2 + sx * cg - sy * sg, H2 + sx * sg + sy * cg, inv];
      };

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1; alfa = 1;
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      G.prof.fill(1e9); G.luz.fill(0);
      humo.v.fill(0);
      const cols = G.cols, filas = G.filas, hw = humo.w;

      // El reloj de arena del fondo del túnel (se dibuja en «2b» y «5»). Detrás de él, el túnel y su humo
      // se apagan en un óvalo (ver «sembrar» y «5»): así el reloj se lee y el azul no lo llena.
      const dzR = m.zReloj - cz;
      // (aparece a lo lejos justo después de «135 dies», cuando se ve el final del túnel)
      const alfaReloj = dzR > 0.3 && dzR < VISTA ? suave(VISTA - 1, VISTA - 4.5, dzR) * suave(0.3, 1.6, dzR) : 0;
      RR.aura = false;
      if (alfaReloj > 0.03) {
        // (a la altura de la cámara cuando se para delante: así, al final, queda en medio, como antes)
        const [Xc, Yc] = proyectar(ejeX(m.zReloj - DZ_RELOJ), ejeY(m.zReloj - DZ_RELOJ), dzR);
        // u: cuántos px mide la mitad del reloj. Delante (al final del scroll) es casi como en la pantalla de
        // antes (un poco más pequeño, para que no choque con los textos de arriba y se vea el túnel alrededor)
        const u = 0.9 * Math.min(0.33 * H, 0.4 * W) * DZ_RELOJ / dzR;
        Object.assign(RR, { aura: true, dz: dzR, Xc, Yc, u, ax: 1.6 * u, ay: 1.5 * u });
      }
      const apagaReloj = (X, Y, dz) => {                         // 1 lejos del reloj; menos detrás de él
        if (!RR.aura || dz < RR.dz - 0.3) return 1;
        const dx = (X - RR.Xc) / RR.ax, dy = (Y - RR.Yc) / RR.ay;
        return suave(0.35, 1, dx * dx + dy * dy);
      };

      // Escribe un punto en la rejilla (la casilla se queda con el más cercano) y en el humo
      const sembrar = (X, Y, dz, luz, rx, ry, k, luzHumo = luz) => {
        if (RR.aura) luzHumo *= apagaReloj(X, Y, dz);
        const hx = Math.floor(X / humo.cx), hy = Math.floor(Y / humo.cy);
        if (hx >= 0 && hx < hw && hy >= 0 && hy < humo.h) humo.v[hy * hw + hx] += luzHumo;
        const col = Math.floor(X / G.cw), fil = Math.floor(Y / G.ch);
        if (luz < 0.04 || col < -rx || col >= cols + rx || fil < -ry || fil >= filas + ry) return;
        const f0 = Math.max(0, fil - ry), f1 = Math.min(filas - 1, fil + ry);
        const c0 = Math.max(0, col - rx), c1 = Math.min(cols - 1, col + rx);
        for (let f = f0; f <= f1; f++) {
          for (let q = f * cols + c0, qf = f * cols + c1; q <= qf; q++) {
            if (dz >= G.prof[q]) continue;
            let v = Math.imul(k ^ Math.imul(q, -1640531535), -2048144789);
            v = Math.imul(v ^ (v >>> 13), -1028477387);
            v = ((v ^ (v >>> 16)) >>> 0) / 4294967296;
            G.prof[q] = dz; G.luz[q] = (rx > 1 && v < 0.3) ? 0 : luz * (0.8 + 0.4 * v);
          }
        }
      };
      // El ratón levanta el terreno (y lo que hay encima) y lo enciende
      const levantar = (X, Y) => {
        if (!conPuntero) return [X, Y, 0];
        const dx = X - px, dy = Y - py, d2 = dx * dx + dy * dy;
        if (d2 >= R2) return [X, Y, 0];
        const f = 1 - Math.sqrt(d2) / R, f2 = f * f;
        return [X + dx * f2 * 0.25, Y - f2 * R * 0.32, f2];
      };

      // 1 · El terreno: el valle de abajo y, girado media vuelta por encima, el mismo valle (sus lomas
      // cuelgan del techo y sus paredes bajan hasta juntarse con las de abajo: como un túnel, pero con
      // la forma del valle). El de arriba brilla menos y echa menos humo.
      const T = m.terreno;
      const ondaZ = cz + 1 + ((t * 1.55) % 12);       // una onda de luz que avanza por el valle
      const rIni = Math.max(0, Math.floor((cz + CERCA - T.zT0) / DZ_TERRENO));
      const rFin = Math.min(T.filas - 1, Math.floor((cz + VISTA - T.zT0) / DZ_TERRENO));
      const pasoX = movil ? 2 : 1;
      for (let r = rIni; r <= rFin; r++) {
        const z = T.zT0 + r * DZ_TERRENO, dz = z - cz;
        if (dz < CERCA) continue;
        const ex = ejeX(z), ey = ejeY(z) + SUELO, eyT = ejeY(z) - TECHO;
        // De cerca, el suelo es sobre todo humo; los caracteres salen a media distancia
        const lejos = 1 - suave(VISTA * 0.45, VISTA, dz);
        const niebla = suave(0.7, 3.4, dz) * lejos, nieblaHumo = suave(0.2, 1.2, dz) * lejos;
        if (nieblaHumo <= 0.01) continue;
        const pulso = e.quieto ? 0 : Math.exp(-Math.pow((z - ondaZ) * 1.4, 2)) * 0.45;
        const inv = F / dz;
        const rx = Math.min(3, Math.floor(DX_TERRENO * pasoX * inv / G.cw * 0.5)), ry = Math.min(2, Math.floor(DZ_TERRENO * 0.6 * inv / G.ch));
        for (let k = r * T.nx, kf = k + T.nx; k < kf; k += pasoX) {
          const u = T.u[k];
          const arriba = u > -3.3 && u < 3.3;            // el valle de arriba, más allá de donde se juntan las paredes, no se ve
          const ola = e.quieto ? 0 : 0.035 * Math.sin(z * 1.1 + u * 0.7 - t * 1.55);
          let [X, Y] = proyectar(ex + u, ey - T.h[k] + ola, dz);
          const abajoSeVe = X > -60 && X < W + 60 && Y > -60 && Y < H + 60;
          let Xt = 0, Yt = 0, arribaSeVe = false;
          if (arriba) {
            // El mismo punto, girado media vuelta: a la izquierda lo que abajo está a la derecha, y colgando
            [Xt, Yt] = proyectar(ex - u, eyT + T.h[k] - ola, dz);
            arribaSeVe = Xt > -60 && Xt < W + 60 && Yt > -60 && Yt < H + 60;
          }
          if (!abajoSeVe && !arribaSeVe) continue;
          // La veta: cerca de cada curva de nivel, más luz (y fluye despacio)
          const s = T.f[k] + (e.quieto ? 0 : t * 0.07), fr = s - Math.floor(s), d = Math.min(fr, 1 - fr);
          const veta = d < 0.08 ? (1 - d / 0.08) * 0.55 : 0;
          const foco = 0.55 + 0.45 * Math.exp(-u * u * 0.18);
          const base = foco * (0.08 + 0.5 * T.l[k] + veta + pulso * (0.4 + T.l[k]));
          const fondo = Math.abs(u) < 1.1 ? 0.45 : 1;          // en el fondo del valle mandan las horas
          let alza;
          if (abajoSeVe) {
            [X, Y, alza] = levantar(X, Y);
            sembrar(X, Y, dz, niebla * base * fondo + alza * 0.7, rx, ry, k, nieblaHumo * base);
          }
          if (arribaSeVe) {
            [Xt, Yt, alza] = levantar(Xt, Yt);
            sembrar(Xt, Yt, dz, LUZ_TECHO * niebla * base * fondo + alza * 0.5, rx, ry, k + 3, nieblaHumo * base * 0.55);
          }
        }
      }

      // 2 · El túnel del final: gira despacio y por él corren pulsos de luz hacia la cámara
      const TU = m.tunel;
      if (cz + VISTA > TU.z0) {
        const d = TU.d, rotacion = e.quieto ? 0 : -t * 0.21;
        for (let k = 0; k < TU.n; k++) {
          const o = k * 5, z = d[o], dz = z - cz;
          if (dz < 0.3 || dz > VISTA) continue;
          const th = d[o + 1] + rotacion, rr = d[o + 2];
          const x = ejeX(z) + Math.cos(th) * rr, y = ejeY(z) - 0.05 + Math.sin(th) * rr * 0.92;
          let [X, Y, inv] = proyectar(x, y, dz);
          if (X < -40 || X > W + 40 || Y < -40 || Y > H + 40) continue;
          let alza;
          [X, Y, alza] = levantar(X, Y);
          const niebla = suave(0.9, 4.9, dz) * (1 - suave(VISTA * 0.55, VISTA, dz));
          const fase = ((z + (e.quieto ? 0 : t * 4.5)) / 4) % 1;
          const pulso = Math.max(0, 1 - Math.abs(fase - 0.5) * 6) * 0.6;
          const luz = niebla * (d[o + 3] + d[o + 4] * (0.55 + pulso)) + alza * 0.6;
          const rx = Math.min(2, Math.floor(0.03 * inv / G.cw)), ry = Math.min(1, Math.floor(0.03 * inv / G.ch));
          sembrar(X, Y, dz, luz, rx, ry, k + 7);
        }
      }

      // 2b · El reloj de arena del fondo del túnel: el de siempre (ver crearRelojArena), en la misma rejilla
      // que el valle. Se ve venir de lejos, pequeño y apagado, abriéndose desde una línea, y crece al
      // acercarse. Gira solo y el ratón lo acelera y lo inclina, como en la pantalla de antes. Tapa lo que
      // tiene detrás; lo que tiene delante (las paredes del túnel) lo tapa a él.
      if (RR.aura) {
        if (e.quieto) { giroR = 0.6; inclinaR = 0.3; }
        else {
          giroVelR = lerp(giroVelR, 0.35 + e.par.x * 1.4, 1 - Math.pow(1 - 0.04, dt * 60));
          giroR += giroVelR * dt;
          inclinaR = lerp(inclinaR, 0.35 + e.par.y * 0.3, 1 - Math.pow(1 - 0.05, dt * 60));
        }
        const forma = e.quieto ? 1 : 0.02 + 0.98 * suave(VISTA - 1, VISTA - 3.5, dzR);
        const fino = RR.u * 2.3 > 26 * G.ch;                       // de lejos, con menos puntos basta
        RJ.cx = RR.Xc / G.cw; RJ.cy = (RR.Yc + 0.14 * RR.u) / G.ch;   // (un poco más abajo: la tapa de arriba se ve más grande)
        RJ.escala = RR.u * relojFino.DIST / G.ch;
        (fino ? relojFino : relojLigero).dibujar(RJ, forma, giroR, inclinaR);
        const rc = RJ.celdas, fig = RJ.fig;
        for (let k = 0, n = rc.length; k < n; k++) {
          fig[k] = 0;
          if (!rc[k] || G.prof[k] < dzR - 0.3) continue;             // vacía, o algo del túnel por delante
          fig[k] = rc[k]; G.prof[k] = dzR; G.luz[k] = 0;
        }
      }

      // 3 · El humo: la luz del terreno, emborronada, con jirones que se mueven despacio
      const hv = humo.v, ht = humo.t, hh = humo.h;
      for (let pasada = 0; pasada < 2; pasada++) {
        for (let y = 0; y < hh; y++) {                 // horizontal
          let suma = 0;
          for (let x = -3; x < hw; x++) {
            if (x + 3 < hw) suma += hv[y * hw + x + 3];
            if (x - 4 >= 0) suma -= hv[y * hw + x - 4];
            if (x >= 0) ht[y * hw + x] = suma / 7;
          }
        }
        for (let x = 0; x < hw; x++) {                 // vertical
          let suma = 0;
          for (let y = -3; y < hh; y++) {
            if (y + 3 < hh) suma += ht[(y + 3) * hw + x];
            if (y - 4 >= 0) suma -= ht[(y - 4) * hw + x];
            if (y >= 0) hv[y * hw + x] = suma / 7;
          }
        }
      }
      const data = humo.img.data, escalaHumo = movil ? 0.42 : 0.55;
      for (let y = 0, q = 0; y < hh; y++) {
        for (let x = 0; x < hw; x++, q++) {
          const jiron = e.quieto ? 0.7 : 0.35 + 0.75 * ondas(x * 0.07 + t * 0.06, y * 0.13 - t * 0.04);
          const v = Math.min(1, hv[q] * escalaHumo * jiron);
          const o = q * 4;
          data[o] = P.humo[0]; data[o + 1] = P.humo[1]; data[o + 2] = P.humo[2];
          data[o + 3] = v * P.alfaHumo;
        }
      }
      hctx.putImageData(humo.img, 0, 0);

      // 4 · El rastro del ratón y las ondas de los clics (encienden y cifran los caracteres)
      if (!e.quieto) {
        const caida = Math.exp(-dt * 2.2);
        for (let q = 0; q < rastro.length; q++) rastro[q] *= caida;
        if (conPuntero) {
          const cx = px / humo.cx, cy = py / humo.cy, rr = (movil ? 50 : 70) / humo.cx;
          for (let y = Math.max(0, Math.floor(cy - rr)); y <= Math.min(hh - 1, Math.ceil(cy + rr)); y++) {
            for (let x = Math.max(0, Math.floor(cx - rr)); x <= Math.min(hw - 1, Math.ceil(cx + rr)); x++) {
              const dd = Math.hypot(x - cx, y - cy) / rr;
              if (dd < 1) rastro[y * hw + x] = Math.max(rastro[y * hw + x], (1 - dd) * 0.8);
            }
          }
        }
        for (let i = clics.length - 1; i >= 0; i--) {
          const c = clics[i], edad = (ahora - c.t) / 1000;
          if (edad > 1.05) { clics.splice(i, 1); continue; }
          const radio = edad * 900 / humo.cx, ancho = 30 / humo.cx, fuerza = 1 - edad / 1.05;
          const cx = c.x / humo.cx, cy = c.y / humo.cy;
          for (let y = Math.max(0, Math.floor(cy - radio - ancho)); y <= Math.min(hh - 1, Math.ceil(cy + radio + ancho)); y++) {
            for (let x = Math.max(0, Math.floor(cx - radio - ancho)); x <= Math.min(hw - 1, Math.ceil(cx + radio + ancho)); x++) {
              const dd = Math.abs(Math.hypot(x - cx, y - cy) - radio);
              if (dd < ancho) rastro[y * hw + x] = Math.max(rastro[y * hw + x], (1 - dd / ancho) * fuerza);
            }
          }
        }
      }


      // 5 · La rejilla, fila a fila: una línea de texto por cada gris, con espacios donde no hay nada
      const rampa = RAMPA_ESCENA, NR = rampa.length - 1;
      ctx.globalAlpha = 1; alfa = 1;
      ctx.font = `500 ${G.tam * dpr}px ${FUENTE_MOSAICO}`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      const Ls = G.lineas;
      const textos = [[], [], [], [], []];
      for (let f = 0; f < filas; f++) {
        for (const L of Ls) L.fill(32);
        let hay = 0;
        const hy = Math.min(hh - 1, Math.floor((f + 0.5) * G.ch / humo.cy));
        for (let cc = 0, q = f * cols; cc < cols; cc++, q++) {
          const ra = e.quieto ? 0 : rastro[hy * hw + Math.min(hw - 1, Math.floor((cc + 0.5) * G.cw / humo.cx))];
          if (RR.aura && RJ.fig[q]) {                              // el reloj (cerca del ratón se alborota)
            Ls[4][cc] = ra > 0.3 && Math.random() < 0.4 ? azar(CIFRADO) : RJ.fig[q];
            hay |= 16;
            continue;
          }
          let l = G.luz[q] * G.vineta[q];
          if (RR.aura && G.prof[q] > dzR - 0.3) {                  // detrás del reloj de arena, el túnel se apaga
            const dx = ((cc + 0.5) * G.cw - RR.Xc) / RR.ax, dy = ((f + 0.5) * G.ch - RR.Yc) / RR.ay;
            l *= suave(0.35, 1, dx * dx + dy * dy);
          }
          if (ra > 0.05 && l > 0.04) l += ra * 0.6;
          if (l < 0.1) continue;
          const nivel = l < 0.2 ? 0 : l < 0.36 ? 1 : l < 0.6 ? 2 : 3;
          let c = rampa.charCodeAt(Math.max(1, Math.min(NR, Math.round(Math.pow(Math.min(1, l), 0.9) * NR))));
          if (ra > 0.3 || (cifra && Math.random() < cifra)) c = azar(CIFRADO);
          Ls[nivel][cc] = c;
          hay |= 1 << nivel;
        }
        for (let n = 0; n < 5; n++) if (hay & (1 << n)) textos[n].push(f, String.fromCharCode.apply(null, Ls[n]));
      }
      for (let n = 0; n < 5; n++) {
        ctx.fillStyle = n < 4 ? P.azules[n] : P.reloj;
        if (n === 4) { ctx.globalAlpha = alfaReloj; alfa = -1; }
        const tx = textos[n];
        for (let i = 0; i < tx.length; i += 2) ctx.fillText(tx[i + 1], 0, Math.round((tx[i] + 0.5) * G.ch * dpr));
      }
      ctx.globalAlpha = 1; alfa = 1;
      ctx.fillStyle = P.claro;

      // ¿Lo tapa el terreno? (si en su casilla hay algo bastante más cerca)
      const tapado = (X, Y, dz) => {
        const col = Math.floor(X / G.cw), fil = Math.floor(Y / G.ch);
        if (col < 0 || col >= cols || fil < 0 || fil >= filas) return false;
        return G.prof[fil * cols + col] < dz - 0.35;
      };
      // Proyecta un punto del mundo y lo dibuja
      const dibujar = (x, y, z, tam, c, brillo, propio) => {
        const dz = z - cz;
        if (dz < CERCA || dz > VISTA) return;
        let [X, Y, inv] = proyectar(x, y, dz);
        const s = Math.min(propio >= 0 ? 34 : 170, tam * inv);
        if (s < 1 || X < -s || X > W + s || Y < -s || Y > H + s) return;
        if (tapado(X, Y, dz)) return;
        let a = brillo * Math.min(1, (VISTA - dz) / (VISTA * 0.5)) * Math.min(1, (dz - CERCA) / 1.1);
        if (a < 0.03) return;
        if (!e.quieto) {
          if (propio >= 0) { if (ruido[propio]) { ruido[propio]--; c = cod[propio]; } }
          else if (cifra && Math.random() < cifra) c = azar(CIFRADO);
          let alza;
          [X, Y, alza] = levantar(X, Y);
          if (alza > 0.05) { a = Math.max(a, 0.9); if (Math.random() < 0.4) c = azar(CIFRADO); }
        }
        if (c === 183) punto(X, Y, Math.max(1, s * 0.18), a); else glifo(c, X, Y, s, a);
      };

      // 6 · Las horas, por el fondo del valle (de lejos a cerca)
      if (!e.quieto) {
        const cuantas = 30 + Math.min(260, e.velocidad * 26);       // deprisa, más horas cifradas
        for (let n = 0; n < cuantas; n++) {
          const i = Math.floor(Math.random() * m.N);
          ruido[i] = 3 + Math.floor(Math.random() * 8);
          cod[i] = azar(CIFRADO);
        }
      }
      const brillos = P === PALETAS.dia ? m.brilloDia : m.brillo;
      const dLejos = Math.min(m.dias - 1, Math.floor((cz + VISTA) / SEP)), dCerca = Math.max(0, Math.floor((cz + CERCA) / SEP));
      for (let d = dLejos; d >= dCerca; d--) {
        const z = d * SEP, ox = ejeX(z), suelo = ejeY(z) + SUELO;
        const ola = e.quieto ? 0 : 0.035 * Math.sin(z * 1.1 - t * 1.55);
        for (let h = 0; h < 24; h++) {
          const i = d * 24 + h;
          if (i >= m.N) break;
          dibujar(ox + (h - 11.5) * ANCHO_HORA + m.bacheX[i], suelo - m.altoHora[i] + ola, z, TAM_HORA, m.letra[i], brillos[i], i);
        }
      }

      // 7 · El polvo: sube despacio y se mece
      ctx.fillStyle = P.claro;
      const PV = m.polvo;
      for (let k = 0; k < PV.n; k++) {
        const z = PV.z[k];
        if (z < cz + CERCA) continue;
        if (z > cz + VISTA) break;
        const sube = e.quieto ? 0 : (t * PV.v[k]) % 1;
        const yy = ((PV.y[k] - sube + 1) % 1);          // de 0 (arriba) a 1 (abajo)
        const x = ejeX(z) + PV.x[k] + (e.quieto ? 0 : 0.08 * Math.sin(t * 0.5 + PV.s[k] * 20));
        const y = ejeY(z) - 1.4 + yy * (SUELO + 1.4);
        const dz = z - cz;
        const [X, Y, inv] = proyectar(x, y, dz);
        if (X < 0 || X > W || Y < 0 || Y > H) continue;
        const a = 0.55 * Math.min(1, yy * 4) * Math.min(1, (VISTA - dz) / 6) * Math.min(1, dz / 0.8);
        punto(X, Y, Math.min(4, Math.max(1, (0.6 + PV.s[k] * 1.6) * inv * 0.0045)), a);
      }

      // 8 · Las paradas: cifras de partículas y paneles de cuadraditos
      const pr = e.p == null ? m.enScroll(cz) : e.p;
      for (const st of m.estaciones) {
        if (st.tipo === 'texto') continue;
        let s = estado.get(st);
        if (!s) { s = { f: 0, modo: 'entra' }; estado.set(st, s); }
        const activa = pr >= st.de && pr <= st.a;
        if (activa && s.modo !== 'entra') { s.modo = 'entra'; if (s.f <= 0) s.f = 0; }
        if (!activa && s.modo === 'entra' && s.f > 0) s.modo = 'sale';
        if (e.quieto) s.f = activa ? 1 : 0;
        else if (s.modo === 'entra' && activa) s.f = Math.min(1, s.f + dt / (st.tipo === 'panel' ? 1.1 : 0.9));
        else s.f = Math.max(0, s.f - dt / (st.tipo === 'panel' ? 1.0 : 1.4));
        if (s.f <= 0) continue;
        if (st.tipo === 'cifra') pintarCifra(st, s, t, e.quieto, proyectar, cz, levantar);
        else pintarPanel(st, s, t, e.quieto, proyectar, cz, levantar);
      }

      // 9 · El cartel del fondo del túnel
      const C = m.cartel, cdz = m.cartelZ - cz;
      if (cdz > CERCA && cdz < VISTA) {
        const ox = ejeX(m.cartelZ), oy = ejeY(m.cartelZ) - 0.12;
        const brilloCartel = Math.min(1, (6.5 - cdz) / 2.5);
        for (let k = 0; k < C.n; k++) dibujar(ox + C.pts[2 * k] * C.ancho, oy + C.pts[2 * k + 1] * C.ancho, m.cartelZ, C.tam, C.g[k], brilloCartel, -1);
      }

      ctx.globalAlpha = 1; alfa = 1;
    }

    // Una cifra hecha de partículas: salen del suelo, suben y se juntan (al irse, vuelven a caer)
    function pintarCifra(st, s, t, quieto, proyectar, cz, levantar) {
      const D = 4.4;                                  // va por delante de la cámara
      const z0 = cz + D, ox = ejeX(z0), oy = ejeY(z0) - 0.32, suelo = ejeY(z0) + SUELO;
      const ancho = movil ? 1.55 : 2.4, tam = st.paso * ancho * 1.3;
      const sd = st.semillas;
      for (let k = 0; k < st.n; k++) {
        const a1 = sd[4 * k], a2 = sd[4 * k + 1], a3 = sd[4 * k + 2], a4 = sd[4 * k + 3];
        let pE = Math.min(1, Math.max(0, (s.f - a4 * 0.35) / 0.65));
        pE = 1 - Math.pow(1 - pE, 4);
        const e2 = pE * pE * (3 - 2 * pE);
        const wig = quieto ? 0 : 0.012 * pE;
        const x = lerp(ox + (a1 * 2 - 1) * 3.4, ox + st.pts[2 * k] * ancho, e2) + wig * Math.sin(t * 1.7 + a1 * 13);
        const y = lerp(suelo + 0.05 + a2 * 0.3, oy + st.pts[2 * k + 1] * ancho, e2) + wig * Math.cos(t * 1.3 + a2 * 7);
        const dz = lerp(D + (a3 * 2 - 1) * 2.6, D, e2);
        if (dz < 0.4) continue;
        let [X, Y, inv] = proyectar(x, y, dz);
        const sz = Math.min(120, tam * inv);
        if (X < -sz || X > W + sz || Y < -sz || Y > H + sz) continue;
        let a = Math.max(0.15 * Math.min(1, s.f * 4), suave(0.2, 1, pE)) * 0.95;
        let c = st.g[k];
        if (!quieto) {
          let alza;
          [X, Y, alza] = levantar(X, Y);
          if (pE < 0.85 || alza > 0.05 || Math.random() < 0.01) c = azar(CIFRADO);
        }
        if (pE < 0.5) punto(X, Y, Math.max(1, sz * 0.2), a);
        else glifo(c, X, Y, sz, a);
      }
    }

    // El panel de un programa: 12 × 10 cuadraditos curvados que entran girando y, al salir,
    // giran hacia el otro lado y se separan. Cada cuadradito lleva un carácter según su luz.
    function pintarPanel(st, s, t, quieto, proyectar, cz, levantar) {
      const CX = PANEL_CX, CY = PANEL_CY;
      const D = 3.1 - (quieto ? 0 : 0.25 * s.f);
      // Delante de la cámara y un poco arriba: el nombre va debajo. En el móvil, entre el marcador
      // (arriba) y el nombre (abajo del todo)
      const ox = ejeX(cz), oy = ejeY(cz) + (movil ? 0.5 : -0.46);
      const w = movil ? 1.8 : 1.5, h = w * CY / CX;   // cuadraditos cuadrados
      const ent = s.modo === 'entra' ? 1 - Math.pow(1 - s.f, 3) : 1;
      const sal = s.modo === 'sale' ? 1 - s.f : 0;
      const sal2 = sal * sal;
      const ang = 1.54 * (1 - ent) - 1.75 * (sal < 1 ? sal * sal * (3 - 2 * sal) : 1);
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const esc = 0.55 + 0.45 * ent;
      const sd = st.semillas, vals = st.valores;
      const tw = w / CX, th = h / CY, hueco = 0.035;
      const esquina = (lx, ly, k) => {
        const lz = 0.2 * Math.pow(lx / (w / 2), 2) - 0.1;   // el panel está un poco curvado
        let x = (lx * ca + lz * sa) * esc, z = (-lx * sa + lz * ca) * esc, y = ly * esc;
        if (sal > 0) {
          x += (sd[4 * k] - 0.5) * 2.4 * sal2; y += (sd[4 * k + 1] - 0.6) * 1.6 * sal2; z += (sd[4 * k + 2] - 0.3) * 2.2 * sal2;
        }
        const dz = D + z;
        return dz > 0.25 ? proyectar(ox + x, oy + y, dz) : null;
      };
      // Los cristales se agrupan por opacidad: un trazado por grupo en lugar de uno por cuadradito
      // (con 440 cuadraditos, en pantallas retina, iba a tirones). Los caracteres van encima.
      const rellenos = new Map(), bordes = new Map(), letras = [];
      const anadir = (mapa, alfa, q) => {
        const clave = Math.round(alfa * 32);
        if (clave < 1) return;
        let tr = mapa.get(clave);
        if (!tr) mapa.set(clave, tr = new Path2D());
        tr.moveTo(q[0], q[1]); tr.lineTo(q[2], q[3]); tr.lineTo(q[4], q[5]); tr.lineTo(q[6], q[7]); tr.closePath();
      };
      for (let j = 0; j < CY; j++) {
        for (let i = 0; i < CX; i++) {
          const k = j * CX + i;
          const aparece = suave(0, 0.6, ent * 1.5 - sd[4 * k + 3] * 0.5);
          // Los bordes del panel se difuminan, abajo más: así se funde con el camino. El cristal que
          // rodea el logo se apaga antes; el logo, hacia sus bordes, y las letras del centro se quedan.
          const u = (i + 0.5) / CX * 2 - 1, vv = (j + 0.5) / CY * 2 - 1;
          const dist = Math.pow(Math.pow(Math.abs(u), 4) + Math.pow(Math.abs(vv) * (vv > 0 ? 1.25 : 1), 4), 0.25);
          const enLogo = suave(0.1, 0.3, vals[k]);
          const difumina = lerp(1 - suave(0.25, 1, dist), 1 - suave(0.42, 1.05, dist), enLogo);
          const a = aparece * (1 - suave(0.2, 1, sal)) * difumina;
          if (a < 0.02) continue;
          const x0 = -w / 2 + i * tw + tw * hueco, x1 = x0 + tw * (1 - 2 * hueco);
          const y0 = -h / 2 + j * th + th * hueco, y1 = y0 + th * (1 - 2 * hueco);
          const p0 = esquina(x0, y0, k), p1 = esquina(x1, y0, k), p2 = esquina(x1, y1, k), p3 = esquina(x0, y1, k);
          if (!p0 || !p1 || !p2 || !p3) continue;
          const mx = (p0[0] + p2[0]) / 2, my = (p0[1] + p2[1]) / 2;
          if (mx < -100 || mx > W + 100 || my < -100 || my > H + 100) continue;
          const [, , alza] = levantar(mx, my);
          let v = vals[k] + (quieto ? 0 : 0.06 * Math.sin(t * 2.2 + k * 0.7)) + alza * 0.5;
          v = Math.min(1, Math.max(0, v));
          // El cuadradito: un cristal azul con borde
          const q = [p0[0] * dpr, p0[1] * dpr, p1[0] * dpr, p1[1] * dpr, p2[0] * dpr, p2[1] * dpr, p3[0] * dpr, p3[1] * dpr];
          anadir(rellenos, a * (0.04 + 0.7 * v * Math.sqrt(v)), q);
          anadir(bordes, a * 0.35, q);
          // y su carácter
          const lado = Math.min(Math.abs(p1[0] - p0[0]), Math.abs(p3[1] - p0[1]));
          if (lado > 4) {
            let c = RAMPA_ESCENA.charCodeAt(Math.max(1, Math.min(RAMPA_ESCENA.length - 1, Math.round(v * (RAMPA_ESCENA.length - 1)))));
            if (!quieto && (ent < 0.9 || sal > 0 || alza > 0.1 || Math.random() < 0.004)) c = azar(CIFRADO);
            letras.push(c, mx, my, lado * 0.72, a * (v > 0.6 ? 0.4 : 0.22 + 0.5 * v));
          }
        }
      }
      ctx.fillStyle = P.claro; ctx.strokeStyle = P.claro; ctx.lineWidth = 1;
      for (const [clave, tr] of rellenos) { ctx.globalAlpha = alfa = clave / 32; ctx.fill(tr); }
      for (const [clave, tr] of bordes) { ctx.globalAlpha = alfa = clave / 32; ctx.stroke(tr); }
      for (let n = 0; n < letras.length; n += 5) glifo(letras[n], letras[n + 1], letras[n + 2], letras[n + 3], letras[n + 4]);
    }

    return { medir, pintar, onda, cambiarModo, mundo: m };
  }

  // ---- Las letras de las paradas giran al entrar y al salir (como en el referente) y, mientras giran,
  // pasan por caracteres cifrados. data-vol = ms entre una letra y la siguiente.
  function prepararVuelo(el) {
    const nodos = [];
    const recorrido = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = recorrido.nextNode(); n; n = recorrido.nextNode()) nodos.push(n);
    const lector = document.createElement('span');
    lector.className = 'sr-only';
    lector.textContent = el.textContent.replace(/\s+/g, ' ').trim();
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
          const sp = document.createElement('span');
          sp.className = 'vl';
          sp.dataset.c = c;
          sp.textContent = c;
          pal.append(sp);
          letras.push(sp);
        }
        envoltorio.append(pal);
      });
      nodo.replaceWith(envoltorio);
    }
    el.prepend(lector);
    // Se miden sin el giro (girada, la letra ocupa otra cosa)
    letras.forEach(sp => { sp.style.transform = 'none'; });
    fijarAnchos(letras);
    letras.forEach(sp => { sp.style.transform = ''; });
    const paso = parseFloat(el.dataset.vol) || 20;
    letras.forEach((sp, i) => sp.style.setProperty('--d', Math.round(i * paso)));
    el._vuelo = letras;
  }
  const cifrando = new Set();
  let bucleVuelo = false;
  function cifrarVuelo(el, retardo) {
    if (!el._vuelo) return;
    const inicio = performance.now() + retardo, paso = parseFloat(el.dataset.vol) || 20;
    el._vuelo.forEach((sp, i) => { sp._t0 = inicio + i * paso; cifrando.add(sp); });
    if (!bucleVuelo) { bucleVuelo = true; requestAnimationFrame(pasoVuelo); }
  }
  function pasoVuelo(ahora) {
    for (const sp of cifrando) {
      const e = ahora - sp._t0;
      if (e >= 420) { sp.textContent = sp.dataset.c; cifrando.delete(sp); continue; }
      if (e >= -120 && Math.random() < 0.55) {
        const { rampa } = rampaDe(sp.dataset.c);
        sp.textContent = rampa[Math.floor(Math.random() * Math.min(rampa.length - 2, 48))];
      }
    }
    if (cifrando.size) requestAnimationFrame(pasoVuelo); else bucleVuelo = false;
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

    // Cuándo se ve cada parada (fracción del recorrido): lo dice el mundo, que también sabe qué la
    // acompaña en la escena (una cifra de partículas o un panel)
    const paradas = $$('.parada', escena).map(el => {
      const clave = el.dataset.parada === undefined ? el.dataset.programa : el.dataset.parada;
      const st = m.estaciones.find(x => x.clave === clave);
      const de = clave === 'inici' ? -1 : st ? st.de : 2, a = clave === 'inici' ? 0.04 : st ? st.a : 2;
      const textos = $$('[data-vol]', el);
      if (!sinMovimiento) textos.forEach(prepararVuelo);
      return { el, de, a, textos, visible: false, temporizador: 0, final: clave === 'final' };
    });
    function verParada(q, ver) {
      clearTimeout(q.temporizador);
      if (ver) {
        q.el.classList.remove('fuera');
        q.el.classList.add('visible');
        if (!sinMovimiento) q.textos.forEach((el, i) => cifrarVuelo(el, 80 + i * 110));
      } else if (sinMovimiento) {
        q.el.classList.remove('visible');
      } else {
        q.el.classList.add('fuera');
        q.temporizador = setTimeout(() => q.el.classList.remove('visible', 'fuera'), 750);
      }
    }

    // Arriba a la izquierda, cómo va el viaje; abajo, en el centro, una regla con dónde estás
    const estat = $('.viatge__estat', escena), regla = $('.viatge__progres', escena);
    const RAYAS = 31;
    const rayas = [];
    if (regla) for (let k = 0; k < RAYAS; k++) { const r = document.createElement('i'); regla.append(r); rayas.push(r); }
    let estatPrevio = '', rayaPrevia = -1;
    function hud(p) {
      const texto = p < 0.045 ? "DESPLAÇA'T PER ENDINSAR-T'HI" : p < 0.84 ? 'CONTINUA' : "GAIREBÉ HI ETS";
      if (estat && texto !== estatPrevio) { estatPrevio = texto; estat.textContent = texto; }
      const a = Math.round(Math.min(1, Math.max(0, p)) * (RAYAS - 1));
      if (a === rayaPrevia) return;
      rayaPrevia = a;
      rayas.forEach((r, k) => {
        const d = Math.abs(k - a);
        r.style.transform = `scaleY(${Math.max(0.22, 1 - d * 0.16).toFixed(2)})`;
        r.classList.toggle('aqui', k === a);
      });
    }

    const marca = n => $(`[data-marca="${n}"]`, escena);
    const mDia = marca('dia'), mHora = marca('hora'), mBarra = marca('barra'), mProg = marca('programa'), mTotal = marca('total');
    if (mTotal) mTotal.textContent = String(m.N);
    let ultimoMarcador = '';
    function marcador(cz) {
      if (!mDia) return;                                  // desde el 15/12 el viaje no tiene marcador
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
      for (const q of paradas) {
        const ver = p >= q.de && p <= q.a;
        if (ver === q.visible) continue;
        q.visible = ver;
        verParada(q, ver);
        const nombre = q.el.dataset.parada;
        if (nombre === 'inici') seccion.classList.toggle('al-inici', ver);
        // Al llegar delante del reloj salen sus textos (y el clic para entrar); si se vuelve a subir, se van
        if (nombre === 'final' && pantallaFinal) { if (ver) pantallaFinal.mostrar(); else pantallaFinal.ocultar(); }
      }
      hud(p);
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
    // Al clicar el valle, sale una onda
    window.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!enPantalla || terminado || sinMovimiento || !document.documentElement.classList.contains('en-viatge')) return;
      vista.onda(e.clientX, e.clientY);
    }, { passive: true });

    let pR = progreso(), zPrevia = m.camara(pR), velocidad = 0, avance = 0, salida = null;
    let enPantalla = true, corriendo = false, previo = 0, terminado = false;
    const VUELO_MS = 1100;                            // al entrar en la web: la cámara atraviesa el reloj hasta la portada

    function cuadro(ahora) {
      if (!enPantalla || terminado) { corriendo = false; return; }
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      const objetivo = progreso();
      pR = Math.abs(objetivo - pR) < 0.00002 ? objetivo : lerp(pR, objetivo, 1 - Math.exp(-dt * 4));
      let z = m.camara(pR);
      // Al entrar en la web desde el final, la cámara atraviesa el reloj y se para delante del cartel (la
      // portada es esta misma pantalla). Si se salta el viaje a medias, la cámara se lanza hacia delante
      // y la escena se funde.
      if (salida && salida.final) {
        const u = Math.min(1, (ahora - salida.t0) / VUELO_MS), s = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        z = lerp(salida.zDesde, m.zPortada, s);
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
      vista.pintar({ z, p: salida ? 2 : pR, ahora, px: conRaton ? raton.x : -1e4, py: conRaton ? raton.y : -1e4, par, velocidad, quieto: false });
      if (!salida) { mostrarParadas(pR); marcador(z); }
      else if (!salida.hecha && ahora - salida.t0 >= (salida.final ? VUELO_MS : 950)) {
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
      const ancla = q.de < 0 ? 0 : q.a > 1 ? 1 : (q.de + q.a) / 2;   // el final, delante del reloj
      mostrarParadas(ancla);
      if (q === quietaPrevia) return;
      quietaPrevia = q;
      const z = m.camara(ancla);
      vista.pintar({ z, p: ancla, ahora: 0, px: -1e4, py: -1e4, par: { x: 0, y: 0 }, velocidad: 0, quieto: true });
      marcador(z);
    }

    new ResizeObserver(() => {
      if (!vista.medir()) return;
      if (sinMovimiento) { quietaPrevia = null; repintarQuieto(); }
    }).observe(escena);
    // De noche a día o al revés: otros colores (con «reducir movimiento», se vuelve a pintar)
    window.addEventListener('canvi-mode', () => {
      vista.cambiarModo();
      if (sinMovimiento) { quietaPrevia = null; repintarQuieto(); }
    });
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
      // Salida hacia la web. Desde el final: la cámara atraviesa el reloj hasta el cartel y se pasa a la
      // portada, que es la misma pantalla. Si se salta a medias: la cámara se lanza hacia delante y se funde a negro.
      salir(fin, deGolpe) {
        if (sinMovimiento || !corriendo || deGolpe) { terminado = true; fin(null); return; }
        const final = paradas.some(q => q.el.dataset.parada === 'final' && q.visible);
        seccion.classList.add(final ? 'asentando' : 'saliendo');
        salida = { t0: performance.now(), final, zDesde: zPrevia, fin: estado => { terminado = true; fin(estado); }, hecha: false };
      },
    };
  }

  /* ---------- 3b. El final del viaje: el reloj y la entrada a la web ----------
     Como en aino.agency: una barra de «=» que se llena, una figura 3D hecha de caracteres que gira
     con el ratón, y no se pasa a la web hasta hacer clic. Desde el 15/12 la figura es un reloj de
     arena que está dentro del propio viaje, al fondo del túnel; al hacer clic, el reloj se vacía y la
     arena, blanca, llena la pantalla, que se convierte en la web. */

  const RAMPA_ESCENA = ' .-:/+=<>!?I73254689ON';   // de más claro a más denso
  /* El reloj de arena de caracteres: acanalado y retorcido, dibujado en una rejilla con una escala
     de caracteres (de claro a denso según la luz). Es el de siempre (el de la pantalla del final hasta
     el 15/12); desde el 15/12 está dentro del viaje, al fondo del túnel (ver «2b» en crearVista), en la
     misma rejilla que el valle. NT, NTH y NC = cuántos puntos se calculan (más = más detalle).
     dibujar(rejilla, forma, giro, inclina, arena):
       rejilla = { cols, filas, cw, ch, celdas, prof [, arena] [, zoom] [, cx, cy, escala] }
         (zoom < 1 deja más aire alrededor; cx, cy y escala lo colocan y le dan tamaño: en el viaje,
         donde cae el fondo del túnel y según lo lejos que está)
       arena   = 0..1 (opcional): cuánta arena ha caído. Sin arena, el reloj es macizo. */
  function crearRelojArena(NT, NTH, NC) {
    const costh = new Float32Array(NTH + 1), senth = new Float32Array(NTH + 1);
    for (let i = 0; i <= NTH; i++) { costh[i] = Math.cos(i / NTH * TAU); senth[i] = Math.sin(i / NTH * TAU); }
    const LUZ = (() => { const v = [-0.45, 0.6, -0.65]; const n = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return v.map(x => x / n); })();
    const DIST = 3.4, ALTO = 1.15, R_TAPA = 0.72;
    const ARENA_MAX = 0.8;                          // hasta qué altura llega la arena en cada mitad
    const CHORRO = ':|!:.|';                        // la arena que cae por el cuello
    const nRampa = RAMPA_ESCENA.length;
    let rotA = 1, rotB = 0, rotC = 1, rotD = 0, formaAct = 1, giroAct = 0;

    // Radio según la altura (s = 0 en el cuello, 1 en las tapas): cuello fino, panza a media altura
    function radio(s) {
      if (s < 0.5) return 0.1 + 0.9 * Math.pow(Math.sin(s / 0.5 * Math.PI / 2), 1.2);
      const u = (s - 0.5) / 0.5;
      return 1 - (1 - R_TAPA) * u * u;
    }

    // Puntos de una fila de la superficie, con la rotación ya aplicada. parche 0 = cuerpo, 1 y 2 = tapas.
    // Cada punto sirve para dos filas (la suya y la anterior), así que se calcula una sola vez.
    const filaA = new Float32Array((NTH + 1) * 3), filaB = new Float32Array((NTH + 1) * 3);
    function calcularFila(out, parche, a) {
      let r0, y0, t = 0;
      if (parche === 0) {
        t = -1 + a * (2 / NT);
        r0 = radio(Math.abs(t)) * formaAct;
        y0 = t * ALTO;
      } else {
        r0 = (a / NC) * R_TAPA * formaAct;
        y0 = (parche === 1 ? 1 : -1) * ALTO;
      }
      const yC = y0 * rotC, yD = y0 * rotD;
      for (let i = 0, o = 0; i <= NTH; i++, o += 3) {
        const r = parche === 0 ? r0 * (1 + 0.16 * Math.cos(5 * (i / NTH * TAU + giroAct) + 3 * t)) : r0;
        const x0 = r * costh[i], z0 = r * senth[i];
        const z1 = -x0 * rotB + z0 * rotA;                                             // giro sobre su eje
        out[o] = x0 * rotA + z0 * rotB;
        out[o + 1] = yC - z1 * rotD;                                                     // inclinación
        out[o + 2] = yD + z1 * rotC;
      }
    }

    function dibujar(rejilla, forma, giro, inclina, arena) {
      const { cols, filas, cw, ch, celdas, prof } = rejilla;
      const mascara = rejilla.arena;
      celdas.fill(0); prof.fill(0);
      if (mascara) mascara.fill(0);
      rotA = Math.cos(giro * 0.35); rotB = Math.sin(giro * 0.35);
      rotC = Math.cos(inclina); rotD = Math.sin(inclina);
      formaAct = forma; giroAct = giro;
      const aspecto = ch / cw;
      // la figura cabe en alto y también en ancho (en vertical, en móvil)
      const escala = rejilla.escala || Math.min(filas * 0.33, cols * 0.4 / aspecto) * DIST * (rejilla.zoom || 1);
      const cx = rejilla.cx ?? cols / 2, cy = rejilla.cy ?? filas / 2;
      const conArena = arena != null;
      const nivelArriba = conArena ? ARENA_MAX * (1 - arena) : 0;     // arriba: del cuello hacia arriba
      const nivelAbajo = conArena ? -1 + ARENA_MAX * arena : -1;      // abajo: desde la base hacia arriba
      for (let parche = 0; parche < 3; parche++) {
        const n = parche === 0 ? NT : NC;
        let fa = filaA, fb = filaB;
        calcularFila(fa, parche, 0);
        for (let a = 0; a < n; a++) {
          calcularFila(fb, parche, a + 1);
          // ¿Esta fila está llena de arena?
          let llena = false;
          if (conArena) {
            if (parche === 0) {
              const t = -1 + a * (2 / NT);
              llena = (t >= 0 && t <= nivelArriba) || (t < 0 && t <= nivelAbajo);
            } else if (parche === 2) {
              llena = arena > 0.02;
            }
          }
          for (let i = 0, o = 0; i < NTH; i++, o += 3) {
            const px = fa[o], py = fa[o + 1], pz = fa[o + 2];
            const z = pz + DIST;
            const col = Math.floor(cx + px * escala * aspecto / z);
            const fila = Math.floor(cy - py * escala / z);
            if (col < 0 || col >= cols || fila < 0 || fila >= filas) continue;
            const k = fila * cols + col;
            const inv = 1 / z;
            if (inv <= prof[k]) continue;
            // Normal = producto vectorial de las dos tangentes (hacia el punto de al lado y hacia la fila siguiente)
            const ux = fa[o + 3] - px, uy = fa[o + 4] - py, uz = fa[o + 5] - pz;
            const vx = fb[o] - px, vy = fb[o + 1] - py, vz = fb[o + 2] - pz;
            let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            const nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
            nx /= nl; ny /= nl; nz /= nl;
            if (nz > 0) { nx = -nx; ny = -ny; nz = -nz; }                              // la cara que mira a la cámara
            const luz = Math.max(0, nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]);
            let v = 0.22 * (-nz) + 0.78 * luz;                                          // los bordes salen más claros
            // Con arena: el cristal vacío se dibuja con caracteres finos y la arena con los densos
            if (conArena) v = llena ? 0.5 + 0.5 * v : v * 0.34;
            prof[k] = inv;
            celdas[k] = RAMPA_ESCENA.charCodeAt(1 + Math.min(nRampa - 2, Math.floor(v * (nRampa - 1))));
            if (mascara) mascara[k] = llena ? 1 : 0;
          }
          const tmp = fa; fa = fb; fb = tmp;
        }
      }

      // El chorro de arena que cae por el cuello, por delante del cristal vacío
      if (conArena && arena > 0.005 && arena < 0.995) {
        const pasos = Math.ceil(filas * 1.5);
        for (let j = 0; j <= pasos; j++) {
          const t = (j / pasos) * nivelAbajo;                           // de 0 (cuello) hasta la arena de abajo
          const y0 = t * ALTO;
          const py = y0 * rotC, z = y0 * rotD + DIST;
          const col = Math.floor(cx);
          const fila = Math.floor(cy - py * escala / z);
          if (fila < 0 || fila >= filas) continue;
          const k = fila * cols + col;
          if (mascara && mascara[k]) continue;
          celdas[k] = CHORRO.charCodeAt(Math.floor(Math.random() * CHORRO.length));
        }
      }
    }

    return { dibujar, DIST, ALTO };
  }

  const TEXTO_BOTON = 'CLICA PER ENTRAR A LA WEB';

  /* El final del viaje. Desde el 15/12 el reloj está dentro del propio viaje, al fondo del
     túnel (ver «4b» en crearVista): ya no hay otra pantalla. Esta capa solo pone encima los textos
     (desde el 15/12, solo «CLICA PER ENTRAR A LA WEB»; antes, también la barra de «=», el título y la hora),
     cada uno sobre su casilla negra para que se lea, y hace de botón en toda la pantalla. Al clicar
     (desde el 15/12, en lugar de la cascada), el reloj se vacía: del cuello cae un hilo de arena hecha de
     caracteres y la arena, blanca, llena la pantalla desde abajo, con un montón debajo del hilo. Cuando
     lo ha tapado todo, se pasa a la web, que es blanca, y la arena se funde con ella. Si se vuelve a
     subir antes de clicar, se va.
     Devuelve { mostrar(), ocultar() }. */
  function crearPantallaFinal() {
    const raiz = $('#entrada');
    if (!raiz) return null;

    const lienzo = $('.entrada__lienzo', raiz);
    const boton = $('.entrada__boton', raiz);
    const ctx = lienzo.getContext('2d');

    // --- Rejilla de caracteres (solo para los textos) ---
    let cols = 0, filas = 0, cw = 8, ch = 16, dpr = 1, tam = 12;
    let celdas, tipo;                                  // código de carácter de cada casilla y si es texto (1)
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
      tipo = new Uint8Array(cols * filas);
      const w = Math.max(1, Math.round(cw * dpr)), h = Math.max(1, Math.round(ch * dpr));
      atlas = crearAtlas(w, h, (c, x, y, cod) => {
        c.fillStyle = esDia() ? '#000' : '#fff';       // de día, en negro sobre casillas claras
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
    // Las casillas negras de debajo de los textos (de la fila f0 a la f1; las demás, sin nada)
    function fondoTextos(f0, f1) {
      ctx.fillStyle = esDia() ? 'rgba(238, 241, 247, 0.86)' : 'rgba(0, 0, 0, 0.86)';
      ctx.beginPath();
      for (let f = Math.max(0, f0); f < Math.min(filas, f1); f++) {
        for (let c = 0; c < cols; c++) {
          if (!tipo[f * cols + c]) continue;
          let c1 = c;
          while (c1 + 1 < cols && tipo[f * cols + c1 + 1]) c1++;
          const x0 = Math.floor(c * cw * dpr), x1 = Math.ceil((c1 + 1) * cw * dpr);
          ctx.rect(x0, Math.floor(f * ch * dpr), x1 - x0, Math.ceil(ch * dpr));
          c = c1;
        }
      }
      ctx.fill();
    }

    // --- Textos sobre la rejilla ---
    function escribir(texto, fila, col, t, retraso = 0) {
      for (let i = 0; i < texto.length; i++) {
        const c = col + i;
        if (fila < 0 || fila >= filas || c < 0 || c >= cols) continue;
        const k = fila * cols + c;
        // las letras aparecen entre ruido y se asientan una tras otra
        const edad = (t - retraso - i * 28) / 380;
        tipo[k] = edad > 0 ? 1 : 0;
        const letra = texto[i];
        if (letra === ' ') { celdas[k] = 0; continue; }
        celdas[k] = edad >= 1 ? letra.charCodeAt(0)
          : edad > 0 ? RAMPA.charCodeAt(Math.floor(Math.random() * 40)) : 0;
      }
    }
    // Todos los textos de la pantalla
    function textos(t, ahora) {
      celdas.fill(0); tipo.fill(0);
      // Desde el 15/12 solo el aviso: sin la barra de «=», el título ni la hora de arriba (lo pidió Joan)
      const parpadeo = Math.floor(ahora / 520) % 2 === 0;
      escribir(TEXTO_BOTON + (parpadeo ? '_' : ' '), filas - 2, Math.floor((cols - TEXTO_BOTON.length - 1) / 2), t, 600);
    }

    // --- Estado ---
    let fase = 'oculta';                    // oculta → lista → saliendo
    let t0 = 0, tClic = 0, corriendo = false;
    let congelado = 0;                      // al clicar, los textos se quedan como estaban
    const raton = { cx: -99, cy: -99 };

    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;   // en el móvil, el dedo hace scroll
      if (!e.clientX && !e.clientY && !e.movementX && !e.movementY) return; // el navegador a veces avisa de un ratón en (0, 0) que no existe
      raton.cx = e.clientX / cw; raton.cy = e.clientY / ch;
    }, { passive: true });


    function cuadro(ahora) {
      if (fase === 'oculta') { corriendo = false; return; }
      const t = ahora - t0;
      textos(fase === 'saliendo' ? congelado : t, ahora);

      // Las letras se alborotan cerca del puntero
      const R = 5;
      for (let f = Math.max(0, Math.floor(raton.cy - R)); f <= Math.min(filas - 1, Math.ceil(raton.cy + R)); f++) {
        for (let c = Math.max(0, Math.floor(raton.cx - R * 1.8)); c <= Math.min(cols - 1, Math.ceil(raton.cx + R * 1.8)); c++) {
          const k = f * cols + c;
          if (!celdas[k]) continue;
          const dx = (c - raton.cx) / 1.8, dy = f - raton.cy;
          if (dx * dx + dy * dy < R * R && Math.random() < 0.3) celdas[k] = RAMPA.charCodeAt(Math.floor(Math.random() * RAMPA.length));
        }
      }

      // --- Dibujo: debajo de la capa se ve el viaje ---
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.globalAlpha = 1;
      if (arena && arena.fundido >= 0) {
        // Ya en la web: la arena (blanca) se funde con la pantalla blanca de la web
        const a = 1 - (ahora - arena.fundido) / FUNDIDO_MS;
        if (a <= 0) { terminar(); return; }
        ctx.globalAlpha = a;
        ctx.fillStyle = arena.color;
        ctx.fillRect(0, 0, lienzo.width, lienzo.height);
        requestAnimationFrame(cuadro);
        return;
      }
      fondoTextos(0, filas);
      for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
        const cod = celdas[f * cols + c];
        if (cod && cod !== 32) pintarCaracter(cod, c, f);
      }
      if (arena && pintarArena(ahora)) {
        arena.fundido = ahora;
        entrarWeb(true);                                  // la pantalla ya está blanca: se cambia a la web
      }
      requestAnimationFrame(cuadro);
    }

    // Quieto (con «reducir movimiento»): los textos, de una vez
    function pintarQuieto() {
      textos(1e6, 0);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      fondoTextos(0, filas);
      for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
        const cod = celdas[f * cols + c];
        if (cod && cod !== 32 && cod !== 95) pintarCaracter(cod, c, f);   // sin el «_» que parpadea
      }
    }

    function terminar() {
      fase = 'oculta';
      raiz.classList.remove('visible');
      document.documentElement.classList.remove('con-reloj');
      arena = null;
      corriendo = false;
    }

    // --- La arena del final: el reloj se vacía y la pantalla se llena de arena blanca ---
    const ARENA_MS = 3000, FUNDIDO_MS = 900;
    const GRANOS = '.,:;-=+*#%@';                          // de suelto a apretado
    let arena = null;                                     // { t0, color, fundido }
    // Pinta la arena; devuelve true cuando ya lo tapa todo
    function pintarArena(ahora) {
      const u = Math.min(1, (ahora - arena.t0) / ARENA_MS);
      const e = u < 0.15 ? u * u / 0.3 : u - 0.075 + 0.075 * (u - 0.15) / 0.85;   // arranca suave y luego sube a ritmo
      const cc = cols / 2, cuello = filas * 0.5;          // el hilo sale del cuello del reloj, en medio
      const monton = 6 * (1 - e) + 1.5;                   // el montón de debajo del hilo, en filas
      const base = (filas + monton + 2) * (1 - e) - monton - 4;
      const t = ahora / 1000;
      const sup = new Float32Array(cols);
      for (let c = 0; c < cols; c++) {
        const d = (c - cc) / (cols * 0.17);
        sup[c] = base - monton * Math.exp(-d * d) + 0.45 * Math.sin(c * 0.12 + t * 2.4) + 0.2 * Math.sin(c * 0.41 - t * 1.9);
      }
      // El cuerpo de la arena: blanco
      ctx.fillStyle = arena.color;
      ctx.beginPath();
      for (let c = 0; c < cols; c++) {
        const y = Math.max(0, Math.ceil(sup[c] + 1) * ch * dpr);
        ctx.rect(Math.floor(c * cw * dpr), y, Math.ceil(cw * dpr) + 1, lienzo.height - y);
      }
      ctx.fill();
      // La superficie: granos sueltos encima, más apretados cuanto más abajo
      for (let c = 0; c < cols; c++) {
        const f1 = Math.ceil(sup[c] + 1);
        for (let f = Math.max(0, f1 - 4); f < Math.min(filas, f1); f++) {
          const prox = 1 - (f1 - f - 1) / 4;
          if (Math.random() > 0.25 + 0.7 * prox) continue;
          pintarCaracter(GRANOS.charCodeAt(Math.min(GRANOS.length - 1, Math.floor((prox * 0.8 + Math.random() * 0.3) * GRANOS.length))), c, f);
        }
      }
      // El hilo de arena: del cuello del reloj hasta el montón, mientras aún se ve
      const fondoHilo = Math.floor(sup[Math.round(cc)]);
      for (let f = Math.ceil(cuello); f < Math.min(filas, fondoHilo); f++) {
        for (let k = -2; k <= 2; k++) {
          if (Math.random() > (k === 0 ? 0.9 : Math.abs(k) === 1 ? 0.55 : 0.18)) continue;
          pintarCaracter(GRANOS.charCodeAt(Math.floor(Math.random() * 5)), Math.round(cc) + k, f);
        }
      }
      return u >= 1;
    }

    function mostrar() {
      if (fase !== 'oculta') return;
      medir();
      fase = 'lista';
      raiz.classList.add('visible');
      document.documentElement.classList.add('con-reloj');   // el marcador y la regla del viaje se esconden
      boton.disabled = false;
      boton.focus({ preventScroll: true });
      if (sinMovimiento) { pintarQuieto(); return; }
      t0 = performance.now();
      if (!corriendo) { corriendo = true; requestAnimationFrame(cuadro); }
    }

    function ocultar() {
      if (fase !== 'lista') return;
      fase = 'oculta';
      boton.disabled = true;
      raiz.classList.remove('visible');
      document.documentElement.classList.remove('con-reloj');
    }

    function entrar() {
      if (fase !== 'lista') return;
      boton.disabled = true;
      if (sinMovimiento) {
        // Sin movimiento: la web aparece de golpe
        fase = 'oculta';
        raiz.classList.remove('visible');
        document.documentElement.classList.remove('con-reloj');
        entrarWeb();
        return;
      }
      fase = 'saliendo';
      tClic = performance.now();
      congelado = tClic - t0;
      const color = getComputedStyle(document.documentElement).getPropertyValue('--blanco').trim() || '#fff';
      arena = { t0: tClic, color, fundido: -1 };
    }
    boton.addEventListener('click', entrar);
    const rehacer = () => {
      if (fase === 'oculta') return;
      medir();
      if (sinMovimiento) pintarQuieto();
    };
    window.addEventListener('resize', rehacer);
    window.addEventListener('canvi-mode', rehacer);    // de noche a día o al revés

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

  /* ---------- 3e. Dins de la web: el temps de qui mira ----------
     Una sola escena: un torbellí de caràcters que gira a poc a poc, i, amb el temps que s'hi passa,
     una darrere l'altra, les reflexions (data-reflexio) s'hi van formant: els caràcters surten del
     torbellí i fan les lletres. Cada frase triga més que l'anterior a formar-se; es queda una estona i
     torna al torbellí, i comença la següent. L'última es queda. No hi ha drecera:
       · el temps només compta mentre l'escena es veu (més de la meitat) i la pestanya és oberta;
       · amb pressa (moure el ratolí o el dit de pressa, o la roda), el torbellí s'accelera i el que
         s'estava formant es desfà («Més a poc a poc»).
     Es dibuixa en una rejilla de caràcters petits (com el mosaic dels textos), amb quatre grisos.
     Amb «reduir moviment», el torbellí està quiet i les frases apareixen al mateix ritme, sense volar. */
  function iniciarTemps() {
    const sec = $('.temps');
    if (!sec) return;
    const lienzo = $('.temps__lienzo', sec), ctx = lienzo.getContext('2d');
    const frases = $$('[data-reflexio]', sec);
    if (!frases.length) return;
    const elAqui = $('[data-temps-aqui]', sec), elBarra = $('[data-temps-barra]', sec), elN = $('[data-temps-n]', sec);
    $$('[data-temps-total]', sec).forEach(el => { el.textContent = String(frases.length); });
    const K = frases.length;
    // Lo que tarda cada frase en formarse (s): cada una, más que la anterior. Y lo que se queda formada.
    const FORMAR = frases.map((_, k) => 6 + k * 1.4);
    // Cada mensaje se forma de una manera (data-forma): remoli, pluja, sorra, dispersio, escombrat o centre
    const FORMAS = frases.map(el => el.dataset.forma || 'remoli');
    const QUIETA = frases.map(el => 3.5 + el.textContent.length * 0.06);
    const DESFER = 1.4;
    // Sobre blanco: el torbellino en grises (desde el 15/12, más oscuros: las estelas, los brazos y el centro)
    // y la frase, negra
    const TONOS = ['#a8a8a8', '#555555', '#222222', '#000000'];
    const LIGEROS = ':-=+*/';
    const DENSOS = 'N0O98$#@';

    const G = { left: 0, top: 0, W: 0, H: 0, dpr: 1, cols: 0, filas: 0, cw: 4, ch: 8, f: 7, movil: false, celdas: null, nivel: null, lineas: null };
    // Las partículas: en el torbellino (brazo, fase, desvío, velocidad) y, si les toca, su sitio en la frase
    const MAX = 24000, BRAZOS = 3;
    const fase = new Float32Array(MAX), desvio = new Float32Array(MAX), vel = new Float32Array(MAX);
    const retraso = new Float32Array(MAX), letra = new Uint16Array(MAX);
    const orbita = new Float32Array(MAX);           // los sueltos (uno de cada ocho) giran en su órbita, sin caer
    // Alrededor de las letras de la frase, un margen: ahí el torbellino se apaga (desde el 15/12; antes, en toda
    // la franja de la frase), así la frase se lee y el torbellino sigue entero alrededor
    let halo = null;
    const destino = new Int32Array(MAX).fill(-1);    // casilla de destino (o -1: se queda en el torbellino)
    let nTorbellino = 0, nFrase = 0;
    let semilla = 11;
    const azar = () => { semilla = (Math.imul(semilla, 1103515245) + 12345) | 0; return ((semilla >>> 8) & 0xffff) / 65536; };

    function medir() {
      const r = sec.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      G.W = r.width; G.H = Math.min(r.height, window.innerHeight * 1.2);
      G.movil = G.W < 720;
      G.dpr = Math.min(2, window.devicePixelRatio || 1);
      lienzo.width = Math.round(G.W * G.dpr); lienzo.height = Math.round(G.H * G.dpr);
      G.f = G.movil ? 4.2 : 7;                         // tamaño de cada carácter (px)
      ctx.font = `500 ${G.f}px ${FUENTE_MOSAICO}`;
      G.cw = ctx.measureText('M').width; G.ch = G.f * 1.02;
      G.cols = Math.ceil(G.W / G.cw); G.filas = Math.ceil(G.H / G.ch);
      G.celdas = new Uint16Array(G.cols * G.filas); G.nivel = new Int8Array(G.cols * G.filas);
      G.lineas = TONOS.map(() => new Uint16Array(G.cols));
      // El torbellino: más partículas en pantallas grandes
      nTorbellino = Math.min(16000, Math.round(G.cols * G.filas * (G.movil ? 0.4 : 0.28)));
      for (let i = 0; i < MAX; i++) {
        fase[i] = azar();
        desvio[i] = (azar() - 0.5) * (0.08 + 0.34 * azar());  // brazos más definidos
        vel[i] = 0.6 + 0.8 * azar();
        retraso[i] = azar();
        letra[i] = LIGEROS.charCodeAt(Math.floor(azar() * LIGEROS.length));
        orbita[i] = 0.06 + 0.94 * Math.pow(azar(), 0.7);
      }
      prepararFrase(estado.k);
      return true;
    }

    // Las casillas de la frase k: se escribe en un lienzo aparte y se mira qué casillas quedan dentro
    function textoDe(k) {
      const el = frases[k], p = el.dataset.plantilla;
      if (!p) return el.textContent.replace(/\s+/g, ' ').trim();
      return p.replace('{hores}', formato(Math.round(totalHoras), 0)).replace('{temps}', tiempoEnPalabras(estado.visto));
    }
    function prepararFrase(k) {
      nFrase = 0;
      if (!G.cols) return;
      const texto = textoDe(k);
      const c = document.createElement('canvas');
      c.width = Math.ceil(G.W); c.height = Math.ceil(G.H);
      const g = c.getContext('2d', { willReadFrequently: true });
      const familia = getComputedStyle(document.body).fontFamily;
      // Tan grande como quepa: en la rejilla, las letras pequeñas no se leen
      const ancho = G.W * (G.movil ? 0.9 : 0.84);
      const maxLineas = G.movil ? 7 : 4;
      let fs = G.movil ? Math.min(G.W * 0.2, 84) : Math.min(G.W * 0.12, G.H * 0.22, 210);
      let lineas;
      for (let intento = 0; intento < 20; intento++) {
        g.font = `800 ${fs}px ${familia}`;
        lineas = [];
        let linea = '';
        for (const palabra of texto.split(' ')) {
          const prueba = linea ? linea + ' ' + palabra : palabra;
          if (linea && g.measureText(prueba).width > ancho) { lineas.push(linea); linea = palabra; } else linea = prueba;
        }
        if (linea) lineas.push(linea);
        const anchoMax = Math.max(...lineas.map(l => g.measureText(l).width));
        if (lineas.length <= maxLineas && lineas.length * fs * 0.98 <= G.H * 0.64 && anchoMax <= G.W * 0.94) break;
        fs *= 0.93;
      }
      g.fillStyle = '#fff'; g.strokeStyle = '#fff';
      g.lineWidth = fs * 0.04; g.lineJoin = 'round';      // un poco más gruesas: en la rejilla se leen mejor
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const inter = fs * 0.98, y0 = G.H * 0.47 - (lineas.length - 1) * inter / 2;
      lineas.forEach((l, i) => { g.fillText(l, G.W / 2, y0 + i * inter); g.strokeText(l, G.W / 2, y0 + i * inter); });
      const d = g.getImageData(0, 0, c.width, c.height).data;
      const celdas = [];
      for (let f = 0; f < G.filas; f++) {
        const y = Math.floor((f + 0.5) * G.ch);
        if (y >= c.height) break;
        for (let col = 0; col < G.cols; col++) {
          const x = Math.floor((col + 0.5) * G.cw);
          if (x < c.width && d[(y * c.width + x) * 4 + 3] > 110) celdas.push(f * G.cols + col);
        }
      }
      halo = new Uint8Array(G.cols * G.filas);
      const MX = G.movil ? 2 : 3, MY = G.movil ? 1 : 2;
      for (const q of celdas) {
        const f0 = Math.floor(q / G.cols), c0 = q % G.cols;
        for (let f = Math.max(0, f0 - MY); f <= Math.min(G.filas - 1, f0 + MY); f++) {
          for (let c = Math.max(0, c0 - MX); c <= Math.min(G.cols - 1, c0 + MX); c++) halo[f * G.cols + c] = 1;
        }
      }
      // Cada casilla de la frase la ocupa una partícula (las del final de la lista; las primeras son el torbellino)
      destino.fill(-1);
      nFrase = Math.min(celdas.length, MAX - nTorbellino);
      for (let j = 0; j < nFrase; j++) {
        const q = Math.floor(azar() * celdas.length);
        destino[nTorbellino + j] = celdas[q];
        celdas[q] = celdas[celdas.length - 1]; celdas.pop();
      }
    }

    // Estado: qué frase, en qué fase (formando, quieta o deshaciéndose) y cuánto formada (f, 0–1)
    const estado = { k: 0, fase: 'formant', f: 0, t: 0, visto: 0, prisa: 0, giro: 0, ox: 0, oy: 0 };

    function tiempoEnPalabras(s) {
      s = Math.floor(s);
      const m = Math.floor(s / 60), r = s % 60;
      const min = m === 1 ? '1 minut' : `${m} minuts`, seg = r === 1 ? '1 segon' : `${r} segons`;
      return m ? (r ? `${min} i ${seg}` : min) : seg;
    }
    const dos = n => String(n).padStart(2, '0');

    // La prisa: el ratón o el dedo deprisa, y la rueda
    let ultimoPuntero = null;
    window.addEventListener('pointermove', e => {
      const ahora = performance.now();
      if (ultimoPuntero) {
        const dt = Math.max(8, ahora - ultimoPuntero.t);
        const v = Math.hypot(e.clientX - ultimoPuntero.x, e.clientY - ultimoPuntero.y) / dt * 1000;   // px/s
        if (v > 1400) estado.prisa = Math.min(1, estado.prisa + (v - 1400) / 9000);
      }
      ultimoPuntero = { x: e.clientX, y: e.clientY, t: ahora };
    }, { passive: true });
    window.addEventListener('wheel', e => {
      if (visible) estado.prisa = Math.min(1, estado.prisa + Math.min(0.35, Math.abs(e.deltaY) / 900));
    }, { passive: true });

    let visible = false, corriendo = false, previo = 0;
    function avanzar(dt) {
      const s = estado;
      s.prisa *= Math.exp(-dt * 1.6);
      const conPrisa = s.prisa > 0.18;
      // «Més a poc a poc» solo mientras la prisa deshace algo (al final ya no)
      sec.classList.toggle('amb-pressa', conPrisa && !(s.k === K - 1 && s.fase === 'quieta'));
      s.visto += dt;
      if (s.fase === 'formant') {
        s.f += dt / FORMAR[s.k];
        if (conPrisa) s.f -= s.prisa * dt * 1.6;
        s.f = Math.max(0, s.f);
        if (s.f >= 1) { s.f = 1; s.fase = 'quieta'; s.t = 0; }
      } else if (s.fase === 'quieta') {
        if (conPrisa && s.k < K - 1) { s.fase = 'formant'; s.f -= s.prisa * dt * 1.6; }
        else if ((s.t += dt) >= QUIETA[s.k] && s.k < K - 1) s.fase = 'desfent';
      } else if (s.fase === 'desfent') {
        s.f -= dt / DESFER;
        if (s.f <= 0) { s.f = 0; s.k++; s.fase = 'formant'; prepararFrase(s.k); }
      }
      sec.classList.toggle('acabat', s.k === K - 1 && s.fase === 'quieta');
      s.giro += dt * (1 + 7 * s.prisa);            // el reloj del torbellino; con prisa, mucho más deprisa
      // El centro del torbellino se va un poco hacia el ratón (o el dedo)
      const conPuntero = ultimoPuntero && performance.now() - ultimoPuntero.t < 4000;
      const ox = conPuntero ? (ultimoPuntero.x - G.left - G.W / 2) * 0.08 : 0, oy = conPuntero ? (ultimoPuntero.y - G.top - G.H / 2) * 0.08 : 0;
      const sigue = 1 - Math.exp(-dt * 1.5);
      s.ox += (ox - s.ox) * sigue; s.oy += (oy - s.oy) * sigue;
    }

    function hud() {
      const s = Math.floor(estado.visto);
      if (elAqui) elAqui.textContent = (s >= 3600 ? `${Math.floor(s / 3600)}:` : '') + `${dos(Math.floor(s / 60) % 60)}:${dos(s % 60)}`;
      const total = (estado.k + (estado.fase === 'formant' ? estado.f : 1)) / K;
      const n = Math.round(total * 20);
      if (elBarra) elBarra.textContent = '[' + '='.repeat(n) + '·'.repeat(20 - n) + ']';
      if (elN) elN.textContent = String(estado.k + (estado.fase === 'formant' && estado.f < 1 ? 0 : 1));
    }

    function pintar(t) {
      const { cols, filas, cw, ch } = G;
      if (!cols) return;
      const cel = G.celdas, niv = G.nivel;
      cel.fill(0); niv.fill(-1);
      const cx = G.W / 2, cy = G.H * 0.5;
      // El torbellino: un disco inclinado con tres brazos en espiral; los caracteres van cayendo hacia el centro,
      // cada vez más deprisa, como el agua al irse. Desde el 15/12 (lo pidió Joan: «mucho más espectacular, que
      // genere mucho más movimiento»): gira unas cinco veces más deprisa, uno de cada ocho caracteres va
      // suelto en su órbita (más deprisa cuanto más cerca del centro), cada carácter deja una estela que dibuja
      // por dónde va (con rayas según la dirección: - / | \\), cada 2,5 s sale del centro una onda (el «tic»),
      // el disco respira y se inclina, el centro es más oscuro, y el ratón (o el dedo) lo remueve y lo atrae.
      const quieto = sinMovimiento;
      const T = quieto ? 0 : estado.giro, tt = quieto ? 0 : t;
      const respira = quieto ? 1 : 0.84 + 0.16 * Math.sin(tt * 0.5);
      const Rx = (G.movil ? G.W * 0.95 : Math.max(G.W * 0.6, G.H * 0.9)) * (1.05 - 0.05 * respira);
      const Ry = (G.movil ? G.H * 0.42 : G.H * 0.62) * respira;
      const inclina = quieto ? 0 : 0.12 * Math.sin(tt * 0.21) + 0.05 * Math.sin(tt * 0.53);
      const ci = Math.cos(inclina), si = Math.sin(inclina);
      const ccx = cx + estado.ox, ccy = cy + estado.oy;
      const GIRO = 0.38, CAE = 0.05, ENROSCA = 2.4, ONDA = 2.5;
      const onda = quieto ? -1 : (T % ONDA) / ONDA * 1.1;              // el radio de la onda de ahora
      const f = estado.f;
      const atenua = f > 0.25;                       // con la frase, el torbellino de detrás se apaga un poco
      const forma = FORMAS[estado.k] || 'remoli';
      const poner = (X, Y, n, c) => {
        const col = Math.floor(X / cw), fil = Math.floor(Y / ch);
        if (col < 0 || col >= cols || fil < 0 || fil >= filas) return;
        const q = fil * cols + col;
        if (n > niv[q]) { niv[q] = n; cel[q] = c; }
      };
      // El ratón remueve: alrededor del puntero, los caracteres giran (más cuanto más cerca)
      const remueve = !quieto && ultimoPuntero && performance.now() - ultimoPuntero.t < 4000;
      const pxL = remueve ? ultimoPuntero.x - G.left : 0, pyL = remueve ? ultimoPuntero.y - G.top : 0;
      const RR = G.movil ? 90 : 170, RR2 = RR * RR;
      // Dónde está el carácter i en el momento TT (deja el resultado en PX, PY, PR y PP)
      let PX = 0, PY = 0, PR = 0, PP = 0;
      const posicion = (i, TT) => {
        let r, a;
        if (i % 8 === 7) {                             // suelto: en su órbita, más deprisa cerca del centro
          const r0 = orbita[i];
          r = r0 * (1 + 0.05 * Math.sin(TT * 0.9 + i));
          a = fase[i] * TAU - TT * (0.25 + 0.8 / (r0 + 0.2));
        } else {                                       // en un brazo: cae hacia el centro y vuelve a entrar por fuera
          let p = fase[i] + TT * CAE * vel[i];
          p -= Math.floor(p);
          r = 0.04 + 0.96 * Math.pow(1 - p, 0.75);     // (más por fuera: los brazos llegan llenos al borde)
          a = (i % BRAZOS) * TAU / BRAZOS + desvio[i] * (0.5 + r) + ENROSCA * Math.log(r) - TT * GIRO;
        }
        // la onda empuja hacia fuera a los que pilla: los brazos se ondulan a su paso
        if (onda > 0) { const d = (r - onda) / 0.05; if (d > -3 && d < 3) r *= 1 + 0.07 * Math.exp(-d * d); }
        const ex = Math.cos(a) * r * Rx, ey = Math.sin(a) * r * Ry;
        let X = ccx + ex * ci - ey * si, Y = ccy + ex * si + ey * ci;
        if (remueve) {
          const dx = X - pxL, dy = Y - pyL, d2 = dx * dx + dy * dy;
          if (d2 < RR2) {
            const u = 1 - Math.sqrt(d2) / RR, g = 1.5 * u * u, cg = Math.cos(g), sg = Math.sin(g);
            X = pxL + dx * cg - dy * sg; Y = pyL + dx * sg + dy * cg;
          }
        }
        PX = X; PY = Y; PR = r; PP = Math.sin(a);
      };
      const enHalo = (X, Y) => {
        const col = Math.floor(X / cw), fil = Math.floor(Y / ch);
        return col >= 0 && col < cols && fil >= 0 && fil < filas && halo[fil * cols + col] === 1;
      };
      // La raya que va en la dirección del movimiento: - / | \
      const raya = (dx, dy) => {
        const ax = Math.abs(dx), ay = Math.abs(dy);
        return ax > 2.2 * ay ? 45 : ay > 2.2 * ax ? 124 : dx * dy > 0 ? 92 : 47;
      };
      const fuera = (X, Y) => !atenua || !halo || !enHalo(X, Y);
      const k = 1 + 3 * estado.prisa, D1 = 0.05 * k, D2 = 0.11 * k, D3 = 0.18 * k;   // con prisa, estelas más largas
      const total = nTorbellino + nFrase;
      for (let i = 0; i < total; i++) {
        posicion(i, T);
        const Xt = PX, Yt = PY, r = PR, prof = PP;
        // Más claro delante y cerca del centro; muy apagado en el borde. En el centro y en la onda, más oscuro
        let n = r > 0.9 || prof <= 0.1 && r >= 0.35 ? 0 : 1;
        if (r < 0.1 || Math.abs(r - onda) < 0.025) n = 2;
        const enBanda = atenua && halo && enHalo(Xt, Yt);
        if (enBanda && destino[i] < 0) continue;        // junto a las letras, nada: la frase se lee
        if (enBanda) n = 0;
        let c = n === 2 ? DENSOS.charCodeAt(i % DENSOS.length) : letra[i];
        if (!quieto && destino[i] < 0) {
          // La estela: tres puntos de antes, con la raya de su dirección (junto a las letras, sin estela)
          posicion(i, T - D1);
          const ra = raya(Xt - PX, Yt - PY);
          if (n < 2 && (i & 1)) c = ra;
          if (fuera(PX, PY)) poner(PX, PY, 0, ra);
          // la segunda y la tercera, solo en los brazos: así las estelas siguen el brazo y lo dibujan
          if (i % 8 !== 7) {
            posicion(i, T - D2); if (fuera(PX, PY)) poner(PX, PY, 0, ra);
            posicion(i, T - D3); if (fuera(PX, PY)) poner(PX, PY, 0, 46);
          }
        }
        const dq = destino[i];
        if (dq < 0) { poner(Xt, Yt, n, c); continue; }
        // Si le toca la frase: sale de su sitio de partida (según la forma) y va hasta su casilla
        const Xd = ((dq % cols) + 0.5) * cw, Yd = (Math.floor(dq / cols) + 0.5) * ch;
        let Xo = Xt, Yo = Yt, orden = retraso[i], visibleAntes = true;
        switch (forma) {
          case 'pluja':                                   // cae de arriba, cada carácter en su columna
            Xo = Xd; Yo = -ch * (2 + retraso[i] * 30); visibleAntes = false; break;
          case 'sorra': {                                 // cae de un punto de arriba y se apila: primero las filas de abajo
            Xo = cx + (retraso[i] - 0.5) * cw * 4; Yo = -ch * 2; visibleAntes = false;
            orden = (1 - Yd / G.H) * 0.8 + retraso[i] * 0.2; break;
          }
          case 'dispersio':                               // de cualquier punto de la pantalla
            Xo = fase[i] * G.W; Yo = ((vel[i] - 0.6) / 0.8) * G.H; break;
          case 'escombrat':                               // de izquierda a derecha, como si se escribiera
            Xo = Xd + cw * 6; Yo = Yd; visibleAntes = false;
            orden = (Xd / G.W) * 0.85 + retraso[i] * 0.15; break;
          case 'centre': {                                // sale del medio hacia fuera
            Xo = cx + (fase[i] - 0.5) * cw * 3; Yo = cy + (retraso[i] - 0.5) * ch * 3; visibleAntes = false;
            orden = Math.min(1, Math.hypot(Xd - cx, (Yd - cy) * 1.6) / (G.W * 0.5)) * 0.85 + retraso[i] * 0.15; break;
          }
        }
        const e0 = Math.min(1, Math.max(0, (f - orden * 0.65) / 0.35));
        const e = quieto ? (e0 >= 1 ? 1 : 0) : e0 * e0 * (3 - 2 * e0);
        if (e <= 0) { if (visibleAntes) poner(Xt, Yt, n, letra[i]); continue; }
        const tiembla = e < 1 && !quieto && forma !== 'escombrat' ? (1 - e) * 14 : 0;
        const X = lerp(Xo, Xd, e) + tiembla * Math.sin(t * 7 + i), Y = lerp(Yo, Yd, e) + tiembla * Math.cos(t * 6 + i * 1.3);
        const cf = e >= 1 ? DENSOS.charCodeAt((i * 7 + (quieto ? 0 : Math.floor(t * 1.5 + retraso[i] * 9))) % DENSOS.length) : letra[i];
        poner(X, Y, e >= 1 ? 3 : Math.max(n, 2), cf);
      }
      // Dibujo: una línea de texto por fila y por gris
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.font = `500 ${G.f * G.dpr}px ${FUENTE_MOSAICO}`;
      ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
      // (solo el trozo de cada línea que tiene algo: los espacios de los lados no se dibujan)
      const textos = TONOS.map(() => []);
      const Ls = G.lineas, NT = TONOS.length;
      const desde = new Int32Array(NT), hasta = new Int32Array(NT);
      for (let fil = 0; fil < filas; fil++) {
        desde.fill(cols); hasta.fill(-1);
        for (let col = 0, q = fil * cols; col < cols; col++, q++) {
          const n = niv[q];
          if (n < 0) continue;
          const L = Ls[n];
          if (hasta[n] < 0) desde[n] = col; else for (let k = hasta[n] + 1; k < col; k++) L[k] = 32;
          L[col] = cel[q]; hasta[n] = col;
        }
        for (let n = 0; n < NT; n++) if (hasta[n] >= 0) textos[n].push(fil, desde[n], String.fromCharCode.apply(null, Ls[n].subarray(desde[n], hasta[n] + 1)));
      }
      for (let n = 0; n < TONOS.length; n++) {
        ctx.fillStyle = TONOS[n];
        const tx = textos[n];
        // La frase (el último tono, negro): los caracteres, estirados en vertical, llenan la casilla y la letra se lee
        const estira = n === TONOS.length - 1 ? 1.3 : 1;
        ctx.font = `${n === TONOS.length - 1 ? 700 : 500} ${G.f * G.dpr}px ${FUENTE_MOSAICO}`;   // y en negrita
        ctx.setTransform(1, 0, 0, estira, 0, 0);
        for (let i = 0; i < tx.length; i += 3) ctx.fillText(tx[i + 2], tx[i + 1] * cw * G.dpr, Math.round((tx[i] + 0.5) * ch * G.dpr) / estira);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    function bucle(ahora) {
      if (!visible) { corriendo = false; return; }
      const dt = previo ? Math.min(0.1, (ahora - previo) / 1000) : 0;
      previo = ahora;
      const caja = sec.getBoundingClientRect();
      G.left = caja.left; G.top = caja.top;
      if (!document.hidden) avanzar(dt);
      hud();
      pintar(ahora / 1000);
      requestAnimationFrame(bucle);
    }
    // Solo cuenta (y se dibuja) cuando se ve más de la mitad de la escena
    new IntersectionObserver(es => {
      visible = es[0].intersectionRatio >= 0.5;
      if (visible && !corriendo) { corriendo = true; previo = 0; requestAnimationFrame(bucle); }
    }, { threshold: [0, 0.5, 1] }).observe(sec);
    new ResizeObserver(() => { if (medir()) pintar(performance.now() / 1000); }).observe(sec);
  }

  /* ---------- 3f. El viaje, de noche o de día (desde el 15/12, lo pidió Joan) ----------
     De noche, el fondo es negro y el valle brilla en azul; de día, el fondo es claro y el valle es de
     tinta azul. Al llegar lo decide la hora de quien mira (de 8 a 20 h, de día; lo hace el script del
     <head>, antes de pintar nada). El botón «Dia / Nit» de la cabecera lo cambia y la pestaña se acuerda. */
  function iniciarModo() {
    const boton = $('.cabecera__modo');
    if (!boton) return;
    boton.setAttribute('aria-pressed', String(esDia()));
    boton.addEventListener('click', () => {
      const dia = !esDia();
      document.documentElement.classList.toggle('dia', dia);
      try { sessionStorage.setItem('mode-viatge', dia ? 'dia' : 'nit'); } catch (e) { /* sin memoria, da igual */ }
      boton.setAttribute('aria-pressed', String(dia));
      window.dispatchEvent(new Event('canvi-mode'));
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
    iniciarTemps();
  }

  // Del viaje a la web: al acabar el viaje se cambia de modo y se sube arriba.
  // deGolpe: la pantalla ya está tapada (la arena del final), así que se cambia sin el vuelo de la cámara
  function entrarWeb(deGolpe) {
    if (enWeb()) return;
    const cambiar = desde => {
      raizHtml.classList.remove('en-viatge');
      raizHtml.classList.add('en-web');
      window.scrollTo(0, 0);
      history.replaceState(null, '', '#web');
      empezarWeb(desde);
      const titulo = $('.web h1');
      if (titulo) titulo.focus({ preventScroll: true });
    };
    if (viaje) viaje.salir(cambiar, deGolpe); else cambiar(null);
  }

  function iniciar() {
    // Los números se calculan con los datos (data-horas de cada programa)
    const N = Math.round(totalHoras);
    $$('[data-total]').forEach(el => { el.textContent = formato(totalHoras); });
    $$('[data-total-enter]').forEach(el => { el.textContent = formato(N, 0); });
    $$('[data-dias]').forEach(el => { el.textContent = Math.floor(N / 24); });
    $$('[data-horas-n]').forEach(el => { el.textContent = String(N); });
    for (const p of programas) {
      $$(`[data-hores-de="${p.nombre}"]`).forEach(el => { el.textContent = formato(p.horas); });
      $$(`[data-pct-de="${p.nombre}"]`).forEach(el => { el.textContent = formato(p.horas / totalHoras * 100, 1); });
      $$(`[data-dies-de="${p.nombre}"]`).forEach(el => { el.textContent = Math.round(p.horas / 24); });
    }

    // Textos decodificados
    const textos = $$('[data-decode]');
    if (sinMovimiento) {
      textos.forEach(el => el.classList.add('dividido'));
    } else {
      textos.forEach(preparar);
      // El efecto al pasar el ratón vale para cualquier texto de la página
      textos.forEach(activarGlitch);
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

    // Desde el 15/12 no hay pantalla de carga al principio: el viaje (o la web) empieza directamente
    iniciarReloj();
    iniciarModo();
    iniciarScrollSuave();
    if ('scrollRestoration' in history && !enWeb()) history.scrollRestoration = 'manual';
    if (enWeb()) empezarWeb();
    else { window.scrollTo(0, 0); iniciarViatge(); }
  }

  // Esperamos a la tipografía (máximo 2,5 s) para medir bien las letras
  const tipografia = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([tipografia, new Promise(ok => setTimeout(ok, 2500))]).then(iniciar);
})();
