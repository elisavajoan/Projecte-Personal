# FICHAS DEL LOOP · Les Hores En El Disseny
Última actualización: 09/12/2026

> Una ficha por cada scroll (pantalla) de la web que se ha trabajado con la IA.
> El loop es **pedir → la IA lo hace → se verifica → se decide → se ajusta**, hasta que cumple el criterio.
> En cada ficha se dice **dónde decides tú** (Joan) y **quién verifica el resultado**.
> Los datos salen de [LOG.md](LOG.md) (vueltas y commits) y de [INSTRUCTIONS.md](INSTRUCTIONS.md) (criterios).
> Lo que pasó entre el 18 y el 20/11 se reconstruyó a partir de los commits. Lo que no consta se marca *(por confirmar con Joan)*.

**Quién hace qué en todas las fichas**
- **Joan decide:** qué se pide, el criterio, qué se queda y qué se descarta entre vueltas, y el **Merge** de la PR, que es el sí final.
- **Claude verifica la parte técnica:** mide los fps antes y después, prueba en el ordenador, en el móvil, al cambiar el tamaño de la ventana y con «reducir movimiento», y adjunta capturas.
- **Joan verifica el resultado:** mira la web publicada (Cmd+Shift+R) y comprueba el «LO SABRÉ PORQUE» de INSTRUCTIONS.md.

