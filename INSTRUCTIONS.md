# INSTRUCTIONS · Les Hores En El Disseny

> Lo que tiene que cumplir cada resultado para darlo por bueno. Se escribe **antes** de pedir.
> Si no se puede comprobar mirando el resultado, no es un criterio: es un deseo.
> Los bloques del 21/11 y del 24/11 se reconstruyeron el 24/11 a partir de lo que se pidió, porque este archivo aún no existía.
> El 24/11 se fusionaron aquí la lista «antes de entregar» de PERSONALIDAD.md y las peticiones de Figma y p5 de MEMORIA.md (las copias originales están en `archivo/`).

## Siempre · Criterios para cualquier entrega

SERÁ BUENO SI:
- Cuenta el concepto del tiempo invisible.
- Está al nivel de una web de estudio de referencia (aino.agency, Pinnacl, Mesh 3D).
- Respeta la identidad nolla.: blanco y negro (desde el 15/12, con azul eléctrico solo en el mundo del viaje), Bricolage Grotesque y textos en catalán.
- Va fluido, y está medido en fps antes y después.
- Se ha probado en el ordenador, en el móvil y con «reducir movimiento», con capturas.
- Respeta las normas de cada clase: web con rama y PR, nada de p5 en GitHub y en p5 solo lo que se ha visto en clase.
- Dice qué tengo que revisar (textos escritos por Claude, fuentes sustituidas, decisiones sin preguntar).

NO SIRVE SI:
- Hay una cifra, una fecha o un autor inventados.
- Se ha borrado algo mío sin preguntar.
- Copia el concepto de un compañero.

LO SABRÉ PORQUE: repaso esta lista antes de darlo por bueno.

## 21/11 · Toda la web en catalán

QUIERO: que todos los textos de la web estén en catalán.

SERÁ BUENO SI:
- No queda ninguna palabra en castellano en la web: títulos, botones, datos, descripciones de las imágenes ni la pestaña.
- El HTML lleva `lang="ca"`.
- Las cifras usan la coma decimal y el punto de los miles (6.486,48 h).

NO SIRVE SI:
- Queda un texto en castellano escondido, por ejemplo en un `alt` o en una ficha desplegable.
- Cambia el sentido de una frase al traducirla.

LO SABRÉ PORQUE: recorro la web de arriba abajo, abro las 7 fichas de datos y busco palabras en castellano en `index.html`.

## 21/11 · Animaciones más fluidas y profesionales

QUIERO: que las animaciones de la web vayan mucho más fluidas, al nivel de una web de estudio.

SERÁ BUENO SI:
- La entrada y el torbellino van a más fotogramas por segundo que antes (se mide antes y después).
- El scroll y los enlaces internos se deslizan con suavidad.
- Con «reducir movimiento» no hay animaciones.

NO SIRVE SI:
- Algún efecto va a tirones en un ordenador normal.
- Se pierde algún efecto que ya funcionaba.

LO SABRÉ PORQUE: las cifras de fps antes y después (la entrada pasó de 43 a 55 fps y el torbellino de 21 a 36) y la prueba de la web con «reducir movimiento».

## 21/11 · «La Importància Del Temps» y reloj que acompaña el scroll

QUIERO: el título «La Importància Del Temps» en grande y un reloj de arena que acompañe el scroll.

SERÁ BUENO SI:
- El título de la portada dice «La Importància / Del Temps», en dos líneas.
- El reloj de arena gira al hacer scroll (al revés si subes) y la arena cae a medida que avanzas por la página.
- El reloj no tapa ningún texto, tampoco en el móvil.

NO SIRVE SI:
- El reloj tapa los textos de los referentes en el móvil (pasó con la primera posición, abajo a la derecha).

LO SABRÉ PORQUE: bajo la página entera en el ordenador y en el móvil y miro el reloj al principio, a la mitad y al final.

## 21/11 · Título en Bold Oblique, de lado a lado

QUIERO: el título en cursiva bold, que ocupe de lado a lado de la página y que sea más grande.

SERÁ BUENO SI:
- La línea más larga llega de un margen al otro, con el mismo margen a cada lado.
- Sigue llenando el ancho al cambiar el tamaño de la ventana.
- No aparece scroll horizontal.

NO SIRVE SI:
- El título se sale de la pantalla o se corta.

LO SABRÉ PORQUE: lo miro en 1440 px, en 1920 px, en el móvil y cambiando el tamaño de la ventana.

## 21/11 · Bricolage Grotesque en toda la web

QUIERO: cambiar toda la tipografía de la web a Bricolage Grotesque.

SERÁ BUENO SI:
- Todos los textos de la web usan Bricolage Grotesque, menos los caracteres de código (la entrada y el torbellino), que son monoespaciados.
- La fuente va dentro del repositorio y no depende de Google Fonts.
- Ninguna letra se pisa con la de al lado y los botones de la cabecera no se solapan.

NO SIRVE SI:
- En algún sitio sigue apareciendo Helvetica o Arial.
- Al cargar, el texto salta de una tipografía a otra de forma visible.

LO SABRÉ PORQUE: reviso la web en el ordenador y en el móvil, y en el inspector del navegador la fuente que se usa es Bricolage Grotesque.

## 24/11 · Título más pequeño y reloj de arena a la derecha de la portada

