/* =========================================================
   LES HORES EN EL DISSENY · script.js

   1. Utilidades y datos (se leen del HTML)
   2. Texto "decodificado": cada letra se forma con muchos caracteres
      (como el wordmark de aino.agency), recortados con la forma exacta
      de la tipografía, hasta convertirse en la letra real
   3. La història: 6.486 caracteres, uno por hora, que cambian de forma
      con el scroll (canvas)
   4. Arranque: totales y aparición al entrar en pantalla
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

  // Los datos viven en el HTML (data-horas de la lista .programes). Aquí solo se leen.
  const programas = $$('.programes [data-horas]').map(el => ({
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
    ajustarTitulo();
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

  /* ---------- 3. La història: cada carácter es una hora ----------
     Toda la parte central de la web es una sola escena fija (un canvas) con tantos caracteres
     como horas hay en los datos: 6.486, uno por cada hora real. Al hacer scroll, los mismos
     caracteres cambian de forma, capítulo a capítulo (data-forma de cada .paso):
       0. caen desde arriba, como la arena del reloj de la portada
       1. forman la palabra «fàcil», lo que siempre preguntan
       2. «fàcil» se descifra y forman «6.486 h»
       3. se reparten por toda la pantalla: todo lo que no se ve
       4. se ordenan en siete barras, una por programa
       5. se ordenan en 270 días de 24 horas (las de la noche, más tenues)
       6. se juntan en un cartel macizo: el resultado. Con el ratón se ven las horas de debajo.
     Cada carácter va de su sitio en una forma a su sitio en la siguiente con un retraso y una
     curva propios, y mientras viaja cambia de símbolo: es el efecto de cifrado. */

  const FORMAS = 7;                                  // de la 0 a la 6
  const LLUVIA = ':|!:.|';                           // la arena que cae
  const DIGITOS = '0123456789';
  const CARTEL = '#&@%$80';

  function iniciarHistoria() {
    const seccion = $('#historia');
    if (!seccion || !programas.length) return;
    const escena = $('.historia__escena', seccion);
    const lienzo = $('.historia__lienzo', escena);
    const ctx = lienzo.getContext('2d');
    const pasos = $$('.paso', seccion);
    const lista = $('.programes', escena);
    const etiquetas = $$('li', lista);
    const N = Math.max(1, Math.round(totalHoras));   // un carácter por hora
    const CIFRADO = RAMPA_ESCENA.slice(1);           // los símbolos del cifrado (sin el espacio)

    // Lo que es propio de cada carácter y no cambia nunca
    const retraso = new Float32Array(N), curva = new Float32Array(N), nivelBase = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      retraso[i] = Math.random();
      curva[i] = Math.random() * 2 - 1;
      nivelBase[i] = Math.random() < 0.22 ? 0 : Math.random() < 0.4 ? 1 : 2;
    }
    const cod = new Uint16Array(N);                  // el símbolo de paso (cifrado o parpadeo)
    const ruido = new Uint8Array(N);                 // fotogramas que le quedan a un parpadeo
    const ALFA = [0.34, 0.62, 1];                    // tres intensidades de blanco

    let W = 0, H = 0, dpr = 1, formas = [], caja = null, inicios = [];
    const fondo = { lienzo: document.createElement('canvas'), forma: -1 };   // la forma quieta, ya dibujada
    const azar = s => s.charCodeAt(Math.floor(Math.random() * s.length));

    // ---- Zona donde se dibujan las formas: a la derecha en pantalla ancha, arriba en vertical
    const esAncha = () => W >= 900 && W / H > 1.05;
    function zona() {
      if (esAncha()) return { x: W * 0.4, y: H * 0.15, w: W * 0.56, h: H * 0.75 };
      const arriba = Math.max(100, H * 0.12);         // debajo de la cabecera y la leyenda
      return { x: W * 0.06, y: arriba, w: W * 0.88, h: H * 0.55 - arriba };
    }

    // ---- Una forma: la lista de sitios (uno por carácter), ordenada de izquierda a derecha,
    //      para que cada carácter viaje a un sitio parecido de la forma siguiente.
    function forma(puntos, tam, extra = {}) {
      while (puntos.length < N) puntos.push(puntos[puntos.length % Math.max(1, puntos.length)] || { x: W / 2, y: H / 2, g: 48 });
      puntos.length = N;
      puntos.sort((a, b) => (a.x - b.x) || (a.y - b.y));
      const f = {
        tam, x: new Float32Array(N), y: new Float32Array(N), g: new Uint16Array(N),
        n: new Uint8Array(N), hueco: new Uint8Array(N), nx: new Float32Array(N), ny: new Float32Array(N), ...extra,
      };
      const c = extra.caja || caja;
      puntos.forEach((p, i) => {
        f.x[i] = p.x; f.y[i] = p.y; f.g[i] = p.g;
        f.n[i] = p.n != null ? p.n : nivelBase[i];
        f.hueco[i] = p.hueco ? 1 : 0;
        f.nx[i] = Math.min(1, Math.max(0, (p.x - c.x) / c.w));
        f.ny[i] = Math.min(1, Math.max(0, (p.y - c.y) / c.h));
      });
      return f;
    }

    // ---- Sitios dentro de un texto: se dibuja en un lienzo aparte y se busca la rejilla más
    //      grande que deja al menos un sitio por carácter dentro de las letras.
    function dibujarTexto(lineas, w, h, margen, arriba) {
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
      const g = c.getContext('2d', { willReadFrequently: true });
      const familia = getComputedStyle(document.body).fontFamily;
      const medir = t => { g.font = `italic 800 ${t}px ${familia}`; return lineas.map(l => g.measureText(l)); };
      const interlinea = 0.86;
      let m = medir(100);
      const ancho = Math.max(...m.map(x => x.actualBoundingBoxLeft + x.actualBoundingBoxRight));
      const altoTinta = (lineas.length - 1) * interlinea + (m[0].actualBoundingBoxAscent + m[m.length - 1].actualBoundingBoxDescent) / 100;
      const t = Math.min((c.width - 2 * margen) * 0.97 / ancho * 100, (c.height - 2 * margen) / altoTinta);
      m = medir(t);
      g.fillStyle = '#fff';
      const total = (lineas.length - 1) * t * interlinea + m[0].actualBoundingBoxAscent + m[m.length - 1].actualBoundingBoxDescent;
      let y = (arriba ? margen : (c.height - total) / 2) + m[0].actualBoundingBoxAscent;
      lineas.forEach((l, k) => {
        const a = m[k].actualBoundingBoxLeft + m[k].actualBoundingBoxRight;
        const x = (arriba ? margen : (c.width - a) / 2) + m[k].actualBoundingBoxLeft;
        g.fillText(l, x, y);
        y += t * interlinea;
      });
      return { datos: g.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height };
    }

    function sitiosDeTexto(lineas, glifos) {
      const lamina = dibujarTexto(lineas, caja.w, caja.h, 0, false);
      const dentro = (x, y) => lamina.datos[(Math.floor(y) * lamina.w + Math.floor(x)) * 4 + 3] > 127;
      const contar = (paso, guardar) => {
        let n = 0;
        for (let y = paso / 2; y < lamina.h; y += paso) {
          for (let x = paso / 2; x < lamina.w; x += paso) {
            if (dentro(x, y)) { n++; if (guardar) guardar.push(x, y); }
          }
        }
        return n;
      };
      let lo = 0.6, hi = 80;
      for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (contar(m) >= N) lo = m; else hi = m; }
      // Un paso de píxeles enteros: si no, el redondeo deja rayas en la rejilla
      const entero = Math.floor(lo * dpr) / dpr;
      if (entero > 0 && contar(entero) >= N) lo = entero;
      const todos = []; const total = contar(lo, todos);
      const puntos = [];
      for (let i = 0; i < N; i++) {
        const j = Math.floor(i * total / N) * 2;
        // Las letras, más claras que el resto: tienen que leerse
        puntos.push({ x: caja.x + todos[j], y: caja.y + todos[j + 1], g: azar(glifos), n: Math.random() < 0.8 ? 2 : 1 });
      }
      return forma(puntos, Math.min(18, Math.max(3, lo * 1.5)), { pw: lo, ph: lo });
    }

    // Columnas × filas que dan exactamente N casillas, con la proporción más parecida a la pedida
    function rejilla(proporcion) {
      let mejor = null, error = Infinity;
      for (let c = 1; c <= N; c++) {
        if (N % c) continue;
        const e = Math.abs(Math.log((c / (N / c)) / proporcion));
        if (e < error) { error = e; mejor = [c, N / c]; }
      }
      if (error > 0.45) { const c = Math.max(1, Math.round(Math.sqrt(N * proporcion))); return [c, Math.ceil(N / c)]; }
      return mejor;
    }

    function calcularFormas() {
      caja = zona();
      const ancha = esAncha();

      // 1 · «fàcil»   2 · «6.486 h»
      const f1 = sitiosDeTexto(['fàcil'], 'fàcil');
      const f2 = sitiosDeTexto([formato(totalHoras, 0) + ' h'], '6486');

      // 0 · cada carácter, encima de su sitio de «fàcil», cae desde arriba
      const f0 = forma(Array.from({ length: N }, (_, i) => ({
        x: f1.x[i] + (Math.random() - 0.5) * 6, y: -12 - Math.random() * H * 0.95, g: azar(LLUVIA),
      })), f1.tam, { pw: f1.pw, ph: f1.ph });

      // 3 · toda la pantalla, una casilla por hora
      const [c3, r3] = rejilla(W / H);
      const cw = W / c3, ch = H / r3;
      const p3 = [];
      for (let i = 0; i < N; i++) {
        p3.push({ x: (i % c3 + 0.5) * cw, y: (Math.floor(i / c3) + 0.5) * ch, g: azar(DIGITOS) });
      }
      const f3 = forma(p3, Math.min(16, Math.min(cw, ch) * 0.95), { caja: { x: 0, y: 0, w: W, h: H }, pw: cw, ph: ch });

      // 4 · siete barras, una por programa, tan largas como sus horas
      const cuantos = programas.map(p => Math.floor(p.horas / totalHoras * N));
      let falta = N - cuantos.reduce((a, b) => a + b, 0);
      programas.map((p, i) => [p.horas / totalHoras * N - cuantos[i], i]).sort((a, b) => b[0] - a[0])
        .forEach(([, i]) => { if (falta > 0) { cuantos[i]++; falta--; } });
      const nP = programas.length, mayor = Math.max(...cuantos);
      const alturaEtiqueta = ancha ? 26 : 20;
      let s4 = 0, k4 = 2;
      for (let k = 2; k <= 40; k++) {
        const s = Math.min(caja.w / Math.ceil(mayor / k), (caja.h - nP * alturaEtiqueta - (nP - 1) * 10) / (nP * k));
        if (s > s4) { s4 = s; k4 = k; }
      }
      const altoBarras = nP * (k4 * s4 + alturaEtiqueta) + (nP - 1) * 10;
      let yb = caja.y + (caja.h - altoBarras) / 2;
      const p4 = [], sitiosEtiqueta = [];
      programas.forEach((p, i) => {
        const letra = p.nombre.charCodeAt(0);
        sitiosEtiqueta.push({ x: caja.x, y: yb });
        const arriba = yb + alturaEtiqueta;
        for (let j = 0; j < cuantos[i]; j++) {
          p4.push({ x: caja.x + (Math.floor(j / k4) + 0.5) * s4, y: arriba + (j % k4 + 0.5) * s4, g: letra });
        }
        yb = arriba + k4 * s4 + 10;
      });
      const f4 = forma(p4, Math.min(16, s4 * 1.08), { etiquetas: sitiosEtiqueta, pw: s4, ph: s4 });

      // 5 · 270 días de 24 horas: cada día, un bloque de 4 × 6 (las 7 primeras horas, más tenues)
      const dias = Math.floor(N / 24), resto = N - dias * 24, bloques = dias + (resto ? 1 : 0);
      let s5 = 0, d5 = 30;
      for (const porFila of [30, 27, 18, 15, 10, 9, 6, 5]) {
        const filas = Math.ceil(bloques / porFila);
        const s = Math.min(caja.w / (porFila * 5 - 1), caja.h / (filas * 7 - 1));
        if (s > s5) { s5 = s; d5 = porFila; }
      }
      const anchoCal = (d5 * 5 - 1) * s5, altoCal = (Math.ceil(bloques / d5) * 7 - 1) * s5;
      const x5 = caja.x + (caja.w - anchoCal) / 2, y5 = caja.y + (caja.h - altoCal) / 2;
      const p5 = [];
      for (let i = 0; i < N; i++) {
        const dia = Math.floor(i / 24), hora = i % 24;
        const col = (dia % d5) * 5 + (hora % 4), fil = Math.floor(dia / d5) * 7 + Math.floor(hora / 4);
        p5.push({ x: x5 + (col + 0.5) * s5, y: y5 + (fil + 0.5) * s5, g: azar(DIGITOS), n: hora < 7 ? 0 : hora < 9 || hora > 21 ? 1 : 2 });
      }
      const f5 = forma(p5, Math.min(16, s5 * 1.1), { pw: s5, ph: s5 });

      // 6 · el cartel: una hoja vertical de N casillas con el título calado
      const [c6, r6] = rejilla(1 / 1.414);
      const s6 = Math.min(caja.w / c6, caja.h / r6);
      const x6 = caja.x + (caja.w - c6 * s6) / 2, y6 = caja.y + (caja.h - r6 * s6) / 2;
      const escalaTitulo = 8;
      const titulo = dibujarTexto(['La', 'Importància', 'Del Temps'], c6 * escalaTitulo, r6 * escalaTitulo, 3 * escalaTitulo, true);
      const p6 = [];
      for (let i = 0; i < N; i++) {
        const col = i % c6, fil = Math.floor(i / c6);
        const px = Math.floor((col + 0.5) * escalaTitulo), py = Math.floor((fil + 0.5) * escalaTitulo);
        p6.push({
          x: x6 + (col + 0.5) * s6, y: y6 + (fil + 0.5) * s6, g: azar(CARTEL), n: 2,
          hueco: titulo.datos[(py * titulo.w + px) * 4 + 3] > 127,
        });
      }
      const f6 = forma(p6, Math.min(16, s6 * 1.05), { celda: s6, caja: { x: x6, y: y6, w: c6 * s6, h: r6 * s6 }, pw: s6, ph: s6 });

      formas = [f0, f1, f2, f3, f4, f5, f6];
    }

    // ---- Medidas: tamaño de la escena, formas, atlas de caracteres y posición de cada paso
    function medir() {
      W = escena.clientWidth; H = escena.clientHeight;
      if (!W || !H) return false;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      calcularFormas();
      // Un atlas por forma, con los caracteres ya a su tamaño: se copian sin escalar, que es lo más rápido
      for (const f of formas) {
        const A = Math.max(2, Math.round(f.tam * dpr));
        f.A = A;
        f.atlas = crearAtlas(A, A, (c, x, y, codigo, nivel) => {
          c.globalAlpha = ALFA[nivel];
          c.fillStyle = '#fff';
          c.font = `500 ${A * 0.92}px ${FUENTE_MOSAICO}`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillText(String.fromCharCode(codigo), x + A / 2, y + A / 2 + A * 0.04);
        });
        f.tabla = new Int32Array(256 * 3).fill(-1);    // dónde está cada carácter en el atlas
      }
      fondo.lienzo.width = lienzo.width; fondo.lienzo.height = lienzo.height; fondo.forma = -1;
      const y = window.scrollY;
      inicios = pasos.map(p => ({ top: p.getBoundingClientRect().top + y, forma: +p.dataset.forma || 0 }));
      // Las etiquetas de las barras, cada una encima de su barra
      formas[4].etiquetas.forEach((e, i) => {
        if (etiquetas[i]) etiquetas[i].style.transform = `translate(${e.x.toFixed(1)}px, ${e.y.toFixed(1)}px)`;
      });
      return true;
    }

    // ---- En qué punto de la historia estamos: 0 antes del primer paso, 6 en el cartel.
    //      Cada paso hace el cambio mientras sube del 90 % al 25 % de la pantalla.
    function faseDelScroll() {
      const y = window.scrollY, alto = window.innerHeight;
      let fase = 0;
      for (const p of inicios) {
        const avance = (alto * 0.9 - (p.top - y)) / (alto * 0.65);
        if (avance <= 0) break;
        fase = Math.max(fase, p.forma - 1 + Math.min(1, avance));
      }
      return Math.min(FORMAS - 1, fase);
    }

    // ---- El ratón: aparta y descifra los caracteres cercanos; en el cartel, abre un agujero
    const raton = { x: -1e4, y: -1e4, t: -1e4 };
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      raton.x = e.clientX; raton.y = e.clientY; raton.t = performance.now();
    }, { passive: true });

    // Dónde está el puntero (o, en el cartel y sin ratón, un escáner que lo recorre solo)
    const puntero = { x: 0, y: 0, hay: false };
    function situarPuntero(enCartel, ahora) {
      const conRaton = !sinMovimiento && ahora - raton.t < 2500;
      puntero.x = raton.x; puntero.y = raton.y - escena.getBoundingClientRect().top; puntero.hay = conRaton;
      if (!conRaton && !sinMovimiento && enCartel) {
        const c = formas[FORMAS - 1].caja;
        puntero.x = c.x + c.w * (0.5 + 0.4 * Math.sin(ahora / 1900));
        puntero.y = c.y + c.h * (0.5 + 0.42 * Math.sin(ahora / 2900 + 1));
        puntero.hay = true;
      }
    }

    // Dónde está un carácter en el atlas de una forma: se busca una vez y queda en su tabla
    function sitio(f, c, nivel) {
      const k = c * 3 + nivel;
      let s = k < f.tabla.length ? f.tabla[k] : -1;
      if (s < 0) {
        const [sx, sy] = f.atlas.hueco(k, c, nivel);
        s = sx | (sy << 16);
        if (k < f.tabla.length) f.tabla[k] = s;
      }
      return s;
    }
    // Copia un carácter del atlas de la forma, sin escalar
    function glifo(g, f, c, nivel, x, y) {
      const s = sitio(f, c, nivel), T = f.A;
      g.drawImage(f.atlas.lienzo, s & 0xffff, s >>> 16, T, T, Math.round(x * dpr - T / 2), Math.round(y * dpr - T / 2), T, T);
    }
    // La casilla de un carácter en el cartel, en píxeles del lienzo
    function casilla(g, f, i) {
      const m = f.celda * dpr;
      const x0 = Math.floor(f.x[i] * dpr - m / 2), y0 = Math.floor(f.y[i] * dpr - m / 2);
      g.fillRect(x0, y0, Math.floor(f.x[i] * dpr + m / 2) - x0, Math.floor(f.y[i] * dpr + m / 2) - y0);
    }

    // Unos cuantos caracteres parpadean (cambian de símbolo un momento): nunca está quieto del todo
    function parpadear() {
      if (sinMovimiento) return;
      for (let n = 0; n < 26; n++) {
        const i = Math.floor(Math.random() * N);
        ruido[i] = 3 + Math.floor(Math.random() * 7);
        cod[i] = azar(CIFRADO);
      }
    }

    // ---- Una forma quieta (lo que pasa casi todo el rato, mientras se lee): todos sus caracteres
    //      se dibujan una sola vez en un lienzo aparte, que después se copia entero en cada
    //      fotograma. Encima solo se dibujan los que parpadean y los que están cerca del puntero.
    function fondoDe(s) {
      if (fondo.forma === s) return fondo.lienzo;
      const f = formas[s], g = fondo.lienzo.getContext('2d');
      g.clearRect(0, 0, fondo.lienzo.width, fondo.lienzo.height);
      g.fillStyle = '#fff';
      for (let i = 0; i < N; i++) {
        if (s === FORMAS - 1) { if (!f.hueco[i]) casilla(g, f, i); continue; }
        if (f.y[i] * dpr < -f.A || f.y[i] * dpr > lienzo.height + f.A) continue;
        glifo(g, f, f.g[i], f.n[i], f.x[i], f.y[i]);
      }
      fondo.forma = s;
      return fondo.lienzo;
    }

    function pintarQuieta(s, ahora) {
      const f = formas[s], enCartel = s === FORMAS - 1;
      situarPuntero(enCartel, ahora);
      const { x: rx, y: ry, hay } = puntero;
      const R = W < 720 ? 58 : 92, R2 = R * R;
      const m = f.A / dpr;                              // lo que ocupa un carácter, en píxeles CSS
      const Rc = R + 3 * m;                             // medio lado del cuadrado que se redibuja (un círculo dejaría un borde gris)

      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.drawImage(fondoDe(s), 0, 0);

      // Los que parpadean: se borra su casilla y se dibuja el símbolo de paso
      const pw = Math.round(f.pw * dpr), ph = Math.round(f.ph * dpr);
      ctx.fillStyle = '#000';
      for (let i = 0; i < N; i++) {
        if (!ruido[i]) continue;
        ruido[i]--;
        if (enCartel) continue;
        const x = f.x[i], y = f.y[i];
        if (hay && Math.abs(x - rx) < Rc + m && Math.abs(y - ry) < Rc + m) continue;   // ya lo dibuja el puntero
        ctx.fillRect(Math.round(x * dpr - pw / 2), Math.round(y * dpr - ph / 2), pw, ph);
        glifo(ctx, f, cod[i], f.n[i], x, y);
      }

      // Alrededor del puntero se borra un cuadrado y se vuelve a dibujar todo lo que cae dentro
      if (hay) {
        const x0 = Math.floor((rx - Rc) * dpr), y0 = Math.floor((ry - Rc) * dpr), lado = Math.ceil(2 * Rc * dpr);
        ctx.save();
        ctx.beginPath(); ctx.rect(x0, y0, lado, lado); ctx.clip();
        ctx.fillStyle = '#000';
        ctx.fillRect(x0, y0, lado, lado);
        ctx.fillStyle = '#fff';
        const Rv = Rc + m;                              // los caracteres que asoman dentro del cuadrado
        for (let i = 0; i < N; i++) {
          let x = f.x[i], y = f.y[i];
          const dx = x - rx, dy = y - ry;
          if (dx > Rv || dx < -Rv || dy > Rv || dy < -Rv) continue;
          const d2 = dx * dx + dy * dy;
          let c = ruido[i] ? cod[i] : f.g[i], nivel = f.n[i];
          if (d2 < R2) {
            if (!enCartel) {
              const dist = Math.sqrt(d2) || 1, fuerza = 1 - dist / R;
              x += dx / dist * fuerza * fuerza * R * 0.45;
              y += dy / dist * fuerza * fuerza * R * 0.45;
            }
            if (Math.random() < 0.35) cod[i] = azar(CIFRADO);
            c = cod[i] || c; nivel = 2;
          } else if (enCartel) {
            if (!f.hueco[i]) casilla(ctx, f, i);           // fuera del agujero, el cartel sigue macizo
            continue;
          }
          glifo(ctx, f, c, nivel, x, y);
        }
        ctx.restore();
      }
    }

    // ---- Entre dos formas: cada carácter se dibuja donde va en este momento
    const suaveInOut = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    let etiquetasVisibles = false;

    function pintar(fase, ahora) {
      parpadear();

      // Las etiquetas de las barras solo se ven con las barras
      const ver = Math.abs(fase - 4) < 0.35;
      if (ver !== etiquetasVisibles) { etiquetasVisibles = ver; lista.classList.toggle('visible', ver); }

      const entera = Math.round(fase);
      if (Math.abs(fase - entera) < 1e-4) { pintarQuieta(entera, ahora); return; }

      const k = Math.floor(fase), t = fase - k;
      const a = formas[k], b = formas[k + 1];
      const D = 0.45, alCartel = k + 1 === FORMAS - 1;
      situarPuntero(alCartel && t > 0.6, ahora);
      const { x: rx, y: ry, hay } = puntero;
      const R = W < 720 ? 58 : 92, R2 = R * R;

      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.fillStyle = '#fff';

      for (let i = 0; i < N; i++) {
        // Cuánto ha avanzado este carácter (cada uno sale con su retraso)
        const d = k === 0 ? retraso[i] : alCartel ? 0.8 * b.ny[i] + 0.2 * retraso[i] : 0.6 * b.nx[i] + 0.4 * retraso[i];
        let p = (t - d * D) / (1 - D);
        p = p < 0 ? 0 : p > 1 ? 1 : p;
        const e = k === 0 ? p * p : suaveInOut(p);
        const ax = a.x[i], ay = a.y[i], bx = b.x[i], by = b.y[i];
        let x = ax + (bx - ax) * e, y = ay + (by - ay) * e;
        if (k > 0 && e > 0 && e < 1) {
          const vx = bx - ax, vy = by - ay, l = Math.hypot(vx, vy) || 1;
          const arco = Math.sin(e * Math.PI) * curva[i] * Math.min(150, l * 0.3);
          x -= vy / l * arco; y += vx / l * arco;
        }

        // El símbolo: el de su forma si está quieto, cifrado si viaja o parpadea
        let c, nivel;
        if (e > 0 && e < 1) {
          if (!cod[i] || Math.random() < 0.3) cod[i] = azar(CIFRADO);
          c = cod[i]; nivel = 2;
        } else {
          const f = e >= 1 ? b : a;
          c = f.g[i]; nivel = f.n[i];
          if (ruido[i]) { ruido[i]--; c = cod[i]; }
        }

        // Cerca del puntero
        let revelado = false;
        if (hay) {
          const dx = x - rx, dy = y - ry, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            revelado = true;
            if (!(alCartel && e >= 1)) {
              const dist = Math.sqrt(d2) || 1, fuerza = 1 - dist / R;
              x += dx / dist * fuerza * fuerza * R * 0.45;
              y += dy / dist * fuerza * fuerza * R * 0.45;
            }
            if (Math.random() < 0.35) cod[i] = azar(CIFRADO);
            c = cod[i] || c; nivel = 2;
          }
        }

        // En el cartel, ya en su sitio y sin puntero encima, el carácter es una casilla maciza
        // (o el hueco del título). Con el puntero encima se ve la hora que hay debajo.
        if (alCartel && e >= 1 && !revelado) {
          if (!b.hueco[i]) casilla(ctx, b, i);
          continue;
        }

        // El carácter, copiado del atlas de la forma más cercana
        const f = e < 0.5 ? a : b;
        if (y * dpr < -f.A || y * dpr > lienzo.height + f.A) continue;
        glifo(ctx, f, c, nivel, x, y);
      }
    }

    // ---- Bucle: solo mientras la historia está en pantalla
    let enPantalla = false, corriendo = false, fase = 0, previo = 0;
    function cuadro(ahora) {
      if (!enPantalla) { corriendo = false; return; }
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      const objetivo = faseDelScroll();
      fase = Math.abs(objetivo - fase) < 0.002 ? objetivo : lerp(fase, objetivo, 1 - Math.exp(-dt * 7));
      pintar(fase, ahora);
      requestAnimationFrame(cuadro);
    }
    function arrancar() {
      if (corriendo || sinMovimiento) return;
      corriendo = true;
      previo = performance.now();
      fase = faseDelScroll();
      requestAnimationFrame(cuadro);
    }

    // Sin movimiento: las formas cambian de golpe, una por paso, y no hay ratón ni escáner
    let faseQuieta = -1;
    function repintarQuieto() {
      const f = Math.round(faseDelScroll());
      if (f === faseQuieta) return;
      faseQuieta = f;
      pintar(f, performance.now());
    }

    let pendiente = false;
    new ResizeObserver(() => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        pendiente = false;
        if (!medir()) return;
        if (sinMovimiento) { faseQuieta = -1; repintarQuieto(); }
      });
    }).observe(seccion);

    new IntersectionObserver(([e]) => {
      enPantalla = e.isIntersecting;
      if (enPantalla) arrancar();
    }).observe(seccion);

    if (!medir()) return;
    if (sinMovimiento) {
      window.addEventListener('scroll', () => requestAnimationFrame(repintarQuieto), { passive: true });
      repintarQuieto();
    }
  }

  /* ---------- 3b. Pantalla de entrada ----------
     Como en aino.agency: una barra de «=» que se llena, una figura 3D hecha de números
     y letras (aquí, un reloj de arena) que gira con el ratón, y no se pasa a la web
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

  /* El reloj de arena de caracteres: acanalado y retorcido, dibujado en una rejilla con una escala
     de caracteres (de claro a denso según la luz). Lo usan la pantalla de entrada y el reloj que
     acompaña el scroll. NT, NTH y NC = cuántos puntos se calculan (más = más detalle).
     dibujar(rejilla, forma, giro, inclina, arena):
       rejilla = { cols, filas, cw, ch, celdas, prof [, arena] [, zoom] }   (zoom < 1 deja más aire alrededor)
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
      const escala = Math.min(filas * 0.33, cols * 0.4 / aspecto) * DIST * (rejilla.zoom || 1);
      const cx = cols / 2, cy = filas / 2;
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

    return { dibujar };
  }

  /* ---------- 3e. Reloj de arena que acompaña el scroll ----------
     El mismo reloj de arena de la entrada, en pequeño, arriba a la izquierda (en la cabecera,
     donde iría un logo). Gira al hacer scroll
     (más rápido cuanto más deprisa bajas; hacia atrás si subes) y la arena va cayendo a medida
     que avanzas: arriba del todo de la página está lleno y al llegar al final ya ha caído toda. */

  // Parte de la página recorrida: 0 arriba, 1 al final. Es la arena que ha caído en los dos relojes,
  // con un mínimo para que el chorro ya caiga al llegar: el tiempo corre desde el principio.
  function arenaCaida() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0.02, max > 0 ? Math.min(1, window.scrollY / max) : 0);
  }

  function iniciarRelojScroll() {
    const lienzo = $('.reloj-scroll');
    if (!lienzo) return;
    const ctx = lienzo.getContext('2d');
    const reloj = crearRelojArena(64, 120, 14);
    let rejilla = null, atlas = null, dpr = 1;

    function medir() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const pequeno = window.innerWidth <= 720;
      const tam = pequeno ? 3.6 : Math.max(4.5, Math.min(6.5, window.innerWidth * 0.0038));
      const cols = 22, filas = 15;
      ctx.font = `600 ${tam}px ${FUENTE_MOSAICO}`;
      const cw = ctx.measureText('M').width + tam * 0.045;
      const ch = tam * 1.25;
      const W = cols * cw, H = filas * ch;
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      lienzo.style.width = W + 'px'; lienzo.style.height = H + 'px';
      rejilla = {
        cols, filas, cw, ch,
        celdas: new Uint16Array(cols * filas), prof: new Float32Array(cols * filas), arena: new Uint8Array(cols * filas),
      };
      const w = Math.max(1, Math.round(cw * dpr)), h = Math.max(1, Math.round(ch * dpr));
      atlas = crearAtlas(w, h, (c, x, y, cod) => {
        c.fillStyle = '#fff';
        c.font = `600 ${tam * dpr}px ${FUENTE_MOSAICO}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String.fromCharCode(cod), x + w / 2, y + h / 2 + h * 0.04);
      });
    }

    function pintar(giro, inclina, arena) {
      reloj.dibujar(rejilla, 1, giro, inclina, arena);
      const { cols, filas, cw, ch, celdas } = rejilla;
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
          const cod = celdas[f * cols + c];
          if (!cod || cod === 32) continue;
          const [sx, sy] = atlas.hueco(cod, cod);
          ctx.drawImage(atlas.lienzo, sx, sy, atlas.w, atlas.h, Math.round(c * cw * dpr), Math.round(f * ch * dpr), atlas.w, atlas.h);
        }
      }
    }

    const recorrido = arenaCaida;

    medir();
    let tamanoPrevio = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth === tamanoPrevio) return;
      tamanoPrevio = window.innerWidth;
      medir();
      if (sinMovimiento) pintar(0.6, 0.45, recorrido());
    });

    if (sinMovimiento) {
      // Sin movimiento: el reloj no gira; solo cambia la arena cuando haces scroll
      let pendiente = false;
      const repintar = () => { pendiente = false; pintar(0.6, 0.45, recorrido()); };
      window.addEventListener('scroll', () => { if (!pendiente) { pendiente = true; requestAnimationFrame(repintar); } }, { passive: true });
      repintar();
      lienzo.classList.add('visible');
      return;
    }

    let giro = 0, giroVel = 0.25, inclina = 0.4, arena = recorrido();
    let previo = performance.now(), yPrevio = window.scrollY, velocidad = 0;
    function cuadro(ahora) {
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      const y = window.scrollY;
      // Velocidad del scroll (px/s), suavizada
      velocidad = lerp(velocidad, (y - yPrevio) / dt, 1 - Math.exp(-dt * 10));
      yPrevio = y;
      const v = Math.max(-1, Math.min(1, velocidad / 2500));
      // Quieto gira muy despacio; con el scroll se acelera, y al subir gira al revés
      giroVel = lerp(giroVel, 0.25 + v * 7, 1 - Math.exp(-dt * 4));
      giro += giroVel * dt;
      // Al bajar deprisa se inclina un poco, como si lo arrastraras
      inclina = lerp(inclina, 0.4 + v * 0.3, 1 - Math.exp(-dt * 5));
      // La arena sigue a la parte recorrida, con un poco de retraso: cae
      arena = lerp(arena, recorrido(), 1 - Math.exp(-dt * 3));
      pintar(giro, inclina, arena);
      requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
    lienzo.classList.add('visible');
  }

  /* ---------- 3g. Reloj de arena grande de la portada ----------
     El mismo reloj de arena, en grande, a la derecha del título. Como en la entrada, el ratón manda
     (a la derecha gira más rápido, arriba y abajo se inclina) y los caracteres se alborotan cerca del
     puntero. Con el scroll se acelera, y la arena es la misma que la del reloj pequeño: la parte de la
     página recorrida. Mientras se ve, el reloj pequeño se esconde; al bajar, el reloj se queda de logo.
     Solo se dibuja mientras está en pantalla. */

  function iniciarRelojPortada() {
    const caja = $('.portada__reloj');
    if (!caja) return;
    const lienzo = $('canvas', caja);
    const ctx = lienzo.getContext('2d');
    const pequeno = $('.reloj-scroll');
    let reloj = null, puntos = '';
    let rejilla = null, atlas = null, dpr = 1;
    let x0 = 0, y0 = 0;                                   // la rejilla va centrada dentro de la caja
    let cajaX = 0, cajaY = 0;                             // posición de la caja en la página

    function medir() {
      const r = caja.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      cajaX = r.left + window.scrollX; cajaY = r.top + window.scrollY;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      // Unas 56 filas de caracteres de alto, sea cual sea la pantalla (entre 7 y 13 px)
      const tam = Math.max(7, Math.min(13, r.height / 73));
      ctx.font = `500 ${tam}px ${FUENTE_MOSAICO}`;
      const cw = ctx.measureText('M').width + tam * 0.045;
      const ch = tam * 1.3;
      const cols = Math.floor(r.width / cw), filas = Math.floor(r.height / ch);
      x0 = (r.width - cols * cw) / 2; y0 = (r.height - filas * ch) / 2;
      lienzo.width = Math.round(r.width * dpr); lienzo.height = Math.round(r.height * dpr);
      rejilla = {
        cols, filas, cw, ch, zoom: 0.9,
        celdas: new Uint16Array(cols * filas), prof: new Float32Array(cols * filas), arena: new Uint8Array(cols * filas),
      };
      // Los puntos de la superficie, según el tamaño de la rejilla: los justos para que no queden huecos
      const nth = Math.round(Math.min(400, Math.max(200, cols * 3.6)));
      const nt = Math.round(Math.min(180, Math.max(100, filas * 2.6)));
      if (puntos !== nt + '·' + nth) { puntos = nt + '·' + nth; reloj = crearRelojArena(nt, nth, Math.round(nt / 5)); }
      const w = Math.max(1, Math.round(cw * dpr)), h = Math.max(1, Math.round(ch * dpr));
      atlas = crearAtlas(w, h, (c, x, y, cod) => {
        c.fillStyle = '#fff';
        c.font = `500 ${tam * dpr}px ${FUENTE_MOSAICO}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String.fromCharCode(cod), x + w / 2, y + h / 2 + h * 0.04);
      });
      return true;
    }

    // Puntero: en la ventana (de 0 a 1, para el giro) y en la página (para alborotar los caracteres)
    const raton = { x: 0.5, y: 0.5, px: -1e4, py: -1e4 };
    function pintar(forma, giro, inclina, arena) {
      if (!rejilla) return;
      reloj.dibujar(rejilla, forma, giro, inclina, arena);
      const { cols, filas, cw, ch, celdas } = rejilla;
      // Caracteres que se alborotan cerca del puntero
      const rc = (raton.px - cajaX - x0) / cw, rf = (raton.py - cajaY - y0) / ch;
      const R = 6;
      if (rc > -R * 2 && rc < cols + R * 2 && rf > -R && rf < filas + R) {
        for (let f = Math.max(0, Math.floor(rf - R)); f <= Math.min(filas - 1, Math.ceil(rf + R)); f++) {
          for (let c = Math.max(0, Math.floor(rc - R * 1.8)); c <= Math.min(cols - 1, Math.ceil(rc + R * 1.8)); c++) {
            const k = f * cols + c;
            if (!celdas[k]) continue;
            const dx = (c - rc) / 1.8, dy = f - rf;
            if (dx * dx + dy * dy < R * R && Math.random() < 0.4) {
              celdas[k] = RAMPA.charCodeAt(Math.floor(Math.random() * RAMPA.length));
            }
          }
        }
      }
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      for (let f = 0; f < filas; f++) {
        for (let c = 0; c < cols; c++) {
          const cod = celdas[f * cols + c];
          if (!cod || cod === 32) continue;
          const [sx, sy] = atlas.hueco(cod, cod);
          ctx.drawImage(atlas.lienzo, sx, sy, atlas.w, atlas.h,
            Math.round((x0 + c * cw) * dpr), Math.round((y0 + f * ch) * dpr), atlas.w, atlas.h);
        }
      }
    }

    // ¿Se ve? Si se ve bien (más de un 30 %), el reloj pequeño le cede el sitio
    let enPantalla = false;
    const r0 = caja.getBoundingClientRect();
    if (pequeno && r0.bottom > window.innerHeight * 0.3 && r0.top < window.innerHeight) pequeno.classList.add('cedido');
    new IntersectionObserver(([e]) => {
      if (pequeno) pequeno.classList.toggle('cedido', e.intersectionRatio > 0.3);
      const antes = enPantalla;
      enPantalla = e.isIntersecting;
      if (enPantalla && !antes && !sinMovimiento) arrancar();
    }, { threshold: [0, 0.3] }).observe(caja);

    let pendiente = false;
    const repintarQuieto = () => { pendiente = false; pintar(1, 0.6, 0.45, arenaCaida()); };
    new ResizeObserver(() => {
      if (medir() && sinMovimiento) repintarQuieto();
    }).observe(caja);
    medir();

    if (sinMovimiento) {
      // Sin movimiento: el reloj no gira ni se alborota; solo cambia la arena al hacer scroll
      window.addEventListener('scroll', () => {
        if (enPantalla && !pendiente) { pendiente = true; requestAnimationFrame(repintarQuieto); }
      }, { passive: true });
      repintarQuieto();
      caja.classList.add('visible');
      return;
    }

    window.addEventListener('pointermove', e => {
      raton.x = e.clientX / window.innerWidth; raton.y = e.clientY / window.innerHeight;
      raton.px = e.pageX; raton.py = e.pageY;
    }, { passive: true });
    // Con el dedo no hay puntero que siga: al soltar, el reloj vuelve a girar solo
    window.addEventListener('pointerup', e => {
      if (e.pointerType !== 'mouse') { raton.x = 0.5; raton.y = 0.5; raton.px = raton.py = -1e4; }
    }, { passive: true });

    // Se abre como en la entrada (de una línea de caracteres a la figura) cuando llega la cascada
    const inicio = performance.now() + retardoCascada(caja) + 150;
    const abrir = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    let giro = 0.6, giroVel = 0.3, inclina = 0.28, arena = arenaCaida();
    let previo = 0, yPrevio = 0, velocidad = 0, corriendo = false;

    function arrancar() {
      if (corriendo) return;
      corriendo = true;
      previo = performance.now(); yPrevio = window.scrollY; velocidad = 0;
      requestAnimationFrame(cuadro);
    }

    function cuadro(ahora) {
      if (!enPantalla) { corriendo = false; return; }
      const dt = Math.min(0.05, Math.max(0.001, (ahora - previo) / 1000));
      previo = ahora;
      const y = window.scrollY;
      velocidad = lerp(velocidad, (y - yPrevio) / dt, 1 - Math.exp(-dt * 10));
      yPrevio = y;
      const v = Math.max(-1, Math.min(1, velocidad / 2500));
      // El ratón manda (como en la entrada) y el scroll lo acelera, o lo hace girar al revés si subes
      giroVel = lerp(giroVel, 0.3 + (raton.x - 0.5) * 2.4 + v * 7, 1 - Math.exp(-dt * 2.5));
      giro += giroVel * dt;
      inclina = lerp(inclina, 0.08 + raton.y * 0.4 + v * 0.3, 1 - Math.exp(-dt * 3));
      arena = lerp(arena, arenaCaida(), 1 - Math.exp(-dt * 3));
      pintar(0.02 + 0.98 * abrir((ahora - inicio) / 1600), giro, inclina, arena);
      requestAnimationFrame(cuadro);
    }
    caja.classList.add('visible');
  }

  function iniciarEntrada() {
    const raiz = $('#entrada');
    if (!raiz) return null;
    if (location.hash) { raiz.remove(); return null; }     // un enlace directo a una sección va sin pantalla de entrada

    const lienzo = $('.entrada__lienzo', raiz);
    const boton = $('.entrada__boton', raiz);
    const ctx = lienzo.getContext('2d');
    const raizHtml = document.documentElement;
    raiz.dataset.activa = '';
    raizHtml.classList.add('cargando');
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    let resolver;
    const clic = new Promise(ok => { resolver = ok; });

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

    // --- La figura: el reloj de arena (ver crearRelojArena) ---
    const reloj = crearRelojArena(170, 320, 36);
    function figura(forma, giro, inclina) {
      brillo.fill(255);
      reloj.dibujar(rejilla, forma, giro, inclina);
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
    let fase = 'cargando';                  // cargando → lista → saliendo
    const t0 = performance.now();
    let listo = false;
    let tClic = 0;
    let giro = 0, inclina = 0.3, giroVel = 0.5;
    const raton = { x: 0.5, y: 0.5, cx: -99, cy: -99 };
    const DUR_CARGA = 2300;
    const cargada = document.readyState === 'complete'
      ? Promise.resolve() : new Promise(ok => window.addEventListener('load', ok, { once: true }));
    let paginaCargada = false;
    cargada.then(() => { paginaCargada = true; });
    const fuentes = (document.fonts && document.fonts.ready) || Promise.resolve();
    let fuentesListas = false;
    fuentes.then(() => { fuentesListas = true; });

    window.addEventListener('pointermove', e => {
      raton.x = e.clientX / window.innerWidth; raton.y = e.clientY / window.innerHeight;
      raton.cx = e.clientX / cw; raton.cy = e.clientY / ch;
    }, { passive: true });

    const formato2 = n => String(n).padStart(2, '0');
    const suaveSalida = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

    let ultimo = t0;
    function cuadro(ahora) {
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;
      const t = ahora - t0;

      // El ratón manda: a la derecha gira más rápido, arriba y abajo inclina
      giroVel = lerp(giroVel, 0.35 + (raton.x - 0.5) * 2.8, 1 - Math.pow(1 - 0.04, dt * 60));
      giro += giroVel * dt;
      inclina = lerp(inclina, 0.05 + raton.y * 0.6, 1 - Math.pow(1 - 0.05, dt * 60));

      // La figura empieza como una línea de caracteres y se abre
      const forma = 0.02 + 0.98 * suaveSalida((t - 1000) / 1700);
      figura(forma, giro, inclina);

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

      // Barra de carga, textos y aviso
      const progreso = Math.min(1, t / DUR_CARGA);
      const barra = Math.round(suaveSalida(progreso) * Math.min(40, cols * 0.3));
      for (let i = 0; i < barra; i++) { celdas[i] = 61; brillo[i] = 255; }           // «=»
      escribir('LES HORES EN EL DISSENY', 1, 0, t, 200);
      const hora = new Date();
      const reloj = `${formato2(hora.getHours())}:${formato2(hora.getMinutes())}:${formato2(hora.getSeconds())}`;
      if (cols > 90) escribir('BCN ' + reloj, 1, cols - 12, t, 400);

      if (!listo && progreso >= 1 && t > 2700 && paginaCargada && fuentesListas) {
        listo = true; fase = 'lista';
        boton.disabled = false;
        boton.focus({ preventScroll: true });
      }
      if (fase === 'cargando') {
        escribir(`CARREGANT ${formato2(Math.round(progreso * 100))}%`, filas - 2, Math.floor((cols - 14) / 2), t, 300);
      } else if (fase === 'lista') {
        const parpadeo = Math.floor(ahora / 520) % 2 === 0;
        escribir('CLICA PER ENTRAR' + (parpadeo ? '_' : ' '), filas - 2, Math.floor((cols - 17) / 2), t, 0);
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

      if (fase === 'saliendo' && frente - filas >= ONDA_BANDA) { terminar(); return; }
      requestAnimationFrame(cuadro);
    }

    function terminar() {
      raiz.remove();
      raizHtml.classList.remove('cargando');
      cascada = null;
    }

    function entrar() {
      if (fase !== 'lista') return;
      fase = 'saliendo';
      tClic = performance.now();
      boton.disabled = true;
      cascada = { t0: tClic, ms: ONDA_MS, filas, ch, banda: ONDA_BANDA };
      resolver();
    }
    boton.addEventListener('click', entrar);

    medir();
    window.addEventListener('resize', () => { if (raiz.isConnected) medir(); });

    if (sinMovimiento) {
      // Sin movimiento: figura quieta y un solo clic; la web aparece de golpe
      fase = 'lista'; listo = true;
      figura(1, 0.6, 0.55);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
      for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) {
        const cod = celdas[f * cols + c];
        if (cod && cod !== 32) {
          ctx.globalAlpha = brillo[f * cols + c] / 255;
          pintarCaracter(cod, c, f);
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#fff';
      ctx.font = `500 ${tam * dpr}px ${FUENTE_MOSAICO}`;
      ctx.textAlign = 'center';
      ctx.fillText('CLICA PER ENTRAR', lienzo.width / 2, (filas - 1.5) * ch * dpr);
      boton.disabled = false;
      boton.addEventListener('click', () => { raiz.classList.add('fuera'); setTimeout(terminar, 450); resolver(); }, { once: true });
      return clic;
    }

    requestAnimationFrame(cuadro);
    return clic;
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

  /* ---------- 3f. Título de la portada ajustado al ancho ----------
     El tamaño se calcula para que la línea más larga ocupe su parte del ancho (--titulo-ancho en
     style.css: todo en el móvil y algo más de la mitad en pantalla ancha, con el reloj a la derecha).
     Se mide la tinta real de las letras (cursiva y tracking incluidos), así funciona con la
     tipografía que tenga cada ordenador. */

  function ajustarTitulo() {
    const h1 = $('.portada h1');
    if (!h1) return;
    const lineas = $$('.linea', h1);
    if (!lineas.length) return;
    h1.style.fontSize = '';
    const cs = getComputedStyle(h1);
    const fs = parseFloat(cs.fontSize);
    const tracking = parseFloat(cs.letterSpacing) || 0;
    const medidor = document.createElement('canvas').getContext('2d');
    medidor.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    if ('fontKerning' in medidor) medidor.fontKerning = 'none';          // las letras van sueltas, sin kerning
    // Hasta dónde llega la tinta de cada línea, contando desde el inicio del texto
    const tinta = Math.max(...lineas.map(l => {
      const texto = l.textContent.replace(/\s+/g, ' ').trim();
      const m = medidor.measureText(texto);
      return m.actualBoundingBoxRight + (texto.length - 1) * tracking;
    }));
    const izquierda = h1.getBoundingClientRect().left;
    const parte = parseFloat(cs.getPropertyValue('--titulo-ancho')) || 1;
    const objetivo = (document.documentElement.clientWidth - 2 * izquierda) * parte;
    if (!(tinta > 0) || objetivo <= 0) return;
    // En vw, para que siga llenando el ancho si cambia la ventana antes de volver a medir
    h1.style.fontSize = (fs * objetivo / tinta / window.innerWidth * 100).toFixed(3) + 'vw';
  }

  /* ---------- 4. Arranque ---------- */

  function iniciar() {
    // El título de la portada se ajusta al ancho antes de partirlo en letras
    ajustarTitulo();
    window.addEventListener('resize', ajustarTitulo);

    // Total de horas y días seguidos: se calculan con los datos
    $$('[data-total]').forEach(el => { el.textContent = formato(totalHoras); });
    $$('[data-dias]').forEach(el => { el.textContent = Math.floor(totalHoras / 24); });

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

    // Los textos solo se animan cuando ya se ha entrado en la web (si hay pantalla de entrada)
    const empezar = () => {
      textos.filter(el => !el.hasAttribute('data-manual')).forEach(el => observador.observe(el));
      iniciarRelojPortada();
      iniciarRelojScroll();
      iniciarHistoria();
    };
    iniciarReloj();
    iniciarScrollSuave();
    const entrada = iniciarEntrada();
    if (entrada) entrada.then(empezar); else empezar();
  }

  // Esperamos a la tipografía (máximo 2,5 s) para medir bien las letras
  const tipografia = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([tipografia, new Promise(ok => setTimeout(ok, 2500))]).then(iniciar);
})();
