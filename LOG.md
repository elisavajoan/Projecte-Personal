# LOG · Les Hores En El Disseny

> Lo que se ha probado con la IA en la web y qué ha pasado: una entrada por petición, con su fecha.
> Lo importante es «Aprendido»: la próxima vez va al criterio ([INSTRUCTIONS.md](INSTRUCTIONS.md)) o a [SOUL.md](SOUL.md).
> Web: https://elisavajoan.github.io/Projecte-Personal/ · Hay que añadir una entrada cada vez que cambie la web.
> Las entradas del 18 al 20/11 se reconstruyeron a partir de los commits, porque las peticiones no se apuntaron.
> Las fichas del loop de cada scroll (dónde decide Joan y quién verifica) están en [FICHAS-LOOP.md](FICHAS-LOOP.md).

## 18/11 · Primera versión de la web
Joan crea el repositorio y sube `index.html`, `style.css` y `script.js`. Es el punto de partida.
Cambios: [92bb286](https://github.com/elisavajoan/Projecte-Personal/commit/92bb286), [91db0e3](https://github.com/elisavajoan/Projecte-Personal/commit/91db0e3)

## 18/11 · Rediseño en blanco y negro
Criterio: blanco y negro puro, con cuatro pantallas (portada, manifiesto con el total de horas, torbellino y datos por programa). 1 vuelta. ✅
Aprendido: el contraste viene de la escala y del ritmo, no del color.
Cambios: [bb9cc56](https://github.com/elisavajoan/Projecte-Personal/commit/bb9cc56)

## 19/11 · Texto decodificado como en aino.agency
Criterio: cada letra pasa por una escala de símbolos hasta la letra real, sin que el texto se mueva. 1 vuelta. ✅
Aprendido: con un ancho fijo para cada letra, la maquetación no salta mientras cambian los símbolos.
Cambios: [b563315](https://github.com/elisavajoan/Projecte-Personal/commit/b563315)

## 19/11 · Helvetica Bold, cabecera con logo y título «Les Hores En El Disseny»
Criterio: una sola tipografía, sin Google Fonts, y el efecto del ratón en todos los textos. 2 vueltas (el texto del botón se partía en dos líneas). ✅
Aprendido: después se cambiaron la tipografía (21/11) y la cabecera (20/11), así que estas decisiones se apuntan en CONTEXT.md para no volver atrás.
Cambios: [fd11a11](https://github.com/elisavajoan/Projecte-Personal/commit/fd11a11), [d6319a7](https://github.com/elisavajoan/Projecte-Personal/commit/d6319a7)

## 19/11 · Las cinco pantallas de referentes
Criterio: cada referente con su captura, su texto y el enlace a la web real, como en el Figma. 1 vuelta. ✅
Aprendido: en el móvil, la captura arriba y el texto debajo.
Cambios: [a919887](https://github.com/elisavajoan/Projecte-Personal/commit/a919887)

## 19/11 · Logo en la cabecera
Criterio: el logo original, sin tocar. 2 vueltas (primero con letras blancas y contorno negro). ❌ Se quitó el 20/11.
Aprendido: el logo original no se retoca.
Cambios: [0032c1d](https://github.com/elisavajoan/Projecte-Personal/commit/0032c1d), [5a4808a](https://github.com/elisavajoan/Projecte-Personal/commit/5a4808a)

## 20/11 · Cabecera y portada iguales que el Figma
Criterio: el título, el menú y los referentes en la misma posición y tamaño que WEB 1. 2 vueltas. ✅
Aprendido: las medidas salen del marco de 1710 px del Figma y se pasan a vw para que escalen con la pantalla.
Cambios: [39a7071](https://github.com/elisavajoan/Projecte-Personal/commit/39a7071), [6a5a786](https://github.com/elisavajoan/Projecte-Personal/commit/6a5a786)

## 20/11 · Mosaico de caracteres y efecto al pasar el ratón
Criterio: el mosaico se recorta con la forma exacta de cada letra y el efecto se mantiene mientras el ratón está encima. 6 vueltas. ✅
Aprendido: el efecto se entiende mejor si afecta a la palabra entera y no a una sola letra.
Cambios: [2294134](https://github.com/elisavajoan/Projecte-Personal/commit/2294134), [6a751a7](https://github.com/elisavajoan/Projecte-Personal/commit/6a751a7), [3b3a43e](https://github.com/elisavajoan/Projecte-Personal/commit/3b3a43e), [aa8ee45](https://github.com/elisavajoan/Projecte-Personal/commit/aa8ee45), [557bbbe](https://github.com/elisavajoan/Projecte-Personal/commit/557bbbe), [7594b2e](https://github.com/elisavajoan/Projecte-Personal/commit/7594b2e)

## 20/11 · Pantalla de entrada y pie al estilo de aino.agency
Criterio: un reloj de arena de caracteres que gira con el ratón, «CLICA PER ENTRAR» y una cascada que descubre la portada. 1 vuelta. ✅
Aprendido: con un enlace directo a una sección, la entrada se salta.
Cambios: [8a14b38](https://github.com/elisavajoan/Projecte-Personal/commit/8a14b38)

## 20/11 · Scroll libre y cabecera siempre fija
Criterio: el scroll no se para en cada pantalla y la cabecera no se esconde. 1 vuelta. ✅
Aprendido: Joan prefiere el scroll libre y la cabecera siempre a la vista.
Cambios: [f99510a](https://github.com/elisavajoan/Projecte-Personal/commit/f99510a), [4b22430](https://github.com/elisavajoan/Projecte-Personal/commit/4b22430)

## 20/11 · Torbellino de horas
Criterio: un huracán de código con forma de embudo doble y las cifras legibles por encima. 1 vuelta. ✅
Aprendido: si el ordenador va justo, se reduce poco a poco el número de caracteres en lugar de ir a tirones.
Cambios: [d2b1007](https://github.com/elisavajoan/Projecte-Personal/commit/d2b1007)

## 20–21/11 · Corredor de caracteres en la entrada
Criterio: una persona corriendo hecha de caracteres dentro del código. 5 vueltas (plano, con volumen, en 3D, plano con fondo de huracán). ❌ Se volvió al reloj de arena.
Aprendido: antes de modelar una figura nueva, hay que comprobar que cuente el concepto del tiempo, como ya hacía el reloj de arena (suposición).
Cambios: [aecca1d](https://github.com/elisavajoan/Projecte-Personal/commit/aecca1d), [e1b2353](https://github.com/elisavajoan/Projecte-Personal/commit/e1b2353), [07d41a6](https://github.com/elisavajoan/Projecte-Personal/commit/07d41a6), [d9e3f8b](https://github.com/elisavajoan/Projecte-Personal/commit/d9e3f8b), [8850187](https://github.com/elisavajoan/Projecte-Personal/commit/8850187)

## 21/11 · Que el navegador no enseñe copias antiguas
Criterio: después de publicar, se ve la versión nueva sin borrar la caché. 1 vuelta. ✅
Aprendido: cada cambio en `script.js` o `style.css` sube el número de versión (`?v=`).
Cambios: [536c68e](https://github.com/elisavajoan/Projecte-Personal/commit/536c68e)

## 21/11 · Toda la web en catalán
Criterio: ningún texto en castellano, tampoco en las descripciones de las imágenes. 1 vuelta. ✅
Aprendido: los textos de la web y del Figma van siempre en catalán.
Cambios: [c588523](https://github.com/elisavajoan/Projecte-Personal/commit/c588523) · [PR #1](https://github.com/elisavajoan/Projecte-Personal/pull/1)

## 21/11 · Animaciones más fluidas y profesionales
Criterio: más fps que antes, medidos. 1 vuelta. ✅ La entrada pasó de 43 a 55 fps y el torbellino de 21 a 36. Se añadieron el scroll suave y la cortina de los referentes.
Aprendido: se mide antes y después; sin cifras no se puede decir que va más fluido.
Cambios: [6215ae2](https://github.com/elisavajoan/Projecte-Personal/commit/6215ae2) · [PR #1](https://github.com/elisavajoan/Projecte-Personal/pull/1)

## 21/11 · «La Importància Del Temps» y reloj de arena que acompaña el scroll
Criterio: el reloj gira con el scroll, la arena cae con el avance y no tapa ningún texto. 2 vueltas (abajo a la derecha tapaba los referentes en el móvil, y pasó arriba a la izquierda). ✅
Aprendido: un elemento fijo se prueba en el móvil antes de decidir dónde va.
Cambios: [916fcb4](https://github.com/elisavajoan/Projecte-Personal/commit/916fcb4) · [PR #3](https://github.com/elisavajoan/Projecte-Personal/pull/3)

## 21/11 · Título en Bold Oblique, de lado a lado
Criterio: la línea más larga llena el ancho, con el mismo margen a cada lado, en cualquier pantalla. 1 vuelta. ✅ En 1440 px pasó de unos 190 a 248 px de alto.
Aprendido: el tamaño se calcula midiendo la tinta real de las letras, no con un número fijo.
Cambios: [785bc6c](https://github.com/elisavajoan/Projecte-Personal/commit/785bc6c) · [PR #4](https://github.com/elisavajoan/Projecte-Personal/pull/4)

## 21/11 · Bricolage Grotesque en toda la web
Criterio: ninguna letra se pisa y los botones de la cabecera no se solapan. 2 vueltas (con el tracking de Helvetica las letras se pisaban y los botones chocaban). ✅
Aprendido: al cambiar de tipografía hay que revisar el tracking y las posiciones fijas. Bricolage no tiene cursiva: la genera el navegador.
Cambios: [68e41bc](https://github.com/elisavajoan/Projecte-Personal/commit/68e41bc) · [PR #5](https://github.com/elisavajoan/Projecte-Personal/pull/5)

## 24/11 · Documentos del proyecto en GitHub
Criterio: los documentos en la raíz del repositorio, sin tocar la web. 1 vuelta. ✅
Cambios: [0d31d0d](https://github.com/elisavajoan/Projecte-Personal/commit/0d31d0d) · [PR #6](https://github.com/elisavajoan/Projecte-Personal/pull/6)

## 24/11 · Título más pequeño y reloj de arena grande a la derecha de la portada
Criterio: el título y el reloj no se tocan, no hay dos relojes a la vez y la portada no pierde fluidez. 2 vueltas (en la tableta el dibujo tenía huecos y los caracteres eran demasiado pequeños). ✅ 58 fps (antes 60).
Aprendido: el tamaño de los caracteres va según la caja del reloj, no según el ancho de la ventana.
Cambios: [a6c8fb0](https://github.com/elisavajoan/Projecte-Personal/commit/a6c8fb0) · [PR #7](https://github.com/elisavajoan/Projecte-Personal/pull/7)

## 24/11 · Log de las actualizaciones de la web
Criterio: todas las actualizaciones, con su fecha y su enlace. 2 vueltas (primero como `log.md`, una lista de cambios, y después con el formato de la plantilla de clase en este LOG.md). ✅
Aprendido: el log se escribe con el formato de clase desde el principio.
Cambios: [eeb98f3](https://github.com/elisavajoan/Projecte-Personal/commit/eeb98f3) · [PR #7](https://github.com/elisavajoan/Projecte-Personal/pull/7)

## 24/11 · Documentos con las plantillas de clase
Criterio: CONTEXT, SOUL, INSTRUCTIONS y LOG personalizados, sin huecos de la plantilla, sin datos inventados y sin perder nada de lo que había. 2 vueltas (primero los antiguos se sustituyeron y quedaron en `archivo/`; después Joan pidió fusionar su contenido dentro: CONTEXTO y MEMORIA en CONTEXT, PERSONALIDAD en SOUL, y la lista de antes de entregar y las peticiones de Figma y p5 en INSTRUCTIONS). Pendiente de que Joan lo revise.
Aprendido: cuando Joan pide cambiar unos documentos por otros, quiere conservar el contenido: se fusiona en el archivo que toca, no se archiva.
Cambios: [PR #8](https://github.com/elisavajoan/Projecte-Personal/pull/8)

## 09/12 · Rediseño: «Cada caràcter, una hora»
Petición: la web tiene que ser una experiencia visual fluida con una narrativa, con el estilo de código y cifrado, y los referentes y el proceso del concepto pasan a la memoria.
Criterio: INSTRUCTIONS · 09/12. La parte central es una sola escena con 6.486 caracteres, uno por hora, que cambian de forma en seis capítulos: «fàcil», «6.486 h», toda la pantalla, siete barras, 270 días y el cartel. Salen de la web el manifiesto, el torbellino, las fichas de datos y los referentes. Los botones de la cabecera llevan a los capítulos. 3 vueltas (en el móvil los textos quedaban debajo de la escena; al hacer scroll iba a 27 fps en el peor tramo; el texto de caracteres tenía rayas). ❌ Antes de publicarse, Joan pidió cambiarlo por un viaje (entrada siguiente).
Fps (mismo script, en tramos de la página): ordenador, peor tramo 41 (la web anterior, 20–26); móvil, 41 (la anterior, 41–42); al leer un capítulo, 59–60.
Aprendido: lo que está quieto se dibuja una sola vez y se copia entero en cada fotograma; encima solo se redibuja lo que cambia. Así, 6.486 caracteres van a 60 fps mientras se lee.
Cambios: [496d6c7](https://github.com/elisavajoan/Projecte-Personal/commit/496d6c7) · [PR #9](https://github.com/elisavajoan/Projecte-Personal/pull/9)

## 09/12 · El viaje por un túnel de horas y, al final, la web
Petición: «que la web sea un viaje como este referente» (Mesh 3D, The state of the gallery), por un mundo codificado donde vaya apareciendo la información con el mismo estilo, y que al final, al pulsar, se entre en la web con toda la información, como una landing page.
Criterio: INSTRUCTIONS · 09/12 «El viaje». El viaje es un túnel hecho con las 6.486 horas: cada carácter es una hora y cada anillo, un día de 24 horas (las de la noche, más oscuras). Cada programa es un tramo, hecho con las letras de su nombre. Por el camino flotan «fàcil», «6.486 h» y el nombre de cada programa, aparecen las paradas de texto y un marcador dice el día y la hora. Al final, el cartel y «Entra a la web». La web tiene la portada, Investigació (la pregunta y el total), Contextualització (los siete programas con su ficha desplegable), Conceptualització (la idea del túnel) y el pie. Sustituye la escena «Cada caràcter, una hora» del rediseño anterior, que no llegó a fusionarse. 2 vueltas (las palabras del camino se cruzaban con el título del principio; cada programa se presentaba cuando ya estabas dentro de su tramo y no se veía). ✅ Publicado el 09/12: Joan pidió subirlo y eligió que lo fusionara Claude. Falta que Joan revise los textos de las paradas.
Fps (mismo script, en tramos de la página): el viaje, peor tramo 45 en el ordenador y 50 en el móvil (la web actual, 23 y 39); la web nueva, 41 y 55.
Aprendido: el referente (mesh3d.gallery) no se puede abrir desde el entorno de Claude; hay que pasar capturas o un vídeo si importa un detalle concreto.
Cambios: [93378ec](https://github.com/elisavajoan/Projecte-Personal/commit/93378ec) · [PR #9](https://github.com/elisavajoan/Projecte-Personal/pull/9)

## 09/12 · El espiral gira mucho más y va más fluido
Petición: «quiero que gire mucho más i sea mucho más fluido el espiral».
Criterio: INSTRUCTIONS · 09/12 «El viaje». El túnel gira siempre solo (casi una vuelta cada 7 segundos) y, al hacer scroll, gira más deprisa en la dirección en la que vas: hacia delante acelera y hacia atrás gira al revés. La cámara ya no cambia de velocidad de golpe al entrar en el túnel ni al pasar de un tramo a otro: la curva del recorrido es suave de principio a fin. Los caracteres parpadean menos al moverse. Con «reducir movimiento», el túnel sigue quieto. 2 vueltas (con más torsión en los anillos, el espiral se convertía en una red y se perdían los brazos; se dejó la torsión baja y el giro, alto). ✅ Publicado el 09/12: Joan eligió que lo fusionara Claude.
Fps (mismo script, en tramos del viaje): ordenador, peor tramo 42–43 (antes, 38–43); móvil, 49 (antes, 49).
Aprendido: la sensación de tirones venía de la cámara, que pasaba de golpe de 45 a 123 unidades por pantalla al entrar en el túnel; un giro más rápido solo se ve fluido si el avance también lo es.
Cambios: [3e45612](https://github.com/elisavajoan/Projecte-Personal/commit/3e45612) · [PR #10](https://github.com/elisavajoan/Projecte-Personal/pull/10)

## 09/12 · La portada es la pantalla del final del viaje
Petición: «quiero que la pantalla del inicio sea la pantalla del final del viaje». Se entendió como la portada de la web (lo que sale al pulsar «Entra a la web»).
Criterio: INSTRUCTIONS · 09/12 «La portada, igual que el final del viaje». La portada es ahora la misma pantalla en la que acaba el viaje: el cartel «La Importància Del Temps» hecho de caracteres al fondo del túnel, el polvo, la frase «El resultat es veu en un segon. Arribar-hi costa 6.486 hores.» y el marcador completo (DIA 270/270, HORA 6486/6486, FI). Donde estaba «Entra a la web» va la pista «Investigació · Contextualització · Conceptualització ↓». Al pulsar el botón desde el final, la cámara se asienta en el cartel y la pantalla se queda igual: solo se va el botón y aparece la pista. Al bajar hacia Investigació, la cámara atraviesa el cartel. Salen de la portada el título grande en blanco y el reloj de arena grande; el reloj pequeño de arriba a la izquierda se ve siempre. 2 vueltas (con «reducir movimiento», el final del viaje se quedaba un poco antes del cartel y al entrar el cartel daba un salto; ahora se queda en el cartel). ✅ Publicado el 09/12: Joan eligió que lo fusionara Claude.
Fps (mismo script): la portada, 54 en el ordenador y en el móvil.
Aprendido: para que dos pantallas parezcan la misma, el texto tiene que ocupar exactamente lo mismo: la pista tiene el mismo alto que el botón, así la frase no se mueve.
Cambios: [dbe7355](https://github.com/elisavajoan/Projecte-Personal/commit/dbe7355) · [PR #11](https://github.com/elisavajoan/Projecte-Personal/pull/11)

## 09/12 · El viaje es un valle con relieve, como el referente
Petición: «quiero que calques el diseño del viaje del referente con el relieve» (Mesh 3D, The state of the gallery).
Criterio: INSTRUCTIONS · 09/12 «El viaje por un valle con relieve». El referente sigue sin poder abrirse desde el entorno de Claude; su ficha en mesh3d.gallery lo describe como un viaje por un valle oscuro de partículas que brillan, con colinas con curvas de nivel y cifras grandes hechas de partículas detrás de cada texto. Con eso, el túnel pasa a ser un valle de caracteres: el camino son las 6.486 horas (cada fila, un día de 24 horas, con las de la noche más oscuras y las letras de cada programa) y a los dos lados hay montañas de puntos dibujadas con sus curvas de nivel. Las montañas de cada tramo son tan altas como las horas de su programa (las de Figma, las más altas). Las palabras («fàcil», «6.486 h», cada programa y el cartel) flotan sobre el valle. Se queda en blanco y negro, no en verde como el referente, porque la identidad es blanco y negro puro. El giro del espiral desaparece con el túnel. Los textos del viaje y de Conceptualització dicen «camí» y «fila» en lugar de «túnel» y «anella». 3 vueltas (primero las montañas eran una rejilla de puntos y casi no se veían; con las curvas de nivel se ven, pero iba a 20 fps en el peor tramo; con los puntos pintados como cuadraditos y la mitad de puntos a lo lejos, vuelve a ir como antes; en el móvil las montañas quedaban fuera de la pantalla y se acercan al camino). ✅ Publicado el 09/12: Joan eligió que lo fusionara Claude.
Fps (mismo script, en tramos del viaje): ordenador, peor tramo 44 (antes, 40); móvil, 47 (antes, 52). La portada, 43 en el ordenador y 46 en el móvil (antes, 54).
Aprendido: para ver un referente que no se puede abrir, sirve su ficha en la galería (mesh3d.gallery/website/…), que lo describe; pero para calcarlo de verdad hacen falta capturas o un vídeo.
Cambios: [d1b7e67](https://github.com/elisavajoan/Projecte-Personal/commit/d1b7e67) · [PR #12](https://github.com/elisavajoan/Projecte-Personal/pull/12)

## 14/12 · El viaje es un pasillo escaneado, como una nube de puntos
Petición: «quiero que busques más una estetica como este referente el cual crea un camino más tangible y organico con curvas i imperfecciones en el terreno pero codificado en blanco i negro», con dos imágenes: un pasillo y un vagón de metro escaneados como nubes de puntos, con los bordes rotos.
Criterio: INSTRUCTIONS · 14/12 «El camino como un escaneo de nube de puntos». El valle pasa a ser un pasillo que parece escaneado: las paredes y el techo son una nube de puntos dibujada con caracteres, con curvas a izquierda y derecha, subidas y bajadas, paredes irregulares con agujeros y bordes rotos, como en las imágenes de Joan. Por el suelo pasa el camino de las 6.486 horas (cada fila, un día de 24 horas), ahora con baches. El techo de cada tramo es tan alto como las horas de su programa. Lo que está cerca es más claro y lo que está lejos se pierde en negro; solo hay blanco, dos grises y negro. Las palabras, las paradas, el marcador y la portada (la pantalla del final) siguen igual. 4 vueltas (los puntos dibujados uno a uno se veían sueltos y no hacían paredes; se dibujan en una rejilla de caracteres, con el punto más cercano en cada casilla. Con una imagen por casilla iba a 27–34 fps en el ordenador; con una línea de texto por fila y tono de gris, mejora. Salían hileras de caracteres iguales («33333») y la nube era demasiado uniforme y clara y tapaba el marcador y la cabecera; ahora hay más contraste y más agujeros, y una sombra detrás del marcador y la cabecera). ✅ Publicado el 14/12: Joan eligió que lo fusionara Claude.
Fps (mismo script, en tramos del viaje, el valle y el pasillo uno detrás del otro): ordenador, peor tramo 37 y los demás 41–48 (el valle, 46); móvil, 54 (el valle, 56). La portada, 57 en el ordenador y 60 en el móvil.
Aprendido: con miles de caracteres pequeños en pantalla, es mucho más rápido escribir una línea de texto por fila que pintar los caracteres uno a uno. Y con imágenes del referente, Claude puede calcar la estética mucho mejor que con una descripción.
Cambios: [00f678a](https://github.com/elisavajoan/Projecte-Personal/commit/00f678a) · [PR #13](https://github.com/elisavajoan/Projecte-Personal/pull/13)

## 15/12 · Sin título al empezar, sin reloj pequeño y sin «Salta el viatge»
Petición: «treu el titol de la portada inicial», «quita el reloj de arena de arriba izquierda» y «el boton de salta el viatge no lo quiero tmp».
Criterio: INSTRUCTIONS · 15/12 «Una pantalla de viaje más limpia». La primera pantalla del viaje ya no tiene el título grande «Un viatge per les hores que no es veuen»: quedan «Les Hores En El Disseny» en pequeño y «Desplaça't per endinsar-t'hi ↓», con el pasillo detrás. El título sigue en el código solo para los lectores de pantalla. Se quita el reloj de arena pequeño de arriba a la izquierda (el de la entrada se queda). Se quita «Salta el viatge»: durante el viaje la cabecera está vacía y a la web se llega con «Entra a la web» al final del viaje o con un enlace a una sección. La sombra de arriba se queda para que el final del viaje y la portada sigan siendo la misma pantalla. 1 vuelta. ✅ Publicado el 15/12: Joan eligió que lo fusionara Claude.
Aprendido: cuando se quita un título visible, se deja para los lectores de pantalla, así la página sigue teniendo su título principal.
Cambios: [2179118](https://github.com/elisavajoan/Projecte-Personal/commit/2179118) · [PR #14](https://github.com/elisavajoan/Projecte-Personal/pull/14)

## 15/12 · Sin ningún título al empezar el viaje
Petición: «quiero que quites el titulo por completo no que lo hgs pequeño».
Criterio: INSTRUCTIONS · 15/12 «Una pantalla de viaje más limpia». En la entrada anterior Claude quitó solo el título grande y dejó «Les Hores En El Disseny» en pequeño; Joan lo quería sin ningún título. Ahora la primera pantalla del viaje solo tiene «Desplaça't per endinsar-t'hi ↓» con el pasillo detrás. 1 vuelta. ✅ Publicado el 15/12: Joan eligió que lo fusionara Claude.
Aprendido: cuando Joan pide quitar el título, es todo el texto del título, también el pequeño; si hay duda, mejor preguntar qué se queda.
Cambios: [448c860](https://github.com/elisavajoan/Projecte-Personal/commit/448c860) · [PR #15](https://github.com/elisavajoan/Projecte-Personal/pull/15)

## 15/12 · El viaje empieza con el título partido en dos y acaba en la pantalla del reloj de arena
Petición: «en esta pantalla pon el boton en el medio debajo del titulo, i quita el texto ese de la izquierda eliminalo» (con una captura del final del viaje) y, después, «vull que la pantalla de carga la treguis i sigui la pantalla final del viatge i hagis de clicar per entrar a la web final, en canvi el viatge vull que comenic amb aquesta composició» (con una captura del principio de The state of the gallery, de Mesh 3D: el título grande partido en dos, arriba a la izquierda y abajo a la derecha, y un texto pequeño en mayúsculas en el centro).
Criterio: INSTRUCTIONS · 15/12 «Principio y final del viaje». Ya no hay pantalla de carga al principio: el viaje empieza directamente con la composición del referente, «Les Hores» arriba a la izquierda y «En El Disseny» abajo a la derecha, en Bricolage grande y recta, y en el centro «Un viatge per les 6.486 hores que hi ha darrere del disseny: set programes, 270 dies sense parar. Desplaça't per endinsar-t'hi ↓» en mayúsculas pequeñas. Mientras se ve, el marcador se esconde. La antigua pantalla de carga (el reloj de arena que gira con el ratón, la barra «=», «LES HORES EN EL DISSENY» y la hora) pasa al final del viaje, con «CLICA PER ENTRAR A LA WEB»: al clicar, la cascada de caracteres descubre la web. Si se vuelve a subir, la pantalla se va. La frase «El resultat es veu en un segon…» y el botón «Entra a la web» desaparecen; en la portada, la pista de las secciones va en el centro, debajo del cartel. El título del principio vuelve a verse porque es parte de la composición que pidió Joan, aunque un rato antes había pedido quitarlo. 1 vuelta. ✅ Publicado el 15/12: Joan eligió que lo fusionara Claude.
Aprendido: Joan cambia el principio y el final del viaje en pocos minutos; conviene juntar sus peticiones en una sola PR y enseñar capturas antes de fusionar.
Cambios: [1c18845](https://github.com/elisavajoan/Projecte-Personal/commit/1c18845) · [PR #15](https://github.com/elisavajoan/Projecte-Personal/pull/15)

## 15/12 · El título del principio, en bold
Petición: «quiero las letras en BOLD».
Criterio: INSTRUCTIONS · 15/12 «Principio y final del viaje». «Les Hores / En El Disseny» pasa a Bricolage Grotesque en bold (800), un poco más pequeño para que quepa igual. 1 vuelta. ✅ Publicado el 15/12: Joan pidió fusionarlo solo con el título («no fusionala con el texto pero sin lop del robot i deja el reloj de arena como antes»).
Cambios: [74c3519](https://github.com/elisavajoan/Projecte-Personal/commit/74c3519) · [PR #16](https://github.com/elisavajoan/Projecte-Personal/pull/16)

## 15/12 · La foto de Joan al final: probada y descartada
Petición: «PODRIAMOS SUBSTIRUIR EL RELOJ DEL FINAL POR UNA FOTO MIA CON EL EFECTO ESTE DE CODIFIACION?».
Criterio: INSTRUCTIONS · 15/12 «Principio y final del viaje». En la pantalla del final se probó la foto de Joan hecha de caracteres en lugar del reloj de arena. 3 vueltas (con la foto tal cual, la cara oscura salía vacía; sin el fondo y con caracteres grandes, la cara no se leía: «NO MG»; con caracteres más pequeños y la cara más nítida, sí se leía). ❌ Descartado antes de fusionarse: «na da igual olvida mi foot». Al final se queda el reloj de arena y la foto no está en el repositorio.
Aprendido: una foto con el fondo claro y la persona oscura no se lee con caracteres blancos sobre negro; hay que quitar el fondo, subir el contraste de la cara y usar caracteres pequeños.
Cambios: ninguno publicado (se deshizo en la PR #16).

## 15/12 · Una cabeza calva de robot en lugar del reloj de arena: probada y descartada
Petición: «pon la silueta de una cabeza humana calva como si fuese un robot pero que no tenga expresiones ni ojo».
Criterio: INSTRUCTIONS · 15/12 «Principio y final del viaje». En la pantalla del final del viaje, el reloj de arena pasa a ser un busto de maniquí: cabeza calva, cuello y hombros, lisa, sin ojos, sin nariz y sin boca. Es 3D y está hecha de caracteres pequeños en seis grises; la luz viene de arriba a la izquierda. Lo único de robot son unas juntas: una que pasa por encima de la cabeza de oreja a oreja, dos anillos en el cuello y un disco en lugar de cada oreja. Mira despacio a un lado y al otro y gira la cabeza hacia el ratón (y arriba o abajo con él). Al salir la pantalla se descodifica de arriba abajo, entre ruido, y al clicar se deshace con la cascada. Con «reducir movimiento», queda quieta de tres cuartos. 3 vueltas (la primera, con caracteres grandes, parecía un peón; la segunda iba a 8 fps y tenía una raya en la cara que parecía unos ojos cerrados; en la tercera, un rayo cada dos columnas y la mitad de las filas por cuadro, y la raya quitada: 15 fps en el ordenador de pruebas, donde el reloj iba a 23, y 28–37 en el móvil). ❌ Descartado antes de fusionarse: «no fusionala con el texto pero sin lop del robot i deja el reloj de arena como antes». Se queda el reloj de arena y la PR #16 se fusiona solo con el título en bold.
Aprendido: una cabeza sin cara se confunde con la nuca si no tiene barbilla y mandíbula marcadas; de perfil y de tres cuartos se lee mucho mejor que de frente.
Cambios: ninguno publicado (se deshizo en la PR #16).

## 15/12 · El viaje calcado de Mesh 3D
Petición: «¿podrías entrar en la web de Mesh 3D…? me gustaría que el mapa que hemos creado como de viaje fuese mucho más táctil y básicamente tuviese esa estructura que usan ellos, que también tiene como humo y tal, y ya por encima podemos meter pues nuestro estilo de codificación, pero me gustaría que calcases el viaje que ellos hacen y las animaciones», con el enlace a [The state of the gallery](https://mesh3d.gallery/the-state-of-the-gallery) y un vídeo de 40 s del viaje.
Criterio: INSTRUCTIONS · 15/12 «El viaje calcado de Mesh 3D». Joan aprobó abrir mesh3d.gallery y cdn.mesh3d.gallery en el entorno de Claude, así que Claude leyó los ajustes de su viaje (el valle, la niebla, el humo, el polvo, las ondas, cómo se forman las cifras, los paneles y el túnel) y los comparó con los fotogramas del vídeo. El pasillo pasa a ser un valle como el suyo, en blanco y negro y de caracteres: la cámara vuela bajo entre dos laderas de caracteres en cuatro grises, con niebla y humo que se mueve a jirones, polvo que sube y ondas de luz. Es táctil: el ratón levanta el terreno y deja un rastro de luz, y al clicar sale una onda. Por el fondo del valle siguen las 6.486 horas, una fila por día. Las paradas tienen sus animaciones: las letras entran girando en 3D mientras se descifran y salen girando hacia el otro lado; el texto va centrado y la frase pequeña, en mayúsculas abajo. «fàcil?» y «6.486 h» se forman con partículas que salen del suelo. Cada programa tiene un panel de cristal de 12 × 10 cuadraditos con sus siglas (Fg, Ps, Ai, Pr, Ae, Id, Br) que entra girando y sale con los cuadraditos separándose, y su nombre grande en el centro. Al final, un túnel en espiral de puntos e hilos retorcidos lleva al reloj de arena, como antes. Arriba a la izquierda, un aviso que cambia («DESPLAÇA'T PER ENDINSAR-T'HI», «CONTINUA», «GAIREBÉ HI ETS»), y abajo en el centro, una regla de 31 rayas. El principio (el título partido en dos), el marcador y el final se quedan igual. En Conceptualització, el texto que explicaba el pasillo ahora explica el valle. 6 vueltas (las letras de las paradas salían descolocadas porque se medían giradas; el aviso pisaba «Les Hores» al principio; cerca de la cámara el terreno era denso y tenía poco humo; el polvo y las horas de cerca eran demasiado grandes; las siglas de los paneles no se leían y «Tram N de 7» quedaba encima del panel, así que pasa debajo de las cifras; en el móvil el humo era demasiado claro; en el final, el túnel se seguía pintando detrás del reloj; y en pantallas retina el humo, pintado a pantalla completa en cada cuadro, dejaba el viaje en 24 fps: ahora va en su propio lienzo, detrás de los caracteres, y lo estira el navegador). 🟡 Pendiente de que Joan lo vea.
Fps (mismo script que el pasillo): ordenador, 36–60 en el viaje (en retina, 37–48; el pasillo, 40–61) y 46–53 en el final con el reloj; móvil, 56–61.
Aprendido: con acceso a la web del referente, Claude puede leer sus números (velocidades, tiempos y tamaños) en lugar de adivinarlos con capturas. Lo que queda tapado del todo no hace falta pintarlo, y una imagen borrosa que se estira a toda la pantalla es mejor dejársela al navegador: hay que medir también con pantallas retina.
Cambios: PR #17

## 15/12 · Naranja en el viaje, como el verde de Mesh 3D
Petición: «Me gustaria usar un color para el viaje aparte para combinarlo con el negro i blanco asi puedo hacer que los textos no tengan el efecto de sombra, mira el referente i usa el color naranja como ellos usan el verde».
Criterio: INSTRUCTIONS · 15/12 «Naranja en el viaje». En el código de Mesh 3D, el verde está en el mundo: el terreno (de un verde oliva oscuro a un verde lima), la luz, las partículas, las ondas y el túnel; los textos son de un blanco grisáceo y no tienen sombra. Aquí, lo mismo en naranja: el terreno de caracteres pasa de cuatro grises a cuatro naranjas (`#5e2300`, `#a3420b`, `#f2691c` y `#ffb37a`), el humo es naranja (`rgb(255, 102, 18)`) y las horas, las partículas de las cifras, el polvo, los paneles y el túnel van en naranja claro. El fondo sigue negro y los textos, blancos: se quita la sombra de las paradas, del marcador y de la pista de la portada. «Tram N de 7» pasa de gris a blanco, porque en gris no se leía encima del naranja. La portada y la imagen fija de Conceptualització también son naranjas, porque son el mismo viaje; la pantalla del reloj de arena y la web siguen en blanco y negro. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): ordenador, 48–62 (antes, 36–60; sin la sombra de los textos va un poco más rápido) y, en retina, 40–46; móvil, 61.
Aprendido: un color de acento en el mundo y el texto en blanco puro se leen sin sombra; el gris de los textos secundarios no.
Cambios: PR #17

## 15/12 · Los logos de los programas en los paneles y el humo azul eléctrico
Petición: «haz que las pantallas que se forman con cuadrados i signos formen el logo de de cada programa del que pones las horas, i usa el azul electrico para el humo».
Criterio: INSTRUCTIONS · 15/12 «Logos en los paneles y humo azul». El panel de cada programa ya no tiene solo las dos letras: forma su logo con los cuadraditos y los signos. El de Figma son sus cinco piezas (las dos de arriba, la de en medio, el círculo y la gota de abajo), cada una con un gris distinto como sus cinco colores; los de Adobe son el cuadrado redondeado con sus dos letras (Ps, Ai, Pr, Ae, Id, Br). El panel pasa de 12 × 10 a 22 × 20 cuadraditos, cuadrados, y se queda arriba, delante de la cámara; el nombre, las cifras y «Tram N de 7» bajan para no taparlo. En el móvil, el panel va entre el marcador y el nombre. El humo pasa a azul eléctrico (`rgb(36, 92, 255)`), un poco más opaco porque el azul brilla menos; el resto sigue en naranja. En Conceptualització, «el programa apareix en un panell de quadradets» pasa a «el logo del programa apareix fet de quadradets». 3 vueltas (con 18 × 16 cuadraditos las letras no se leían y el nombre tapaba la mitad de abajo del logo; con 22 × 20 y el panel arriba, sí; en el móvil el panel tapaba el marcador y quedaba debajo del nombre, así que es más pequeño y va entre los dos). ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): ordenador, 43–60; móvil, 61.
Aprendido: para que un logo se reconozca con cuadraditos hacen falta unos 20 de lado y que nada lo tape; con menos, las letras se vuelven manchas.
Cambios: PR #17

## 15/12 · Todo el viaje en azul eléctrico
Petición: «pero quiero que el naranja sea azul».
Criterio: INSTRUCTIONS · 15/12 «Logos en los paneles y humo azul». Se lee como cambiar todo el naranja por azul (el humo ya lo era). El terreno de caracteres pasa a cuatro azules (`#0b2370`, `#1c45c9`, `#3a72ff` y `#a8c6ff`) y las horas, las partículas de las cifras, el polvo, los paneles y el túnel, a azul claro; el humo sigue en `rgb(36, 92, 255)`. Así el viaje es de un solo color, como el verde de Mesh 3D. Los textos siguen blancos y sin sombra. En el panel, los cristales se dibujan por grupos de opacidad (un trazado por grupo, no uno por cuadradito) y los signos son un poco más pequeños, porque con 440 cuadraditos iba a tirones en pantallas retina. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): ordenador, 41–62 (en retina, con el panel, 39; antes del cambio, 29); móvil, 60.
Aprendido: muchos trazados pequeños con opacidades distintas cuestan mucho más que unos pocos trazados agrupados.
Cambios: PR #17

## 15/12 · Panel difuminado con el camino y pantalla del reloj con la estética del viaje
Petición: «quiero que los bordes del cuadrado de los programas se difuminen con el camino para que quede mejor integrado»; «quiero que la pantalla final del viaje donde aparece el reloj tenga la misma estetica que el viaje es decir intenta integrarlo i que no sea como si fuese otra web, usa el humo azul i el paisaje»; y «quiero que las sombras que tiene el reloj sean con toques azulado, no completamente azul».
Criterio: INSTRUCTIONS · 15/12 «Panel difuminado y pantalla del reloj integrada». En el panel de cada programa, los cuadraditos se apagan hacia los bordes, abajo más, para que se funda con el camino: el cristal que rodea el logo se apaga antes y el logo solo hacia sus bordes, así las letras del centro se siguen leyendo (el logo es un poco más pequeño para dejar margen). La pantalla del reloj de arena ya no es negra: detrás se ve el valle con el humo azul (con la cámara flotando despacio y el ratón levantando el terreno), bajo un velo negro para que el reloj se lea. Al aparecer es negra del todo un momento (mientras el viaje pasa del túnel al valle) y después se aclara; al clicar vuelve a negro para que la cascada siga descubriendo la portada. Mientras se ve, el marcador, el aviso y la regla del viaje se esconden. El reloj es blanco con las sombras azuladas: los caracteres finos de las sombras van en azul, los del medio en azul claro y los densos de la luz en blanco; los textos de la pantalla siguen blancos. Con «reducir movimiento», detrás también se ve el valle. 3 vueltas (con solo el cristal difuminado, el cuadrado del logo seguía con el borde duro; con el reloj todo azul, Joan lo quería solo con toques azules en las sombras; con el valle detrás, el marcador y la regla del viaje se veían a través). ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): la pantalla del reloj, 26 con el valle detrás pintado en cada cuadro y 33 pintándolo un cuadro de cada dos (en negro iba a 46–53); en retina, 18–22 (el reloj solo, 29); en el móvil, 60. El resto del viaje, igual.
Aprendido: un fondo que se mueve despacio no hace falta pintarlo en cada cuadro.
Cambios: PR #17

## 15/12 · El reloj del final, dentro del viaje, y el valle duplicado arriba
Petición: «quiero que sea todo junto que no cambies de pamntalla que este integrado en el camino, i se vea a la lejania despues de pasar por la pantalla de 270 dies sense parar dia i nit. suaviza mucho más el azul en el reloj de arena, que no tenga tanto protagonismo»; «También me gustaría que el camino, desde el principio, no fuese como un valle, sino que fuese un valle, pero como que duplicásemos el valle arriba y estuviese girado, ¿sabes? Como que crease esta forma de tubo, pero sin ser un tubo, o sea, usando las formas que tiene el valle normal, ¿sabes? O sea, sería como poner el valle arriba y girarlo, para que quede como un túnel, pero con la forma del valle.»; y «cambia el reloj de arena por uno asi i le aplicas nuestro estilo» (con una imagen: un reloj de pared azul con números romanos, un anillo de marcas con triángulos, manchas de humo y una persona cayendo en medio) y «que sea 3d i con animaciones».
Criterio: INSTRUCTIONS · 15/12 «El reloj dentro del viaje y el valle duplicado». Tres cambios. (1) Desde el principio, la misma malla del valle, girada media vuelta, hace de techo: sus lomas cuelgan y sus paredes bajan hasta juntarse con las de abajo, así el camino es como un túnel con la forma del valle. El de arriba brilla menos (un 62 %) y echa la mitad de humo, para que manden las horas del suelo. (2) En lugar del reloj de arena, un reloj de pared en 3D como el de la imagen, hecho de caracteres: el anillo con su canto (al girar se ve el grosor), sesenta marcas que se encienden con los segundos de verdad, un triángulo en cada hora, los números romanos mirando hacia fuera y, en medio, una persona que cae dando vueltas y moviendo los brazos y las piernas, entre dos anillos de humo azul que giran (con motas, como la trama de la imagen). La esfera y la persona están hechas de cifras (0–9), blancas y con un azul muy pálido en la sombra: el azul fuerte queda solo para el humo. La esfera tapa el túnel de detrás. Se mece despacio y el ratón lo gira y lo inclina. (3) Ya no hay otra pantalla: el reloj está al fondo del túnel, aparece a lo lejos justo después de «270 dies sense parar» y la cámara se acerca hasta quedarse delante. Encima solo quedan la barra «=», «LES HORES EN EL DISSENY», la hora y «CLICA PER ENTRAR A LA WEB», cada texto sobre su casilla negra, y el marcador, el aviso y la regla se esconden. Al clicar, la cascada de caracteres baja mientras la cámara atraviesa el reloj hasta el cartel, que es la portada, sin corte y sin negro. Con «reducir movimiento», la cámara salta delante del reloj quieto. En Conceptualització, el texto del camino dice que la vall té «la mateixa vall girada a sobre» y que el túnel «porta a un rellotge; travessant-lo s'arriba al cartell». 4 vueltas (Joan cambió el reloj de arena por el de pared a medio camino; en la rejilla de caracteres, los números romanos eran manchas, así que se hacen con cifras sueltas, como el cartel; con 7.000 cifras por cuadro iba a 22 fps, así que la esfera, que es plana y no cambia, se dibuja una sola vez en una imagen que se coloca en 3D en cada cuadro; el túnel de detrás no dejaba leer la esfera, así que la esfera lo tapa). ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): delante del reloj, 32 (la pantalla del reloj de antes, 33); en retina, 18 (antes, 18–22); en el móvil, 44–60. El resto del viaje, con el valle de arriba, 47–59.
Aprendido: miles de caracteres sueltos en cada cuadro cuestan mucho; lo que es plano y no cambia se dibuja una vez en una imagen y se coloca en el espacio. Unos números pequeños se leen hechos de cifras sueltas, pero no en una rejilla de caracteres.
Cambios: PR #17

## 15/12 · Vuelve el reloj de arena, más realista
Petición: «vuelve al reloj de arena de antes pero hazlo más realista a un reloj de arena porque ahora mismo no se entiende del todo».
Criterio: INSTRUCTIONS · 15/12 «El reloj de arena, más realista». Se quita el reloj de pared y vuelve el reloj de arena, en el mismo sitio (al fondo del túnel, después de «270 dies») y hecho de caracteres, pero con las piezas de uno de verdad: la base y la tapa (dos discos con grosor), tres columnas torneadas, el cristal transparente con las dos ampollas y el cuello fino (puntos de un azul muy pálido que brillan en los bordes y donde refleja la luz), la arena de arriba, que baja con un hoyo en medio, el montón de abajo, que crece, y el hilo de arena que cae por el cuello. La madera y la arena son cifras (0–9) blancas, de un azul muy pálido en la sombra. La arena tarda 40 s en caer; entonces el reloj da media vuelta y vuelve a empezar. Gira despacio y el ratón lo gira y lo inclina. Detrás de él, el túnel y su humo se apagan en un óvalo, para que se lea y el azul no llene el cristal. Con «reducir movimiento», quieto y con la arena a medias. Lo demás (el valle duplicado arriba, los textos encima y el clic que atraviesa el reloj hasta la portada) no cambia. 4 vueltas (el primero, demasiado grande, cortaba la tapa; la madera repetía la misma cifra en rayas «9999», así que cada punto lleva la suya; con todos los puntos iba a 21 fps, así que menos puntos, ordenados por casillas de profundidad; en el móvil, el humo del túnel llenaba el cristal de azul, así que el humo también se apaga detrás del reloj). Además, en el móvil el título de arriba ya no se alborota: el navegador avisaba de un ratón en (0, 0) que no existe. ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): delante del reloj, 30 (el de pared, 32); a lo lejos, 38; en retina, 18,5 (el de pared, 18); en el móvil, 50–61. El resto del viaje, igual.
Aprendido: para que un objeto se entienda, cuentan más sus piezas de verdad (base, tapa, columnas, cristal y arena) que el detalle, y lo que tiene detrás se tiene que apagar.
Cambios: PR #17

## 15/12 · El reloj de arena de siempre, dentro del viaje
Petición: «pon el reloj que ya teniamos en versiones anteriores hasta ahora, olvidate de los de hoy, unicamente pon ese pero adaptado al nuevo formato de web».
Criterio: INSTRUCTIONS · 15/12 «El reloj de arena de siempre, dentro del viaje». Se quitan los dos relojes de hoy (el de pared y el de arena realista) y vuelve el de la web publicada: el reloj de arena de caracteres, acanalado y retorcido, con el mismo código (el de la pantalla del final hasta el 15/12, sin tocar la forma). Adaptado al viaje: se dibuja en la misma rejilla de caracteres que el valle, en blanco, al fondo del túnel; se ve venir de lejos después de «270 dies», abriéndose desde una línea como antes, y, cuando la cámara se para delante, tiene el tamaño de la pantalla de antes (un 10 % más pequeño, para que no choque con los textos de arriba). Gira solo y el ratón lo acelera y lo inclina, y cerca del ratón sus caracteres se alborotan, como antes. Tapa el túnel que tiene detrás, y el túnel y su humo se apagan a su alrededor. Con «reducir movimiento», quieto. El resto (los textos encima, el clic que lo atraviesa hasta la portada, el valle duplicado arriba) no cambia. 2 vueltas (la primera quedaba más arriba que antes y la tapa se cortaba: ahora queda en medio de la pantalla, como antes). ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): delante del reloj, 40 (el de arena realista, 30; el de pared, 32); a lo lejos, 34–47; en retina, 25; en el móvil, 58–61. El resto del viaje, igual.
Aprendido: lo que ya funcionaba y era de Joan se recupera tal cual y solo se adapta el sitio; un reloj nuevo no tiene que sustituirlo si Joan no lo pide.
Cambios: PR #17

## 15/12 · El interior de la web, una narrativa en seis capítulos
Petición: «Ok, me gustaría darle una vuelta al tema del interior de la web, básicamente porque al final no tengo que hacer como esto de la conceptualización y todo eso, porque eso solo irá en la memoria. No tiene que salir ni referentes ni nada de eso. Es más que nada intentar hacer una narrativa para que la web sí que tenga un sentido lógico y tenga una finalidad, ¿sabes? En plan, como mostrar las horas e intentar hacer una reflexión, algo así, como alguna reflexión con los datos, algo así, o una animación con una reflexión, pero básicamente porque si no se queda como muy vacía.»
Criterio: INSTRUCTIONS · 15/12 «El interior de la web, una narrativa». Fuera Investigació, Contextualització y Conceptualització (y sus enlaces en la cabecera, la portada y el pie). Seis capítulos, cada uno con una cifra, una frase para pensar y, donde ayuda, una animación de caracteres en blanco y negro: 01 Un segon (el resultado y el total); 02 y 03, el mur de les hores, una escena fija mientras se baja que se llena con las 6.486 horas (24 por fila, las de noche más oscuras, «270 dies… o 811 jornades de vuit hores») y después se reparte por programas, iluminando el trozo de cada uno con su fila en la leyenda («Més d'una de cada quatre hores, a Figma»); 04 Com passen, «Unes 4.300 vegades obrint un programa» con una barra por programa que se llena al ritmo de su sesión media (1 s = 10 min); 05 No s'acaba mai, cómo cambian los programas con los años («Quan domines un programa, en surt un altre»); 06 La pregunta, la frase de siempre y el tiempo de quien mira, en directo, al lado de lo que le faltaría para llegar a las 6.486 horas («"Fàcil" són 6.486 hores. I cap no surt en el resultat final.»). Las cifras salen del informe o de cuentas con él (811 = 6.486,48 ÷ 8; 4.300 ≈ suma de horas ÷ sesión media). Los datos (`data-horas` y, nuevo, `data-sessio`) viven ahora en la leyenda del capítulo 03 y el viaje los sigue leyendo de ahí. Con «reducir movimiento», el mur sigue al scroll sin caracteres sueltos y las barras están llenas. 2 vueltas (la barra de las sesiones fallaba si el primer cuadro llegaba antes de tiempo; el contador decía «DIA 271/270»). ✅ Publicado el 16/12 (PR #17).
Fps: el mur se repinta unas 12 veces por segundo, solo mientras se ve.
Aprendido: la web no repite la memoria: cuenta una sola cosa, en orden, y cada capítulo deja una frase para pensar.
Cambios: PR #17

## 15/12 · El temps de qui mira: la web se forma con el tiempo de quien la mira
Petición: después de «no mg» a los seis capítulos y de pedir una lluvia de ideas («no me gustaría enseñar como los datos como ya tan fáciles… hacer como reflexiones»), Joan elige la idea del tiempo de quien mira: «Me parece bien eso como de esto de que el tiempo de que mira, ¿no? La web se va formando con el tiempo que pasas en ella. Si te vas pronto, no ves casi nada. Vale, pues me gustaría hacer esto, ¿no? Como para también hacer una crítica a la velocidad de que lleva la vida ahora y juntarlo también con las horas en el diseño. Pues molaría hacer como, yo qué sé, que vaya apareciendo el texto o que vayan apareciendo diferentes pantallas con algún carrusel o un torbellino o algo así, donde vaya saliendo la información o más que nada una reflexión de, ¿no? Como si fuese una reflexión sobre lo poco valorado que está el mundo del diseño y estudiar diseño, ¿no? Sobre todo para la gente a pie.» Después: «el viaje yo creo que quede como está ahora… lo único que quiero que cambies es como la web interior», «pon la version con el fondo blanco i las letras en negro» y «quita el titulo de les hores en el disseny i pon una pregunta ne plan, com podem mostrar la nostra dedicació i contancia en un món tant poc valorat».
Criterio: INSTRUCTIONS · 15/12 «El temps de qui mira». Fuera los seis capítulos. Debajo de la portada, una sola pantalla blanca (`#el-temps`): un torbellino de caracteres grises, un disco inclinado con tres brazos en espiral por los que los caracteres caen hacia el centro, como el agua al irse. Mientras se mira, del torbellino salen caracteres que vuelan a su sitio y forman, en negro y en grande, una reflexión; se queda un rato, se deshace y empieza la siguiente. Son ocho, y cada una tarda un poco más que la anterior (6 s la primera; unos 2 min y medio todas): «Ho volem tot ara.», «Mirem un cartell un segon i passem al següent.», «Per això sembla que el disseny es fa sol.», «"El que fas tu és fàcil, no?"», «Darrere d'un segon hi ha hores de provar i desfer.», «Estudiar disseny és tornar a aprendre cada any.», «Jo hi he posat 6.486 hores. Tu, [el tiempo que lleva mirando].» y «El que val la pena necessita temps.» Al acabar: «Gràcies per quedar-te.» y «Torna a fer el viatge ↺». La prisa lo deshace: bajar con la rueda o mover el ratón muy deprisa hace girar el torbellino más rápido, la frase vuelve atrás y sale «MÉS A POC A POC.». Si te vas (la pantalla se ve menos de la mitad o la pestaña está escondida), el tiempo se para. En las esquinas, en monoespaciada: «NO VA MÉS RÀPID SI BAIXES. NOMÉS SI ET QUEDES.», «PORTES 00:00 AQUÍ» y una barra con cuántas reflexiones se han formado. Los textos de las reflexiones son una propuesta, para que Joan los cambie. En el pie, en lugar del nombre gigante «Les Hores En El Disseny», la pregunta «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat?». Los datos de las horas siguen en el HTML, escondidos (`.dades`), porque el viaje los lee de ahí. Con «reducir movimiento», el torbellino está quieto y las frases aparecen sin vuelo. El viaje no cambia. 3 vueltas (las letras pequeñas no se leían en la rejilla, sobre todo en el móvil: ahora son tan grandes como caben y sus caracteres se estiran para llenar la casilla; el torbellino parecía un cielo de estrellas: ahora tiene brazos en espiral; iba a 15 fps: solo se dibuja el trozo de cada línea que tiene algo y las casillas son un poco más grandes). ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): en el ordenador, 25–28; en retina, 18–21; en el móvil, 54–57.
Aprendido: para que algo se lea hecho de caracteres, tiene que ser grande; y una reflexión se entiende mejor sola, una detrás de otra, que con cifras al lado.
Cambios: PR #17

## 15/12 · Los textos pequeños de la web, en Helvetica
Petición: «canvia la tipo que fas servir pels textos petits i utilitza la helvetica regular amb letterspacing -5%».
Criterio: INSTRUCTIONS · 15/12 «Los textos pequeños, en Helvetica». En la web (no en el viaje), los textos pequeños pasan a Helvetica regular («Helvetica Neue», Helvetica, Arial) con un espaciado de −5 %: las cuatro líneas de las esquinas de «El temps de qui mira» (antes en monoespaciada), «MÉS A POC A POC.», «Gràcies per quedar-te.», «Queda't una estona ↓» de la portada y, en el pie, «Explora» y la última fila (la hora, Elisava, El temps que no es veu, 2026). Los titulares, los enlaces y los botones siguen en Bricolage. De paso, los caracteres de las reflexiones van en negrita, para que las letras se lean más llenas. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Aprendido: cuando Joan pide «textos petits», son los de las esquinas, las pistas y el pie, no los titulares.
Cambios: PR #17

## 15/12 · El viaje empieza con la pregunta
Petición: «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat? esto va al principo del viaje centrado i quita todo el textos que tenga la pantalla inicial del viaje».
Criterio: INSTRUCTIONS · 15/12 «El viaje empieza con la pregunta». En la pantalla del principio del viaje se quitan el título partido en dos («Les Hores» arriba a la izquierda, «En El Disseny» abajo a la derecha) y el texto pequeño del centro, y queda solo la pregunta, centrada y en bold, en tres líneas (cuatro en el móvil). Es el `<h1>` de la página. Al bajar, sus letras salen girando como las de las paradas. El resto del viaje no cambia, y la pregunta sigue también en el pie. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Aprendido: la pregunta abre y cierra la web; el nombre del proyecto queda para el título de la pestaña y la pantalla del reloj.
Cambios: PR #17

## 15/12 · Sin marcador ni aviso en el viaje
Petición: «quita esto del viaje» (con dos capturas: el marcador «DIA 000/270 · HORA 0000/6486 · [····]» y el aviso «CONTINUA»).
Criterio: INSTRUCTIONS · 15/12 «Sin marcador ni aviso en el viaje». Se quitan el marcador de abajo a la derecha (DIA, HORA, la barra y el programa) y el aviso de arriba a la izquierda («DESPLAÇA'T PER ENDINSAR-T'HI», «CONTINUA», «GAIREBÉ HI ETS»). También el marcador de la portada (con el viaje acabado), que es la misma pantalla del final del viaje. Queda la regla de rayas de abajo. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Aprendido: en el viaje, lo que no es el camino o una parada sobra.
Cambios: PR #17

## 15/12 · Lo que nos dicen, antes de las horas
Petición: «quiero que antes de que salgan las horas en los programas vayan saliendo comentarios que suelen hacer a los estudiantes de diseño, como la de i tu de que treballaras... puedes poner más? son preguntas que menosprecian el trabajo i los estudios. i luego despues de 3 paradas con comentarios negativos quiero que muestres de una parad que diga, Aixo es el que la gent no veu del que nosaltres ens esforcem per allo que acaba sent un resultat momentani» y «i despues ya sigue el viaje con las paradas de los programas». Y, de la pantalla del reloj, «quita esto» (con una captura de la barra «=», «LES HORES EN EL DISSENY» y la hora).
Criterio: INSTRUCTIONS · 15/12 «Lo que nos dicen, antes de las horas». La parada «La pregunta» se cambia por tres paradas «El que ens diuen», cada una con un comentario grande y dos pequeños abajo: «I tu, de què treballaràs?» («Això té sortida?» · «Però això és una carrera?»); «Em fas un logo? Si és un moment.» («Amb el Canva ho faig jo en cinc minuts.» · «Ja t'ho pagaré amb visibilitat.»); y «El que fas tu és fàcil, no?» («Total, és fer coses boniques.» · «Això ja ho fa la IA.»), con «fàcil?» de partículas como antes. Después, «El que no es veu»: «Això és el que la gent no veu: tot el que ens esforcem per allò que acaba sent un resultat momentani.» Y luego, como antes, «"Fàcil" són 6.486,48 hores» y los programas. El camino de las horas empieza más tarde (al 34 % del scroll en lugar del 20 %) y el viaje es más alto (1.850vh; 1.600vh en el móvil), así que los programas tienen casi el mismo scroll que antes. Los comentarios son una propuesta. En la pantalla del reloj solo queda «CLICA PER ENTRAR A LA WEB». 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): en las paradas nuevas, 40–52.
Aprendido: el viaje cuenta primero lo que se oye y después lo que no se ve.
Cambios: PR #17

## 15/12 · El imán: el viaje se para en cada parada
Petición: «hauries de fer que cada cop que faci scroll amb l'efecte de iman es pari en cada estacio del viatge aixi no em salto cap, de tornada no cal el iman».
Criterio: INSTRUCTIONS · 15/12 «El imán del viaje». Al bajar con la rueda o el trackpad, el scroll va hasta el centro de la parada siguiente y se queda ahí: la rueda y la inercia del trackpad no hacen nada hasta que se sueltan un momento (como mínimo 0,45 s). Con el dedo, si el scroll pasa una parada, vuelve a ella y se queda quieto 0,65 s. Al subir, libre. Con «reducir movimiento», no hay imán (la cámara ya salta de parada en parada). 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Comprobado: 14 ráfagas de rueda de 1 s se paran, una a una, en las 13 paradas y en el final; al subir, libre.
Aprendido: para que no se salte nada, la parada tiene que aguantar la inercia del trackpad.
Cambios: PR #17

## 15/12 · Una web de una sola pantalla y una entrada nueva
Petición: «m'agradaria que la animacio per entrar a la web ja no sigui aquesta cortina o cascada si no que sigui com algo mes orginal i m'agradaria fer una web que sigui nomes una home i que quan et quedes un rato a la web es vagin formant missatges fent valorar el labor del dissenyador i es vagi formant de diferents formes».
Criterio: INSTRUCTIONS · 15/12 «Una sola pantalla y la arena». (1) La entrada: en lugar de la cascada, al clicar delante del reloj, el reloj se vacía. Del cuello cae un hilo de arena hecho de caracteres y la arena, blanca, sube desde abajo, con un montón debajo del hilo y granos sueltos en la superficie, hasta tapar la pantalla (3 s). Entonces se cambia a la web, que es blanca, y la arena se funde con ella. (2) La web es solo una pantalla: fuera la portada (el cartel «La Importància Del Temps») y el pie; queda la escena del torbellino, sin scroll, con «Torna a fer el viatge» arriba. (3) Los mensajes son ahora ocho que hacen valorar el trabajo de quien diseña, y cada uno se forma de una manera (`data-forma`): sale del torbellino, cae de arriba como lluvia, cae de un punto y se apila desde abajo, se junta desde toda la pantalla, se escribe de izquierda a derecha o sale del medio. El aviso dice «NOMÉS ES FORMA SI ET QUEDES.». Los mensajes son una propuesta. 2 vueltas (la superficie de la arena hacía escalones demasiado marcados: ahora es más suave). ✅ Publicado el 16/12 (PR #17).
Aprendido: una entrada con sentido (el reloj que se vacía y llena la pantalla de arena) es más original que un efecto de pantalla.
Cambios: PR #17

## 15/12 · Sin imán y más espacio entre las paradas del principio
Petición: «vale treu lo del iman pero que hi hagi mes distancia entre estacions del principi perque tenen poc espai i es facil de saltartels».
Criterio: INSTRUCTIONS · 15/12 «Más espacio al principio del viaje». Se quita el imán (la rueda y el dedo vuelven a ir libres). Las cinco paradas del principio (los tres comentarios, «El que no es veu» y «"Fàcil" són 6.486,48 hores») se separan: cada una se ve un 6 % del recorrido (antes, un 4,5 %) y entre una y otra hay un 2 % (antes, un 1 %). El camino de las horas empieza al 42 % (antes, al 34 %) y el viaje pasa de 1.850vh a 2.200vh (de 1.600vh a 1.900vh en el móvil), así que cada parada del principio dura unas 1,3 pantallas de scroll (antes, 0,8) y los programas tienen el mismo scroll que antes. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Fps (mismo script): en las paradas del principio, 52–62.
Aprendido: para que no se salte nada, mejor dar espacio que frenar el scroll.
Cambios: PR #17

## 15/12 · La mitad de las horas
Petición: «reduce a la mitad las horas totales i las de cada programa».
Criterio: INSTRUCTIONS · 15/12 «La mitad de las horas». Las horas de cada programa (`data-horas`) pasan a la mitad exacta: Figma 893,30 h, Photoshop 707,63 h, Illustrator 619,40 h, Premiere Pro 433,98 h, After Effects 301,40 h, InDesign 215,15 h y Bridge 72,39 h. El total es 3.243,24 h (antes, 6.486,48) y los días, 135 (antes, 270). Todo lo demás sale de ahí: «"Fàcil" són 3.243,24 hores», «3.243 h» de partículas, la cifra de cada programa (horas · % · días), «135 dies sense parar» y «Jo hi he posat 3.243 hores» en la web. El camino tiene un carácter por hora, así que también es la mitad de largo (los programas ocupan el mismo scroll que antes). Los porcentajes, las sesiones medias y los patrones no cambian. Los datos originales de la telemetría quedan en CONTEXT.md. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Comprobado: no queda ninguna cifra antigua escrita a mano; las cifras de las paradas cuadran (la suma de los programas es 3.243,24); el viaje llega a la web en el ordenador y en el móvil, sin errores.
Fps (mismo script): en las horas, un programa y los días, 52–59.
Aprendido: como las cifras salen de `data-horas`, cambiar un dato es cambiar una lista.
Cambios: PR #17

## 15/12 · El viaje, de noche o de día
Petición: «el viatge molaria que pogues ser de nit o de dia».
Criterio: INSTRUCTIONS · 15/12 «El viaje, de noche o de día». El viaje tiene dos versiones. De noche, la de siempre. De día: el fondo es claro (`#eef1f7`), el valle es de tinta azul (lo que de noche brilla más, de día es más oscuro), el humo es una aguada azul clara, los textos y el reloj de arena van en negro, y las horas de la noche del camino llevan más tinta (así siguen siendo «les més fosques»). Al llegar, lo decide la hora de quien mira (de 8 a 20 h, de día). Arriba a la derecha, con la misma letra que «Torna a fer el viatge», está «Dia / Nit»: la opción de ahora, entera, y la otra, apagada; al clicar se cambia sin recargar y la pestaña se acuerda. Delante del reloj del final se esconde. La entrada con arena es igual: de día, los granos y «CLICA PER ENTRAR A LA WEB» van en negro. La web no cambia. 1 vuelta. ✅ Publicado el 16/12 (PR #17).
Comprobado: las mismas paradas de día y de noche en 1440 px y en el iPhone 13 (de noche, igual que antes); el cambio a mitad del viaje con el botón; la entrada con arena de día; el viaje hasta la web en el ordenador, en el móvil y con «reducir movimiento», sin errores.
Fps (mismo script): de día, 40–54 en el ordenador y 60 en el móvil.
Aprendido: invertir la luz (lo que brilla, de día es tinta) basta para tener el mismo viaje de día.
Cambios: PR #17

## 15/12 · Un torbellino espectacular
Petición: «haz el espiral del tiempo de la pagina interior mucho más espectacular que genere mucho más movimiento».
Criterio: INSTRUCTIONS · 15/12 «Un torbellino espectacular». El torbellino de «El temps de qui mira» gira unas cinco veces más deprisa y los caracteres caen hacia el centro unas tres veces más deprisa, acelerando al acercarse (como el agua al irse). Cada carácter deja una estela de tres puntos con una raya según hacia dónde va (- / | \), así las estelas dibujan los brazos, que ahora están más juntos y marcados. Uno de cada ocho caracteres va suelto en su órbita, más deprisa cuanto más cerca del centro. El centro es más oscuro y cada 2,5 s sale de él una onda que empuja los brazos hacia fuera. El disco respira y se inclina despacio, y el ratón (o el dedo) remueve los caracteres a su alrededor y atrae un poco el centro. Los grises son más oscuros (`#a8a8a8`, `#555`, `#222`) y hay más caracteres. Para que la frase se lea, el torbellino solo se apaga en un margen alrededor de sus letras (antes, en toda la franja). Con prisa, todo va aún más deprisa y las estelas se alargan. 1 vuelta (para que se vieran los brazos: brazos más juntos, menos sueltos y estelas que siguen el brazo). ✅ Publicado el 16/12 (PR #17).
Comprobado: las ocho frases se forman, en el ordenador y en el móvil; capturas en 1440 px, en retina y en el iPhone 13; el viaje hasta la web sigue bien (también con «reducir movimiento»), sin errores.
Fps (mismo script, en el mismo momento): ordenador 31–35 (antes, 42–49), retina 26–27, móvil 54–60.
Aprendido: para que un remolino de caracteres se vea, hacen falta brazos densos y estelas que los sigan; con muchos caracteres sueltos parece ruido.
Cambios: PR #17

## 16/12 · Publicado el PR #17
Petición: «pasame el link de la eeb ya subida» y, en la tarjeta «¿Publico el PR 17 en la web, con todo lo nuevo?», «Sí, fusiónala tú».
Criterio: se fusiona el PR #17 en main (sin conflictos) y GitHub Pages lo publica: el viaje calcado de Mesh 3D, los comentarios, la web de una sola pantalla con la arena, la mitad de las horas, el viaje de noche o de día y el torbellino nuevo.
Comprobado: la publicación de GitHub Pages del commit de la fusión acabó bien.
Cambios: PR #17

## 16/12 · Todos los textos pequeños, en Helvetica y en minúscula
Petición: «Vale, ¿estás usando la tipografía? O sea, ¿estás usando la helvética para los textos pequeños en minúscula y con el letter spacing a -5%?».
Criterio: INSTRUCTIONS · 16/12 «Todos los textos pequeños, en Helvetica y en minúscula». En el viaje, el texto de encima de cada parada («El que ens diuen», «Descodificat», «Tram 1 de 7», «Tot seguit»…) y la frase pequeña de abajo pasan de Bricolage en mayúsculas con +8 % a Helvetica regular en minúscula con −5 %, un poco más grandes (de 0,8 a 0,9 rem como máximo) porque en minúscula se ven más pequeños. En la web, las esquinas dejan las mayúsculas: «Només es forma si et quedes.», «Més a poc a poc.» y «Portes 00:00 aquí». Quedan igual «Dia / Nit» (con la letra del Figma), las cifras de los programas y «CLICA PER ENTRAR A LA WEB», que está hecho de caracteres. 1 vuelta. ✅ Publicado el 16/12 (PR #18).
Comprobado: paradas de noche y de día en 1440 px (retina) y en el iPhone 13, y la web con la frase formándose; sin errores.
Aprendido: «textos pequeños» quiere decir todos, también los del viaje.
Cambios: PR #18

## 16/12 · El botón para volver al viaje, abajo en el centro
Petición: «El botó de tornar a fer el viatge hauria de ser... hauria d'estar, jo crec, al centre. O sigui, a baix, al centre, i entre... que estigui alineat amb els altres dos elements que hi ha a baix. I si pots, el que faria jo és que tingui, jo què sé, una caixa negra amb el border radius perquè sigui com un botó que crida més l'atenció.»
Criterio: INSTRUCTIONS · 16/12 «El botón para volver al viaje, abajo en el centro». «Torna a fer el viatge ↺» deja la cabecera (arriba a la derecha) y el final (debajo de «Gràcies per quedar-te.»): ahora es un solo botón, siempre a la vista, abajo en el centro, con su centro a la altura de la línea de la barra y de «Portes … aquí». Es una caja negra con los cantos redondeados (`--radio-boton`), el texto blanco en Helvetica con −5 %, y al pasar el ratón se invierte. En el móvil no cabe entre los dos y va encima de ellos, en el centro. «Gràcies per quedar-te.» sale encima del botón. 1 vuelta. ✅ Publicado el 16/12 (PR #18).
Comprobado: la web en 1440 px y en el iPhone 13, al principio y con las ocho frases acabadas; el viaje hasta la web en el ordenador y en el móvil, sin errores.
Cambios: PR #18

## 16/12 · Publicado el PR #18
Petición: en la tarjeta «¿Publico el PR 18 (textos en Helvetica y el botón) en la web?», «Sí, fusiónala tú».
Criterio: se fusiona el PR #18 en main (sin conflictos) y GitHub Pages lo publica: los textos pequeños en Helvetica en minúscula y el botón «Torna a fer el viatge» abajo en el centro.
Comprobado: la publicación de GitHub Pages del commit de la fusión acabó bien.
Cambios: PR #18