QUIERO: hacer más pequeño el título de la web y añadir el reloj de arena a la derecha de la portada.

SERÁ BUENO SI:
- En el ordenador, el título ocupa la parte izquierda y el reloj, la derecha, sin tocarse.
- El reloj se mueve con el ratón y con el scroll, y la arena cae a medida que bajas.
- En el móvil, el reloj cabe entre el título y los referentes.
- No hay dos relojes a la vez en la pantalla.

NO SIRVE SI:
- La portada va más lenta que antes de forma apreciable.
- El reloj se corta por los lados.

LO SABRÉ PORQUE: lo pruebo en 1440 px, en 1920 px, en una tableta, en el móvil y con «reducir movimiento», y mido los fps de la portada (58, antes 60).

## 24/11 · Log de las actualizaciones de la web

QUIERO: un archivo con cada actualización que he hecho en la web, subido a GitHub.

SERÁ BUENO SI:
- Están todas las actualizaciones, desde la primera versión (18/11) hasta la última.
- Cada una tiene su fecha y el enlace a su commit o a su pull request.
- Se puede leer en pocos minutos.

NO SIRVE SI:
- Falta alguna actualización o algún enlace no funciona.

LO SABRÉ PORQUE: comparo el log con el historial de commits del repositorio.

## 24/11 · Documentos del proyecto con las plantillas de clase

QUIERO: cambiar los documentos de contexto, personalidad y memoria por las plantillas de clase (CONTEXT, SOUL, INSTRUCTIONS y LOG), personalizadas con mi proyecto, y fusionar dentro lo que había en los antiguos, cada cosa en el archivo que le toca.

SERÁ BUENO SI:
- Los cuatro archivos tienen los mismos apartados que las plantillas y no queda ningún hueco de la plantilla entre corchetes.
- SOUL.md habla de cómo trabajar, no del proyecto. (Con PERSONALIDAD fusionada dentro, como pidió Joan, ya no tiene unas 20 líneas.)
- Lo que no se sabe dice «por confirmar» o «no lo sé», en lugar de inventarse.
- No se pierde nada de lo que había: cada parte de CONTEXTO, PERSONALIDAD y MEMORIA está en el archivo que le toca, y las copias originales siguen en `archivo/`.

NO SIRVE SI:
- Hay una cifra o una fecha inventada.
- Desaparece información que necesitan el Figma o los sketches de p5.

LO SABRÉ PORQUE: busco corchetes sin rellenar en los cuatro archivos y comparo CONTEXT, SOUL e INSTRUCTIONS con los documentos antiguos.

## 09/12 · Rediseño: «Cada caràcter, una hora»

QUIERO: «redissenyar mas la forma de mostrar el concepto». Hay dos entregas: la memoria, con los referentes y cómo he creado el concepto, y la web de código, que «debe ser una experiencia visual fluida i que tenga un concepto que sea interessante para hacer una narrativa». Seguir con el estilo del código y el cifrado, pero que no sea «una web tan estatic sino una web muy visual».

SERÁ BUENO SI:
- La web cuenta una historia de principio a fin con el scroll, y cada paso cambia lo que se ve.
- La imagen se hace con los datos: hay un carácter por cada hora real de la telemetría (6.486).
- Sigue con el estilo de código y cifrado: los caracteres se cifran mientras se mueven y el ratón los descifra.
- Los referentes y el proceso del concepto ya no están en la web (van a la memoria).
- Los botones de la cabecera llevan a los capítulos.
- Va fluida: al leer un capítulo, a unos 60 fps, y al hacer scroll, no peor que la web anterior.

NO SIRVE SI:
- Sigue siendo una página de bloques de texto que solo se leen.
- Hay una cifra inventada (todas salen de la telemetría).
- En el móvil el texto tapa la escena o la escena tapa el texto.

LO SABRÉ PORQUE: mido las dos versiones con el mismo script de fps y miro capturas de cada capítulo en 1440 px, en el iPhone 13 y con «reducir movimiento».

## 16/12 · El botón para volver al viaje, abajo en el centro

QUIERO: «El botó de tornar a fer el viatge hauria de ser... hauria d'estar, jo crec, al centre. O sigui, a baix, al centre, i entre... que estigui alineat amb els altres dos elements que hi ha a baix. I si pots, el que faria jo és que tingui, jo què sé, una caixa negra amb el border radius perquè sigui com un botó que crida més l'atenció.»

SERÁ BUENO SI:
- «Torna a fer el viatge» está abajo en el centro, entre la barra y «Portes … aquí», con su centro a la misma altura que ellos.
- Es una caja negra con los cantos redondeados, con el texto blanco, y se ve que es un botón (al pasar el ratón, se invierte).

NO SIRVE SI:
- Pisa la barra, el contador o «Gràcies per quedar-te.», o sigue habiendo otro «Torna a fer el viatge» arriba.

LO SABRÉ PORQUE: capturo la web en 1440 px y en el iPhone 13, al principio y al final, y pruebo el viaje hasta la web.

## 16/12 · Todos los textos pequeños, en Helvetica y en minúscula

QUIERO: «Vale, ¿estás usando la tipografía? O sea, ¿estás usando la helvética para los textos pequeños en minúscula y con el letter spacing a -5%?».

