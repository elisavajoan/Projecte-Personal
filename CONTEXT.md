# CONTEXT · Les Hores En El Disseny
Última actualización: 24/11/2026

> El mapa del proyecto: de qué va, con qué datos, qué se ha decidido y en qué estado está cada entrega.
> Se actualiza cada vez que se decide algo. Cómo se trabaja va en [SOUL.md](SOUL.md), los criterios de cada petición en [INSTRUCTIONS.md](INSTRUCTIONS.md) y lo que se ha probado en la web en [LOG.md](LOG.md).
> El 24/11 se fusionó aquí el antiguo CONTEXTO.md y la parte de proyecto de MEMORIA.md (las copias originales están en `archivo/`).

**«Les Hores En El Disseny»** es una web, un prototipo en Figma y una memoria que responden a una pregunta con las horas reales de uso de Joan (6.486,48 h en siete programas; desde el 15/12, la web muestra la mitad, 3.243,24 h, porque lo pidió Joan).
Es el proyecto de la asignatura de Web de Joan, 3.º en Elisava (Barcelona), 2026. Tiene tres fases (Investigació, Contextualització y Conceptualització) y tres clases: **Daniel** (la web, en código), **Tona** (el prototipo en Figma y la memoria) e **Iván** (sketches de p5.js con datos propios).

## La pregunta
¿Cuánto tiempo dedican los diseñadores a aprender los programas de diseño?

- La frase que la abre en la web: «I tu, de què treballaràs? El que fas tu és fàcil, no? No feu exàmens?»
- A quien diseña siempre le preguntan lo mismo. Del diseño solo se ve el resultado: no se ven las mil pruebas, las ideas descartadas ni el tiempo que cuesta dominar cada programa. El proyecto ataca el prejuicio de que diseñar son «cuatro clics».
- La tesis: «El resultat es veu en un segon. Arribar-hi costa milers d'hores.»

## Los datos
**Informe de telemetría de Joan.** Es la base de todo el proyecto. Está en el Figma (frame «Informe de telemetría») y en la web (desde el 15/12, la leyenda del capítulo 03, en `#les-hores` de `index.html`).

| Programa | Horas | Sesión media | Patrón |
|---|---|---|---|
| Figma | 1.786,61 h (27,55 %) | 1 h 52 min | Bloques largos sin interrupción. Picos de 10:00 a 14:00 y de 16:00 a 19:30. +238 % entre 2022 y 2024. Herramienta troncal. |
| Photoshop | 1.415,25 h | 1 h 38 min | Sesiones segmentadas. Pico en 2022 (382,30 h) y estable en unas 240 h al año. |
| Illustrator | 1.238,80 h | 1 h 24 min | Branding y maquetación vectorial. Baja porque los layouts han pasado a Figma. |
| Premiere Pro | 867,95 h | 2 h 45 min | Sesiones largas de montaje. Sube desde 2023, unas 180–210 h al año. |
| After Effects | 602,80 h | 2 h 10 min | Ráfagas de motion graphics. En 2024 duplicó las horas de 2022. |
| InDesign | 430,29 h | 1 h 45 min | Bloques por entregas. Baja de forma sostenida. |
| Bridge | 144,78 h | 11 min | Microsesiones de 3 a 5 veces al día en días de rodaje. |

**Total: 6.486,48 h**, que son 270 días seguidos, de día y de noche.

**En la web, desde el 15/12, la mitad** (lo pidió Joan: «reduce a la mitad las horas totales i las de cada programa»): 3.243,24 h en total, que son 135 días. Por programa: Figma 893,30 h, Photoshop 707,63 h, Illustrator 619,40 h, Premiere Pro 433,98 h, After Effects 301,40 h, InDesign 215,15 h y Bridge 72,39 h (en `data-horas`, las mitades exactas). Los porcentajes, la sesión media y los patrones no cambian. La tabla de arriba son los datos originales de la telemetría.

**Datos de los sketches de p5 (Iván):** `david.csv` y `joan.csv` (horas del día), `places_gracia.xml` (117 puntos GPS del 2/11, de Gràcia hacia el centro) y `chat-1.txt` (un chat de WhatsApp, del que se usa el 27/8/24: 256 mensajes).

- Falta: las fechas exactas de inicio y fin del informe y con qué aplicación se midió. Por confirmar con Joan.
- No tengo: horas de otros diseñadores (todas las cifras de la web son de Joan) ni una medida del tiempo de *aprender* separada del tiempo de *usar*. La IA no debe suponer medias de «los diseñadores» ni inventar cifras.

## El tono
Silencioso y contundente. Blanco y negro, mucho aire y cifras enormes.
Una imagen: «un reloj de arena hecho de código: el tiempo que no se ve, cayendo».

## Identidad visual
- **Marca:** «nolla.» (logo en `logo*.png` del repositorio). El logo original no se retoca.
- **Color:** blanco y negro puro (`#000` y `#fff`), con bandas oscuras y claras que se alternan. Los grises son solo para texto secundario (`#9a9a9a` sobre negro y `#666` sobre blanco). Desde el 15/12, el viaje lleva **azul eléctrico**, como Mesh 3D usa el verde: el terreno, las partículas, el polvo, los paneles y el túnel van en cuatro azules (`#0b2370`, `#1c45c9`, `#3a72ff` y `#a8c6ff`) y el humo es `rgb(36, 92, 255)`. (Antes, el mismo día, fue naranja con el humo azul.) Lo mismo en la portada (que es la pantalla del final del viaje) y en la imagen fija de Conceptualització. Los textos de encima son blancos y van sin sombra. El reloj de arena del final (desde el 15/12, dentro del viaje) es blanco, como siempre; el azul queda para el valle y el humo. El resto de la web sigue en blanco y negro. Desde el 15/12, el viaje puede ser **de noche o de día**: de noche, como hasta ahora; de día, el fondo es claro (`#eef1f7`), el valle es de tinta azul (lo que de noche brilla más, de día es más oscuro: `#b4c3f0`, `#6d8cf2`, `#2a55f5` y `#0b2bb8`; partículas, polvo y paneles `#1238d6`), el humo es una aguada azul clara y los textos y el reloj de arena van en negro. Lo eligen la hora de quien mira y el botón «Dia / Nit».
- **Tipografía:** **Bricolage Grotesque** en la web (desde el 21/11, dentro del repositorio en `fonts/`, sin Google Fonts) y en el Figma (desde el 23/11). No tiene cursiva propia: en la web el navegador genera la inclinación y en el Figma Bold Oblique e Italic pasaron a Bold y Regular. Los caracteres de código (entrada y torbellino) van en monoespaciada (IBM Plex Mono en el Figma). Los textos pequeños (desde el 15/12 en la web y desde el 16/12 también en el viaje) van en **Helvetica** regular, en minúscula (escritos normal) y con −5 % de espaciado (`--fuente-petita`).
- **Lenguaje gráfico:** caracteres de código y arte ASCII. Desde el 09/12, en la web **cada carácter es una hora**: desde el 15/12, el viaje es un valle de humo hecho de caracteres, calcado del viaje de Mesh 3D (del 14/12 al 15/12, un pasillo que parecía escaneado como una nube de puntos); el camino son 3.243 caracteres por el fondo del valle (desde el 15/12, la mitad de las horas; antes, 6.486), uno por hora, y cada fila es un día de 24 horas. Desde el 15/12, encima del valle está el mismo valle girado (el camino es como un túnel con la forma del valle) y al fondo del túnel está el reloj de arena de siempre, de caracteres (el mismo día se probaron un reloj de pared y un reloj de arena más realista, y Joan se quedó con el de antes). Efectos de descodificación del texto y cascadas de caracteres. El tiempo se representa con caracteres que caen.
- **Curvas de movimiento:** `cubic-bezier(.16, 1, .3, 1)` para las salidas y `cubic-bezier(.77, 0, .18, 1)` para las transiciones (variables `--ease-out` y `--ease-in-out` en `style.css`).
- **Idioma de la web y del Figma:** catalán.

