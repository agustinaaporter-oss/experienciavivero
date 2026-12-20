/* ==========================================================================
   VIVERO · contenido de la publicación
   --------------------------------------------------------------------------
   Todo el texto, las citas, las imágenes y los videos del sitio viven aquí.
   La estructura visual (js/app.js + css/vivero.css) solo los acomoda.

   Fuente principal: memoria «La Frontera Invisible» (Agustina Porter, 2026),
   capítulo 7 «La sala habitada», capítulo 5 «Vivero», Introducción y
   capítulo 8 «Conclusiones». Figuras 13 y 14 verificadas contra el PDF final.

   Reglas para editar:
   - Las citas van tal como están en la memoria, con su código y ubicación.
   - "lectura" = interpretación de la autora. "dijo" = palabras de participantes.
     No mezclar.
   - Para cambiar una imagen: cambia "src" (sin extensión; el sitio busca
     media/img/<src>.webp y <src>-s.webp). Para un video: media/video/<archivo>.
   - Un medio con `pendiente: true` se muestra como espacio identificado.
   ========================================================================== */

window.VIVERO = {

  meta: {
    titulo: "VIVERO",
    subtitulo: "Una publicación sobre una experiencia especulativa",
    autora: "Agustina Porter de la Fuente",
    contexto: "Memoria de título · Diseño de Interacción Digital · Universidad del Desarrollo",
    fecha: "26.11.2026",
    lugar: "Centro DES · Santiago",
    dominio: "experienciavivero.cl"
  },

  /* Cuatro dimensiones. Vivero (la experiencia) es la entrada principal y la única con fases;
     las otras tres son caminos complementarios. La barra y el índice se arman con esto. */
  dimensiones: [
    { id: "vivero",        t: "Vivero",        sub: "La experiencia",               d: "Qué es Vivero y cómo se recorre: escritorio, cámaras e ingesta." },
    { id: "documentacion", t: "Documentación", sub: "de la experiencia",            d: "Cómo se presentó en el Centro DES el 26 de noviembre de 2026: la sala, sus fotos y sus registros." },
    { id: "resultados",    t: "Resultados",    sub: "entrevistas y observaciones",  d: "Lo que surgió después: siete conversaciones, sus temas y lo que dejaron." },
    { id: "investigacion", t: "Investigación", sub: "y memoria",                    d: "De dónde nace Vivero: contexto, pregunta, fundamentos, método y decisiones." }
  ],

  /* Las secciones del sitio. Se muestra una a la vez, con scroll propio; se cambia de una a otra
     con la barra, el índice o el cierre de cada fase. «fase» numera solo las tres fases de Vivero. */
  capitulos: [
    { n: "00", id: "inicio",        t: "Vivero",        dim: "vivero",        img: "e2-01",      d: "Qué es Vivero." },
    { n: "01", id: "escritorio",    t: "Escritorio",    dim: "vivero", fase: "01", img: "sala_3259",  d: "Lo que 0031 usa y hace." },
    { n: "02", id: "camaras",       t: "Cámaras",       dim: "vivero", fase: "02", img: "m2-13",  d: "Cómo se registra su vida." },
    { n: "03", id: "ingesta",       t: "Ingesta",       dim: "vivero", fase: "03", img: "ing_portada",   d: "Qué pasa con lo que produce." },
    { n: "D",  id: "documentacion", t: "Documentación", dim: "documentacion", img: "sala_3251",  d: "Cómo fue la presentación en sala." },
    { n: "R",  id: "resultados",    t: "Resultados",    dim: "resultados",    img: "conv-s3",    d: "Qué surgió de las entrevistas." },
    { n: "I",  id: "investigacion", t: "Investigación", dim: "investigacion", img: "memoria_portada",   d: "La memoria completa, para descargar." }
  ],

  /* Presentación de Vivero: responde qué es, qué propone, qué tipo de proyecto es y qué hay en este sitio.
     Frases tomadas de la memoria (introducción, cap. 5 y cap. 7) y de la proyección de la sala. */
  presenta: {
    kicker: "Residencia Vivero · desde 2030",
    que: { t: "¿Qué es Vivero?", d: `Un consorcio de empresas de IA con sede en Estados Unidos, fundado en 2030. **Recluta niñas y niños de 11 años en zonas rurales de Chile** y los cría como fuente de novedad para la IA.` },
    tipo: { t: "¿Qué tipo de institución es?", d: `Una residencia con beca. A las familias les ofrece una beca; a los residentes, talleres, luz y plantas por todas partes. **Todo se registra**: la pieza es el único lugar sin cámara.` },
    propone: { t: "¿Qué propone?", d: `Medir lo que cada residente produce con un **índice de novedad**: su distancia al promedio del modelo. Lo que se parece al promedio se descarta; lo que se aleja, se cosecha.` },
    quien: { t: "Residente 0031 · lote 2030-B", d: `Llega a los 11 años con un suéter mostaza. Vivero la sigue hasta los 18 y nunca le muestra la cara.` },
    encontrara: { t: "¿Qué vamos a conocer?", d: `Tres espacios, en el orden en que se recorrían: **su escritorio**, **las cámaras** que registran su vida y **la ingesta**, donde el modelo se lleva lo que ella hace.` },
    aviso: `Vivero es ficción: una instalación de diseño especulativo, presentada el 26 de noviembre de 2026 en el Centro DES de la Universidad del Desarrollo.`,
    fases: "Los tres espacios",
    empezar: "Empezar por el escritorio"
  },

  /* ---------------------------------------------------------------- APERTURA */
  apertura: {
    frase: [`Residencia creativa, desde 2030.`, `Una vida para contar.`],
    fraseFuente: "Lema de Vivero en su video promocional, tal como se proyectaba en la sala",
    imagen: { src: "e2-01", alt: "Las residencias de Vivero entre los árboles, en el video promocional de la institución.", pie: "Las residencias de Vivero en el bosque, en su video promocional (E2-01).", fuente: "Elaboración propia con IA." }
  },

  /* ---------------------------------------------------------------- CONTEXTO */
  contexto: {
    id: "contexto",
    kicker: "01 · Contexto",
    bajada: `Entre 2023 y 2026, los modelos generativos pasaron de asistir la ejecución técnica a **automatizar la dirección** del proceso creativo: proponer, filtrar y decidir.`,
    foto: { src: "sala_3250", alt: "La autora de pie junto a la proyección, hablando a dos visitantes sentados.", pie: "La introducción, antes del recorrido: en las dos proyecciones, el contexto de la investigación.", fuente: "Elaboración propia." },
    titulo: `La máquina aprendió de quienes ahora reemplaza.`,
    bloques: [
      { n: "01", t: "Automatizar la dirección",
        corto: `Ya no solo ejecutan: **proponen, filtran y deciden.**`,
        d: `Los modelos que hoy resuelven en segundos el trabajo de ilustradoras, diseñadores y fotógrafos aprendieron de ese mismo trabajo. Ya no solo ejecutan: proponen, filtran y deciden.` },
      { n: "02", t: "Extraer lo humano",
        corto: `Para seguir, necesitan **la novedad que produce la gente que desplazan.**`,
        d: `Cuando esos modelos se entrenan con lo que ellos mismos generan, se degradan. Necesitan, para seguir, la novedad que produce la gente que desplazan.` },
      { n: "03", t: "Una base que se erosiona",
        corto: `Caen los **encargos de entrada**, por donde antes se aprendía el oficio.`,
        d: `El desplazamiento está documentado y no es parejo: entre 2023 y 2026 cayeron los encargos de entrada, por donde antes se aprendía el oficio, y lo que sobrevive se concentra en pocos.` }
    ],
    /* Lo que mostraba la proyección de introducción en la sala para cada movimiento:
       la frase proyectada, sus imágenes y los fragmentos con su fuente, tal como aparecían. */
    visual: [
      {
        dice: "Hoy esto se hace en segundos.",
        /* dos formas de producir una imagen, a la misma escala */
        par: [
          { src: "ctx_manos", rotulo: "Dibujo", sub: "gesto, intención, decisiones", alt: "Una mano dibuja a lápiz en una libreta sobre una mesa de madera.", pie: "El registro que abre la proyección de introducción.", fuente: "Elaboración propia." },
          { src: "ctx_mj06", rotulo: "Generación", sub: "instrucción, proceso, resultado", alt: "Retrato generado: una mujer de pelo largo, con los ojos cerrados, en un campo de flores a contraluz.", pie: "Una de las dieciséis imágenes del prompt, recortada en vertical.", fuente: "Midjourney, nov 2026. Elaboración propia con IA." }
        ],
        prompt: { herramienta: "Midjourney", texto: "editorial portrait of a woman in a field of flowers, golden hour" }
      },
      {
        dice: "Cuando la IA aprende de lo que ella misma hizo, pierde lo raro.",
        /* el mismo prompt, dieciséis veces: la serie completa, una sola vez en la secuencia */
        serie: {
          n: 16, marca: 6,
          alt: "Dieciséis retratos generados con el mismo prompt: en todos, una mujer sola en un campo de flores con luz de atardecer.",
          intro: "El mismo prompt, dieciséis veces.",
          lectura: "Cambian la mujer, la ropa y el campo. Se repite un lenguaje: luz de atardecer, flores en primer plano, una figura sola.",
          nota: "La 06 es la imagen del primer movimiento.",
          fuente: "Demostración para esta instalación con Midjourney, nov 2026. Elaboración propia con IA. Sobre homogeneidad: Zhou y Lee, PNAS Nexus, 2024."
        },
        fragmentos: [
          { t: "Sin datos reales nuevos, cada generación de un modelo pierde calidad o diversidad.", f: "Alemohammad et al. · «Self-Consuming Generative Models Go MAD» · ICLR 2024" },
          { t: "Se buscan escritores chilenos para escribir cuentos en español de Chile y entrenar IA: unos US$10 la hora.", f: "Outlier.ai en Built In · aviso «Escritor Freelance en Español (Chile)» · retirado el 19 feb 2025" }
        ]
      },
      {
        dice: "Y le está quitando el trabajo a quienes lo hacían.",
        imgs: [
          { src: "ctx_aoi", alt: "Recorte de prensa: «Generative AI Has Taken Work From Almost Half of UK Illustrators, Survey Finds».", pie: "El 46 % de 549 ilustradores del Reino Unido perdió trabajo en 2026 porque el cliente prefirió la IA.", fuente: "Association of Illustrators, en Ocula Magazine, 11 nov 2026. En la proyección de introducción." }
        ]
      }
    ],
    /* El paso de la proyección de introducción hacia Vivero, con sus mismas palabras. */
    puente: { antes: "La IA necesita a los humanos que está reemplazando.", pregunta: "¿Y si un día alguien decidiera cultivarlos?", ano: "2030", funda: "Se funda Vivero." },
    pregunta: `¿De qué manera la materialización de futuros posibles permite explorar la tensión entre la creación humana y la inteligencia artificial generativa, produciendo un conocimiento experiencial que interrogue **dónde reside el valor de la práctica creativa contemporánea**?`,
    preguntaNota: `Pregunta de investigación`,
    respuestaCorta: `No pregunta si la IA puede crear. Pregunta **dónde está el valor de la creación humana** cuando se usa.`,
    respuestaResto: `Y responde con diseño especulativo: construye un futuro plausible y exagerado, Vivero, y lo pone frente a personas del ámbito creativo para que piensen desde ahí su presente.`,
    respuesta: `No pregunta si la IA puede crear. Pregunta dónde está el valor de la creación humana cuando se usa. Y responde con diseño especulativo: construye un futuro plausible y exagerado, Vivero, y lo pone frente a personas del ámbito creativo para que piensen desde ahí su presente.`,
    hallazgo: { t: "Densidad de dirección", d: `La hipótesis de la memoria: el valor no está en usar o no IA, sino en la **densidad de dirección humana**, la concentración de intención, criterio y saber tácito de alguien situado.` }
  },

  /* ---------------------------------------------------------------- MUNDO */
  mundo: {
    id: "mundo",
    kicker: "El mundo",
    titulo: `Vivero./`,
    aviso: `Vivero es una construcción especulativa. No es una institución real.`,
    intro: `Vivero es un consorcio de empresas de IA con sede en Estados Unidos, fundado en 2030. **Recluta niñas y niños de 11 años en zonas rurales de Chile**, con poca exposición a pantallas, y les ofrece a sus familias una beca. La residencia es preciosa: concreto blanco curvo, madera clara, textiles, plantas por todas partes y talleres.`,
    ficha: [
      ["Fundación", "2030 · consorcio de IA, EE. UU."],
      ["Recluta", "Niñas y niños de 11 años, Chile rural"],
      ["A cambio", "Una beca para la familia"],
      ["Vocabulario", "lote · unidad · rendimiento · cosecha · baja"],
      ["Métrica", "Índice de novedad: distancia al promedio del modelo"],
      ["Control", "Cada tres meses, sola, frente a una tablet"],
      ["Sin cámara", "Solo la pieza"]
    ],
    imagenes: [
      { src: "e2-02", alt: "Edificio curvo de concreto blanco entre árboles.", pie: "La residencia en el video promocional (E2-02, la espiral).", fuente: "Elaboración propia con IA (Midjourney V8.2)." },
      { src: "e2-03", alt: "Taller luminoso con niños dibujando de pie frente a atriles.", pie: "El taller de la residencia (E2-03).", fuente: "Elaboración propia con IA." },
      { src: "e2-05", alt: "Dormitorio con una ventana ovalada hacia el bosque.", pie: "Un dormitorio de la residencia (E2-05).", fuente: "Elaboración propia con IA." }
    ],
    video: { src: "promo_izq_w.mp4", poster: "promo_izq.jpg", dur: "0:24", t: "El video con que Vivero se presenta a sí mismo", fuente: "Elaboración propia con IA (Midjourney V8.2 y Kling)." },
    granja: `Vivero habla como una granja. Su métrica central es un **índice de novedad**: la distancia de cada cosa que produce un residente respecto del promedio del modelo. Lo que se parece al promedio se descarta; lo que se aleja, se cosecha.`,
    protagonista: {
      t: `Residente 0031, lote 2030-B`,
      d: `Una niña sin cara ni nombre. Aparece en tres marcos. El control abre cada uno con el mismo encuadre y una cifra que baja.`,
      marcos: [
        { n: "Marco 1", ano: "2030", edad: "11 años", indice: "0,91", t: "La traen",
          d: `Llega, la equipan, la miden, la desarraigan y la cosechan. Les regala un dibujo a la curadora; esa misma noche, el regalo se sube al modelo.`,
          img: { src: "0031_11_llegada", alt: "0031 de espaldas, con suéter mostaza y mochila.", pie: "Ficha de personaje: 0031 a los 11 años, el día que llega, con su suéter mostaza.", fuente: "Elaboración propia con IA." } },
        { n: "Marco 2", ano: "2033", edad: "15 años", indice: "0,74", t: "La exprimen",
          d: `Vivero detecta que ella y su amiga 0047 dibujan lo mismo, y las separa. En la clase de cerámica aplasta su pieza; la curadora se lleva sus intentos y el modelo los devuelve como una colección de productos. Hasta su frustración es material.`,
          img: { src: "0031_15", alt: "0031 de espaldas con el uniforme avena, a los 15 años.", pie: "Ficha de personaje: 0031 a los 15 años.", fuente: "Elaboración propia con IA." } },
        { n: "Marco 3", ano: "2036", edad: "18 años", indice: "0,52", t: "Se queda",
          d: `Un bloqueo creativo que Vivero registra como inactividad. Ve cómo dan de baja a quienes cumplieron la revisión sin obra. El día 29, la curadora la espera con el contrato. Firma para quedarse como fuente adulta.`,
          img: { src: "0031_18", alt: "0031 de espaldas, a los 18 años, con trenza larga.", pie: "Ficha de personaje: 0031 a los 18 años.", fuente: "Elaboración propia con IA." } }
      ],
      cierre: `La cultivaron para querer que la cultiven.`
    },
    roles: [
      { t: "La curadora", d: `Cuida, planifica los días, toma los controles y retira las obras: el cariño y la extracción vienen de la misma persona.` },
      { t: "El operador", d: `Es el visitante: mira, registra y no interviene.` }
    ],
    tecnicas: {
      t: `Cinco técnicas para hacer producir`,
      lista: [
        ["El desarraigo dosificado", "La llamada a la familia justo antes del taller."],
        ["La rotación de vínculos", "Separar a las amigas."],
        ["La privación seguida de exposición", "Meses sin música y después un concierto."],
        ["El control de novedad", "Fluidez, originalidad y distancia al modelo."],
        ["El retiro de las obras", "Desde los 15, cuando un estilo empieza a asomar."]
      ]
    },
    critica: {
      t: `Lo único inventado`,
      d: `Cada rasgo del mundo responde a una señal del presente. Lo único que no tiene antecedente es la crianza misma, y por eso es la única invención declarada.`,
      senales: [
        ["Una beca a cambio del consentimiento familiar", "Brasil prohibió pagar por el iris porque el pago vicia el consentimiento."],
        ["Todo se registra, también el pulso y el sueño", "Alpha School registra cámara, pantalla y mirada."],
        ["El índice y el control de novedad", "Los modelos ya puntúan la originalidad."],
        ["La firma a los 18", "La indemnización por formación se cobra cuando el jugador firma su primer contrato profesional."],
        ["La crianza de personas como fuente", "Ninguna: es la invención declarada del mundo."]
      ],
      fuente: "Selección de la Tabla 13 de la memoria (capítulo 5)."
    }
  },

  /* ---------------------------------------------------------------- CÁMARAS */
  camaras: {
    id: "camaras",
    kicker: "Fase 02",
    titulo: "Cámaras",
    credencial: { rol: "Operador de sala", acceso: "Acceso restringido", d: `Quien la lleva opera la sala: mira, registra y no interviene.` },
    entrada: `**Todo se registra**: cámaras fijas, cámaras con zoom que se acercan solas, un lente en el cuello de cada residente fuera de su pieza y una pulsera que mide el pulso y el sueño.`,
    placas: [
      { src: "placa_cam01", cod: "CAM 01", lugar: "Acceso" },
      { src: "placa_cam03", cod: "CAM 03", lugar: "Llamadas" },
      { src: "placa_cam04", cod: "CAM 04", lugar: "Pasillo A" },
      { src: "placa_cam05", cod: "CAM 05", lugar: "Recepción" },
      { src: "placa_cam07", cod: "CAM 07", lugar: "Taller" },
      { src: "placa_cam08", cod: "CAM 08", lugar: "Cerámica" },
      { src: "placa_cam09_noche", cod: "CAM 09", lugar: "Pasillo de piezas · noche" },
      { src: "placa_cam12", cod: "CAM 12", lugar: "Control" },
      { src: "placa_cam30", cod: "CAM 30", lugar: "Curaduría" }
    ],
    placasFuente: "Placas de cámara vacías. Elaboración propia con IA.",
    zoom: { src: "m2-13", cod: "CAM 07 · TALLER · 10:20", d: `0031 y 0047 sentadas hombro con hombro en la mesa larga, dibujando juntas. Las dos dibujaron la misma criatura rara, casi igual. Vivero lo lee como novedad compartida, es decir, perdida.` },
    principios: [
      { t: `Toda imagen es un registro de Vivero: no hay cámara de cine.`, img: { src: "mira_01", alt: "Cuadrícula de cuatro cámaras de vigilancia en gris: curaduría, taller con dos niñas en la mesa, cerámica y un pasillo.", pie: "La cuadrícula: cuatro cámaras a la vez, con hora y código." } },
      { t: `El lugar es hermoso y lo oscuro es la mirada: encuadre alto y lejano, planos que duran demasiado.`, img: { src: "mira_03", alt: "Cámara de vigilancia: el edificio curvo de la residencia entre pinos, visto desde arriba y lejos.", pie: "CAM 01 · Acceso. La residencia, desde arriba y lejos." } },
      { t: `Las cámaras se mueven como máquinas, no como cine.`, img: { src: "placa_cam09_noche", alt: "Cámara de vigilancia nocturna de un pasillo vacío con puertas en arco.", pie: "CAM 09 · Pasillo de piezas, de noche." } },
      { t: `Nadie llora en cámara. Lo que la imagen calla lo dice la interfaz («llanto: sí»).`, img: { src: "mira_04", alt: "Pantalla de registro de Vivero: un gráfico de pulso y el texto «Tristeza 0,88 · llanto: sí».", pie: "Registro de unidad después de la llamada: «Tristeza 0,88 · llanto: sí»." } },
      { t: `0031 nunca tiene la cara nítida.`, img: { src: "0031_11", alt: "0031 de pie, de espaldas, con trenza y ropa clara.", pie: "0031 a los 11 años, siempre de espaldas." } }
    ],
    principiosFuente: "De los nueve principios de dirección de la producción (capítulo 5).",
    momentos: [
      { edad: "11", src: "m1-01", alt: "Cámara de vigilancia en blanco y negro: una camioneta blanca y niños formados en el ripio.", pie: "CAM 01 · Acceso · 06:12. Bajan de la camioneta y se forman. La curadora los espera (M1-01)." },
      { edad: "15", src: "m2-09", alt: "Cámara de vigilancia: una persona en una sala blanca con mesas.", pie: "Marco 2 · La exprimen (M2-09)." },
      { edad: "18", src: "m3-07", alt: "Vista en primera persona: una mano contra el vidrio, una camioneta afuera.", pie: "Lente · Desde la puerta de vidrio, ve cómo suben a la camioneta quienes cumplieron la revisión sin obra (M3-07)." }
    ],
    momentosFuente: "Elaboración propia con IA.",
    dato: {
      t: "De escena a dato",
      d: `Encima de su vida corre la interfaz de Vivero: cada dibujo, cada respuesta y cada llamada se vuelve dato. **La cosecha empieza el primer día.**`,
      toma: { src: "dato_toma", alt: "Toma sin interfaz: las manos de una niña ajustan una pulsera blanca junto a una caja con un suéter mostaza." },
      interfaz: { src: "dato_interfaz", alt: "La misma toma con la interfaz de Vivero: «Lente 0031 · activado», «Pulsera 0031 · pulso 96», «Suéter de casa · objeto personal · almacenado»." },
      pie: "Primer día, 06:20. La misma toma antes y después de la interfaz: la pulsera mide el pulso y el suéter de casa queda almacenado.",
      fuente: "Toma original y fotograma del video «El lente de 0031». Elaboración propia con IA."
    },
    videos: [
      { src: "camaras_cuadricula.mp4", poster: "camaras_cuadricula.jpg", t: "La cuadrícula de cuatro cámaras", d: "Proyección izquierda de la sala. Cinco minutos, sin sonido.", dur: "5:00", fuente: "Elaboración propia con IA." },
      { src: "camaras_lente.mp4", poster: "camaras_lente.jpg", t: "El lente de 0031 y la interfaz", d: "Proyección derecha de la sala. Cinco minutos, sin sonido.", dur: "5:00", fuente: "Elaboración propia con IA." }
    ],
    cierre: `Como las imágenes corren a la vez, no se puede ver todo: hay que elegir dónde mirar, y esa elección ya es la de quien opera la sala.`,
    /* recorrido nuevo (20 dic): las dos proyecciones al frente y la vida de 0031 a los 11, 15 y 18 años.
       Fotogramas de los dos videos de la sala a la misma hora; las etiquetas citan lo que muestra la interfaz. */
    proyecciones: {
      t: "Dos sistemas, a la vez",
      d: `Dos proyecciones corren en paralelo sobre la misma vida. A la izquierda, **las cámaras de la residencia**. A la derecha, **el lente que 0031 lleva al cuello**, con la interfaz que convierte cada escena en datos.`,
      izq: "Proyección izquierda · Cámaras de la residencia",
      der: "Proyección derecha · Lente de 0031 e interfaz"
    },
    edades: [
      { edad: "11", ano: "2030", marco: "Marco 1", t: "La traen", indice: "0,91",
        d: "Llega, la equipan, la miden. Le regala un dibujo a la curadora; esa misma noche, el regalo sube al modelo.",
        cam: { src: "v11_cuad", alt: "Cuadrícula de cuatro cámaras en gris: una cabina de llamadas, un pasillo, el taller con la curadora y la sala de ingesta.", pie: "Cámaras · 2030-09-02 · 18:39. El taller y, abajo a la derecha, la sala de ingesta." },
        lente: { src: "v11_lente", alt: "Vista del lente: el taller iluminado y las manos de 0031 entregando un dibujo, con la interfaz y la cifra 0,91.", pie: "Lente 0031 · el mismo minuto: entrega su dibujo." },
        registra: ["Unidad 0031 · 11 años · consentimiento firmado", "Control de novedad n.º 1 · fluidez 9 · originalidad 0,93", "Fuente de alta novedad · cultivo prioritario", "Obra 0031-007 · entregada por la unidad · destino: ingesta"],
        ficha: "0031_11_llegada" },
      { edad: "15", ano: "2033", marco: "Marco 2", t: "La exprimen", indice: "0,74",
        d: "Vivero detecta que ella y su amiga 0047 dibujan lo mismo, y las separa. En la clase de cerámica aplasta su pieza; la curadora se lleva sus intentos.",
        cam: { src: "v15_cuad", alt: "Cuadrícula de cuatro cámaras en gris: la sala de cerámica, el taller, un pasillo y la sala de ingesta.", pie: "Cámaras · 2033-09-03 · 15:30. La sala de cerámica, arriba a la izquierda." },
        lente: { src: "v15_lente", alt: "Vista del lente: dos manos aplastan una pieza de arcilla en el torno, con la interfaz y la cifra 0,74.", pie: "Lente 0031 · el mismo minuto: el intento 6 en el torno." },
        registra: ["Intento 6 · colapso · pulso 128", "audio · lente 0031: «no me sale»", "Material: frustración · calidad A"],
        ficha: "0031_15" },
      { edad: "18", ano: "2036", marco: "Marco 3", t: "Se queda", indice: "0,52",
        d: "Un bloqueo creativo que Vivero registra como inactividad. Ve cómo dan de baja a quienes cumplieron la revisión sin obra. Firma para quedarse como fuente adulta.",
        cam: { src: "v18_cuad", alt: "Cuadrícula de cuatro cámaras en gris: la sala de control con 0031 y la curadora en una mesa, el exterior, la sala de cerámica vacía y un pasillo.", pie: "Cámaras · 2036-09-02 · 09:00. La sala de control, arriba a la izquierda." },
        lente: { src: "v18_lente", alt: "Vista del lente: una hoja con trazos para completar sobre la mesa, con la interfaz y la cifra 0,52.", pie: "Lente 0031 · el mismo minuto: el control de novedad n.º 24." },
        registra: ["Control de novedad n.º 24 · fluidez 3", "audio · CUR: «Lo vamos a revisar juntas.»", "0,91 → 0,74 → 0,52 · revisión en 30 días"],
        ficha: "0031_18" }
    ],
    /* clips cortos de las dos proyecciones (de proyeccion_completa.mp4), uno por momento clave; rótulos tomados de la interfaz */
    clips: [
      { src: "c11_pulsera", edad: "11", t: "Lente activado" },
      { src: "c11_llamada", edad: "11", t: "Llamada familiar" },
      { src: "c11_dibujo", edad: "11", t: "«Es para ti»" },
      { src: "c15_similitud", edad: "15", t: "Similitud 0031 = 0047" },
      { src: "c15_ceramica", edad: "15", t: "Intento 6 · colapso" },
      { src: "c18_baja", edad: "18", t: "Baja sin certificación" },
      { src: "c18_contrato", edad: "18", t: "Renovación aceptada" }
    ],
    clipsFuente: "Fragmentos de las dos proyecciones de la sala. Elaboración propia con IA.",
    edadesFuente: "Fotogramas de las dos proyecciones de la sala. Elaboración propia con IA.",
    extrae: {
      t: "Lo que Vivero extrae",
      d: `Cada escena termina en una ficha: una cifra, una etiqueta, un destino.`,
      lista: [
        { src: "v_control1", alt: "Ficha del control de novedad n.º 1: una hoja de figuras, la respuesta «un pájaro que se lleva la casa», fluidez 9, originalidad 0,93, distancia al modelo 0,91.", pie: "Control de novedad n.º 1 · 11 años. «Fuente de alta novedad · cultivo prioritario»." },
        { src: "mira_04", alt: "Pantalla de registro de Vivero: un gráfico de pulso y el texto «Tristeza 0,88 · llanto: sí».", pie: "Después de la llamada: «Tristeza 0,88 · llanto: sí»." },
        { src: "v_contrato", alt: "Ficha de fin de revisión, día 30: contrato de renovación de la unidad 0031 con dos opciones, salida y renovación, esta última recomendada por el sistema.", pie: "Fin de revisión, día 30 · 18 años. Contrato de renovación: salida o renovación." }
      ],
      fuente: "Fotogramas de la proyección derecha. Elaboración propia con IA."
    }
  },

  /* ---------------------------------------------------------------- ESCRITORIO */
  /* objetos del escritorio: detalles de las fotografías de la sala (encuadre por CSS, la foto no se altera).
     x, y = punto del detalle (%); z = acercamiento */
  escritorio: {
    id: "escritorio",
    kicker: "Fase 01",
    titulo: "Escritorio",
    entradaMundo: `Aquí queda lo que 0031 usa y hace.`,
    entrada: `En la sala, **el escritorio de 0031 pertenecía al mundo**: su suéter mostaza, sus dibujos guardados en un archivador, materiales de arte, un dibujo sobre la mesa como recién hecho por ella, pasta para modelar que remite a la cerámica, algunos libros y la llamada de su madre.`,
    tesis: `Lo que hace una persona no es solo un conjunto de datos.`,
    tesisNota: `Titular editorial. En la memoria, la sala lo dijo así: el valor quedó en lo vivido, el tiempo, el cuerpo y los otros (Tabla 23).`,
    objetos: [
      { t: "Suéter", h: [25, 55], k: "Tejido, sobre una caja", d: "El suéter con que llegó de su casa. Vivero lo registra como objeto personal y lo almacena.", src: "objia_sueter", x: 50, y: 50, z: 1, alt: "Un suéter tejido amarillo doblado sobre una caja negra, bajo una lámpara." },
      { t: "Libros", h: [33, 63], k: "Librería Vivero · Etapa A", d: "Los libros de la residencia llevan su etiqueta. Uno es Mitos y leyendas de Chile.", src: "objia_libros", x: 50, y: 50, z: 1, alt: "Libros apilados con la etiqueta «Librería Vivero · Etapa A»; uno dice «Mitos y leyendas de Chile»." },
      { t: "Archivador", h: [50, 59], k: "Sus dibujos, guardados", d: "Una carpeta con sus dibujos, hoja sobre hoja.", src: "objia_archivador", x: 50, y: 50, z: 1, alt: "Una carpeta verde claro con una etiqueta, sobre un abanico de dibujos de colores." },
      { t: "Materiales", h: [66, 55], k: "Lanas, pinturas, pinceles", d: "Un canasto con lo que usa para crear.", src: "objia_materiales", x: 50, y: 50, z: 1, alt: "Un canasto de mimbre con ovillos de lana, pinceles y tubos de pintura." },
      { t: "Pasta para modelar", h: [56, 64], k: "Figuras", d: "Pequeñas figuras de pasta sobre la mesa.", src: "objia_pasta", x: 50, y: 50, z: 1, alt: "Figuras de pasta para modelar con forma de lápices, sobre la mesa blanca." },
      { t: "Un dibujo", h: [54, 74], k: "Crayón, sobre la mesa", d: "Un dibujo dejado sobre la mesa, como recién hecho.", src: "objia_dibujo", x: 50, y: 50, z: 1, alt: "Dibujo a crayón de un pájaro azul rodeado de hojas verdes y corazones." },
      { t: "Objetos", h: [81, 62], k: "Flores secas, una tablet", d: "Lo que queda en el resto de la mesa.", src: "objia_objetos", x: 50, y: 50, z: 1, alt: "Un ramo de flores secas y una tablet con la llamada de su madre, en el extremo del escritorio." }
    ],
    fotoMesa: { src: "mesa_ia", alt: "El escritorio de 0031 en la sala, bajo una lámpara: el suéter amarillo sobre una caja, libros, un archivador con dibujos, figuras de pasta, un dibujo a crayón, un canasto con materiales, flores secas y una tablet con la llamada de su madre.", fuente: "Elaboración propia con IA, a partir de la fotografía del escritorio en la sala (26.11.2026)." },
    objetosFuente: "Detalles de la recreación del escritorio. Elaboración propia con IA, a partir de la fotografía de la sala (26.11.2026).",
    fotoPrincipal: { src: "sala_3259", alt: "Vista cenital del escritorio: libros infantiles, dibujos de colores, figuras de pasta para modelar.", pie: "El escritorio de 0031 en la sala: libros, cuadernos, dibujos y materiales de creación.", fuente: "Elaboración propia." },
    archivo: [
      { src: "elefante", alt: "Dibujo infantil a crayón de un elefante de colores con flores y sol.", pie: "Dibujos del refrigerador.", fuente: "Archivo de la obra." },
      { src: "scan3-01", alt: "Pintura roja con trazos verdes en espiral alrededor de una mancha negra.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "mama", alt: "Dibujo infantil con la palabra MAMÁ y una figura con vestido.", pie: "«Mamá».", fuente: "Archivo de la obra." },
      { src: "scan3-07", alt: "Ilustración de un personaje rojo y azul sentado, con la palabra NIÑO.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "img_3921", alt: "Hoja con figuras a medio dibujar completadas con distintos dibujos.", pie: "Hoja de figuras: el control pide completar trazos.", fuente: "Elaboración propia, dibujada a mano y escaneada.", obra: true },
      { src: "scan3-03", alt: "Salpicaduras azules, amarillas y rojas sobre papel blanco.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "vaca", alt: "Dibujo infantil de una vaca rosada con manchas.", pie: "Dibujos del refrigerador.", fuente: "Archivo de la obra." },
      { src: "scan3-06", alt: "Acuarela de flores amarillas y tallos verdes con puntos.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "scan3-11", alt: "Ramo de tulipanes rosados con lazo rojo sobre fondo azul de crayón.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "scan3-04", alt: "Estampado de cuadrados y círculos negros sobre papel rosado.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
      { src: "amarillo", alt: "Garabato amarillo con una cara sonriente.", pie: "Dibujos del refrigerador.", fuente: "Archivo de la obra." },
      { src: "scan3-09", alt: "Acuarela de manchas, pétalos y figuras de colores.", pie: "Obra del archivo de 0031.", fuente: "Elaboración propia, hecha a mano y escaneada.", obra: true },
    ],
    madre: {
      t: "La llamada",
      d: `En un monitor con audífonos, la llamada de su madre. Para ella, Vivero es la oportunidad de darle a su hija la creatividad que ella no pudo darle.`,
      video: { src: "llamada_w.mp4", poster: "llamada_poster.webp", manual: true, t: "La llamada de su madre", d: "Monitor del escritorio. Con sonido: actívalo tú.", dur: "1:14", audio: true, fuente: "Elaboración propia con IA." },
      eco: `En la sala, dos personas tomaron el argumento de la madre, allá tienes lo que yo nunca te pude dar, y lo extendieron a toda una clase social.`,
      ecoRef: "Lectura de la autora sobre S6 (capítulo 7)."
    },
    manos: {
      t: "Cerámica y tejido",
      d: `A los 15 años, en la clase de cerámica, se frustra y aplasta su pieza. La curadora se lleva todos sus intentos a una sala de acceso restringido, los escanea y el modelo los devuelve convertidos en una colección de productos.`,
      imgs: [
        { src: "m2-17", alt: "Manos sobre arcilla en un torno de cerámica, vistas desde arriba.", pie: "Las manos de 0031 en el torno (M2-17).", fuente: "Elaboración propia con IA." },
        { src: "0031_intento6", alt: "Pieza de cerámica gris aplastada sobre fondo blanco.", pie: "Intento de cerámica.", fuente: "Elaboración propia con IA." },
        { src: "m2-10s", alt: "Tres jarrones de formas suaves sobre un pedestal.", pie: "Lo que el modelo hizo con sus intentos: colección «Colapso» (M2-10S).", fuente: "Elaboración propia con IA." },
        { src: "r08", alt: "Un tejido pequeño de lanas rosadas y blancas.", pie: "Tejido, entre lo que llega a la ingesta (R08).", fuente: "Archivo de la obra." }
      ]
    }
  },

  /* ---------------------------------------------------------------- INGESTA */
  ingesta: {
    id: "ingesta",
    kicker: "Fase 03",
    titulo: "Ingesta",
    acceso: `Acceso restringido`,
    entrada: `Un rincón de acceso restringido, separado del resto. En el monitor corre el protocolo de ingesta: **lo que 0031 produce entra al modelo de Vivero.**`,
    entradaSala: `Al final del recorrido, el visitante entraba con su credencial a un rincón separado del resto. Un monitor mostraba **cómo el modelo ingiere lo que ella produjo.**`,
    /* el veredicto: fotogramas del monitor de ingesta tal como corría en la sala */
    veredicto: {
      t: "El veredicto",
      d: `Cada obra entra con su estímulo, se mide contra el modelo y recibe una de tres palabras.`,
      lista: [
        { v: "Ingerir", src: "ing_ingerir", alt: "Monitor de ingesta, 2030: estímulo «Llamada familiar, cortada», respuesta «Obra 0031-007», distancia al modelo 0,91, veredicto INGERIR.", pie: "2030 · Estímulo: llamada familiar, cortada. Respuesta: obra 0031-007. Distancia al modelo 0,91." },
        { v: "Redundante", src: "ing_iguales", alt: "Monitor de ingesta, 2033: estímulo «Vínculo con 0047», respuesta «Dibujos iguales», similitud 0,87, veredicto REDUNDANTE, acción: separar.", pie: "2033 · Estímulo: vínculo con 0047. Respuesta: dibujos iguales. Similitud 0,87. Acción: separar." },
        { v: "Descartar", src: "ing_descartar", alt: "Monitor de ingesta, 2035: estímulo CAM 09 21:48, respuesta «Obra 0031-611», distancia al modelo 0,22, veredicto DESCARTAR.", pie: "2035 · Estímulo: CAM 09, 21:48. Respuesta: obra 0031-611. Distancia al modelo 0,22." }
      ],
      corpus: { src: "ing_corpus", alt: "Pantalla «Corpus Vivero · Lote 2030-B · 40 unidades»: obras ingeridas 1.214.388, descartadas 3.877.102.", pie: "Corpus Vivero · lote 2030-B · 40 unidades." },
      fuente: "Fotogramas del monitor de ingesta. Elaboración propia."
    },
    foto: { src: "ing_portada", alt: "Monitor de ingesta, 2031: estímulo «Llamada familiar, cortada», respuesta «Obra 0031-104», un ramo de tulipanes; distancia al modelo 0,86, veredicto INGERIR.", pie: "Protocolo de ingesta · lote 2030-B · unidad 0031 · 2031.", fuente: "Fotograma del monitor de ingesta. Elaboración propia." },
    reglas: [
      { t: "Retiro", d: "Desde los 15 años, cuando un estilo empieza a asomar, las obras se retiran antes de estar terminadas." },
      { t: "Inactividad", d: "Un bloqueo creativo se registra como inactividad y abre una revisión de 30 días." },
      { t: "Baja", d: "Si en 30 días no hay obra, viene la baja." }
    ],
    pasos: [
      { n: "01", t: "Estímulo", d: "Una escena de cámara: lo que le pasó a 0031." },
      { n: "02", t: "Respuesta", d: "Lo que ella hizo con eso: un dibujo, una pieza, una hoja de figuras." },
      { n: "03", t: "Distancia al modelo", d: "Cuánto se aleja del promedio. Esa cifra es su valor." },
      { n: "04", t: "Veredicto", d: "Lo que se parece al promedio se descarta. Lo que se aleja se ingiere." }
    ],
    pasosFuente: "Lectura del protocolo de ingesta que se proyectaba en la sala.",
    continuidad: {
      t: "Del escritorio a la ingesta",
      d: `Lo que estaba en el escritorio llega aquí. Son las mismas obras: lo que en la mesa era un dibujo, en la ingesta es un registro.`
    },
    obras: [
      { src: "scan3-01", alt: "Pintura roja con trazos verdes en espiral." },
      { src: "scan3-02", alt: "Trazos blancos curvos sobre papel azul oscuro." },
      { src: "scan3-03", alt: "Salpicaduras azules, amarillas y rojas." },
      { src: "scan3-04", alt: "Estampado negro sobre papel rosado." },
      { src: "scan3-05", alt: "Estampado verde y líneas azules sobre papel amarillo." },
      { src: "scan3-06", alt: "Acuarela de flores amarillas." },
      { src: "img_3921", alt: "Hoja de figuras completadas a mano." },
      { src: "scan3-07", alt: "Personaje rojo y azul con la palabra NIÑO." },
      { src: "scan3-08", alt: "Dos peces de franjas amarillas y azules." },
      { src: "scan3-09", alt: "Acuarela de manchas y pétalos de colores." },
      { src: "scan3-10", alt: "Formas de contorno rosado, azul, verde y amarillo." },
      { src: "scan3-11", alt: "Ramo de tulipanes sobre fondo azul." }
    ],
    obrasFuente: "Obras del archivo de 0031. Elaboración propia, hechas a mano y escaneadas.",
    registros: ["r01","r02","r03","r04","r06","r07","r09","r12"],
    registrosPie: "Registros que llegan a la ingesta (R01–R12).",
    registrosFuente: "Archivo de la obra.",
    video: { src: "ingesta.mp4", poster: "ingesta.jpg", t: "Protocolo de ingesta · lote 2030-B · unidad 0031", d: "Monitor del rincón de acceso restringido. Sin sonido.", dur: "1:09", fuente: "Elaboración propia." },
    proceso: `**Se cosecha el proceso, no solo la obra.** Desde los 15 años, cuando un estilo empieza a asomar, Vivero retira las obras antes de que estén terminadas.`,
    estilo: `Vivero no necesita impedir que alguien tenga estilo, solo demorar el momento en que su variación se vuelve un patrón que el modelo puede aprender.`,
    baja: `Con los años llega un bloqueo creativo, algo normal en cualquier persona que crea. Vivero no puede medirlo: lo registra como inactividad, abre una revisión de 30 días y, si no hay obra, viene la baja. **Vivero produce el desgaste que después castiga.**`,
    fotoSala: { src: "sala_3271", alt: "Un monitor encendido sobre un pedestal, en un rincón oscuro entre paneles.", pie: "El rincón de acceso restringido, con el monitor de ingesta.", fuente: "Elaboración propia." }
  },

  /* ---------------------------------------------------------------- UMBRAL (cambio de acto) */
  umbral: {
    fecha: "26.11.2026",
    frase: `Hasta aquí, lo que se imaginó. Desde aquí, lo que pasó.`,
    titulo: `La sala del Centro DES.`,
    bajada: `Fotografías, registros y videos de Vivero tal como se presentó.`,
    img: { src: "sala_3252", alt: "La sala a oscuras con dos grandes proyecciones en V; dos personas sentadas mirando.", pie: "La sala de Vivero en el Centro DES, el 26 de noviembre de 2026.", fuente: "Elaboración propia." }
  },

  /* ---------------------------------------------------------------- LA SALA */
  sala: {
    id: "sala",
    kicker: "La sala",
    titulo: `La instalación fue el umbral.`,
    entrada: `Vivero se materializó en la sala del Centro DES de la Universidad del Desarrollo: **dos proyecciones panorámicas, un escritorio y un rincón de acceso restringido.** Al llegar, cada visitante recibía una credencial colgante, como las de quienes operan la sala, para habitar ese rol.`,
    planta: { src: "planta_sala", alt: "Planta isométrica de la sala: dos telas de proyección en V, el escritorio al centro, un biombo con el monitor de ingesta y el recorrido numerado del 1 al 5 desde la entrada.", fuente: "Figura 5 de la memoria. Elaboración propia." },
    estaciones: [
      { n: "1", t: "Introducción", d: "En las dos proyecciones, el contexto de la investigación hasta el motivo por el que se crea Vivero.", img: { src: "sala_3250", alt: "La autora de pie junto a la proyección, hablando a dos visitantes sentados." } },
      { n: "2", t: "Video promocional", d: "Vivero se presenta a sí mismo. El único plano bonito del mundo.", img: { src: "sala_3251", alt: "Dos proyecciones grandes en V con imágenes de la residencia; dos personas sentadas." } },
      { n: "3", t: "Escritorio de 0031", d: "Los objetos, los dibujos y la llamada de su madre.", img: { src: "sala_3277", alt: "Tres visitantes inclinadas sobre el escritorio iluminado por una lámpara, revisando dibujos y objetos." } },
      { n: "4", t: "Cuadrícula de cámaras", d: "La vida de 0031 a los 11, 15 y 18 años, en las dos proyecciones.", img: { src: "sala_3256", alt: "La sala en penumbra: a la izquierda la cuadrícula de cámaras, a la derecha el lente con una mano dibujando; visitantes sentados." } },
      { n: "5", t: "Ingesta", d: "El rincón de acceso restringido.", img: { src: "sala_3272", alt: "Un monitor encendido sobre una mesa redonda, en un rincón oscuro entre paneles negros." } },
      { n: "→", t: "Conversación", d: "Después del recorrido, sin pauta y grabada con consentimiento.", img: { src: "sala_3286", alt: "Tres personas sentadas conversando frente a las proyecciones." } }
    ],
    espacio: [
      { src: "sala_1553", alt: "Dos visitantes de espaldas, sentados frente a las dos telas; en la derecha, el índice 0,91.", pie: "Frente a las dos telas: a la derecha, el 0,91 del Marco 1.", fuente: "Elaboración propia." },
      { src: "sala_3258", alt: "El escritorio vacío bajo la lámpara: dibujos, lápices, una tablet y flores secas.", pie: "El escritorio de 0031, esperando al siguiente turno.", fuente: "Elaboración propia." },
      { src: "sala_3262", alt: "Una visitante de espaldas mira el monitor de ingesta, con un dibujo en pantalla y la cifra 0,86.", pie: "En el rincón de acceso restringido, frente al monitor de ingesta.", fuente: "Elaboración propia." },
      { src: "sala_1549", alt: "Siluetas de dos visitantes en penumbra, inclinadas sobre el escritorio; al fondo, una pantalla pequeña encendida.", pie: "En el escritorio, en penumbra.", fuente: "Elaboración propia." }
    ],
    rasgos: {
      t: `No era un cortometraje`,
      lista: [
        "El visitante tiene un personaje dentro de la ficción.",
        "El espacio pertenece al mundo: escritorio, objetos y expediente, no butacas.",
        "Hay dos pantallas a la vez.",
        "No hay narrador, rostro ni moraleja.",
        "El visitante hace algo con el cuerpo: entra a la zona de acceso restringido."
      ]
    },
    fotos: [
      { src: "sala_3251", alt: "Dos proyecciones grandes en V con imágenes de la residencia; dos personas sentadas.", pie: "Las dos proyecciones durante el video promocional.", fuente: "Elaboración propia.", forma: "ancho" },
      { src: "sala_3250", alt: "La autora de pie junto a la proyección, hablando a dos visitantes sentados.", pie: "La introducción, antes del recorrido.", fuente: "Elaboración propia.", forma: "medio" },
      { src: "sala_3253", alt: "Dos visitantes inclinados sobre el escritorio iluminado por una lámpara.", pie: "Visitantes en el escritorio de 0031.", fuente: "Elaboración propia.", forma: "medio" },
      { src: "sala_1550", alt: "Dos personas de espaldas frente a la proyección con el índice 0,91.", pie: "El control de novedad del Marco 1 en la proyección: 0,91.", fuente: "Elaboración propia.", forma: "ancho" },
      { src: "sala_3276", alt: "Visitantes revisando los dibujos y libros del escritorio.", pie: "El archivador de dibujos.", fuente: "Elaboración propia.", forma: "alto" },
      { src: "sala_1554", alt: "Visitantes de espaldas frente a la cuadrícula de cámaras y el índice 0,52.", pie: "El Marco 3 y su cifra: 0,52.", fuente: "Elaboración propia.", forma: "ancho" }
    ],
    medios: {
      t: "Registros",
      d: "Lo que se proyectó y lo que se grabó en la sala. Los videos corren en silencio; el sonido se activa a mano.",
      lista: [
        { tipo: "Proyección", src: "proy_clip.mp4", completo: "proyeccion_completa.mp4", poster: "proy_clip.jpg", t: "Las dos proyecciones", d: "Un fragmento de las dos proyecciones, tal como corrían en la sala. El loop completo (6:40) tenía introducción, promocional y tres marcos.", dur: "0:08", fuente: "Elaboración propia con IA.", ancho: true },
        { tipo: "Sala", src: "sala_IMG_1723_c.mp4", poster: "sala_IMG_1723_c.jpg", t: "Mirar la cuadrícula", d: "Una visitante frente a las proyecciones.", dur: "0:07", fuente: "Registro de la sala, 26.11.2026." },
        { tipo: "Sala", src: "sala_IMG_1724_c.mp4", poster: "sala_IMG_1724_c.jpg", t: "La introducción", d: "Antes del recorrido, frente a las dos proyecciones.", dur: "0:07", fuente: "Registro de la sala, 26.11.2026." },
        { tipo: "Sala", src: "sala_IMG_1708_c.mp4", poster: "sala_IMG_1708_c.jpg", t: "El escritorio", d: "Objetos y dibujos de 0031, entre las dos telas.", dur: "0:07", fuente: "Registro de la sala, 26.11.2026." },
        { tipo: "Sala", src: "sala_IMG_1711_c.mp4", poster: "sala_IMG_1711_c.jpg", t: "Sobre la mesa", d: "Libros, lápices y dibujos.", dur: "0:06", fuente: "Registro de la sala, 26.11.2026." },
        { tipo: "Sala", src: "sala_IMG_1709_c.mp4", poster: "sala_IMG_1709_c.jpg", t: "El monitor de ingesta", d: "Estímulo y respuesta, en el rincón restringido.", dur: "0:07", fuente: "Registro de la sala, 26.11.2026." },
        { tipo: "Sala", src: "sala_IMG_1722_c.mp4", poster: "sala_IMG_1722_c.jpg", t: "En el rincón", d: "Una visitante frente a la ingesta.", dur: "0:04", fuente: "Registro de la sala, 26.11.2026." }
      ]
    }
  },

  /* ---------------------------------------------------------------- EL DÍA */
  dia: {
    id: "dia",
    kicker: "03 / Lo que ocurrió",
    titulo: `Siete conversaciones en un día`,
    entrada: `El jueves 26 de noviembre de 2026, **quince personas** recorrieron Vivero en **siete turnos** y después conversaron. **Ninguna lo descartó como imposible.**`,
    cifras: { personas: 15, conversaciones: 7, desde: "11:00", hasta: "17:00", total: "2 h 20 min", min: 9, max: 42 },
    quienes: `Seis parejas y un trío. Doce de las quince estudian o trabajan donde se forman creativos: dos estudiantes de primer año, docentes de taller y personas que admiten, miden o coordinan en una facultad de diseño. Dos vienen de la danza y una es investigadora en química.`,
    metodo: `Todas firmaron su consentimiento para ser grabadas, citadas y nombradas. En la memoria se citan con un código, su sesión y su orden en la conversación (por ejemplo S3-P01), y el nombre aparece en las citas destacadas y donde una idea es inseparable de quien la dijo. El análisis es temático, en su versión reflexiva: cada hilo separa lo que dijeron, lo que lee la autora y lo que especula.`,
    umbralFrase: `Vivero fue el umbral; las conversaciones son el resultado.`
  },

  /* ---------------------------------------------------------------- SESIONES
     cerca: posiciones de la Figura 13 de las personas de la sesión.
     temas: presencia de cada tema en la sesión (Figura 14), se calcula en app.js. */
  sesiones: [
    { id: "S1", hora: "11:00", min: 9, personas: 2, titulo: "Como que fuéramos animales",
      quienes: "Dos estudiantes de primer año de Diseño, de la primera generación que entra a estudiar con la IA generativa ya instalada en lo cotidiano.",
      primeras: { q: "me dio como pena la situación", c: "P01" },
      provoco: `En P01, pena que se vuelve rabia. En P02, una resignación lúcida.`,
      provocoCita: { q: "están como abusando de cierta forma de la creatividad de una infancia, ¿cachai? Y no sé, como que fuéramos animales", c: "S1-P01", ref: "l.17–19" },
      cerca: { q: "No lo veo como tan imposible", extra: "porque «a alguien se le podría ocurrir y hacerlo»", c: "P01", ref: "l.15" },
      abrio: ["La infancia como materia prima", "El mismo formato de IA en todo lo que publican sus compañeros", "La escuela frente al espejo", "La frustración que nadie sostiene"],
      cita: { q: "No me sorprendería, pero tampoco me gustaría", c: "S1-P02", ref: "l.25" },
      mas: [
        { q: "tal vez no moralmente bien, pero si lo logran hacer de alguna manera convencer, tal vez se pueda hacer", c: "S1-P02", ref: "l.23" },
        { q: "vivían como cada uno por su lado", c: "S1-P01", ref: "l.103" },
        { q: "Eres libre de hacerlo, pero la fórmula es así", c: "S1-P02", ref: "l.101", nota: "y eso «te mata la creatividad poco a poco»" }
      ],
      lectura: [
        `Es la única sesión donde alguien se pone dentro del lote: P01 no dice «como si fueran», dice «como que fuéramos».`,
        `Lo que propongo como marcador, justificar cada decisión, se aprende justamente en esa fórmula. La diferencia que defiendo —la escuela pide un porqué; Vivero mide la distancia al promedio— no se ve desde adentro cuando se está empezando.`
      ],
      pregunta: "¿Debería haber obras que no se puedan cosechar, aunque alguien firme?",
      foto: { src: "conv-s1", alt: "Dos personas sentadas frente a las proyecciones; una habla gesticulando con ambas manos y la otra la mira.", pie: "La conversación S1, después del recorrido.", tc: "05:03", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S2", hora: "12:00", min: 10, personas: 3, titulo: "Una juguera que nosotros tenemos",
      quienes: "Tres mujeres que trabajan donde se forman creativos: una enseña diseño a futuros ingenieros, otra trabaja en comunicaciones y otra recibe a quienes quieren entrar a una carrera creativa.",
      primeras: { q: "O sea, está a media hora", c: "P03" },
      provoco: `Angustia y «desesperanza» en P01; miedo y una palabra, «Como una secta», en P03. P02 leyó a contrapelo.`,
      provocoCita: { q: "siento que Vivero es como una pausa que necesitamos hoy en día", c: "S2-P02", ref: "[05:15]" },
      cerca: { q: "Está al lado. [risas] O sea, está a media hora", extra: "«Absolutamente» (P01, [04:07])", c: "P03", ref: "[04:02]" },
      abrio: ["La juguera como modelo de la dirección", "Enseñar «qué botones apretar»", "Adiestrar a la IA desde lo análogo", "Aprender antes o después del colapso"],
      cita: { q: "una juguera que nosotros tenemos, que viene de nuestros valores, de nuestras emociones, de nuestro contexto", c: "S2-P01", nombre: "Sofía Martínez", ref: "[06:55]" },
      mas: [
        { q: "les enseñemos qué botones apretar solamente", c: "S2-P01", nombre: "Sofía Martínez", ref: "[04:39]" },
        { q: "yo sí hago el “link” de que en verdad así funciona", c: "S2-P02", ref: "[08:25]" },
        { q: "“Mi plataforma resuelve tal cosa o innova en tal otra”. ¿Y cómo lo hago?", c: "S2-P01", ref: "[03:14]" }
      ],
      lectura: [
        `S2-P03 lo llamó «una secta». Goffman (1961) llamó instituciones totales a los lugares donde se vive bajo una sola autoridad, apartado del resto; leo la secta como una institución total sin muros, que encierra haciendo que quieras quedarte.`,
        `Alcance declarado: en S2, una persona habló más que las otras dos juntas, y en esta sesión la autora trajo el marco de la densidad de dirección.`
      ],
      pregunta: "¿Qué estamos metiendo hoy en nuestras jugueras, si lo que vemos y leemos ya viene mezclado?",
      foto: { src: "conv-s2", alt: "Tres personas sentadas frente a las proyecciones, sonriendo; la de la izquierda habla con la mano abierta.", pie: "La conversación S2, después del recorrido.", tc: "04:05", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S3", hora: "13:00", min: 42, personas: 2, titulo: "¿Cómo aprenden los más jóvenes?",
      quienes: "Dos docentes de taller de título: una dirige programas para egresados en una facultad de diseño y la otra persona trabaja en la industria creativa. La conversación más larga.",
      primeras: { q: "no estás tan lejos de donde probablemente podamos llegar", c: "P02" },
      provoco: `En P01, un «viaje emocional» de la esperanza a la angustia y a una «tristeza profunda». En P02, «qué pena» y, más tarde, «qué susto».`,
      provocoCita: { q: "pasamos de ser creadores a víctimas de la misma tecnología", c: "S3-P01", nombre: "Daniela Reyes", ref: "[02:13]" },
      cerca: { q: "Creo que no estás tan lejos de donde probablemente podamos llegar", extra: "P01 no discute la distancia, discute la exclusividad: «me niego a pensar que este es el único futuro posible» ([16:27])", c: "P02", ref: "[03:45]" },
      abrio: ["Lo colectivo como el lugar donde una idea crece", "La herencia entre generaciones", "La creatividad como capacidad de cualquiera", "Los «distintos sombreros»", "Producir y crear"],
      cita: { q: "si hoy día todo se hace en mi escritorio a puerta cerrada y estoy sacando “output” nomás, no están esos espacios de construcción social del conocimiento, de construcción social de la creatividad, ¿cómo aprenden los más jóvenes?", c: "S3-P01", nombre: "Daniela Reyes", rol: "directora de Desarrollo, Educación Continua y Egresados", ref: "[23:46–24:28]" },
      mas: [
        { q: "No, no, no entendieron nada", c: "S3-P01", nombre: "Daniela Reyes", ref: "[03:05]" },
        { q: "te tiro una idea, te tiro una idea encima y la idea empieza como a crecer, crecer", c: "S3-P01", ref: "[23:35]" },
        { q: "[Productividad y creatividad] son procesos totalmente opuestos. […] Pero complementarios. Se necesitan.", c: "S3-P01", ref: "[15:27–15:53]" },
        { q: "olfato para decir: “No, esta cuestión por aquí no va”", c: "S3-P02", ref: "[19:40]" },
        { q: "es una carrera por quién es el imperio durante los próximos 100 años", c: "S3-P02", ref: "[20:38–20:59]" }
      ],
      lectura: [
        `Lo que describe S3-P01 tiene nombre. Lave y Wenger (1991) llamaron participación periférica legítima a aprender desde el borde de una comunidad que hace.`,
        `S3-P01 le agrega lo que los números no muestran: con la base no se pierden solo puestos de trabajo, se pierde el lugar donde se aprendía mirando.`,
        `Alcance declarado: en S3, la autora trajo el tema de la economía.`
      ],
      pregunta: "Si la dirección se aprende mirando a otros, ¿quién paga esa herencia cuando ya no conviene formar juniors?",
      foto: { src: "conv-s3", alt: "Dos personas frente a la proyección del bosque y las residencias; él habla con las manos y ella lo escucha.", pie: "La conversación S3, después del recorrido.", tc: "13:15", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S4", hora: "14:00", min: 14, personas: 2, titulo: "Pese a que no la estaban obligando a nada",
      quienes: "Una investigadora en química que trabaja en biodiseño y economía circular, y una diseñadora gráfica que enseña, coordina la formación de pregrado y hace una tesis sobre IA.",
      primeras: { q: "necesito más información", c: "P01" },
      provoco: `En P01, falta de suelo, después «miedo» y «terror». En P02, «muy terrible» y la sensación de quedar «descolgado». Las dos contestaron sobre el futuro hablando de su presente.`,
      provocoCita: null,
      cerca: { q: "Yo veo mucha ciencia ficción", extra: "y, poco después, «No lo veo para nada lejano»", c: "P02", ref: "l.43–47" },
      abrio: ["Los indicadores que ya no miden", "El «vacío para atrás»", "La lucidez que no protege", "El rol nuevo visto desde adentro"],
      cita: { q: "al final ella tomaba la decisión de igual quedarse ahí y perdurar en eso, pese a que no la estaban obligando a nada", c: "S4-P01", ref: "l.27" },
      mas: [
        { q: "no existe la libertad", c: "S4-P02", ref: "l.61" },
        { q: "Estoy como en el trance de que me estoy enganchando", c: "S4-P01", ref: "l.59" },
        { q: "un vacío para atrás, como no hay un conocimiento adquirido", c: "S4-P01", ref: "l.59" },
        { q: "No sé si vayan a ver [haber] instituciones que casi que nos quiten el alma", c: "S4-P02", ref: "l.47–49" }
      ],
      lectura: [
        `Para P01, nadie obligaba a la niña. Para P02, «no existe la libertad». Tienen razón a la vez. Han (2012) describe ese poder: ya no prohíbe, seduce, y quien se explota a sí mismo lo vive como libertad. Ver la trampa no da la salida.`,
        `La firma a los 18, el final que elegí por ser el más oscuro del mundo, la nombró una sola persona, sin que se lo preguntara. Firmar un contrato a los 18 se parece demasiado a la vida normal, a un primer trabajo, como para verse como lo peor del mundo.`
      ],
      pregunta: "Si entender la trampa no basta para salir de ella, ¿qué basta?",
      foto: { src: "conv-s4", alt: "Dos personas frente a la proyección de la ficha de cerámica; una habla levantando las manos y la otra escucha.", pie: "La conversación S4, después del recorrido.", tc: "10:26", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S5", hora: "15:00", min: 25, personas: 2, titulo: "Quizás el gusto es más humano que la creatividad",
      quienes: "Dos directivos académicos de una facultad de diseño: uno sigue con datos la trayectoria de los estudiantes y el otro dirige un programa de formación en futuros. Ninguno habló como alguien cuyo trabajo creativo esté en juego.",
      primeras: { q: "un panorama que no quiero", c: "P01" },
      provoco: `En P01, una «ansiedad ética» frente a «la cantidad de mediciones, cajas negras». En P02, tres posiciones en un solo turno: «medio creepy», «el ser humano más o menos como que ha hecho eso históricamente» y «no sé si es distópica o es utópica, pero es incómoda».`,
      provocoCita: null,
      cerca: { q: "Más que plausible va para probable", extra: "Para P01, la medición ya es de hoy.", c: "P02", ref: "" },
      abrio: ["El gusto como lo más humano", "La rareza que una máquina podría calcular", "La ganancia mutua que falta cuando se mide a alguien", "La cosecha en el mundo abierto"],
      cita: { q: "Quizás el gusto es más humano que la creatividad.", c: "S5-P01", nombre: "Matías Ferrari", rol: "director de Trayectorias y Calidad", ref: "l.39" },
      mas: [
        { q: "si lo ves con un conservatorio de música, lo ves con un club deportivo […] un niño entra a los ocho años, desde chico, y se forma en una dinámica donde le van sacando rendimiento", c: "S5-P02", nombre: "Roberto Delpiano", ref: "l.31" },
        { q: "a veces la ponemos en un pedestal demasiado", c: "S5-P01", nombre: "Matías Ferrari", ref: "l.37" },
        { q: "la vibrancia, el sentido y el sabor de la vida", c: "S5-P01", ref: "l.39" }
      ],
      lectura: [
        `Es una de las frases que más me importan de la sala, porque dice en palabras simples lo que mi tesis llama densidad de dirección. Generar variaciones es crear; elegir entre ellas, y saber por qué, es gusto.`,
        `El comprador que nadie ve: hoy los modelos se entrenan con lo que publicamos, casi siempre sin que lo sepamos. Visto así, Vivero no es la versión extrema del presente, sino una más honesta: ahí, al menos, alguien sabe que lo están cosechando.`
      ],
      pregunta: "Si el gusto se puede enseñar a una máquina, ¿qué parte del gusto sigue siendo nuestra?",
      foto: { src: "conv-s5", alt: "Dos hombres sentados frente a la proyección de un dibujo; uno habla con las manos y el otro lo mira.", pie: "La conversación S5, después del recorrido.", tc: "03:20", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S6", hora: "16:00", min: 17, personas: 2, titulo: "Nos mecanizamos y la IA se humaniza",
      quienes: "Dos coordinadores de una facultad de diseño: uno trabaja con procesos y analítica de datos; la otra, con investigación y publicaciones, y viene del diseño de espacios.",
      primeras: { q: "Tétrico, futurista, nostálgico, triste", c: "P01" },
      provoco: `En P02, un futuro «más aterrador por la disciplina». Al pensar en la probabilidad, el miedo se volvió resignación razonada, y para un niño pobre, Vivero pasó a ser «una buena oportunidad».`,
      provocoCita: { q: "Si tú llegas a una persona de escasos recursos y dices, oye, yo te puedo ofrecer esto y a cambio tú me entras, la gente lo va a aceptar", c: "S6-P02", ref: "l.51" },
      cerca: { q: "No se ve tan lejano. Para nada", extra: "«Sí o sí va a estar» (P02, l.57)", c: "P01", ref: "l.69" },
      abrio: ["La desigualdad que hace la persuasión", "El punto de inflexión de la máquina y el de la persona", "La belleza que retiene", "La falta de alguien que junte las piezas"],
      cita: { q: "Nosotros mismos nos mecanizamos y la IA se humaniza.", c: "S6-P02", nombre: "Trinidad Lazcano", rol: "coordinadora de Investigación y Publicaciones", ref: "l.43" },
      mas: [
        { q: "la cárcel Halden, es la misma visualidad. O sea, una cárcel blanca, con plantas", c: "S6-P02", ref: "l.79" },
        { q: "al final le está enseñando una máquina a tener tu misma perspectiva", c: "S6-P02", nombre: "Trinidad Lazcano", ref: "l.35" },
        { q: "Todo eso ya se hace con la información. Loco, sí", c: "S6-P01", ref: "l.103" },
        { q: "Yo puedo apagar el data center, no puedo apagar el algoritmo que ya se creó", c: "S6-P01", nombre: "Nicolás Mena", ref: "l.19" },
        { q: "Falta la persona que diga, tengo plata y lo hago. Y lo van a hacer", c: "S6-P02", ref: "l.109" }
      ],
      lectura: [
        `Los dos tomaron el argumento de la madre en la llamada, allá tienes lo que yo nunca te pude dar, y lo extendieron a toda una clase social. Lo nombro así: la desigualdad hace la persuasión. Mientras peor es la alternativa real, menos distópica se ve la institución.`,
        `Si lo que avanza es el algoritmo y no los datos, la paradoja tiene fecha de vencimiento: la IA nos necesita solo hasta que aprenda a fabricar su propia rareza.`
      ],
      pregunta: "¿Cuándo es libre un consentimiento si la alternativa real es peor?",
      foto: { src: "conv-s6", alt: "Dos personas frente a la proyección de un dibujo a color; ella habla gesticulando y él la mira.", pie: "La conversación S6, después del recorrido.", tc: "08:25", fuente: "Fotograma del registro en video, 26.11.2026." } },

    { id: "S7", hora: "17:00", min: 23, personas: 2, titulo: "Bajo tu necesidad",
      quienes: "Dos personas de la danza, que trabajan «con el cuerpo, con el pulso» y no usan la IA para crear. Llegaron sin el vocabulario del colapso del modelo.",
      primeras: { q: "a mí me dio mucha paz, mucha calma", c: "P01" },
      provoco: `Un futuro percibido «de una forma más esperanzadora» (P02). Después de la explicación de la autora, P01 vio también su «lado monstruoso», sin soltar la paz.`,
      provocoCita: { q: "el cuerpo es la mayor tecnología que existe aquí y ahora, hoy", c: "S7-P01", nombre: "Fernanda Montoya", ref: "l.43" },
      cerca: { q: "más utópico que distópico", extra: "No hablan de distancia. Para P02, el mecanismo se sumaría a lo que «ya está pasando» (l.33).", c: "P01", ref: "l.29" },
      abrio: ["La atención que se siente como cuidado", "La esperanza de ser útil", "El cuerpo como archivo", "El creativo dueño de la necesidad"],
      cita: { q: "Tú le puedes pedir hazme esto, pero bajo tu necesidad, no la necesidad de la IA", c: "S7-P02", nombre: "Joshua Leyton", ref: "l.75" },
      mas: [
        { q: "¿Cómo la IA puede saber lo que pesa, lo que te cuesta hacer algo?", c: "S7-P02", nombre: "Joshua Leyton", ref: "l.73" },
        { q: "el tiempo creativo es un tiempo que se toma tiempo", c: "S7-P01", ref: "l.9" },
        { q: "yo canto porque la mamá canta", c: "S7-P01", ref: "l.55" }
      ],
      lectura: [
        `Cuando alguien sintió paz frente a un mundo que diseñé como cosecha, no lo leo como un error, sino como un dato sobre el presente.`,
        `Es lo más importante que tomo de la sala: el creativo sigue siendo dueño de la necesidad. No entiendo «dueño» como propietario, sino como quien conserva la autoridad de nombrar qué pesa y de encuadrarlo.`
      ],
      pregunta: "¿Quién decide qué necesidad vale, y dónde se aprende a decidirlo si desaparece el trabajo de entrada?",
      foto: { src: "conv-s7", alt: "Dos personas frente a la proyección de unas manos en el torno; él habla con la mano abierta y ella lo mira.", pie: "La conversación S7, después del recorrido.", tc: "09:38", fuente: "Fotograma del registro en video, 26.11.2026." } }
  ],

  /* ---------------------------------------------------------------- REACCIONES (Figura 13)
     col: 0 ciencia ficción · 1 plausible · 2 probable · 3 ya existe · 4 preferible (fuera de la escala).
     desde: columna inicial cuando cambió durante la conversación. */
  reacciones: {
    id: "reacciones",
    kicker: "Lo que provocó",
    titulo: `Nadie lo dejó en la ciencia ficción.`,
    entrada: `Diez de las quince personas reaccionaron primero con rechazo: pena, rabia, angustia, miedo, terror o tristeza. Dos quedaron en una incomodidad sin veredicto. Tres sintieron algo cercano a la esperanza. Cuatro cambiaron de distancia mientras conversaban, y las cuatro hacia el presente.`,
    columnas: ["Ciencia ficción", "Plausible", "Probable", "Ya existe", "Preferible"],
    filas: [
      { id: "rechazo", t: "Rechazo", n: 10, d: "pena, rabia, angustia, miedo, terror, tristeza" },
      { id: "incomodidad", t: "Incomodidad", n: 2, d: "sin veredicto" },
      { id: "esperanza", t: "Esperanza", n: 3, d: "paz, pausa, un futuro esperanzador" }
    ],
    personas: [
      { c: "S2-P03", f: "rechazo", col: 3, q: "está a media hora" },
      { c: "S2-P01", f: "rechazo", col: 3, q: "Absolutamente" },
      { c: "S4-P01", f: "rechazo", col: 3, q: "contesta con su presente: «un KPI»" },
      { c: "S4-P02", f: "rechazo", col: 2, desde: 0, q0: "mucha ciencia ficción", q: "No lo veo para nada lejano" },
      { c: "S6-P02", f: "rechazo", col: 2, desde: 0, q0: "súper especulativo", q: "sí o sí va a estar" },
      { c: "S1-P01", f: "rechazo", col: 1, q: "no lo veo como tan imposible" },
      { c: "S6-P01", f: "rechazo", col: 3, desde: 2, q0: "No se ve tan lejano", q: "Todo eso ya se hace" },
      { c: "S3-P02", f: "rechazo", col: 2, q: "no estás tan lejos" },
      { c: "S5-P01", f: "rechazo", col: 3, q: "la medición ya es de hoy" },
      { c: "S3-P01", f: "rechazo", col: 3, q: "esto es ahora" },
      { c: "S1-P02", f: "incomodidad", col: 2, q: "no me sorprendería, pero tampoco me gustaría" },
      { c: "S5-P02", f: "incomodidad", col: 2, desde: 1, q0: "más que plausible", q: "va para probable" },
      { c: "S7-P02", f: "esperanza", col: 3, q: "ya está pasando" },
      { c: "S2-P02", f: "esperanza", col: 4, q: "una pausa que necesitamos" },
      { c: "S7-P01", f: "esperanza", col: 4, q: "más utópico que distópico" }
    ],
    notas: [
      { n: "0 de 15", d: "lo dejaron en la ciencia ficción." },
      { n: "1 de 15", d: "nombró la firma a los 18." },
      { n: "0 de 15", d: "nombraron las bajas." }
    ],
    fuente: "Figura 13 de la memoria. Filas: lo primero que dijeron sentir. Columnas: qué tan cerca lo vieron, en sus palabras, ordenado con las categorías del cono de futuros (Voros, 2003). Lo preferible queda fuera de la escala: dos personas no hablaron de distancia, sino de deseo.",
    lectura: {
      t: "¿Me quedé corta al exagerar, o el presente alcanzó a Vivero?",
      d: [
        `Lo leo de la segunda forma, por tres razones. La primera está en lo que la sala reconoció: las piezas, no el conjunto. Lo único que nadie reconoció es justo la única invención del mundo: criar personas como fuente.`,
        `La segunda está en quiénes miraron. La mayoría forma creativos o trabaja junto a quienes los forman, en un medio que se exige estar al día. Con más visitantes como las personas de la danza, Vivero probablemente se habría leído más lejos, como plausible.`,
        `La tercera está en el formato. Una experiencia inmersiva entra por varios sentidos a la vez y hace que el mundo se vea «real», y lo que se ve real se siente cerca.`,
        `No lo leo como una falla. Que personas que conocen bien la IA vieran a Vivero como algo que podría existir dentro de un año le da más peso a la conversación que hay que empezar a tener.`
      ]
    }
  },

  /* ---------------------------------------------------------------- TEMAS (Figura 14)
     m: una letra por sesión S1..S7 · s = surgió sin que la pregunta de la autora trajera la idea ·
     i = después de una pregunta que ya la traía · - = no apareció. Verificado contra el PDF (pág. 130). */
  temas: {
    id: "temas",
    kicker: "04 / Lo que descubrimos",
    titulo: `Siete temas atraviesan la sala`,
    entrada: `Un tema no es lo que más se repite, sino **un patrón de sentido** organizado alrededor de una idea. Están nombrados con frases de los participantes, porque la frase guarda mejor que un rótulo lo que estaba en juego.`,
    leyenda: { s: "Surgió sin que la pregunta de la autora trajera la idea", i: "Surgió después de una pregunta que ya la traía", n: "No apareció" },
    fuente: "Figura 14 de la memoria. Codificación propia a partir de los análisis por sesión.",
    /* una imagen por tema: registros propios y, donde ayuda, imágenes de apoyo con licencia libre (marcadas como tales) */
    imagenes: {
      "01": { src: "apoyo_halden", apoyo: true, alt: "Pasillo blanco y luminoso con puertas abiertas a ambos lados: interior de la cárcel de Halden, en Noruega.", pie: "La cárcel de Halden, en Noruega, que una participante nombró al ver la residencia (S6-P02).", fuente: "Imagen de apoyo · Justis- og politidepartementet, CC BY 2.0, vía Wikimedia Commons." },
      "02": { src: "tema_contrato", alt: "Pantalla de Vivero con el «Contrato de renovación · unidad 0031»: salida o renovación, y el audio de la curadora: «Eres libre de irte».", pie: "El contrato del Marco 3: «Eres libre de irte».", fuente: "Fotograma de la proyección. Elaboración propia con IA." },
      "03": { src: "tema_control", alt: "Vista en primera persona: una mano borra un dibujo; la interfaz marca «Control de novedad n.º 11» y la cifra 0,74.", pie: "Control de novedad n.º 11: la creatividad, medida.", fuente: "Fotograma de la proyección. Elaboración propia con IA." },
      "04": { src: "sala_3276", alt: "Visitantes revisando los dibujos y libros del escritorio.", pie: "Visitantes en el archivador de dibujos del escritorio.", fuente: "Registro de la sala, 26.11.2026." },
      "05": { src: "m2-13", alt: "Cámara de vigilancia: dos niñas sentadas una junto a la otra dibujando en una mesa larga.", pie: "CAM 07 · Taller: 0031 y 0047 dibujan juntas.", fuente: "Elaboración propia con IA." },
      "06": { src: "scan3-04", alt: "Estampado de cuadrados y círculos negros sobre papel rosado.", pie: "Obra del archivo de 0031, que el escritorio entrega a la ingesta.", fuente: "Elaboración propia, hecha a mano y escaneada." },
      "07": { src: "apoyo_datos", apoyo: true, alt: "Filas de racks de servidores negros en una sala de datos con piso técnico blanco.", pie: "Una sala de servidores: la infraestructura que empuja a la máquina.", fuente: "Imagen de apoyo · Carl Lender, CC BY 2.0, vía Wikimedia Commons." }
    },
    lista: [
      { n: "01", t: "«Ya existe»", d: "El mecanismo sin la institución", m: "sssssss",
        dijeron: [
          { q: "una cárcel blanca, con plantas", c: "S6-P02", ref: "l.79" },
          { q: "Todo eso ya se hace con la información. Loco, sí", c: "S6-P01", ref: "l.103" },
          { q: "falta la persona que haga la convergencia y decida aplicar un centro de crecimiento en serio", c: "S6-P02", ref: "l.107" }
        ],
        leo: `En las siete conversaciones alguien reconoció una pieza de Vivero en su presente. Lo que no reconocieron fue la institución: todo, menos la crianza, ya les resultaba conocido. Las personas que más piezas reconocieron son las que hoy admiten, evalúan o coordinan: hacen todos los días una versión real y suave de lo que hacen las curadoras de Vivero. Con quince personas no puedo afirmar que sea un patrón.`,
        especulo: `La pregunta útil no es quién construiría Vivero, sino quién se daría cuenta de que ya está armado.`,
        tabla: [
          ["Recluta niños y los forma por años", "El conservatorio y el club deportivo: «un niño entra a los ocho años»", "S5-P02"],
          ["Una beca a cambio del consentimiento familiar", "«si tú llegas a una persona de escasos recursos […] la gente lo va a aceptar»; el Sename", "S6-P02"],
          ["Una residencia bella", "La cárcel Halden: «una cárcel blanca, con plantas»", "S6-P02"],
          ["Todo se registra, también el pulso", "El análisis de conducta: «eso ya se hace. Se aplica»", "S6-P01"],
          ["Se cosecha la perspectiva, no solo la obra", "Un equipo de diseño que le entrega a una IA su identidad visual", "S6-P02"],
          ["La medición constante", "«la cantidad de mediciones, cajas negras»", "S5-P01"],
          ["Los indicadores de rendimiento", "El review que dejó de contar como «un KPI como investigadores»", "S4-P01"],
          ["La firma a los 18", "Nombrada, no reconocida: «pese a que no la estaban obligando a nada»", "S4-P01"],
          ["El retiro de obras y las bajas", "Nadie lo nombró", "—"],
          ["La crianza de personas como fuente", "Leída como ficción: «instituciones que casi que nos quiten el alma»", "S4-P02"]
        ],
        tablaFuente: "Tabla 22 de la memoria." },
      { n: "02", t: "«Si lo logran convencer»", d: "Extraer sin obligar", m: "sssissi",
        dijeron: [
          { q: "tal vez no moralmente bien, pero si lo logran hacer de alguna manera convencer, tal vez se pueda hacer", c: "S1-P02", ref: "l.23" },
          { q: "Pero me están entregando todas estas cosas bellas", c: "S6-P02", ref: "l.85" },
          { q: "Como una secta", c: "S2-P03", ref: "[06:47]" }
        ],
        leo: `Nadie imaginó a Vivero imponiéndose por la fuerza. En la sala aparecieron cuatro formas de convencer: la desigualdad, la belleza, la promesa de ser necesario y la pertenencia. Esto ya ocurre sin internado: en 2023, Meta publicó casi 180.000 dibujos infantiles anotados para entrenar modelos; cederlos era opcional. Nadie obligó a nadie: bastó una oferta.`,
        especulo: `¿Cuándo es libre un consentimiento, si la alternativa real es peor?` },
      { n: "03", t: "«No entendieron nada»", d: "La creatividad que se mide y la que se vive", m: "sssssss",
        dijeron: [
          { q: "No, no, no entendieron nada", c: "S3-P01", nombre: "Daniela Reyes", ref: "[03:05]" },
          { q: "la creatividad viene de experiencias, y esas experiencias deben ser muy diversas", c: "S5-P01", ref: "l.13" },
          { q: "el cuerpo es la mayor tecnología que existe aquí y ahora, hoy", c: "S7-P01", nombre: "Fernanda Montoya", ref: "l.43" }
        ],
        leo: `Vivero está construido desde cómo la industria de la IA entiende cultivar la creatividad, no desde cómo la viven quienes crean, y por eso cultiva exactamente lo que su teoría puede ver. Lo que la sala echó de menos —lo improbable, lo que no se registra, el cariño, el cuerpo— es lo que esa teoría no ve. Un sistema que solo cosecha lo que mide termina secando lo que necesita.`,
        especulo: `Si las escuelas y los modelos miden la creatividad de la misma manera, ¿qué creatividad estamos cultivando?`,
        tabla: [
          ["S1", "Una creatividad libre, sin fórmula", "«más libre, no tan exigida»"],
          ["S2", "La mezcla propia que convierte lo que llega en una decisión", "«una juguera que nosotros tenemos»"],
          ["S3", "La imaginación, lo vivido y lo que se construye con otros", "«los veranos con los primos»"],
          ["S4", "El dominio sobre la propia rutina y los días distintos", "«ningún día es igual al anterior»"],
          ["S5", "El gusto, las relaciones y la vida fuera de la productividad", "«quizás el gusto es más humano que la creatividad»"],
          ["S6", "Los estímulos reales y el juicio", "«necesitamos estos estímulos reales para nosotros también producir»"],
          ["S7", "El cuerpo, el tiempo y la necesidad", "«el tiempo creativo es un tiempo que se toma tiempo»"]
        ],
        tablaTitulo: "Dónde puso el valor cada sesión",
        tablaFuente: "Tabla 23 de la memoria." },
      { n: "04", t: "«Quizás el gusto es más humano»", d: "El gusto, y por qué también se cosecha", m: "-sisisi",
        dijeron: [
          { q: "Quizás el gusto es más humano que la creatividad.", c: "S5-P01", nombre: "Matías Ferrari", ref: "l.39" },
          { q: "al final le está enseñando una máquina a tener tu misma perspectiva", c: "S6-P02", nombre: "Trinidad Lazcano", ref: "l.35" },
          { q: "el juicio crítico que hay por detrás", c: "S4-P02", ref: "l.59" }
        ],
        leo: `Generar variaciones es crear; elegir entre ellas, y saber por qué, es gusto. Pero la sala también mostró por dónde se va: hoy se le enseña gusto a los modelos, y el gusto humano también puede empujar hacia el promedio. Si el gusto se le puede enseñar a una máquina, el valor no está en tener gusto, sino en un gusto que todavía no ha sido registrado y que elige contra lo que ya existe.`,
        especulo: `Lo único que queda a salvo, por ahora, es lo que todavía no sabemos decir.`,
        nota: "Llegó la mitad de las veces o más después de una pregunta de la autora: es, en parte, una respuesta a su marco." },
      { n: "05", t: "«¿Cómo aprenden los más jóvenes?»", d: "Lo colectivo, la herencia y los distintos sombreros", m: "sssss-s",
        dijeron: [
          { q: "te tiro una idea, te tiro una idea encima y la idea empieza como a crecer, crecer", c: "S3-P01", nombre: "Daniela Reyes", ref: "[23:35]" },
          { q: "un vacío para atrás, como no hay un conocimiento adquirido", c: "S4-P01", ref: "l.59" },
          { q: "yo canto porque la mamá canta", c: "S7-P01", ref: "l.55" }
        ],
        leo: `Si la dirección se aprende viendo a otro probar, equivocarse y explicar, no nace en la persona: tiene genealogía. La reserva de quienes saben dirigir no se agota porque los seniors pierdan el criterio, sino porque nadie lo hereda. Por eso propongo insistir en los espacios colectivos y mezclar generaciones.`,
        especulo: `La persona que va a faltar en 2036 es el junior que no se contrató en 2026.` },
      { n: "06", t: "«Bajo tu necesidad»", d: "El creativo, dueño de la necesidad", m: "-ssi--s",
        dijeron: [
          { q: "¿Cómo la IA puede saber lo que pesa, lo que te cuesta hacer algo?", c: "S7-P02", nombre: "Joshua Leyton", ref: "l.73" },
          { q: "“Mi plataforma resuelve tal cosa o innova en tal otra”. ¿Y cómo lo hago?", c: "S2-P01", ref: "[03:14]" }
        ],
        leo: `Es lo más importante que tomo de la sala: el creativo sigue siendo dueño de la necesidad. Vivero es la inversión exacta: ahí la niña crea bajo la necesidad del modelo, que es la novedad, y no bajo la suya.`,
        especulo: `¿Dónde se aprende a encuadrar una necesidad, si desaparece el trabajo de entrada donde antes se aprendía?` },
      { n: "07", t: "«Una falla del modelo económico»", d: "Lo que empuja a la máquina", m: "--isisi",
        dijeron: [
          { q: "ahí hay una falla del modelo que no es la IA, que es el modelo económico […] no es una falla de la tecnología", c: "S3-P01", ref: "[28:09–28:40]" },
          { q: "Ojalá", c: "S3-P02", ref: "[21:32]" },
          { q: "Falta la persona que diga, tengo plata y lo hago. Y lo van a hacer", c: "S6-P02", ref: "l.109" }
        ],
        leo: `Este tema lo abrí yo, y por eso va al final. Explica por qué la máquina avanza, pero no qué se pierde con ella. Una advertencia: no conviene defender el valor humano con el argumento de que la máquina nos necesita. Ese argumento dura lo que dure la escasez de datos humanos, y es exactamente el argumento que hace posible a Vivero.`,
        especulo: `Si no hacen de contrapeso las instituciones que forman a los creativos, el lugar vacío lo ocupa otra, con otros intereses. Vivero es esa otra.`,
        nota: "Llegó la mitad de las veces o más después de una pregunta de la autora." }
    ]
  },

  /* ---------------------------------------------------------------- LO QUE QUEDÓ */
  quedo: {
    id: "quedo",
    kicker: "Lo que quedó",
    titulo: `La experiencia no buscaba probar una tesis, sino abrir conversaciones.`,
    marcador: {
      antes: "saber explicar lo que se hizo",
      despues: "saber explicar por qué no se hizo otra cosa",
      d: `El cambio más importante es el marcador de la dirección. **Lo que se explica se puede entregar**, y hoy se paga por hora; la decisión que no se tomó no deja un ejemplo del que aprender.`
    },
    tabla: {
      confirma: [
        ["El valor no depende de usar o no IA: la línea separa a quien decide de quien acepta lo que la máquina le entrega", "S1-P02"],
        ["Extraer sin reponer se reconoce en las tres escalas: la persona que se engancha, el modelo que aprende la perspectiva, el mercado que no forma juniors", "S4, S6 y S3"],
        ["El mundo se construyó con señales reconocibles: la sala reconoció todo menos la crianza", "Tabla 22"]
      ],
      complica: [
        ["El gusto y la explicación también se cosechan: el marcador pasa de explicar qué a explicar por qué no", "S3, S5 y S6"],
        ["Entender la trampa no protege de ella", "S4-P01"],
        ["La fórmula que forma la dirección se vive como lo que mata la creatividad", "S1-P02"],
        ["La paradoja tiene fecha si lo que avanza es el algoritmo", "S6-P01"],
        ["La exageración se leyó como presente, no como plausible", "Figura 13"]
      ],
      agrega: [
        ["El creativo, dueño de la necesidad", "S7, S2 y S3"],
        ["La dirección tiene genealogía: se hereda en lo colectivo y entre generaciones", "S3, S4 y S7"],
        ["La desigualdad hace la persuasión", "S6"],
        ["La homogeneización empieza en las personas antes que en el modelo", "S2, S4 y S6"],
        ["El comprador que nadie ve: la cosecha ya ocurre en el mundo abierto", "S5 y lectura de la autora"]
      ],
      fuente: "Tabla 24 de la memoria."
    },
    palabras: {
      t: "Las palabras de la sala",
      d: "Algunas las inventaron los participantes; otras las armó la autora para nombrar lo que dijeron.",
      lista: [
        { t: "La juguera", d: "La mezcla propia de valores, emociones y contexto que convierte lo que llega en una decisión.", o: "S2-P01", quien: "sala" },
        { t: "El gusto", d: "Lo más humano, por encima de la creatividad: elegir y saber por qué.", o: "S5-P01", quien: "sala" },
        { t: "El olfato", d: "El criterio para decir «por aquí no va», que también se puede entrenar.", o: "S3-P02", quien: "sala" },
        { t: "Divergir juntos", d: "El tiempo colectivo de explorar y discutir, que la productividad se come.", o: "S3-P01", quien: "sala" },
        { t: "Los distintos sombreros", d: "Saber de varias áreas, sin pasar a llevar a las otras profesiones.", o: "S3-P01, S3-P02 y S4-P02", quien: "sala" },
        { t: "El vacío para atrás", d: "El saber que no se forma cuando se llega al resultado sin el camino.", o: "S4-P01", quien: "sala" },
        { t: "Adiestrar desde lo análogo", d: "Entrenar a la IA desde una persona y con tiempo, y la pregunta por quién adiestra a quién.", o: "S2-P02", quien: "sala" },
        { t: "Nos mecanizamos y la IA se humaniza", d: "El intercambio por el que la máquina gana humanidad aparente y nosotros perdemos rareza.", o: "S6-P02", quien: "sala" },
        { t: "Falta la convergencia", d: "Todas las piezas existen; falta quien las junte.", o: "S6-P02", quien: "sala" },
        { t: "Dueño de la necesidad", d: "Quien conserva la autoridad de nombrar qué pesa.", o: "S7-P02 y lectura de la autora", quien: "ambas" },
        { t: "La desigualdad hace la persuasión", d: "Mientras peor es la alternativa, menos distópica se ve la institución.", o: "Lectura de S6", quien: "autora" },
        { t: "El comprador que nadie ve", d: "Los modelos que se alimentan gratis de lo que publicamos.", o: "Lectura de S5", quien: "autora" },
        { t: "Explicar por qué no", d: "El marcador de la dirección después de la sala.", o: "Lectura de S3 y S6", quien: "autora" },
        { t: "La paradoja con fecha", d: "La IA nos necesita mientras no aprenda a fabricar su propia rareza.", o: "Lectura de S6", quien: "autora" }
      ],
      fuente: "Tabla 26 de la memoria."
    },
    preguntas: {
      t: "Las preguntas que quedaron abiertas",
      d: "No buscan un dato que las cierre; valen como preguntas.",
      lista: [
        { s: "S1", q: "¿Debería haber obras que no se puedan cosechar, aunque alguien firme?" },
        { s: "S2", q: "¿Qué estamos metiendo hoy en nuestras jugueras, si lo que vemos y leemos ya viene mezclado?" },
        { s: "S3", q: "¿A quién se le paga hoy por explorar?" },
        { s: "S3", q: "Si la dirección se aprende mirando a otros, ¿quién paga esa herencia cuando ya no conviene formar juniors?" },
        { s: "S4", q: "Si entender la trampa no basta para salir de ella, ¿qué basta?" },
        { s: "S5", q: "Si el gusto se puede enseñar a una máquina, ¿qué parte del gusto sigue siendo nuestra?" },
        { s: "S6", q: "¿Cuándo es libre un consentimiento si la alternativa real es peor?" },
        { s: "S7", q: "¿Quién decide qué necesidad vale, y dónde se aprende a decidirlo si desaparece el trabajo de entrada?" }
      ]
    }
  },

  /* ---------------------------------------------------------------- CONCLUSIONES */
  conclusion: {
    id: "conclusion",
    kicker: "05 / Conclusiones",
    apertura: `Materializar un futuro posible no demostró dónde está el valor de la creación humana: lo puso a conversar.`,
    tres: [
      { t: "Un umbral, no un argumento", d: `La sala encontró lo que no se esperaba: paz donde se diseñó una cosecha, persuasión donde se diseñó un contrato, gusto donde la tesis hablaba de dirección. **Un argumento se puede rebatir; una experiencia obliga a responder desde la propia vida.**` },
      { t: "Del futuro al presente", d: `Se les pidió imaginar que ese mundo existía, y muchas personas contestaron con su trabajo de hoy. **La especulación no sirvió para predecir, sino para que el presente se volviera visible.**` },
      { t: "Una tensión sin resolver", d: `Nadie salió a favor o en contra de la IA. Salieron con un lugar para el valor —el gusto, lo vivido, lo que se aprende con otros, el cuerpo, la necesidad— y con una advertencia que la tesis no tenía: **eso también se puede cosechar.**` }
    ],
    posicion: `Creo que la amenaza más concreta de la IA para los creativos no es que haga nuestro trabajo, sino que lo hagamos solos: a puerta cerrada, sin divergir con nadie, sin enseñarle a nadie.`,
    posicionRef: "Agustina Porter, capítulo 8",
    cierre1: `Diseñé Vivero para que estuviera a diez años, y la sala lo vio a uno.`,
    cierre2: `La frontera invisible no está entre las personas y la máquina. Está entre decidir y aceptar.`,
    alcances: {
      t: "Alcances del encuentro",
      d: [
        `Lo que se concluye vale para el lugar desde donde se miró: quince personas, elegidas por conveniencia, en un solo día y casi todas vinculadas a una misma facultad de diseño.`,
        `Conversaron en parejas y en un trío, y eso cambia lo que cada persona dice. Muchas conocen a la autora, lo que pudo suavizar lo que dijeron de la pieza más que lo que dijeron del mundo.`,
        `No hubo piloto, pauta ni tarjetas, y no se midieron actitudes: se registraron conversaciones.`,
        `La voz de la autora también está en el material: condujo el recorrido y en algunas sesiones trajo el marco (la economía en S3, la densidad de dirección en S2). Se marca junto a cada cita que lo necesita y en la Figura 14.`
      ]
    },
    sigue: `Vivero se volvió a montar el 9 de diciembre de 2026, esta vez para docentes, en el marco de un seminario de profesores dedicado a la IA.`
  },

  colofon: {
    creditos: [
      ["Investigación, diseño y dirección", "Agustina Porter de la Fuente"],
      ["Memoria", "«La Frontera Invisible». Diseño de Interacción Digital, Universidad del Desarrollo, 2026"],
      ["Sala", "Centro DES, 25 y 26 de noviembre de 2026"],
      ["Imágenes y videos del mundo", "Elaboración propia con IA (Midjourney V8.2 y Kling). Ningún menor real aparece en la pieza."],
      ["Fotografías y registros de la sala", "Elaboración propia"],
      ["Tipografías", "Archivo, IBM Plex Serif e IBM Plex Mono (SIL Open Font License)"]
    ],
    consentimiento: "Las quince personas firmaron su consentimiento para ser grabadas, citadas y nombradas. Las citas mantienen el código de la memoria (sesión y orden en la conversación) y su ubicación en la transcripción: l. = línea; [mm:ss] = minuto.",
    memoria: { t: "Leer la memoria completa", href: "#", pendiente: true }
  }
};