SERÁ BUENO SI:
- Todos los textos pequeños, en el viaje y en la web, van en Helvetica regular, en minúscula (escritos normal, con la primera letra en mayúscula) y con −5 % de espaciado.
- Se leen igual de bien de noche y de día, en el ordenador y en el móvil.

NO SIRVE SI:
- Queda algún texto pequeño en mayúsculas o con la otra letra, o en minúscula quedan demasiado pequeños para leerse.

LO SABRÉ PORQUE: capturo las paradas del viaje (de noche y de día) y la web en 1440 px y en el iPhone 13.

## 15/12 · Un torbellino espectacular

QUIERO: «haz el espiral del tiempo de la pagina interior mucho más espectacular que genere mucho más movimiento».

SERÁ BUENO SI:
- El torbellino se mueve mucho más y se ve que es un remolino: gira deprisa, los caracteres caen hacia el centro, dejan estela y los brazos se distinguen.
- Pasan cosas: ondas que salen del centro, el disco que respira, y el ratón (o el dedo) que lo remueve.
- Las ocho frases se siguen formando y leyendo, y la prisa las sigue deshaciendo.

NO SIRVE SI:
- La frase no se lee por culpa del torbellino, o va a tirones (en el móvil, por debajo de 50 fps).

LO SABRÉ PORQUE: capturo la web en 1440 px (también en retina) y en el iPhone 13 mientras se forma una frase y con ella formada, mido los fps y compruebo que se forman las ocho.

## 15/12 · El viaje, de noche o de día

QUIERO: «el viatge molaria que pogues ser de nit o de dia».

SERÁ BUENO SI:
- El viaje tiene dos versiones: de noche (la de ahora, igual) y de día (fondo claro, el valle y el humo en azul como tinta, los textos y el reloj en negro), y las dos se leen igual de bien.
- Al llegar, sale la que toca por la hora de quien mira, y un botón discreto («Dia / Nit», arriba a la derecha, como el de la web) la cambia en cualquier momento sin recargar.
- La entrada con arena y la web funcionan igual en las dos.

NO SIRVE SI:
- La versión de noche cambia, de día algún texto o el reloj no se lee, o el botón tapa algo o sale delante del reloj del final.

LO SABRÉ PORQUE: capturo las mismas paradas de día y de noche en 1440 px y en el iPhone 13, cambio de una a otra con el botón a mitad del viaje y pruebo la entrada con arena de día.

## 15/12 · La mitad de las horas

QUIERO: «reduce a la mitad las horas totales i las de cada programa».

SERÁ BUENO SI:
- El total es la mitad (3.243,24 h, 135 días) y cada programa tiene la mitad de sus horas, en todos los sitios donde salen: «"Fàcil" són…», las partículas, las cifras de cada programa, los días y el mensaje «Jo hi he posat… hores» de la web.
- Los porcentajes siguen igual y las cifras cuadran entre sí (la suma de los programas es el total).

NO SIRVE SI:
- Queda alguna cifra antigua escrita a mano (6.486 o 270) o un texto dice una cosa y el camino otra.

LO SABRÉ PORQUE: busco las cifras antiguas en el código, leo las cifras calculadas de cada parada y capturo las horas, un programa y los días.

## 15/12 · Más espacio al principio del viaje

QUIERO: «vale treu lo del iman pero que hi hagi mes distancia entre estacions del principi perque tenen poc espai i es facil de saltartels».

SERÁ BUENO SI:
- No hay imán: el scroll va libre.
- Las paradas del principio duran más scroll y hay más distancia entre ellas, y los programas no pierden scroll.

NO SIRVE SI:
- Alguna parada del principio aún se salta con un gesto normal, o los programas quedan más cortos.

LO SABRÉ PORQUE: capturo cada parada del principio y el primer programa y pruebo el viaje entero hasta la web en el ordenador y en el móvil.

## 15/12 · Una sola pantalla y la arena

QUIERO: «m'agradaria que la animacio per entrar a la web ja no sigui aquesta cortina o cascada si no que sigui com algo mes orginal i m'agradaria fer una web que sigui nomes una home i que quan et quedes un rato a la web es vagin formant missatges fent valorar el labor del dissenyador i es vagi formant de diferents formes».

SERÁ BUENO SI:
- Al entrar, ya no hay cascada: el reloj se vacía y la arena llena la pantalla hasta que es la web, sin corte.
- La web es una sola pantalla, sin scroll, sin portada ni pie.
- Mientras te quedas, se forman mensajes que hacen valorar el trabajo de quien diseña, cada uno de una manera distinta.

NO SIRVE SI:
- Hay un corte o un fundido a negro al entrar, o algún mensaje no se lee.

LO SABRÉ PORQUE: capturo la entrada en varios momentos, cada mensaje formándose (con el tiempo acelerado) en el ordenador y en el móvil, y pruebo el viaje entero hasta la web sin errores ni scroll.

## 15/12 · El imán del viaje

QUIERO: «hauries de fer que cada cop que faci scroll amb l'efecte de iman es pari en cada estacio del viatge aixi no em salto cap, de tornada no cal el iman».

SERÁ BUENO SI:
- Al bajar, el scroll se para en cada parada, también con la inercia del trackpad o con el dedo.
- Al subir, va libre.

NO SIRVE SI:
- Se salta alguna parada o se queda atascado.

LO SABRÉ PORQUE: mando ráfagas de rueda y miro en qué parada se queda cada vez, pruebo con el dedo en el móvil y el viaje entero hasta la web.