## Referentes
- **aino.agency:** la entrada con caracteres ASCII que reaccionan al ratón y dan paso a un espacio blanco y limpio, y la estructura del pie. Es el referente principal. No: su contenido de agencia.
- **Mesh 3D:** el scrollytelling que convierte estadísticas frías en una experiencia. Desde el 09/12, la web empieza con un viaje como el de [The state of the gallery](https://mesh3d.gallery/the-state-of-the-gallery) («scroll to dive in»). No: el 3D realista. Desde el 15/12, su verde se cambia por azul eléctrico. (Desde el 15/12, Claude puede abrir mesh3d.gallery y cdn.mesh3d.gallery desde su entorno y leer los ajustes de su viaje; Joan también pasó un vídeo de 40 s. El 09/12 el viaje pasó a ser un valle así, en blanco y negro; el 14/12, un pasillo de nube de puntos, y el 15/12 se calcó su viaje entero, con el humo y las animaciones.)
- **Escaneos de nube de puntos (14/12):** dos imágenes que pasó Joan, un pasillo y un vagón de metro escaneados como nubes de puntos, con los bordes rotos. De ahí salió el pasillo del viaje (del 14/12 al 15/12): un camino tangible y orgánico, con curvas e imperfecciones. No: el azul de los bordes (la web es blanco y negro).
- **Pinnacl** (pinnacl.co): las cifras de impacto encabezan la jerarquía, con bloques numerados y un diseño oscuro.
- **State of AI Design** (stateofaidesign.com): la estructura de revista digital por capítulos. No: las encuestas a terceros (aquí los datos son de una sola persona).
- **Studio Mirage** (studiomirage.io/works/ubisoft): miles de piezas individuales que forman un monumento común, como los caracteres que forman el reloj y el torbellino.
- **Contrarreferente:** un panel de estadísticas con gráficos de colores, y la propuesta de los compañeros (sirve para ver qué apartados se piden, no cómo resolverlos).

## Las tres clases y sus entregas

### Daniel · Web con IA (código)
- **Entrega:** la web publicada: primero un viaje visual por un valle de horas y, al final, la web con toda la información (desde el 09/12). Los referentes y el proceso del concepto van a la memoria de Tona.
- **Repositorio:** https://github.com/elisavajoan/Projecte-Personal · **Web (GitHub Pages):** https://elisavajoan.github.io/Projecte-Personal/
- **Tecnología:** HTML, CSS y JavaScript sin frameworks (`index.html`, `style.css`, `script.js`). Las capturas de los referentes siguen en `images/*.webp`, aunque desde el 09/12 la web ya no las usa.
- **Estructura de la web (de arriba abajo):**
  1. Desde el 15/12 no hay pantalla de carga al principio: la web empieza directamente con el viaje. La antigua pantalla de carga (`#entrada`) sale al final del viaje (ver abajo).
  2. Cabecera fija. Durante el viaje, solo «Dia / Nit» (desde el 15/12; no hay «Salta el viatge» y, delante del reloj del final, se esconde); en la web, desde el 16/12, vacía (del 15/12 al 16/12, un solo enlace: «Torna a fer el viatge», que ahora es un botón abajo). (Antes, Investigació · Contextualització · Conceptualització y, un rato, los capítulos.)
  3. `#viatge` (el viaje, unas 21 pantallas de scroll desde el 15/12): desde el 15/12, calcado del viaje de The state of the gallery (Mesh 3D): la cámara vuela bajo por un valle de humo azul eléctrico, con un terreno de caracteres azules, con niebla, polvo que sube y ondas de luz; el ratón levanta el terreno y deja un rastro, y al clicar sale una onda. Por el fondo va el camino: 3.243 caracteres (desde el 15/12, la mitad de las horas), uno por hora; cada fila es un día de 24 horas (las de la noche, más oscuras) y cada programa es un tramo, tan largo como sus horas y hecho con las letras de su nombre. En cada parada las letras entran girando en 3D y se descifran, y salen girando hacia el otro lado; el texto va centrado y la frase pequeña, abajo (desde el 16/12, en Helvetica en minúscula; antes, en mayúsculas). Abajo en el centro, una regla de 31 rayas que marca por dónde vas. (Del 14/12 al 15/12 era un pasillo escaneado como una nube de puntos y, antes, un valle con montañas de puntos.) La cámara avanza con el scroll. Desde el 15/12, de noche o de día: al llegar, según la hora de quien mira (de 8 a 20 h, de día; lo decide el script del `<head>`), y el botón «Dia / Nit» de la cabecera lo cambia (la pestaña se acuerda, con `sessionStorage`). De día, el fondo es claro, el valle es de tinta azul, los textos y el reloj son negros, y las horas de la noche del camino llevan más tinta (siguen siendo las más oscuras). La entrada con arena es igual: la arena blanca tapa el viaje y es la web. Por el camino:
     - Desde el 15/12 (segunda versión), la pantalla del principio solo tiene la pregunta, centrada y en bold: «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat?». Sin el título «Les Hores / En El Disseny» ni el texto pequeño (lo pidió Joan). Al bajar, sus letras salen girando como las de las paradas.
     - Desde el 15/12, tres paradas «El que ens diuen» con lo que suelen decir a quien estudia diseño (en grande, y dos más pequeñas abajo): «I tu, de què treballaràs?» («Això té sortida?» · «Però això és una carrera?»), «Em fas un logo? Si és un moment.» («Amb el Canva ho faig jo en cinc minuts.» · «Ja t'ho pagaré amb visibilitat.») y «El que fas tu és fàcil, no?» («Total, és fer coses boniques.» · «Això ja ho fa la IA.»), esta con «fàcil?» hecha de partículas que salen del suelo y se juntan. Los comentarios son una propuesta para que Joan los cambie.
     - «El que no es veu»: «Això és el que la gent no veu: tot el que ens esforcem per allò que acaba sent un resultat momentani.» Después empieza el camino de las horas.
     - «“Fàcil” són 3.243,24 hores», con «3.243 h» hecha de partículas al principio del camino (desde el 15/12, la mitad de las horas; antes, 6.486,48).
     - Cada programa: un panel de cristal de 22 × 20 cuadraditos, con los bordes difuminados (abajo más, para que se funda con el camino), y signos que forman el logo del programa (Figma, sus cinco piezas con grises distintos; los de Adobe, el cuadrado redondeado con sus dos letras: Ps, Ai, Pr, Ae, Id, Br). Entra girando y sale con los cuadraditos separándose. Debajo, su nombre grande, sus horas, su parte del total, sus días y una frase de su ficha.
     - «135 dies sense parar, de dia i de nit» (desde el 15/12; antes, 270) al acabar el camino de horas, y un túnel en espiral de puntos e hilos retorcidos.
     - Desde el 15/12, el reloj, dentro del propio viaje: el reloj de arena de siempre (el de la pantalla del final hasta el 15/12), de caracteres, acanalado y retorcido, en la misma rejilla que el valle y en blanco. Aparece a lo lejos al fondo del túnel, después de «135 dies», abriéndose desde una línea, y la cámara se queda delante, donde tiene el mismo tamaño que en la pantalla de antes; gira solo y el ratón lo acelera y lo inclina, y cerca del ratón sus caracteres se alborotan. Detrás de él, el túnel y el humo se apagan para que se lea. Encima, sin otra pantalla (`#entrada`, la antigua pantalla de carga, ahora transparente): solo «CLICA PER ENTRAR A LA WEB» (desde el 15/12, sin la barra «=», el título ni la hora); el marcador, el aviso y la regla del viaje se esconden. Al clicar, una cascada de caracteres baja mientras la cámara atraviesa el reloj hasta el cartel «La Importància / Del Temps» (la portada) y descubre la web. Si se vuelve a subir, se va.
     Desde el 15/12 (segunda versión), sin marcador (DIA, HORA, la barra y el programa) ni aviso arriba a la izquierda: lo pidió Joan. Al ir deprisa los caracteres se cifran; el ratón los aparta y los descifra. Con «reducir movimiento», la cámara salta de parada en parada.
  4. La web (`#web`), desde el 15/12 (tercera versión), una sola pantalla, sin portada ni pie. Se llega clicando delante del reloj, al final del viaje (el reloj se vacía: del cuello cae un hilo de arena de caracteres y la arena, blanca, llena la pantalla desde abajo hasta que es la web), o con `#web` / `#el-temps`.
     - `#el-temps` · El temps de qui mira: pantalla blanca con un torbellino de caracteres grises (desde el 15/12, mucho más movido: gira unas cinco veces más deprisa y cae hacia el centro como el agua al irse, con estelas de rayas según la dirección, brazos más marcados, un centro más oscuro, una onda que sale del centro cada 2,5 s, el disco que respira y se inclina, y el ratón o el dedo que lo remueve y lo atrae; junto a las letras de la frase se apaga, para que se lea). Mientras se mira, se forman en negro, uno detrás de otro, ocho mensajes que hacen valorar el trabajo de quien diseña, cada uno de una manera (`data-forma`): «Darrere de cada cartell hi ha hores que no es veuen.» (sale del torbellino), «Un logo no és un moment: són dies de provar i desfer.» (cae de arriba), «Dissenyar és pensar, no només fer-ho bonic.» (cae de un punto y se apila), «Cada programa s'aprèn i es torna a aprendre.» (se junta desde toda la pantalla), «El que sembla fàcil és el que més ha costat.» (se escribe de izquierda a derecha), «Jo hi he posat 3.243 hores. Tu, [el tiempo que lleva mirando].» (sale del medio), «Valora el temps que no es veu.» (cae de arriba) y «El que val la pena necessita temps.» (del torbellino). Desde el 16/12, «Torna a fer el viatge ↺» es un botón negro con los cantos redondeados, siempre a la vista, abajo en el centro y alineado con la barra y con «Portes … aquí» (en el móvil, encima de ellos). Al final, encima del botón, «Gràcies per quedar-te.» La prisa (ratón muy deprisa, la rueda) lo deshace y sale «Més a poc a poc.». En las esquinas: «Només es forma si et quedes.», «Portes 00:00 aquí» y la barra (desde el 16/12, en minúscula). Los mensajes son una propuesta. Lo hace `iniciarTemps`.
     - Los datos de las horas (`data-horas` de cada programa) están en una lista escondida (`.dades`) al final de `<main>`: el viaje los lee de ahí.
  - Desde el 15/12 no hay reloj de arena pequeño arriba a la izquierda, y el reloj de arena del final (el de siempre) está dentro del viaje.

### Tona · Figma y memoria (diseño)
- **Entrega:** el prototipo web en Figma y la memoria del proyecto.
- **Archivo de Figma de Joan:** `6D1aD6nIipQGMjvi4Brt6i` ([abrir](https://www.figma.com/design/6D1aD6nIipQGMjvi4Brt6i/))
  - **Page 1** es la mesa de trabajo. Tiene la guía de estilo «H O M E» (H1, H2, Body, Etiqueta y paleta), los componentes 1–8 (menú, fichas de los referentes con su hover, el cierre con el rombo y «nolla.», y el fondo animado), el componente «Header / ítem», el «Informe de telemetría», el frame «GITHUB Y EDICIÓN WEB» y un A4 empezado para la memoria.
  - **Page 2** es la maqueta final, el frame **«WEB 1»** ([nodo 102-53](https://www.figma.com/design/6D1aD6nIipQGMjvi4Brt6i/?node-id=102-53)), de 1440 × 9.164 px. Flujos del prototipo: «Web nolla. · amb entrada» (con la pantalla de carga) y «Web nolla.» (directo).
  - Página **«Entrega 2 · Memòria web»** ([nodo 147-59](https://www.figma.com/design/6D1aD6nIipQGMjvi4Brt6i/?node-id=147-59)): 15 pantallas y el origen de los componentes nuevos.
  - Página **«Prototipat:»** ([nodo 294-692](https://www.figma.com/design/6D1aD6nIipQGMjvi4Brt6i/?node-id=294-692)), desde el 16/12: al lado de la copia de WEB 1 está el frame **«MEMÒRIA WEB · Les Hores En El Disseny»** (1440 de ancho, vertical, flujo «Memòria web»): la memoria prototipada en formato web. Inicio, índice, 01 Projecte i dades, 02 Referents (las fichas de WEB 1 abiertas y la tabla «què n'agafo i què no»), 03 Narrativa (las 4Q y los valores de WEB 1), 04 Valors comunicatius, 05 Direcció d'art (tipografía, paleta, imagen y retícula), 06 Pantalles clau (un recorrido interactivo de 8 pasos, día y noche, y móvil), 07 Evolució, 08 Conclusions y pie. Cabecera fija con scroll-to, hover en todos los botones y enlaces a la web y al repositorio. Los componentes nuevos (capturas, Botó, Valor, Mostra color, Etapa y Recorregut) están en la página **Components**. Las capturas del 16/12 están también en `capturas/memoria-16-12/`.
- **Archivo de referencia de un compañero:** `Y1wmc5oMDJ3M6hfKuy0RaS` («Blanch_Entrega1_Investigación»). Solo sirve para ver **qué apartados** se piden. Su concepto no se copia.
- **Apartados que pide la entrega** (según la referencia): Inicio, Pregunta de investigación, Datos, Benchmarking, Narrativa (**Les 4Q**: Visió, Superpoder, Antiheroi, Persones), Keywords, Valors, To i personalitat, Conclusions, Concepte del projecte y Prototipado.

### Iván · p5.js (código creativo con datos)
- **p5 va totalmente aparte de GitHub.** Son proyectos diferentes y nada de p5 se sube al repositorio.
- **Cuenta:** editor.p5js.org, usuario `elisavajoan`. p5 versión 2.3.4.
- **Norma del profesor:** no usar nada que no se haya enseñado en clase. El código sigue la estructura de los ejemplos de los compañeros.
- **Tres entregas:**
  1. **Datos:** [Shrub situation](https://editor.p5js.org/elisavajoan/sketches/KlNYrT8Xe). Barras de las 24 h, negras para David y blancas para Joan. Ya está hecha y no se toca.
  2. **Recorrido sobre mapa:** [gps-data copy](https://editor.p5js.org/elisavajoan/sketches/kthvzVxWS). Copia de `ccaatt/OxWgTgE1x` con `places_gracia.xml` sobre `mapa.svg` de OpenStreetMap (500 × 747 px). Límites: lon 2,153871 – 2,176066 y lat 41,378031 – 41,402912. La ruta sigue el Passeig de Gràcia.
  3. **Chat:** «text-chat copy», con `chat-1.txt` (WhatsApp). Frases al azar que siguen al ratón, solo del martes 27/8/24 (filtro `line.startsWith('[27/8/24 ')`). El segundo día entre semana con más mensajes es el martes 10/6/25 (146) y el segundo de todo el chat, el domingo 25/2/24 (171).
- **Ejemplos de los compañeros:** `tell0/w7wIgOIyW`, `tell0/eTI5FN1O-` y `ccaatt/OxWgTgE1x`.
- **Otros sketches de Joan:** «Same slug» (círculos por horas), «Bygone stem» (primer mapa GPS), `IVAN_02_Mapa-recorrido` (1vgM_QmWI) e `IVAN_03_Chat` (IS6TO3TeL), que fueron las primeras plantillas.
- **Copia local de las plantillas:** `ivan-p5/` e `ivan-p5/INSTRUCCIONES.md` en la carpeta del proyecto.

### Cómo se relacionan las tres clases
Los tres trabajos tratan el mismo tema, el tiempo y los datos personales de Joan. La **web (Daniel)** lo cuenta con código, el **Figma (Tona)** lo diseña y lo documenta en la memoria, y el **p5 (Iván)** experimenta visualizando datos propios: las horas, un recorrido y un chat. La memoria de Tona debería conectar las tres partes.

## Decisiones
- 18/11 · Blanco y negro puro y una sola familia tipográfica. Motivo: el contraste viene de la escala y del ritmo, no del color.
- 20/11 · La portada y la cabecera de la web siguen el Figma (WEB 1). Motivo: la web y el prototipo tienen que parecer del mismo autor.
- 20/11 · Entrada al estilo de aino.agency con un reloj de arena de caracteres que gira con el ratón. Motivo: el reloj que se vacía es el tiempo.
- 20/11 · El mosaico de caracteres de los textos grandes se recorta con la forma exacta de la letra, y el hover afecta a la palabra entera.
- 21/11 · Toda la web en catalán. Motivo: lo pidió Joan («ponlo todo en catalán»).
- 21/11 · Scroll con inercia (solo con ratón o trackpad), enlaces con deslizamiento suave y referentes que entran como una cortina con zoom y texto línea a línea. En el móvil y con «reducir movimiento», scroll normal.
- 21/11 · Título «La Importància / Del Temps». El nombre «Les Hores En El Disseny» se queda en la entrada, el pie y la pestaña.
- 21/11 · Reloj de arena pequeño, fijo arriba a la izquierda, que gira con el scroll (al revés si se sube, inclinado si se baja rápido) y se vacía según el avance de la página.
- 21/11 · Bricolage Grotesque en toda la web, dentro del repositorio. En el Figma, desde el 23/11. Motivo: lo pidió Joan, y el Figma tiene que ir igual que la web.
- 21/11 · Nada de p5 en GitHub. Motivo: Joan no lo quiere (se cerró la PR #2 sin fusionar).
- 21/11 · En p5, solo lo que se ha enseñado en clase, con la estructura de los ejemplos de los compañeros. Motivo: al profesor no le gusta que se use lo que no ha enseñado.
- 21/11 · El chat de p5 usa el martes 27/8/24. Motivo: es el día con más mensajes de todo el chat (256).
- 21/11 · El mapa de p5 se genera con el método de `minimal-map-lines.html` (OpenStreetMap) y en el código el 597 pasa a 747 en dos sitios.
- 21–23/11 · Las secciones de la memoria (Les 4Q, Keywords, Valors, To i personalitat, Conclusions y Concepte) van dentro de WEB 1, entre los referentes y el pie. Motivo: corrección de Joan.
- 21/11 · Menú del Figma: investigació → la portada con la pregunta; contextualització → los 5 referentes; conceptualització → Les 4Q y lo que va debajo (scroll-to).
- 21/11 · Animaciones del Figma: reloj de arena en 30 fotogramas con el mismo algoritmo que la web, barra «[====]», «CARREGANT 0→100 %», «CLICA PER ENTRAR_», cortina de caracteres, contador de 6.486,48 h, glitch en los títulos y tarjetas 4Q que se rellenan de blanco con una flecha ↗.
- 24/11 · Título de la portada más pequeño (56 % del ancho, de 248 a 132 px en 1440) y reloj de arena grande a la derecha. En el móvil va entre el título y los referentes. Motivo: lo pidió Joan.
- 09/12 · La web cuenta el concepto como una historia con el scroll: **cada carácter es una hora** (6.486 en pantalla) y los mismos caracteres forman «fàcil», «6.486 h», las barras de los programas, los días y el cartel. Motivo: Joan pidió una experiencia visual fluida con narrativa, con el estilo de código y cifrado.
- 09/12 · Los referentes y el proceso del concepto salen de la web y van a la memoria. Motivo: son dos entregas, y la memoria es la que lleva los referentes (lo dijo Joan).
- 09/12 · La web empieza con un viaje por un túnel hecho con las horas (cada carácter, una hora; cada anillo, un día), como el viaje de Mesh 3D, y al final se entra en la web con toda la información. Motivo: lo pidió Joan («que la web sea un viaje como este referente»). Sustituye la historia de caracteres que cambian de forma, que no llegó a fusionarse.
- 09/12 · El viaje es un valle con relieve, como el del referente: el camino de horas y montañas de puntos con curvas de nivel, tan altas como las horas de cada programa. En blanco y negro, no en verde. Motivo: lo pidió Joan («que calques el diseño del viaje del referente con el relieve»).
- 14/12 · El viaje es un pasillo escaneado como una nube de puntos, como las dos imágenes que pasó Joan (un pasillo y un vagón de metro): paredes y techo de caracteres con curvas, agujeros y bordes rotos, suelo con baches por donde pasan las horas y el techo de cada tramo tan alto como las horas de su programa. En blanco y negro. Motivo: lo pidió Joan («busques más una estetica como este referente el cual crea un camino más tangible y organico con curvas i imperfecciones en el terreno pero codificado en blanco i negro»).
- 09/12 · La portada de la web es la misma pantalla del final del viaje: al pulsar «Entra a la web» desde el final, la pantalla se queda igual y solo el botón cambia por la pista de las secciones. Motivo: lo pidió Joan («quiero que la pantalla del inicio sea la pantalla del final del viaje»).
- 09/12 · Los botones de la cabecera llevan a las secciones de la web: Investigació → la pregunta y el total, Contextualització → los programas, Conceptualització → el concepto. Durante el viaje, la cabecera solo tenía «Salta el viatge» (se quitó el 15/12).
- 15/12 · El viaje empieza con la composición de The state of the gallery (el título partido en dos y un texto pequeño en el centro) y acaba en la antigua pantalla de carga, donde se clica para entrar en la web. Ya no hay pantalla de carga al principio, ni la frase «El resultat es veu en un segon…», ni el botón «Entra a la web». Motivo: lo pidió Joan («vull que la pantalla de carga la treguis i sigui la pantalla final del viatge i hagis de clicar per entrar a la web final, en canvi el viatge vull que comenic amb aquesta composició»; «en esta pantalla pon el boton en el medio debajo del titulo, i quita el texto ese de la izquierda eliminalo»).
- 15/12 · La pantalla del viaje, más limpia: sin el título grande al empezar (queda para los lectores de pantalla), sin el reloj de arena pequeño de arriba a la izquierda y sin «Salta el viatge»: el viaje se hace entero. Motivo: lo pidió Joan («treu el titol de la portada inicial», «quita el reloj de arena de arriba izquierda», «el boton de salta el viatge no lo quiero tmp»).
- 15/12 · El viaje calca The state of the gallery de Mesh 3D: el valle de humo con polvo, ondas y huella del ratón, las letras que entran girando, las cifras de partículas, un panel de cuadraditos por programa, el túnel en espiral, el aviso de arriba y la regla de abajo. Sigue en blanco y negro y de caracteres; el principio (el título partido en dos) y el final (el reloj de arena) no cambian. Motivo: lo pidió Joan («me gustaría que el mapa que hemos creado como de viaje fuese mucho más táctil y básicamente tuviese esa estructura que usan ellos, que también tiene como humo y tal, y ya por encima podemos meter pues nuestro estilo de codificación, pero me gustaría que calcases el viaje que ellos hacen y las animaciones»).
- 15/12 · El viaje lleva naranja, combinado con el blanco y el negro, donde Mesh 3D usa el verde (terreno, humo, partículas, polvo, paneles y túnel). Los textos son blancos y sin sombra. Motivo: lo pidió Joan («Me gustaria usar un color para el viaje aparte para combinarlo con el negro i blanco asi puedo hacer que los textos no tengan el efecto de sombra, mira el referente i usa el color naranja como ellos usan el verde»).
- 15/12 · Los paneles de cuadraditos forman el logo de cada programa y el humo del viaje es azul eléctrico (el resto sigue en naranja). Motivo: lo pidió Joan («haz que las pantallas que se forman con cuadrados i signos formen el logo de de cada programa del que pones las horas, i usa el azul electrico para el humo»).
- 15/12 · El naranja del viaje pasa a azul eléctrico: todo el mundo del viaje es azul, como el de Mesh 3D es verde. Motivo: lo pidió Joan («pero quiero que el naranja sea azul»).
- 15/12 · Los bordes del panel de cada programa se difuminan con el camino. Motivo: lo pidió Joan («quiero que los bordes del cuadrado de los programas se difuminen con el camino para que quede mejor integrado»).
- 15/12 · La pantalla del reloj de arena tiene la estética del viaje: el valle y el humo azul detrás, y el reloj blanco con las sombras azuladas. Motivo: lo pidió Joan («quiero que la pantalla final del viaje donde aparece el reloj tenga la misma estetica que el viaje es decir intenta integrarlo i que no sea como si fuese otra web, usa el humo azul i el paisaje»; «quiero que las sombras que tiene el reloj sean con toques azulado, no completamente azul»).
- 15/12 · El reloj del final está dentro del propio viaje, al fondo del túnel, y se ve venir de lejos después de «270 dies»: ya no hay otra pantalla, solo los textos encima. Es un reloj de pared en 3D y animado, como la imagen que pasó Joan, hecho de cifras, con muy poco azul. Desde el principio, encima del valle está el mismo valle girado, como un túnel con la forma del valle. Motivo: lo pidió Joan («quiero que sea todo junto que no cambies de pamntalla que este integrado en el camino, i se vea a la lejania despues de pasar por la pantalla de 270 dies sense parar dia i nit. suaviza mucho más el azul en el reloj de arena, que no tenga tanto protagonismo»; «cambia el reloj de arena por uno asi i le aplicas nuestro estilo»; «que sea 3d i con animaciones»; «sería como poner el valle arriba y girarlo, para que quede como un túnel, pero con la forma del valle»).
- 15/12 · Vuelve el reloj de arena al fondo del túnel, más realista: base, tapa, tres columnas, el cristal con las dos ampollas y el cuello, y la arena que cae y se amontona; cuando se acaba, el reloj da la vuelta. Sigue hecho de cifras, en 3D y con muy poco azul. Motivo: lo pidió Joan («vuelve al reloj de arena de antes pero hazlo más realista a un reloj de arena porque ahora mismo no se entiende del todo»).
- 15/12 · Al fondo del túnel, el reloj de arena de siempre (el de caracteres, acanalado y retorcido, de la pantalla del final hasta el 15/12), adaptado al viaje: dentro del camino, en la misma rejilla que el valle, se ve venir de lejos y, delante, tiene el tamaño de antes. Se olvidan los relojes probados el 15/12. Motivo: lo pidió Joan («pon el reloj que ya teniamos en versiones anteriores hasta ahora, olvidate de los de hoy, unicamente pon ese pero adaptado al nuevo formato de web»).
- 15/12 · El interior de la web deja las fases (Investigació, Contextualització y Conceptualització), que van solo en la memoria, y pasa a ser una narrativa en seis capítulos (Un segon, 270 dies, On van les hores, Com passen, No s'acaba mai y La pregunta) con las horas, una reflexión en cada uno y animaciones de caracteres en blanco y negro. Motivo: lo pidió Joan («al final no tengo que hacer como esto de la conceptualización y todo eso, porque eso solo irá en la memoria. No tiene que salir ni referentes ni nada de eso. Es más que nada intentar hacer una narrativa para que la web sí que tenga un sentido lógico y tenga una finalidad»; «como alguna reflexión con los datos, algo así, o una animación con una reflexión, pero básicamente porque si no se queda como muy vacía»).
- 15/12 · La web ya no enseña los datos: se forma con el tiempo de quien la mira (`#el-temps`), un torbellino de caracteres que forma, una a una, reflexiones sobre la prisa y lo poco valorado que está el diseño; la prisa lo deshace y, si te vas, se para. Fondo blanco y letras negras. Motivo: lo pidió Joan («no me gustaría enseñar como los datos como ya tan fáciles… hacer como reflexiones»; «La web se va formando con el tiempo que pasas en ella. Si te vas pronto, no ves casi nada… hacer una crítica a la velocidad de que lleva la vida ahora y juntarlo también con las horas en el diseño… un torbellino… una reflexión sobre lo poco valorado que está el mundo del diseño y estudiar diseño… Sobre todo para la gente a pie»; «pon la version con el fondo blanco i las letras en negro»). El viaje no cambia («el viaje yo creo que quede como está ahora»).
- 15/12 · En el pie, la pregunta «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat?» en lugar del nombre gigante. Motivo: lo pidió Joan («quita el titulo de les hores en el disseny i pon una pregunta ne plan, com podem mostrar la nostra dedicació i contancia en un món tant poc valorat»). El título del principio del viaje se queda.
- 15/12 · Los textos pequeños de la web (las esquinas de «El temps de qui mira», «Gràcies per quedar-te.», la pista de la portada y las filas pequeñas del pie) van en Helvetica regular con −5 % de espaciado (`--fuente-petita`). Motivo: lo pidió Joan («canvia la tipo que fas servir pels textos petits i utilitza la helvetica regular amb letterspacing -5%»).
- 15/12 · El viaje empieza solo con la pregunta, centrada: «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat?»; fuera el título partido en dos y el texto pequeño. Motivo: lo pidió Joan («esto va al principo del viaje centrado i quita todo el textos que tenga la pantalla inicial del viaje»).
- 15/12 · Fuera del viaje (y de la portada) el marcador DIA/HORA con su barra y el aviso de arriba a la izquierda («DESPLAÇA'T PER ENDINSAR-T'HI», «CONTINUA», «GAIREBÉ HI ETS»); queda la regla de abajo. Motivo: lo pidió Joan («quita esto del viaje», con capturas del marcador y de «CONTINUA»).
- 15/12 · Antes de las horas y los programas, el viaje tiene tres paradas con comentarios que menosprecian el trabajo y los estudios de diseño y una cuarta: «Això és el que la gent no veu: tot el que ens esforcem per allò que acaba sent un resultat momentani.» El viaje pasa de 15 a 18,5 pantallas de alto (16 en el móvil) para que quepan. Motivo: lo pidió Joan («quiero que antes de que salgan las horas en los programas vayan saliendo comentarios que suelen hacer a los estudiantes de diseño, como la de i tu de que treballaras... puedes poner más? son preguntas que menosprecian el trabajo i los estudios. i luego despues de 3 paradas con comentarios negativos quiero que muestres de una parad que diga, Aixo es el que la gent no veu del que nosaltres ens esforcem per allo que acaba sent un resultat momentani»; «i despues ya sigue el viaje con las paradas de los programas»).
- 15/12 · En la pantalla del reloj, solo «CLICA PER ENTRAR A LA WEB»: fuera la barra «=», «LES HORES EN EL DISSENY» y la hora. Motivo: lo pidió Joan («quita esto», con una captura de esa franja).
- 15/12 · Imán en el viaje: al bajar, el scroll se para en el centro de cada parada (con la rueda, hasta que se suelta un momento; con el dedo, 0,65 s); al subir, libre. Motivo: lo pidió Joan («cada cop que faci scroll amb l'efecte de iman es pari en cada estacio del viatge aixi no em salto cap, de tornada no cal el iman»).
- 15/12 · La web es solo una pantalla (la home): fuera la portada (el cartel «La Importància Del Temps») y el pie. En ella, los mensajes que hacen valorar el trabajo de quien diseña se van formando, cada uno de una manera distinta. Para entrar, en lugar de la cascada, el reloj se vacía y la arena blanca llena la pantalla. Motivo: lo pidió Joan («m'agradaria que la animacio per entrar a la web ja no sigui aquesta cortina o cascada si no que sigui com algo mes orginal i m'agradaria fer una web que sigui nomes una home i que quan et quedes un rato a la web es vagin formant missatges fent valorar el labor del dissenyador i es vagi formant de diferents formes»).
- 15/12 · Sin imán; en su lugar, las paradas del principio (los tres comentarios, «El que no es veu» y las horas) tienen más espacio: cada una se ve algo más de una pantalla de scroll y entre una y otra hay casi media. El camino de las horas empieza al 42 % del scroll y el viaje es más alto (2.200vh; 1.900vh en el móvil), así que los programas tienen el mismo scroll que antes. Motivo: lo pidió Joan («vale treu lo del iman pero que hi hagi mes distancia entre estacions del principi perque tenen poc espai i es facil de saltartels»).
- 15/12 · La web muestra la mitad de las horas: 3.243,24 h en total (135 días) y cada programa a la mitad (Figma 893,30 h, Photoshop 707,63 h, Illustrator 619,40 h, Premiere Pro 433,98 h, After Effects 301,40 h, InDesign 215,15 h y Bridge 72,39 h). Como el camino tiene un carácter por hora, también es la mitad de largo. Los porcentajes y las sesiones medias no cambian. Los datos originales de la telemetría (6.486,48 h) siguen en «Los datos». Motivo: lo pidió Joan («reduce a la mitad las horas totales i las de cada programa»).
- 16/12 · «Torna a fer el viatge» deja la cabecera y pasa a ser un botón negro con los cantos redondeados, abajo en el centro de la web, alineado con la barra y con «Portes … aquí» (en el móvil no cabe entre los dos y va encima). Motivo: lo pidió Joan («El botó de tornar a fer el viatge hauria de ser... hauria d'estar, jo crec, al centre. O sigui, a baix, al centre, i entre... que estigui alineat amb els altres dos elements que hi ha a baix. I si pots, el que faria jo és que tingui, jo què sé, una caixa negra amb el border radius perquè sigui com un botó que crida més l'atenció.»).
- 16/12 · Todos los textos pequeños, también los del viaje (el de encima de cada parada, como «El que ens diuen» o «Tram 1 de 7», y la frase de abajo), van en Helvetica regular, en minúscula y con −5 %; los de la web dejan las mayúsculas. Quedan igual «Dia / Nit» (con la letra del Figma), las cifras de los programas y «CLICA PER ENTRAR A LA WEB», que está hecho de caracteres. Motivo: lo pidió Joan («Vale, ¿estás usando la tipografía? O sea, ¿estás usando la helvética para los textos pequeños en minúscula y con el letter spacing a -5%?»).
- 15/12 · El torbellino de la web es mucho más espectacular: gira unas cinco veces más deprisa, cada carácter deja una estela, los brazos están más marcados, el centro es más oscuro, cada 2,5 s sale del centro una onda, el disco respira y se inclina, y el ratón (o el dedo) lo remueve y lo atrae. Solo se apaga junto a las letras de la frase, no en toda la franja. Motivo: lo pidió Joan («haz el espiral del tiempo de la pagina interior mucho más espectacular que genere mucho más movimiento»).
- 15/12 · El viaje puede ser de noche (fondo negro, como hasta ahora) o de día (fondo claro, el valle de tinta azul y los textos y el reloj en negro). Al llegar lo decide la hora de quien mira (de 8 a 20 h, de día) y el botón «Dia / Nit» de la cabecera lo cambia. La web no cambia. Motivo: lo pidió Joan («el viatge molaria que pogues ser de nit o de dia»).
- 24/11 · Los documentos del proyecto siguen las plantillas de clase (CONTEXT, SOUL, INSTRUCTIONS y LOG), con lo que había en CONTEXTO, PERSONALIDAD y MEMORIA fusionado dentro. Cada cambio de la web se apunta en LOG.md. Motivo: lo pidió Joan.

## Hipótesis (sin comprobar)
- Las horas de uso sirven para medir lo que cuesta aprender un programa: se aprende usándolo.
- Si la gente ve las horas que hay detrás, deja de pensar que diseñar son «cuatro clics».
- Figma ha sustituido a Illustrator y a InDesign en la maquetación (sus horas bajan mientras las de Figma suben).

## Descartado
- 19/11 · Animación de máscara y párrafo que se iluminaba con el scroll: se sustituyó por el texto decodificado de aino.agency.
- 20/11 · Logo en la cabecera: en su lugar van los tres botones del Figma.
- 20/11 · Scroll imantado que paraba en cada pantalla: el scroll libre se queda.
- 20/11 · Cabecera que se escondía al bajar: siempre fija.
- 20–21/11 · Corredor de caracteres (plano y en 3D) y fondo de huracán en la entrada: se volvió al reloj de arena.
- 21/11 · Reloj de arena pequeño abajo a la derecha: tapaba los textos de los referentes en el móvil.
- 21/11 · Guardar los sketches de p5 en GitHub: Joan no lo quiere.
- 21/11 · Plantillas de p5 con `try/catch`, teclas para ajustar y fórmula de proyección: no se había enseñado en clase.
- 21–23/11 · Las secciones de la memoria como láminas sueltas en una página aparte: tienen que ir dentro de WEB 1.
- 21–23/11 · «Villà» en Les 4Q: se cambió por «Antiheroi» («Contra què lluito?»).
- 21–23/11 · El fondo de manchas desenfocadas del Figma: la web no lo usa.
- 09/12 · En la web: el torbellino y las cinco pantallas de referentes. Los referentes pasan a la memoria. (La pregunta, el total y las fichas de los programas siguen en la web, después del viaje.)
- 09/12 · La historia «Cada caràcter, una hora» (los mismos caracteres formando «fàcil», barras, días y el cartel): se cambió por el viaje antes de fusionarse.
- 09/12 · En la portada, el título grande en blanco y el reloj de arena grande: la portada pasa a ser la pantalla del final del viaje.
- 09/12 · El túnel de anillos que giraba en espiral: el viaje pasa a ser un valle con relieve, como el del referente.
- 14/12 · El valle con montañas de puntos y curvas de nivel: el viaje pasa a ser un pasillo de nube de puntos, como los escaneos que pasó Joan.
- 15/12 · El naranja del viaje (terreno, partículas, polvo, paneles y túnel): Joan lo quiere azul.
- 15/12 · El pasillo escaneado como una nube de puntos y el techo de cada tramo según las horas de su programa: el viaje pasa a ser el valle de humo de Mesh 3D.
- 15/12 · Al final del viaje, la foto de Joan hecha de caracteres y, después, una cabeza calva de maniquí robot sin ojos ni cara en lugar del reloj de arena: se probaron y Joan prefirió el reloj de arena («deja el reloj de arena como antes»).
- 15/12 · El título grande «Un viatge per les hores que no es veuen», el reloj de arena pequeño de arriba a la izquierda y el botón «Salta el viatge»: los quitó Joan.
- 15/12 · El reloj de arena del final y su pantalla aparte (con el valle detrás bajo un velo negro): Joan lo quiere dentro del camino y cambiado por un reloj de pared como el de su imagen.
- 15/12 · El reloj de pared en 3D, como la imagen de Joan (números romanos, una persona que cae y anillos de humo): no se entendía del todo y Joan volvió al reloj de arena, más realista.
- 15/12 · El reloj de arena más realista (base, tapa, tres columnas, cristal y la arena cayendo y dando la vuelta): Joan prefirió el de siempre («olvidate de los de hoy»).
- 15/12 · En la web, las secciones Investigació, Contextualització (los programas con su ficha desplegable) y Conceptualització (la explicación del viaje con una imagen fija del valle): van solo en la memoria; la web cuenta las horas como una narrativa.
- 15/12 · La narrativa en seis capítulos (Un segon, el mur de les hores, Com passen, No s'acaba mai y La pregunta): Joan dijo «no mg»; no quiere enseñar los datos «tan fáciles», sino reflexiones.
- 15/12 · La cascada de caracteres al entrar en la web y la portada con el cartel «La Importància Del Temps» y el pie: Joan quiere una entrada más original y una web de una sola pantalla.
- 15/12 · El imán que paraba el scroll en cada parada: Joan prefiere más espacio entre las paradas del principio.

## Estado
| Clase | Entrega | Estado |
|---|---|---|
| Daniel | Web publicada | ✅ Publicada y al día (PR #1 a #18). Desde el 09/12, con el viaje y la web nueva; el espiral gira más y va más fluido (PR #10). La portada es la pantalla del final del viaje (PR #11). El viaje es un valle con relieve, como el del referente (PR #12). Desde el 14/12, el viaje es un pasillo escaneado como una nube de puntos (PR #13). Desde el 15/12, sin reloj pequeño y sin «Salta el viatge» (PR #14). Desde el 15/12, el viaje empieza con el título partido en dos y acaba en la pantalla del reloj de arena (PR #15). El título del principio, en bold (PR #16). Desde el 16/12 (PR #17, fusionado con el sí de Joan): el viaje calcado de Mesh 3D, en azul eléctrico, con los logos de los programas, el valle duplicado arriba y el reloj de arena de siempre al fondo del túnel, y el interior de la web como «El temps de qui mira» (un torbellino que forma reflexiones con el tiempo de quien mira, en blanco y negro); desde el 15/12, la web es una sola pantalla y muestra la mitad de las horas (3.243,24 h, 135 días), y el viaje puede ser de noche o de día, con un torbellino mucho más movido. Desde el 16/12 (PR #18), los textos pequeños en Helvetica en minúscula y «Torna a fer el viatge» como botón negro abajo en el centro. Faltan por revisar los textos de las paradas. |
| Tona | Prototipo en Figma (WEB 1) | ✅ Secciones integradas y animadas, en Bricolage Grotesque. Hay que revisar los textos. |
| Tona | Memoria | 🟡 Estructura propuesta. Falta el borrador y saber qué formato pide Tona. |
| Iván | 1 · Datos (Shrub situation) | ✅ Hecha. No se toca. |
| Iván | 2 · Recorrido sobre mapa (gps-data copy) | ✅ Mapa y ruta cuadrados. |
| Iván | 3 · Chat (text-chat copy) | ✅ Funciona con el 27/8/24. |

**Siguiente · Web (Daniel):**
- [ ] Revisar los textos de las paradas del viaje y de la sección Conceptualització (los escribió Claude) y decir si alguno no suena a Joan.
- [x] 15/12 · Joan pasó el enlace y un vídeo del viaje de Mesh 3D; desde el 15/12 Claude puede abrir esa web.
- [x] 09/12 · Los botones de la cabecera llevan a las secciones de la web. En el Figma apuntan a las secciones antiguas: falta decidir si el prototipo se actualiza.
- ~~Idea: referentes en una rejilla de fichas al estilo de aino~~: desde el 09/12 los referentes van a la memoria.
- [ ] Idea: contacto y redes en el pie. Faltan los enlaces de Joan.
- [ ] El README todavía dice «Projecte-Inicial». Faltan el favicon y la imagen para compartir el enlace (og:image).
- [ ] Ajustar la velocidad del scroll suave si a Joan no le convence (es un número).
- [ ] Decidir si el título se queda con la cursiva que genera el navegador o pasa a recto.

**Siguiente · Figma y memoria (Tona):**
- [ ] Revisar los textos borrador escritos por Claude: hipótesis, 4Q, keywords, valores, tono y conclusión.
- [ ] La captura del proceso con el texto «Genera mierdas con ia» en Prototipado: decidir si se cambia.
- [ ] El frame «GITHUB Y EDICIÓN WEB» enlaza a `joan-nolla.github.io` en lugar de la URL actual.
- [ ] Decidir qué se hace con la página «Entrega 2 · Memòria web»: se mantiene, o se vacía y se dejan solo los componentes.
- [ ] Memoria: saber qué formato y extensión pide Tona (hay un A4 empezado en el Figma) y escribir el borrador con esta estructura:
  1. Portada y resumen
  2. Introducción y pregunta de investigación
  3. Investigación y datos (telemetría, metodología y resultados)
  4. Referentes (desde el 09/12 ya no están en la web: solo van aquí)
  5. Concepto e identidad (nolla., blanco y negro, tipografía y guía HOME)
  6. Arquitectura y wireframes
  7. Prototipo en Figma
  8. Del prototipo al código (cambios e ideas descartadas)
  9. Relación con las clases de Daniel e Iván
  10. Conclusiones, bibliografía y anexos

**Siguiente · p5 (Iván):**
- [ ] Citar OpenStreetMap en el mapa si se publica.
- [ ] Rellenar los enunciados de Iván en las fichas de cada ejercicio, si Joan los pasa.
- [ ] Limpiar duplicados: `IVAN_02_Mapa-recorrido` e `IVAN_03_Chat` eran las primeras plantillas; las entregas son «gps-data copy» y «text-chat copy». Se pueden renombrar `IVAN_0X_…` y meter en una colección «Web – Iván».
- [ ] «Same slug» sigue con `lenght` en el editor, salvo que Joan lo haya corregido.

## Herramientas y accesos
| Herramienta | Uso | Cómo accede Claude |
|---|---|---|
| GitHub (`elisavajoan/Projecte-Personal`) | Código de la web y estos documentos | Rama y pull request. Joan fusiona y se publica en GitHub Pages en unos minutos. |
| Figma | Prototipo y memoria | Lectura y escritura con el conector de Figma. Helvetica no se puede editar desde ahí. |
| editor.p5js.org | Sketches de Iván | Solo con Claude in Chrome en el Chrome de Joan (macOS), con su sesión abierta. Nunca con contraseña. |
| Carpeta del proyecto | Capturas, plantillas y estos documentos | Directo. |

**Carpeta del proyecto:**
- `daniel-web/`: capturas de la portada, el reloj de arena con el scroll, el título en cursiva y las secciones con Bricolage.
- `ivan-p5/`: las plantillas `chat/` y `mapa-recorrido/`, `INSTRUCCIONES.md`, `mapa-gracia-cuadrado.jpg` y `sketches-funcionando.png`.
- `CONTEXT.md`, `SOUL.md`, `INSTRUCTIONS.md` y `LOG.md`: los documentos del proyecto.
- `FICHAS-LOOP.md`: una ficha por cada scroll de la web trabajado con la IA, con dónde decide Joan y quién verifica.
- `archivo/`: los documentos antiguos (CONTEXTO, PERSONALIDAD y MEMORIA), ya fusionados en estos.