## Mapa de scrolls
| # | Scroll | Ficha | Vueltas | Estado |
|---|---|---|---|---|
| 0 | Entrada (`#entrada`) | 1 | 7 | ✅ Publicado (PR #15): desde el 15/12 es la pantalla del final del viaje |
| 1 | Portada (`#portada`) | 2 | 8 | ✅ Publicado (PR #11): la misma pantalla del final del viaje |
| 2 | Manifiesto (`#proceso`) | — | — | Desde el 09/12 es `#investigacio`, en la web después del viaje |
| 3 | Torbellino (`#torbellino`) | 3 | 2 | Sustituido el 09/12 por el viaje |
| 4 | Datos (`#datos`) | 4 | 2 | Desde el 09/12 es `#contextualitzacio`, en la web después del viaje |
| 5 | Referentes (`#ref-*`) | 5 | 2 | Sustituido el 09/12: pasan a la memoria |
| ↓ | El viaje (`#viatge`), desde el 09/12 | 8 | 17 | ✅ Publicado (PR #15): empieza con el título partido en dos, como el referente, y acaba en la pantalla del reloj |
| 6 | Pie (`#pie`) | 6 | 1 | ✅ |
| ↕ | El recorrido del scroll (toda la página) | 7 | 5 | ✅ Publicado (PR #14): sin el reloj de arena pequeño |

---

## Ficha 1 · Scroll 0 · Entrada

**Qué es:** la pantalla de carga negra con el reloj de arena de caracteres que gira, la barra «=», «CARREGANT n %», «CLICA PER ENTRAR» y la cascada de caracteres que descubre la portada.

**Pedido:** una entrada al estilo de aino.agency, hecha con caracteres de código.
**Criterio:** el reloj gira con el ratón, la cascada descubre la portada y va fluida (INSTRUCTIONS · 21/11 «Animaciones más fluidas»).

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 20/11 | Entrada con reloj de arena y cascada ([8a14b38](https://github.com/elisavajoan/Projecte-Personal/commit/8a14b38)) | Funciona | Se queda |
| 2–5 · 20–21/11 | Corredor de caracteres: plano, con volumen, en 3D y plano con fondo de huracán ([aecca1d](https://github.com/elisavajoan/Projecte-Personal/commit/aecca1d), [e1b2353](https://github.com/elisavajoan/Projecte-Personal/commit/e1b2353), [07d41a6](https://github.com/elisavajoan/Projecte-Personal/commit/07d41a6), [d9e3f8b](https://github.com/elisavajoan/Projecte-Personal/commit/d9e3f8b)) | No cuenta el tiempo como el reloj | ❌ Se descarta |
| 6 · 21/11 | Vuelta al reloj de arena sin corredor ([8850187](https://github.com/elisavajoan/Projecte-Personal/commit/8850187)) y menos trabajo por fotograma ([6215ae2](https://github.com/elisavajoan/Projecte-Personal/commit/6215ae2)) | De 43 a 55 fps en el peor caso | ✅ Se queda |
| 7 · 15/12 | Joan pide quitarla del principio y que sea la pantalla final del viaje, donde se clica para entrar en la web ([1c18845](https://github.com/elisavajoan/Projecte-Personal/commit/1c18845)) | Sale al llegar al final, con «CLICA PER ENTRAR A LA WEB»; al clicar, la cascada descubre la portada | ✅ [PR #15](https://github.com/elisavajoan/Projecte-Personal/pull/15) |

**Dónde decides tú**
- Pedir la entrada al estilo de aino.agency.
- Descartar el corredor y volver al reloj de arena, después de 4 vueltas.
- Dar el Merge a la PR #1.

**Quién verifica**
- Claude: los fps antes y después (43 → 55) y la prueba con «reducir movimiento».
- Joan: que el reloj se vea, gire y descubra la portada en la web publicada. Que hiciera esta comprobación con el corredor está *(por confirmar con Joan)*.

**Aprendido:** antes de modelar una figura nueva, hay que comprobar que cuente el concepto del tiempo, como ya hacía el reloj de arena.

---

## Ficha 2 · Scroll 1 · Portada

**Qué es:** desde el 09/12, la misma pantalla del final del viaje: el cartel «La Importància Del Temps» hecho de caracteres al fondo del túnel, la frase del final, el marcador completo y la pista de las tres secciones. Antes (vueltas 1 a 6): el título grande, el reloj de arena grande a la derecha y los enlaces a los 5 referentes.

**Pedido (en tus palabras):** «En el títol m'agradaria posar l'importància del Temps en gran», «el titulo en cursiva bold i que ocupe de lado a lado», «fer més petit el títol» y «el rellotge de sorra a la dreta de la home».
**Criterio:** INSTRUCTIONS · 21/11 «Título en Bold Oblique, de lado a lado» y 24/11 «Título más pequeño y reloj de arena a la derecha». Desde el 09/12, «quiero que la pantalla del inicio sea la pantalla del final del viaje» (INSTRUCTIONS · 09/12 «La portada, igual que el final del viaje»).

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1–2 · 20/11 | Portada igual que WEB 1 del Figma ([39a7071](https://github.com/elisavajoan/Projecte-Personal/commit/39a7071), [6a5a786](https://github.com/elisavajoan/Projecte-Personal/commit/6a5a786)) | Igual que el Figma | ✅ |
| 3 · 21/11 | Título «La Importància / Del Temps» ([916fcb4](https://github.com/elisavajoan/Projecte-Personal/commit/916fcb4), PR #3) | En dos líneas, grande | ✅ Merge |
| 4 · 21/11 | Bold Oblique de lado a lado, medido según la tinta real de las letras ([785bc6c](https://github.com/elisavajoan/Projecte-Personal/commit/785bc6c), PR #4) | En 1440 px, de 190 a 248 px de alto | ✅ Merge |
| 5–6 · 24/11 | Título al 56 % del ancho y reloj grande a la derecha. En la tableta el dibujo tenía huecos y se corrigió ([a6c8fb0](https://github.com/elisavajoan/Projecte-Personal/commit/a6c8fb0), PR #7) | 58 fps (antes 60). No hay dos relojes a la vez | ✅ |
| 7 · 09/12 | La portada es la pantalla del final del viaje; al pulsar «Entra a la web» desde el final, la pantalla se queda igual y solo cambia el botón por la pista ([dbe7355](https://github.com/elisavajoan/Projecte-Personal/commit/dbe7355)) | Con «reducir movimiento», el cartel daba un salto al entrar | Se corrige: el final se queda en el cartel |
| 8 · 09/12 | Medida y capturas | 54 fps en el ordenador y en el móvil; sin errores; igual en 1440 px, en el iPhone 13 y con «reducir movimiento» | ✅ [PR #11](https://github.com/elisavajoan/Projecte-Personal/pull/11) |

**Dónde decides tú**
- El texto del título («La Importància Del Temps»).
- La cursiva bold y que ocupe de lado a lado.
- Hacerlo más pequeño y poner el reloj a la derecha.
- El Merge de las PR #3, #4 y #7, y de la PR #11.
- Que «la pantalla del inicio» sea la portada de la web (es como lo entendió Claude).

**Quién verifica**
- Claude: lo prueba en 1440 px, en 1920 px, en la tableta, en el móvil y al cambiar el tamaño de la ventana, y mide los fps de la portada. Adjunta capturas.
- Joan: que el título se lea como quiere y que el reloj no tape nada en la web publicada.

**Aprendido:** el tamaño se calcula midiendo la tinta real de las letras, y el de los caracteres del reloj según su caja, no según el ancho de la ventana. Para que dos pantallas parezcan la misma, el texto tiene que ocupar exactamente lo mismo.

---

## Ficha 3 · Scroll 3 · Torbellino

**Qué es:** un huracán de código en forma de embudo doble con «6.486,48 h» encima.

**Pedido:** un torbellino de horas que haga sentir el volumen de tiempo.
**Criterio:** las cifras se leen por encima del huracán y no va a tirones (INSTRUCTIONS · 21/11 «Animaciones más fluidas»).

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 20/11 | Huracán con forma de embudo doble y los datos por encima ([d2b1007](https://github.com/elisavajoan/Projecte-Personal/commit/d2b1007)) | Se ve bien, pero en un ordenador justo va a 21 fps | Se queda y se optimiza |
| 2 · 21/11 | Menos trabajo por fotograma ([6215ae2](https://github.com/elisavajoan/Projecte-Personal/commit/6215ae2), PR #1) | De 21 a 36 fps, con el mismo aspecto | ✅ Merge |

**Dónde decides tú**
- Pedir que las animaciones sean «mucho más fluidas y profesionales».
- Aceptar que se vea igual pero vaya más rápido (Merge de la PR #1).

**Quién verifica**
- Claude: mide los fps en el peor caso, un ordenador sin tarjeta gráfica (21 → 36).
- Joan: que se vea fluido en su ordenador.

**Aprendido:** sin cifras no se puede decir que va más fluido. Si el ordenador va justo, se reduce poco a poco el número de caracteres en lugar de ir a tirones.

---

## Ficha 4 · Scroll 4 · Datos

**Qué es:** los 7 programas, cada uno con su ficha desplegable (horas, sesión media, patrón y tendencia).

**Pedido:** las horas por programa del informe de telemetría, en catalán.
**Criterio:** INSTRUCTIONS · 21/11 «Toda la web en catalán»: no queda ninguna palabra en castellano, tampoco en las 7 fichas, y las cifras usan la coma decimal.

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 18/11 | Rediseño en blanco y negro con la pantalla de datos por programa ([bb9cc56](https://github.com/elisavajoan/Projecte-Personal/commit/bb9cc56)) | Datos en castellano | Se queda |
| 2 · 21/11 | Traducción al catalán de las 7 fichas y de la nota de horas ([c588523](https://github.com/elisavajoan/Projecte-Personal/commit/c588523), PR #1) | Ninguna palabra en castellano | ✅ Merge |

**Dónde decides tú**
- Las cifras: salen de tu informe de telemetría, la IA no las inventa ni las cambia.
- «Ponlo todo en catalán».
- El Merge de la PR #1.

**Quién verifica**
- Claude: busca palabras en castellano en `index.html` y abre las 7 fichas.
- Joan: que las cifras coinciden con su informe y que el catalán suena como él lo diría.

**Aprendido:** los textos de la web y del Figma van siempre en catalán.

---

## Ficha 5 · Scroll 5 · Referentes

**Qué es:** las 5 pantallas (Mesh 3D, State of AI Design, aino.agency, Pinnacl y Studio Mirage), cada una con su captura, su texto y el enlace.

**Pedido:** los referentes del Figma, en la web, con una entrada más profesional.
**Criterio:** cada referente con su captura, su texto y su enlace, como en el Figma, y la entrada fluida.

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 19/11 | Las cinco pantallas del Figma ([a919887](https://github.com/elisavajoan/Projecte-Personal/commit/a919887)) | En el móvil, la captura arriba y el texto debajo | ✅ |
| 2 · 21/11 | La captura entra como una cortina con zoom y el texto sube línea a línea ([6215ae2](https://github.com/elisavajoan/Projecte-Personal/commit/6215ae2), PR #1) | Más fluido, sin tirones | ✅ Merge |

**Dónde decides tú**
- Qué cinco referentes van y qué texto lleva cada uno.
- El Merge de la PR #1.
- Si pasan a una rejilla de fichas al estilo de aino (idea pendiente).

**Quién verifica**
- Claude: la prueba en el ordenador y en el móvil y con «reducir movimiento».
- Joan: que el texto de cada referente dice lo que él quiere.

**Aprendido:** un elemento fijo (el reloj pequeño) se prueba en el móvil antes de decidir dónde va, porque aquí tapaba los textos de los referentes.

---

## Ficha 6 · Scroll 6 · Pie

**Qué es:** el pie con la estructura de aino: «Les Hores En El Disseny · BCN · Elisava · Investigació, contextualització i conceptualització · 2026».

**Pedido:** un pie al estilo de aino.agency.
**Criterio:** la misma estructura que el pie de aino, con los datos del proyecto.

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 20/11 | Pie con la estructura de aino, junto con la entrada ([8a14b38](https://github.com/elisavajoan/Projecte-Personal/commit/8a14b38)) | Funciona | ✅ |

**Dónde decides tú**
- Tomar aino.agency como referente del pie.
- Qué contacto y qué redes se añaden (idea pendiente: faltan tus enlaces).

**Quién verifica**
- Claude: la prueba en el ordenador y en el móvil.
- Joan: que los datos del pie son correctos *(por confirmar con Joan)*.

**Aprendido:** con un enlace directo a una sección, la entrada se salta.

---

## Ficha 7 · ↕ El recorrido del scroll (toda la página)

**Qué es:** cómo se mueve la página al hacer scroll: scroll libre, cabecera fija y scroll suave con inercia. Hasta el 15/12, también el reloj de arena pequeño de arriba a la izquierda, que giraba y se vaciaba con el avance.

**Pedido (en tus palabras):** «la animació del rellotge de arena que vagi acompanyant amb l'scroll» y «llevar a un nivel superior la web y las animaciones».
**Criterio:** INSTRUCTIONS · 21/11 «“La Importància Del Temps” y reloj que acompaña el scroll»: el reloj gira con el scroll (al revés si se sube), la arena cae con el avance y no tapa ningún texto, tampoco en el móvil.

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · 20/11 | Se quita el scroll imantado y la cabecera deja de esconderse ([f99510a](https://github.com/elisavajoan/Projecte-Personal/commit/f99510a), [4b22430](https://github.com/elisavajoan/Projecte-Personal/commit/4b22430)) | Scroll libre y cabecera siempre a la vista | ✅ |
| 2 · 21/11 | Scroll con inercia (solo con ratón o trackpad) y enlaces con deslizamiento suave ([6215ae2](https://github.com/elisavajoan/Projecte-Personal/commit/6215ae2), PR #1) | En el móvil y con «reducir movimiento», scroll normal | ✅ Merge |
| 3 · 21/11 | Reloj de arena pequeño abajo a la derecha | Tapaba los textos de los referentes en el móvil | ❌ Se descarta |
| 4 · 21/11 | El reloj pasa arriba a la izquierda, como un logo ([916fcb4](https://github.com/elisavajoan/Projecte-Personal/commit/916fcb4), PR #3) | Capturas al 0 %, 33 %, 66 % y 100 % del scroll | ✅ Merge |
| 5 · 15/12 | Joan pide quitar el reloj de arena de arriba a la izquierda ([2179118](https://github.com/elisavajoan/Projecte-Personal/commit/2179118)) | Capturas del viaje y de la web sin el reloj | ✅ [PR #14](https://github.com/elisavajoan/Projecte-Personal/pull/14) |

**Dónde decides tú**
- Scroll libre en lugar de imantado, y cabecera siempre fija.
- Que el reloj acompañe el scroll (el 15/12 decidiste quitarlo).
- La velocidad del scroll suave (se ajusta con un número si no te convence).
- El Merge de las PR #1, #3 y #14.

**Quién verifica**
- Claude: baja la página entera en el ordenador y en el móvil, mira el reloj al principio, a la mitad y al final, y comprueba que no tape ningún texto.
- Joan: que el movimiento le parezca natural con su ratón o su trackpad.

**Aprendido:** un elemento fijo se prueba en el móvil antes de decidir dónde va.

---

## Ficha 8 · El viaje (y antes, la historia «Cada caràcter, una hora»)

**Qué es:** el viaje con el que empieza la web. Desde la vuelta 20, calcado del viaje de The state of the gallery (Mesh 3D): un valle de humo hecho de caracteres, con polvo que sube, ondas de luz, huella del ratón, cifras de partículas, un panel de cuadraditos por programa y un túnel en espiral al final; por el fondo, el camino de las 6.486 horas. De la vuelta 11 a la 19, un pasillo que parece escaneado, como las dos imágenes de nube de puntos que pasó Joan: paredes y techo de caracteres, con curvas, agujeros y bordes rotos. Por el suelo, con baches, pasa el camino de las 6.486 horas de la telemetría (cada fila, un día de 24 horas), y el techo de cada tramo es tan alto como las horas de su programa. De la vuelta 8 a la 10, un valle de caracteres con relieve y montañas de puntos con curvas de nivel. Hasta la vuelta 7, un túnel de 6.486 caracteres en el que cada anillo era un día. Por el camino aparecen la pregunta, el total y cada programa, y al final, el cartel y «Entra a la web». Antes (vueltas 0 a 3) era una escena fija con los mismos caracteres formando «fàcil», barras, días y el cartel.

**Pedido (en tus palabras):** «la web de codigo debe ser una experiencia visual fluida i que tenga un concepto que sea interessante para hacer una narrativa», «seguir usando el estilo del codigo i cifrado pero que no sea una web tan estatic sino una web muy visual». Y después: «quiero que la web sea un viaje como este referente i el viaje sea en un mundo codificado», «al pulsar entres en la web donde sale la información completa como una landing page». Y el 14/12: «busques más una estetica como este referente el cual crea un camino más tangible y organico con curvas i imperfecciones en el terreno pero codificado en blanco i negro». Y el 15/12: «me gustaría que el mapa que hemos creado como de viaje fuese mucho más táctil y básicamente tuviese esa estructura que usan ellos, que también tiene como humo y tal, y ya por encima podemos meter pues nuestro estilo de codificación, pero me gustaría que calcases el viaje que ellos hacen y las animaciones».
**Criterio:** INSTRUCTIONS · 09/12 «Rediseño: “Cada caràcter, una hora”», 09/12 «El viaje» 14/12 «El camino como un escaneo de nube de puntos» y 15/12 «El viaje calcado de Mesh 3D».

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 0 · 09/12 | Propuso tres conceptos: «Cada caràcter, una hora», «Rebobinar el resultat» y «Missatge xifrat» | — | Joan elige (Claude empieza por el recomendado) |
| 1 · 09/12 | La escena con las siete formas y los seis capítulos | En el móvil, los textos quedaban debajo de la escena y la leyenda pisaba las barras | Se corrige |
| 2 · 09/12 | Lo quieto se dibuja una sola vez y se copia | Peor tramo del scroll: de 27 a 41 fps en el ordenador (la web anterior, 20–26) y 41 en el móvil (la anterior, 41–42). Al leer, 59–60 | ✅ |
| 3 · 09/12 | Rejilla de píxeles enteros en «fàcil» y «6.486 h» ([496d6c7](https://github.com/elisavajoan/Projecte-Personal/commit/496d6c7)) | El texto de caracteres tenía rayas; ya no | ✅ |
| 4 · 09/12 | Joan pide un viaje como el de Mesh 3D. El túnel de horas, las paradas, el marcador y la web al final ([93378ec](https://github.com/elisavajoan/Projecte-Personal/commit/93378ec)) | Las palabras del camino se cruzaban con el título del principio | Se corrige: aparecen al acercarse |
| 5 · 09/12 | Cada programa se presenta cuando su tramo empieza a verse delante | Antes salía cuando ya estabas dentro del tramo y no se veía | ✅ |
| 6 · 09/12 | Medida de fps | Viaje: peor tramo 45 en el ordenador y 50 en el móvil (la web actual, 23 y 39). Web nueva: 41 y 55 | ✅ [PR #9](https://github.com/elisavajoan/Projecte-Personal/pull/9) |
| 7 · 09/12 | Joan pide que el espiral gire mucho más y sea más fluido. Giro continuo que acelera con el scroll y se invierte al volver, y cámara con una curva suave ([3e45612](https://github.com/elisavajoan/Projecte-Personal/commit/3e45612)) | Con más torsión, el espiral se volvía una red sin brazos; con torsión baja y giro alto, se ven los brazos girando. Fps: 42–43 en el ordenador y 49 en el móvil (antes, 38–43 y 49) | ✅ [PR #10](https://github.com/elisavajoan/Projecte-Personal/pull/10) |
| 8 · 09/12 | Joan pide calcar el viaje del referente, con el relieve. El túnel pasa a ser un valle: el camino de horas y montañas de puntos a los lados ([d1b7e67](https://github.com/elisavajoan/Projecte-Personal/commit/d1b7e67)) | Las montañas, hechas con una rejilla de puntos, casi no se veían | Se dibujan con sus curvas de nivel |
| 9 · 09/12 | Medida de fps | Con las curvas de nivel iba a 20 fps en el peor tramo (antes, 37) | Los puntos se pintan como cuadraditos y, a lo lejos, la mitad: 44 en el ordenador y 47 en el móvil |
| 10 · 09/12 | Capturas en el móvil y con «reducir movimiento» | En el móvil las montañas quedaban fuera de la pantalla | Se acercan al camino en pantallas estrechas. ✅ [PR #12](https://github.com/elisavajoan/Projecte-Personal/pull/12) |
| 11 · 14/12 | Joan pide una estética como sus dos imágenes de nube de puntos: un camino más tangible y orgánico, con curvas e imperfecciones, en blanco y negro. El valle pasa a ser un pasillo escaneado ([00f678a](https://github.com/elisavajoan/Projecte-Personal/commit/00f678a)) | Los puntos, dibujados uno a uno como caracteres, quedaban sueltos y no hacían paredes | Se dibujan en una rejilla de caracteres: en cada casilla, el punto más cercano |
| 12 · 14/12 | Medida de fps | Con una imagen por casilla, 27–34 fps en el ordenador | Una línea de texto por fila y tono de gris: peor tramo 37 en el ordenador (el valle, 46) y 54 en el móvil (el valle, 56) |
| 13 · 14/12 | Capturas | Hileras de caracteres iguales («33333»); la nube, demasiado uniforme y clara, tapaba el marcador y la cabecera | Mejor azar por casilla, más contraste y más agujeros, y sombra detrás del marcador y la cabecera |
| 14 · 14/12 | Capturas en el móvil, con «reducir movimiento» y del paso a la portada | Se lee el pasillo; la portada sigue siendo la pantalla del final | ✅ [PR #13](https://github.com/elisavajoan/Projecte-Personal/pull/13) |
| 15 · 15/12 | Joan pide quitar el título del principio y «Salta el viatge». El título solo queda para los lectores de pantalla y la cabecera del viaje queda vacía ([2179118](https://github.com/elisavajoan/Projecte-Personal/commit/2179118)) | Capturas del principio y del final del viaje y de la portada, en el ordenador, en el móvil y con «reducir movimiento» | ✅ [PR #14](https://github.com/elisavajoan/Projecte-Personal/pull/14) |
| 16 · 15/12 | Joan aclara que quería quitar el título por completo: fuera también «Les Hores En El Disseny» ([448c860](https://github.com/elisavajoan/Projecte-Personal/commit/448c860)) | Al principio solo queda «Desplaça't per endinsar-t'hi ↓» | ✅ [PR #15](https://github.com/elisavajoan/Projecte-Personal/pull/15) |
| 17 · 15/12 | Joan pide quitar la frase del final y centrar el botón y, después, empezar con la composición de Mesh 3D y acabar en la pantalla del reloj de arena ([1c18845](https://github.com/elisavajoan/Projecte-Personal/commit/1c18845)) | El título partido en dos y el texto del centro se leen en el ordenador y en el móvil; al final sale el reloj y al clicar se entra en la web | ✅ [PR #15](https://github.com/elisavajoan/Projecte-Personal/pull/15) |
| 18 · 15/12 | Joan pide cambiar el reloj del final por su foto hecha de caracteres. Tres pruebas | Con caracteres pequeños y la cara más nítida se leía | ❌ «na da igual olvida mi foot»: vuelve el reloj |
| 19 · 15/12 | Joan pide una cabeza calva de robot sin ojos ni expresión en lugar del reloj. Busto 3D de caracteres pequeños | Con caracteres grandes parecía un peón; a 8 fps, y una raya en la cara parecía unos ojos | Un rayo cada dos columnas y media pantalla por cuadro (15 fps; el reloj, 23) y sin raya | ❌ «deja el reloj de arena como antes»: vuelve el reloj y se publica solo el título en bold ([PR #16](https://github.com/elisavajoan/Projecte-Personal/pull/16)) |
| 20 · 15/12 | Joan pide calcar el viaje y las animaciones de Mesh 3D, con su humo, y pasa un vídeo. Claude ya puede abrir esa web y lee los ajustes de su viaje. El pasillo pasa a ser un valle de humo con polvo, ondas, cifras de partículas, paneles de cuadraditos y un túnel en espiral; las letras entran girando | Las letras de las paradas salían descolocadas (se medían giradas); el aviso de arriba pisaba «Les Hores»; cerca de la cámara el terreno era denso y con poco humo; el polvo y las horas, demasiado grandes; las siglas de los paneles no se leían; en el móvil, el humo era demasiado claro | Se corrige cada cosa |
| 21 · 15/12 | Medida de fps, también en pantalla retina | Viaje: 34–58 en el ordenador y 56–60 en el móvil, pero 24 en retina (el pasillo, 40–61) por el humo. En el final, el reloj iba a 18 porque el túnel se seguía pintando detrás | El humo va en su propio lienzo y lo estira el navegador: 37–48 en retina. Con el reloj encima, el viaje de detrás no se pinta: 46–53 |
| 22 · 15/12 | Capturas en el móvil, con «reducir movimiento» y del paso a la portada | Sin errores ni scroll horizontal; al clicar en el reloj se entra en la web | Joan pide cambios |
| 23 · 15/12 | Joan pide naranja en el viaje, como el verde del referente, y textos sin sombra. Cuatro naranjas en el terreno y el naranja claro en el humo, las partículas, el polvo, los paneles y el túnel | Los textos blancos se leen sin sombra; «Tram N de 7», en gris, no se leía encima del naranja | «Tram N de 7» pasa a blanco. Joan pide cambios |
| 24 · 15/12 | Joan pide que los paneles formen el logo de cada programa y el humo azul eléctrico. Figma con sus cinco piezas y los de Adobe con el cuadrado redondeado y sus dos letras | Con 18 × 16 cuadraditos las letras no se leían y el nombre tapaba la mitad del logo; en el móvil, el panel tapaba el marcador | 22 × 20 cuadraditos, el panel arriba y el nombre debajo; en el móvil, entre el marcador y el nombre. Joan pide cambios |
| 25 · 15/12 | Joan pide que el naranja sea azul. Cuatro azules en el terreno y azul claro en las horas, las partículas, el polvo, los paneles y el túnel; el humo sigue azul eléctrico | Todo el viaje se lee azul, como el verde del referente. Con 440 cuadraditos, en retina, el panel iba a 29 fps | Los cristales se dibujan por grupos de opacidad y los signos, un poco más pequeños: 39 fps. Joan pide cambios |
| 26 · 15/12 | Joan pide difuminar los bordes del panel con el camino. Los cuadraditos se apagan hacia fuera, abajo más | Con el cristal difuminado, el cuadrado del logo seguía con el borde duro | El logo también se apaga hacia sus bordes; las letras del centro se quedan |
| 27 · 15/12 | Joan pide que la pantalla del reloj tenga la estética del viaje y, después, el reloj blanco con las sombras azuladas. Detrás, el valle con el humo azul bajo un velo negro | El marcador y la regla del viaje se veían a través; todo el reloj azul no era lo que quería; con el valle detrás, 26 fps | Se esconden el marcador, el aviso y la regla; sombras azules y luces blancas; el valle se pinta un cuadro de cada dos: 33 fps. ✅ PR #17 |
| 28 · 15/12 | Joan pide el reloj dentro del camino, visible de lejos después de «270 dies», con mucho menos azul; el valle duplicado arriba y girado; y, con una imagen, cambiar el reloj de arena por un reloj de pared en 3D y animado | En la rejilla, los números romanos eran manchas; con 7.000 cifras por cuadro, 22 fps; el túnel de detrás no dejaba leer la esfera | Números y persona hechos de cifras sueltas; la esfera se dibuja una vez y se coloca en 3D: 32 fps; la esfera tapa lo de detrás |
| 29 · 15/12 | Joan pide volver al reloj de arena, más realista, porque el de pared no se entendía. Reloj de arena de caracteres con base, tapa, tres columnas, cristal, arena que cae y vuelta al acabar | Demasiado grande (cortaba la tapa); rayas «9999» en la madera; 21 fps; en el móvil, el cristal lleno de azul | Más pequeño; una cifra por punto; menos puntos y ordenados por casillas: 30 fps; el humo también se apaga detrás del reloj |
| 30 · 15/12 | Joan pide el reloj de arena de siempre, el de la web publicada, adaptado al viaje, y olvidar los de hoy. El mismo código, dibujado en la rejilla del valle, al fondo del túnel | Quedaba más arriba que en la pantalla de antes y la tapa se cortaba | En medio de la pantalla al pararse delante, un 10 % más pequeño: 40 fps |
| 31 · 15/12 | Joan pide una narrativa dentro de la web, con las horas y una reflexión, sin las fases ni referentes. Seis capítulos: Un segon, el mur de les hores (270 dies y on van), Com passen, No s'acaba mai y La pregunta (con su tiempo en directo) | La barra de las sesiones daba error si el primer cuadro llegaba antes; «DIA 271/270» | El tiempo nunca negativo; el contador acaba en 270. ✅ PR #17 |
| 32 · 15/12 | Joan no quiere datos sino reflexiones: la web se forma con el tiempo de quien mira. Un torbellino de caracteres que, mientras se mira, forma ocho reflexiones sobre la prisa y el diseño poco valorado; la prisa lo deshace. Fondo blanco, letras negras, y la pregunta en el pie | Las frases no se leían en la rejilla; el torbellino parecía un cielo de estrellas; 15 fps | Letras tan grandes como caben y estiradas; brazos en espiral; solo se dibuja lo que tiene algo. ✅ PR #17 |
| 33 · 15/12 | Joan pide Helvetica regular con −5 % para los textos pequeños | Los del pie tenían su propia regla, que ganaba | La regla nueva va al final de la hoja. ✅ PR #17 |
| 34 · 15/12 | Joan pide empezar el viaje solo con la pregunta, centrada, sin el título ni el texto pequeño | — | ✅ PR #17 |
| 35 · 15/12 | Joan pide quitar del viaje el marcador DIA/HORA y el aviso «CONTINUA» | — | También fuera de la portada. ✅ PR #17 |
| 36 · 15/12 | Joan pide tres paradas con comentarios que menosprecian el diseño y una cuarta con «el que la gent no veu» antes de las horas; y quitar la barra, el título y la hora de la pantalla del reloj | Faltaba scroll antes de los programas | El camino empieza al 34 % y el viaje es más alto. ✅ PR #17 |
| 37 · 15/12 | Joan pide un imán que pare el scroll en cada parada al bajar | La inercia del trackpad se saltaba la parada | La parada aguanta hasta que la rueda se suelta un momento. ✅ PR #17 |
| 38 · 15/12 | Joan pide una entrada más original y una web de una sola pantalla donde se formen mensajes de formas distintas | La superficie de la arena hacía escalones | Ondas más suaves. ✅ PR #17 |
| 39 · 15/12 | Joan pide quitar el imán y dar más espacio a las paradas del principio | — | Paradas más largas y separadas; viaje más alto. ✅ PR #17 |
| 40 · 15/12 | Joan pide la mitad de las horas, en total y en cada programa | — | `data-horas` a la mitad; las cifras escritas a mano también (3.243,24 h, 135 dies). ✅ PR #17 |
| 41 · 15/12 | Joan pide que el viaje pueda ser de noche o de día | Una variable de la paleta (`P`) chocaba con la del polvo | Paleta de noche y de día; botón «Dia / Nit»; por defecto, la hora de quien mira. ✅ PR #17 |
| 42 · 15/12 | Joan pide un torbellino mucho más espectacular y con más movimiento | Los brazos no se veían: demasiados sueltos y brazos anchos | Más giro, estelas que siguen los brazos, ondas, ratón que remueve; se apaga solo junto a las letras. ✅ PR #17 |
| 43 · 16/12 | Joan pregunta si los textos pequeños van en Helvetica, en minúscula y con −5 % | Solo los de la web, y en mayúsculas | Todos los textos pequeños (viaje y web) en Helvetica regular, minúscula y −5 %. 🟡 PR #18 |
| 44 · 16/12 | Joan pide el botón para volver al viaje abajo en el centro, negro y redondeado | En el móvil no cabe entre los dos textos | Un solo botón negro, abajo en el centro y alineado; en el móvil, encima. 🟡 PR #18 |

**Dónde decides tú**
- Cambiar la historia por un viaje como el de Mesh 3D, y que al final se entre en la web.
- Los textos de las paradas y de Conceptualització (los escribió Claude).
- Quitar de la web los referentes y el torbellino.
- El Merge de la PR #9, de la PR #10, de la PR #12, de la PR #13, de la PR #14 y de la PR #17.
- Si el valle se parece al de Mesh 3D: cuánto humo, cuánto polvo y a qué velocidad entran las letras (cada cosa es un número).

**Quién verifica**
- Claude: los fps de la web anterior y la nueva con el mismo script, por tramos de la página; capturas de cada parada del viaje y de cada sección de la web en 1440 px, en el iPhone 13 y con «reducir movimiento»; que clicar en la pantalla del reloj y los enlaces directos funcionen; que no haya errores en la consola ni scroll horizontal.
- Joan: que el viaje se parezca a lo que quería de los referentes (las imágenes de nube de puntos y Mesh 3D; desde el 15/12 Claude puede abrir Mesh 3D), que se entienda de principio a fin y que vaya fluido en su ordenador y en su móvil.

**Aprendido:** lo que está quieto se dibuja una vez y se copia; encima solo se redibuja lo que cambia. Con miles de caracteres pequeños, una línea de texto por fila va mucho más rápido que pintarlos uno a uno. Lo que queda tapado del todo no se pinta.

---

## Plantilla para la próxima ficha

```
## Ficha N · Scroll X · [Nombre]

**Qué es:** [qué se ve en ese scroll].
**Pedido (en tus palabras):** «…»
**Criterio:** [bloque de INSTRUCTIONS.md].

**El loop**
| Vuelta | Qué hizo la IA | Qué se vio | Decisión |
|---|---|---|---|
| 1 · dd/mm | … ([commit]) | … | ✅ / ❌ |

**Dónde decides tú**
- [qué pides, qué se queda, qué se descarta, el Merge]

**Quién verifica**
- Claude: [la prueba técnica: fps, móvil, «reducir movimiento», capturas].
- Joan: [la comprobación final en la web publicada].

**Aprendido:** [lo que va a SOUL.md o a INSTRUCTIONS.md].
```