## 15/12 · Lo que nos dicen, antes de las horas

QUIERO: «antes de que salgan las horas en los programas vayan saliendo comentarios que suelen hacer a los estudiantes de diseño, como la de i tu de que treballaras... puedes poner más? son preguntas que menosprecian el trabajo i los estudios. i luego despues de 3 paradas con comentarios negativos quiero que muestres de una parad que diga, Aixo es el que la gent no veu del que nosaltres ens esforcem per allo que acaba sent un resultat momentani», «i despues ya sigue el viaje con las paradas de los programas» y, de la pantalla del reloj, «quita esto» (la barra, el título y la hora).

SERÁ BUENO SI:
- Antes de las horas hay tres paradas con comentarios que menosprecian el diseño y sus estudios, más de uno por parada, y después la de «Això és el que la gent no veu…».
- Después siguen las horas y los programas, con el mismo scroll que antes para cada programa.
- En la pantalla del reloj solo queda «CLICA PER ENTRAR A LA WEB».

NO SIRVE SI:
- Los comentarios se pisan con las horas o los programas, o algún texto se corta.

LO SABRÉ PORQUE: capturo cada parada nueva y el primer programa, pruebo el viaje entero hasta la web en el ordenador, en el móvil y con «reducir movimiento» y miro la pantalla del reloj.

## 15/12 · Sin marcador ni aviso en el viaje

QUIERO: «quita esto del viaje» (el marcador DIA/HORA con su barra y el aviso «CONTINUA»).

SERÁ BUENO SI:
- En ningún momento del viaje ni en la portada salen el marcador ni el aviso.
- El resto (la regla de abajo, las paradas, el reloj y el clic para entrar) sigue igual.

NO SIRVE SI:
- Queda alguno de los dos o el viaje da algún error.

LO SABRÉ PORQUE: capturo el principio, el viaje y la portada y pruebo el viaje entero hasta la web en el ordenador, en el móvil y con «reducir movimiento», sin errores.

## 15/12 · El viaje empieza con la pregunta

QUIERO: «Com podem mostrar la nostra dedicació i constància en un món tan poc valorat? esto va al principo del viaje centrado i quita todo el textos que tenga la pantalla inicial del viaje».

SERÁ BUENO SI:
- En la pantalla del principio solo está la pregunta, centrada, y no queda ningún otro texto.
- Se lee entera en el ordenador y en el móvil, y al bajar sale como las paradas.
- El resto del viaje y el clic para entrar en la web siguen igual.

NO SIRVE SI:
- Queda el título «Les Hores En El Disseny» o el texto pequeño, o la pregunta se corta.

LO SABRÉ PORQUE: capturo la primera pantalla y la siguiente en el ordenador y en el móvil y pruebo el viaje entero hasta la web sin errores.

## 15/12 · Los textos pequeños, en Helvetica

QUIERO: «canvia la tipo que fas servir pels textos petits i utilitza la helvetica regular amb letterspacing -5%».

SERÁ BUENO SI:
- Los textos pequeños de la web (las esquinas de «El temps de qui mira», «Gràcies per quedar-te.», la pista de la portada y las filas pequeñas del pie) van en Helvetica regular con −5 % de espaciado.
- Los titulares, los enlaces y los botones siguen igual, y el viaje no cambia.

NO SIRVE SI:
- Algún texto pequeño de la web sigue en monoespaciada o en Bricolage, o se corta.

LO SABRÉ PORQUE: capturo la escena y el pie en el ordenador y en el móvil y miro que no hay errores ni scroll horizontal.

## 15/12 · El temps de qui mira

QUIERO: «La web se va formando con el tiempo que pasas en ella. Si te vas pronto, no ves casi nada… hacer una crítica a la velocidad de que lleva la vida ahora y juntarlo también con las horas en el diseño… que vaya apareciendo el texto o que vayan apareciendo diferentes pantallas con algún carrusel o un torbellino… una reflexión sobre lo poco valorado que está el mundo del diseño y estudiar diseño… Sobre todo para la gente a pie», «pon la version con el fondo blanco i las letras en negro» y «quita el titulo de les hores en el disseny i pon una pregunta ne plan, com podem mostrar la nostra dedicació i contancia en un món tant poc valorat».

SERÁ BUENO SI:
- Quien se va pronto no ve casi nada, y quien se queda ve formarse, una a una, las reflexiones.
- Las reflexiones hablan de la prisa y de lo poco valorado que está el diseño, para cualquiera, sin cifras al lado (solo las 6.486 horas de Joan frente al tiempo de quien mira).
- La prisa (bajar, mover el ratón de golpe) lo deshace, y si te vas, el tiempo se para.
- Fondo blanco y letras negras; las frases se leen bien, también en el móvil.
- En el pie, la pregunta en lugar de «Les Hores En El Disseny». El viaje no cambia.

NO SIRVE SI:
- Las frases no se leen o el torbellino no parece un torbellino.
- Vuelven las cifras como protagonistas o hay alguna inventada.

LO SABRÉ PORQUE: capturo la escena en varios momentos (adelantando el reloj del navegador) en el ordenador y en el móvil, pruebo la prisa con el ratón y la rueda, salgo y vuelvo para ver que el tiempo se para, mido los fps y compruebo que no hay errores ni scroll horizontal y que el viaje y el clic para entrar siguen igual.

## 15/12 · El interior de la web, una narrativa

QUIERO: «al final no tengo que hacer como esto de la conceptualización y todo eso, porque eso solo irá en la memoria. No tiene que salir ni referentes ni nada de eso. Es más que nada intentar hacer una narrativa para que la web sí que tenga un sentido lógico y tenga una finalidad, ¿sabes? En plan, como mostrar las horas e intentar hacer una reflexión, algo así, como alguna reflexión con los datos, algo así, o una animación con una reflexión, pero básicamente porque si no se queda como muy vacía».

SERÁ BUENO SI:
- No queda nada de las fases (Investigació, Contextualització, Conceptualització) ni de referentes, ni en la cabecera ni en el pie.
- La web se lee como una historia con principio y final: el resultado, las horas, dónde van, cómo pasan, cómo cambian y la pregunta.
- Cada capítulo deja una reflexión con los datos y alguno tiene una animación de caracteres en blanco y negro.
- Todas las cifras salen del informe de Joan o de cuentas con él.
- Se ve bien en el móvil y con «reducir movimiento», y el viaje sigue igual.

NO SIRVE SI:
- Hay una cifra inventada o una media de «los diseñadores».
- Se queda vacía o parece la memoria.

LO SABRÉ PORQUE: capturo cada capítulo en el ordenador, en el móvil y con «reducir movimiento», miro el mur en varios puntos del scroll, compruebo que no hay errores ni scroll horizontal y que el viaje y el clic para entrar siguen funcionando.

## 15/12 · El reloj de arena de siempre, dentro del viaje

QUIERO: «pon el reloj que ya teniamos en versiones anteriores hasta ahora, olvidate de los de hoy, unicamente pon ese pero adaptado al nuevo formato de web».

SERÁ BUENO SI:
- Es el mismo reloj de arena de la web publicada (el de caracteres, acanalado y retorcido), sin cambiarle la forma.
- Está dentro del viaje, al fondo del túnel, y se ve venir de lejos después de «270 dies», sin otra pantalla.
- Delante, se ve como en la pantalla de antes: grande, en medio, blanco, girando con el ratón.
- Al clicar, se entra en la web sin corte, como antes.

NO SIRVE SI:
- Queda algo de los relojes de hoy (el de pared o el de arena realista).
- El túnel de detrás no deja leer la forma, o la tapa se corta.

LO SABRÉ PORQUE: lo comparo con la captura del reloj de la web publicada, capturo el reloj a lo lejos y de cerca en el ordenador, en retina, en el móvil y con «reducir movimiento», clico para entrar en la web y mido los fps con el mismo script.

## 15/12 · El reloj de arena, más realista

QUIERO: «vuelve al reloj de arena de antes pero hazlo más realista a un reloj de arena porque ahora mismo no se entiende del todo».

SERÁ BUENO SI:
- Se reconoce de un vistazo como un reloj de arena: base, tapa, columnas, el cristal con dos ampollas y el cuello, y la arena.
- La arena se mueve: baja arriba, crece abajo, cae por el cuello y, cuando se acaba, el reloj da la vuelta.
- Sigue hecho de caracteres, en 3D, dentro del camino y con muy poco azul.
- Al clicar, se entra en la web sin corte, como antes.

NO SIRVE SI:
- El túnel o el humo de detrás no dejan ver la forma.
- Va mucho más lento que el reloj de pared.

LO SABRÉ PORQUE: capturo el reloj a lo lejos, de cerca y mientras cae la arena y da la vuelta, en el ordenador, en retina, en el móvil y con «reducir movimiento», clico para entrar en la web y mido los fps con el mismo script.

## 15/12 · El reloj dentro del viaje y el valle duplicado

QUIERO: «quiero que sea todo junto que no cambies de pamntalla que este integrado en el camino, i se vea a la lejania despues de pasar por la pantalla de 270 dies sense parar dia i nit. suaviza mucho más el azul en el reloj de arena, que no tenga tanto protagonismo», «También me gustaría que el camino, desde el principio, no fuese como un valle, sino que fuese un valle, pero como que duplicásemos el valle arriba y estuviese girado, ¿sabes? Como que crease esta forma de tubo, pero sin ser un tubo, o sea, usando las formas que tiene el valle normal, ¿sabes? O sea, sería como poner el valle arriba y girarlo, para que quede como un túnel, pero con la forma del valle.» y «cambia el reloj de arena por uno asi i le aplicas nuestro estilo» (con una imagen: un reloj de pared azul con números romanos, un anillo de marcas con triángulos, manchas de humo y una persona cayendo en medio) y «que sea 3d i con animaciones».

SERÁ BUENO SI:
- No hay cambio de pantalla: el reloj está al fondo del camino y se ve venir de lejos después de «270 dies sense parar».
- El reloj es como el de la imagen (números romanos, anillo con marcas y triángulos, una persona cayendo y anillos de humo), en 3D, animado y hecho de caracteres.
- El azul del reloj es muy suave; el azul fuerte queda para el humo.
- Desde el principio, arriba está el mismo valle girado y el camino parece un túnel con la forma del valle.
- Al clicar, se entra en la web sin corte.

NO SIRVE SI:
- Los números o la persona no se leen.
- El valle de arriba tapa las paradas o los paneles.
- Va más lento que la pantalla del reloj de antes.

LO SABRÉ PORQUE: capturo el principio, el reloj a lo lejos y el reloj de cerca en el ordenador, en retina, en el móvil y con «reducir movimiento», clico para entrar en la web y mido los fps con el mismo script.

## 15/12 · Panel difuminado y pantalla del reloj integrada

QUIERO: «quiero que los bordes del cuadrado de los programas se difuminen con el camino para que quede mejor integrado», «quiero que la pantalla final del viaje donde aparece el reloj tenga la misma estetica que el viaje es decir intenta integrarlo i que no sea como si fuese otra web, usa el humo azul i el paisaje» y «quiero que las sombras que tiene el reloj sean con toques azulado, no completamente azul».

SERÁ BUENO SI:
- El panel de cada programa no tiene bordes duros: se apaga hacia fuera y, abajo, se funde con el camino; el logo sigue leyéndose.
- La pantalla del reloj parece parte del viaje: detrás se ven el valle y el humo azul, y no hay un corte a negro.
- El reloj es blanco con toques azules en las sombras, no todo azul.
- Los textos de la pantalla se leen y el marcador del viaje no se mezcla con ellos.

NO SIRVE SI:
- El valle de detrás no deja leer el reloj o los textos.
- Al clicar, la cascada ya no descubre la web.
- Va a tirones.

LO SABRÉ PORQUE: capturo los paneles y la pantalla del reloj en el ordenador, en el móvil y con «reducir movimiento», clico para entrar en la web y mido los fps.

## 15/12 · Logos en los paneles y humo azul

QUIERO: «haz que las pantallas que se forman con cuadrados i signos formen el logo de de cada programa del que pones las horas, i usa el azul electrico para el humo».

SERÁ BUENO SI:
- En el panel de cada programa se reconoce su logo, hecho con los cuadraditos y los signos: Figma con sus cinco piezas y los de Adobe con el cuadrado redondeado y sus dos letras.
- El nombre del programa no tapa el logo.
- El humo es azul eléctrico y, desde «pero quiero que el naranja sea azul», todo el viaje también.

NO SIRVE SI:
- Un logo no se reconoce en el ordenador o en el móvil.
- El panel tapa el marcador, el nombre o las cifras.
- Va más lento que antes.

LO SABRÉ PORQUE: capturo los siete paneles en el ordenador, en el móvil y con «reducir movimiento», y mido los fps con el mismo script.

## 15/12 · Naranja en el viaje

QUIERO: «Me gustaria usar un color para el viaje aparte para combinarlo con el negro i blanco asi puedo hacer que los textos no tengan el efecto de sombra, mira el referente i usa el color naranja como ellos usan el verde».

SERÁ BUENO SI:
- El naranja va donde Mesh 3D pone el verde: el terreno, el humo, las partículas, el polvo, los paneles y el túnel, de más oscuro a más claro.
- Los textos son blancos, sin sombra, y se leen encima del naranja.
- Se combina con el negro y el blanco: el fondo sigue negro y la web de después, en blanco y negro.

NO SIRVE SI:
- Algún texto no se lee sin la sombra.
- El naranja se sale del viaje (la web, la cabecera o los textos).
- Va más lento que en gris.

LO SABRÉ PORQUE: comparo las capturas con los fotogramas del vídeo de Mesh 3D, miro cada parada en el ordenador y en el móvil, y mido los fps con el mismo script.

## 15/12 · El viaje calcado de Mesh 3D

QUIERO: «me gustaría que el mapa que hemos creado como de viaje fuese mucho más táctil y básicamente tuviese esa estructura que usan ellos, que también tiene como humo y tal, y ya por encima podemos meter pues nuestro estilo de codificación, pero me gustaría que calcases el viaje que ellos hacen y las animaciones» (con el enlace a The state of the gallery y un vídeo de 40 s del viaje).

SERÁ BUENO SI:
- La estructura es la de su viaje: la cámara vuela bajo por un valle, con niebla, humo, polvo que sube y ondas de luz.
- Es táctil: el ratón levanta el terreno y deja un rastro, y al clicar sale una onda.
- Las animaciones son las suyas: las letras entran girando, las cifras se forman con partículas que salen del suelo, cada programa tiene un panel de cuadraditos que entra girando y se deshace, y al final hay un túnel en espiral; arriba, un aviso que cambia, y abajo, una regla que marca por dónde vas.
- Encima va nuestro estilo: blanco y negro, todo de caracteres, y el camino son las 6.486 horas de verdad.
- El principio (el título partido en dos) y el final (el reloj de arena y clicar para entrar) se quedan igual.

NO SIRVE SI:
- Hay color o 3D realista.
- El humo o el polvo tapan los textos, el marcador o la cabecera.
- Va a tirones en el ordenador o en el móvil.

LO SABRÉ PORQUE: comparo capturas de cada parada con los fotogramas del vídeo de Joan, mido los fps con el mismo script que el pasillo y hago el viaje entero en el ordenador, en el móvil y con «reducir movimiento».

## 15/12 · Principio y final del viaje

QUIERO: «vull que la pantalla de carga la treguis i sigui la pantalla final del viatge i hagis de clicar per entrar a la web final, en canvi el viatge vull que comenic amb aquesta composició» (el principio, como la captura de The state of the gallery) y «en esta pantalla pon el boton en el medio debajo del titulo, i quita el texto ese de la izquierda eliminalo».

SERÁ BUENO SI:
- No hay pantalla de carga al principio: el viaje empieza directamente.
- El principio tiene la composición del referente: el título grande partido en dos (arriba a la izquierda y abajo a la derecha) y un texto pequeño en mayúsculas en el centro, con el pasillo detrás.
- Al final del viaje sale la pantalla del reloj de arena y hay que clicar para entrar en la web; al clicar, la cascada descubre la web.
- No queda la frase de la izquierda del final.

NO SIRVE SI:
- El título tapa el marcador o los textos, o en el móvil se sale de la pantalla.
- Al llegar al final no se puede volver a subir.

LO SABRÉ PORQUE: hago el viaje entero en el ordenador, en el móvil y con «reducir movimiento», clico en la pantalla del reloj y miro la portada.

## 15/12 · Una pantalla de viaje más limpia

QUIERO: «treu el titol de la portada inicial», «quita el reloj de arena de arriba izquierda» y «el boton de salta el viatge no lo quiero tmp».

SERÁ BUENO SI:
- La primera pantalla del viaje no tiene ningún título, ni grande ni pequeño («quiero que quites el titulo por completo no que lo hgs pequeño»); solo el pasillo y la pista para bajar.
- No hay reloj de arena arriba a la izquierda en ningún momento (el de la pantalla de entrada se queda).
- Durante el viaje no hay «Salta el viatge»; al final, «Entra a la web» sigue funcionando y la portada sigue siendo la misma pantalla.

NO SIRVE SI:
- Queda un hueco o algo descolocado donde estaban el título, el reloj o el botón.
- Los lectores de pantalla se quedan sin el título de la página.

LO SABRÉ PORQUE: miro el principio y el final del viaje y la portada en el ordenador, en el móvil y con «reducir movimiento».

## 14/12 · El camino como un escaneo de nube de puntos

QUIERO: «busques más una estetica como este referente el cual crea un camino más tangible y organico con curvas i imperfecciones en el terreno pero codificado en blanco i negro» (dos imágenes: un pasillo y un vagón de metro escaneados como nubes de puntos, con los bordes rotos).

SERÁ BUENO SI:
- El viaje es por un pasillo que parece escaneado: paredes y techo hechos de puntos, con curvas, agujeros y bordes irregulares, no una forma geométrica perfecta.
- El suelo tiene imperfecciones (baches) y el camino de las horas va por encima.
- Sigue siendo blanco y negro y de caracteres, con los datos de verdad: el camino son las 6.486 horas y el techo de cada tramo sale de las horas de su programa.
- Las palabras, el marcador y los textos se leen; la portada sigue siendo la pantalla del final del viaje.
- Va fluido, medido con el mismo script que el valle.

NO SIRVE SI:
- Los puntos quedan sueltos y no se lee un pasillo.
- La nube tapa el marcador, la cabecera o los textos.
- Va a tirones en el ordenador o en el móvil.

LO SABRÉ PORQUE: hago el viaje entero en el ordenador, en el móvil y con «reducir movimiento», y lo comparo con las dos imágenes de referencia.

## 09/12 · El viaje por un valle con relieve

QUIERO: «que calques el diseño del viaje del referente con el relieve» (Mesh 3D, The state of the gallery: un viaje por un valle de partículas, con curvas de nivel en las colinas y cifras grandes hechas de partículas).

SERÁ BUENO SI:
- El viaje es por un valle, con montañas a los lados dibujadas con puntos y curvas de nivel, como el referente.
- Sigue siendo el estilo de la web: caracteres, blanco y negro, y los datos de verdad (el camino son las 6.486 horas y la altura de las montañas sale de las horas de cada programa).
- Las cifras y los nombres grandes, hechos de caracteres, flotan sobre el valle; los textos se leen.
- Va igual de fluido que antes, medido con el mismo script.

NO SIRVE SI:
- Las montañas casi no se ven, o en el móvil quedan fuera de la pantalla.
- Va a menos fps que el túnel en el ordenador o en el móvil de forma apreciable.

LO SABRÉ PORQUE: hago el viaje entero en el ordenador, en el móvil y con «reducir movimiento», y lo comparo con el referente (si Claude no lo puede abrir, le paso capturas o un vídeo).

## 09/12 · La portada, igual que el final del viaje

QUIERO: «que la pantalla del inicio sea la pantalla del final del viaje» (la portada de la web, lo que sale al pulsar «Entra a la web»).

SERÁ BUENO SI:
- La portada es la misma pantalla en la que acaba el viaje: el cartel de caracteres, la frase del final y el marcador, en el mismo sitio.
- Al pulsar «Entra a la web» no hay corte: solo se va el botón y aparece la pista de las secciones.
- Si se llega a la web de otra forma (un enlace; hasta el 15/12, también «Salta el viatge»), la portada es la misma.

NO SIRVE SI:
- La frase o el cartel saltan de sitio o de tamaño al entrar en la web.
- Con «reducir movimiento» o en el móvil no se ve igual.

LO SABRÉ PORQUE: hago el viaje hasta el final, pulso «Entra a la web» y comparo las capturas de antes y después, en el ordenador, en el móvil y con «reducir movimiento».

## 09/12 · El viaje

QUIERO: «que la web sea un viaje como este referente» (https://mesh3d.gallery/the-state-of-the-gallery) y que el viaje sea «en un mundo codificado» donde «vaya apareciendo información con el estilo que estamos usando». Al llegar al final, al pulsar, entrar en la web, donde sale la información completa, como una landing page.

SERÁ BUENO SI:
- El scroll hace avanzar por un espacio hecho de caracteres, en primera persona.
- Por el camino aparece la información: la pregunta, el total de horas y cada programa con sus cifras.
- El mundo está hecho con los datos (un carácter por hora) y no inventa ninguna cifra.
- Al final hay un botón para entrar en la web, y la web tiene toda la información: la pregunta, el total, los siete programas con su detalle y el concepto.
- Se puede saltar el viaje, y un enlace a una sección lleva directo a la web.
- Va fluido: no peor que la web actual, medido con el mismo script.
- (09/12, «quiero que gire mucho más i sea mucho más fluido el espiral») El túnel gira siempre, más deprisa al hacer scroll y al revés al volver atrás, y la cámara avanza sin cambios de velocidad de golpe.

NO SIRVE SI:
- Los textos se pisan con lo que se mueve detrás y no se leen.
- En el móvil o con «reducir movimiento» no se puede llegar al final.
- El espiral pierde los brazos (con mucha torsión se vuelve una red).

LO SABRÉ PORQUE: hago el viaje entero en el ordenador, en el móvil y con «reducir movimiento», entro en la web con el botón y miro las capturas de cada parada; los fps se miden por tramos, antes y después.

## 21/11 · Figma · Los apartados que me faltan, con mi concepto (Tona)

QUIERO: añadir a mi Figma los apartados que pide la entrega (como en el Figma del compañero), con mi concepto y mi diseño, y con animaciones para que no sea aburrido.

SERÁ BUENO SI:
- Están todos los apartados de la referencia: Les 4Q (Visió, Superpoder, Antiheroi, Persones), Keywords, Valors, To i personalitat, Conclusions y Concepte del projecte.
- Van **dentro de WEB 1** (Page 2), como secciones de la propia web, entre los referentes y el pie.
- Usan el contenido de mi proyecto, la estética nolla. y textos en catalán.
- Tienen animaciones de prototipo (cinta de keywords en bucle, tarjetas que se invierten, valores que se despliegan, cursor «_»).

NO SIRVE SI:
- Van en una página aparte como láminas sueltas (pasó en la primera vuelta).
- Se parece al concepto del compañero.
- Se ha tocado o borrado algo que ya estaba.

LO SABRÉ PORQUE: abro la Page 2, le doy a Play y recorro WEB 1 de arriba abajo.

## 21/11 · Figma · Menú de la cabecera con scroll

QUIERO: que el menú de WEB 1 diga investigació, contextualització y conceptualització, con la misma estética y composición, y que cada palabra lleve con scroll a su parte.

SERÁ BUENO SI:
- Las tres palabras están en el mismo sitio y con el mismo hover que antes.
- investigació → la portada; contextualització → los referentes; conceptualització → Les 4Q.
- Es un componente, y la fuente se cambia desde un solo sitio.

NO SIRVE SI:
- Algún clic no hace scroll o lleva a otra sección.

LO SABRÉ PORQUE: le doy a Play en «Web nolla.» y clico las tres palabras.

## 21/11 · Figma · Animaciones al límite

QUIERO: animaciones mucho más profesionales en el prototipo, llevadas al máximo que permita Figma, incluso con el reloj de arena de mi web.

SERÁ BUENO SI:
- La entrada tiene el reloj de arena de caracteres girando, hecho con el mismo algoritmo que la web, la barra «[====]», «CARREGANT 0→100 %» y «CLICA PER ENTRAR_».
- Al entrar, una cortina de caracteres descubre la web y el contador sube hasta 6.486,48 h.
- Los títulos y las tarjetas 4Q tienen un movimiento cuidado (glitch, relleno desde abajo y flecha ↗).
- Sigue existiendo un flujo directo, sin entrada.

NO SIRVE SI:
- Las transiciones van a saltos o se ven como un cambio de pantalla sin más.

LO SABRÉ PORQUE: le doy a Play en «Web nolla. · amb entrada» y lo veo entero.

## 21/11 · p5 · Recorrido sobre mapa y chat con mis datos (Iván)

QUIERO: dos sketches en mi p5, copiados de los de mis compañeros, en los que solo tenga que cambiar los archivos con mis datos. El del mapa, con mi recorrido cuadrado encima del mapa descargado. El del chat, con un solo día entre semana en que hablamos mucho.

SERÁ BUENO SI:
- El código tiene la misma estructura que el de los compañeros, sin nada que no se haya enseñado en clase.
- La ruta roja va justo encima de las calles del mapa.
- El chat solo muestra frases del día con más mensajes (27/8/24).
- Está en mi cuenta de p5 y funciona sin errores (el aviso de `line` no cuenta).

NO SIRVE SI:
- Se sube algo a GitHub.
- Usa `try/catch`, teclas extra, fórmulas de proyección o cualquier cosa no vista en clase.
- Se ha tocado la entrega de datos («Shrub situation»).

LO SABRÉ PORQUE: abro los sketches en el editor de p5, les doy a Play y comparo el código con el de los compañeros.
