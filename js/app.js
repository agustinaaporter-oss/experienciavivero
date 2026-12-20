/* ==========================================================================
   VIVERO · estructura y comportamiento
   Lee window.VIVERO (js/contenido.js) y arma la publicación.
   Sin dependencias. Las escenas de scroll usan position: sticky + una
   variable CSS --p (0 → 1) que calcula este archivo.
   ========================================================================== */
(() => {
  "use strict";
  const C = window.VIVERO;
  const doc = document.documentElement;
  const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
  doc.classList.add("js");
  if (RM.matches) doc.classList.add("rm");

  /* ------------------------------------------------------------ utilidades */
  const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sub = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => 1 - Math.pow(1 - t, 3);

  const img = (o, sizes = "100vw", cls = "", lazy = true) =>
    `<img class="${cls}" src="media/img/${o.src}.webp" srcset="media/img/${o.src}-s.webp 800w, media/img/${o.src}.webp 1600w" sizes="${sizes}" alt="${esc(o.alt || "")}" ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;

  /* texto con jerarquía: **negrita** e *itálica* marcadas en contenido.js */
  const md = (s = "") => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");

  const pie = (o, extra = "") => o && (o.pie || o.fuente)
    ? `<figcaption class="pie">${o.apoyo ? `<span class="apoyo">Imagen de apoyo</span> ` : ""}${o.pie ? `<span>${esc(o.pie)}</span>` : ""}${o.fuente ? ` <span class="pie__f">${esc(o.fuente)}</span>` : ""}${extra}</figcaption>` : "";

  const fig = (o, sizes, cls = "") => `<figure class="foto ${cls}">${img(o, sizes)}${pie(o)}</figure>`;

  /* cita de participante: siempre con código; nombre si la memoria lo usa */
  const firma = q => `<span class="firma">${q.nombre ? `${esc(q.nombre)} · ` : ""}<span class="cod">${esc(q.c)}</span>${q.rol ? `, ${esc(q.rol)}` : ""}${q.ref ? ` <span class="ref">${esc(q.ref)}</span>` : ""}</span>`;
  const voz = (q, cls = "") => `<blockquote class="voz ${cls}"><p>«${esc(q.q)}»</p><footer>${firma(q)}${q.nota ? ` <span class="voz__nota">${esc(q.nota)}</span>` : ""}</footer></blockquote>`;
  const lectura = (arr, titulo = "Lectura de la autora") =>
    `<aside class="lectura"><p class="etq">${titulo}</p>${arr.map(t => `<p>${esc(t)}</p>`).join("")}</aside>`;

  /* Video documental: corre solo y en silencio cuando entra en pantalla, se pausa al salir.
     El sonido y la vista ampliada se activan a mano. Con movimiento reducido no arranca solo. */
  const medio = (v, cls = "") => v.pendiente
    ? `<figure class="pendiente ${cls}"><div><p class="etq">Espacio reservado</p><p>${esc(v.t)}</p><p class="pendiente__d">${esc(v.nota || "Fragmento por seleccionar. Confirmar autorización de publicación antes de incorporarlo.")}</p></div></figure>`
    : `<figure class="medio ${cls}" data-medio${v.manual ? " data-manual" : ""}>
        <div class="medio__marco">
          <video class="medio__v" muted loop playsinline preload="none" poster="media/video/${esc(v.poster)}" data-src="media/video/${esc(v.src)}"${v.t0 ? ` data-t0="${v.t0}"` : ""} aria-label="${esc(v.t)}"></video>
          <div class="medio__ui">
            <button class="medio__b medio__pausa" type="button" aria-label="Pausar" data-on="Pausa" data-off="Reproducir">Pausa</button>
            ${v.audio ? `<button class="medio__b medio__son" type="button" aria-pressed="false">Sonido</button>` : ""}
            <button class="medio__b medio__full" type="button" data-video="${esc(v.src)}" data-poster="${esc(v.poster || "")}" data-titulo="${esc(v.t)}" data-desc="${esc(v.d || "")}" data-fuente="${esc(v.fuente || "")}" aria-label="Ver en grande: ${esc(v.t)}">Ampliar</button>
          </div>
          <span class="medio__dur">${esc(v.dur || "")}</span>
        </div>
        <figcaption class="pie"><span class="medio__t">${esc(v.t)}</span>${v.d ? ` <span>${esc(v.d)}</span>` : ""}${v.fuente ? ` <span class="pie__f">${esc(v.fuente)}</span>` : ""}</figcaption>
      </figure>`;

  const kicker = (t, cls = "") => `<p class="kicker ${cls} rv">${esc(t)}</p>`;
  /* titular con revelado por máscara, línea por línea */
  const titular = (lineas, tag = "h2", cls = "") =>
    `<${tag} class="tit ${cls} rv rv-mask">${(Array.isArray(lineas) ? lineas : [lineas]).map(l => `<span class="ln"><span>${l}</span></span>`).join("")}</${tag}>`;

  const temaDe = (sid) => { const i = +sid.slice(1) - 1; return C.temas.lista.map(t => ({ n: t.n, t: t.t, v: t.m[i] })); };
  const marca = v => v === "s" ? `<i class="mk mk--s" aria-label="surgió sola"></i>` : v === "i" ? `<i class="mk mk--i" aria-label="después de una pregunta de la autora"></i>` : `<i class="mk mk--n" aria-label="no apareció"></i>`;

  /* ------------------------------------------------------------ capítulos y sus partes (índice y navegación) */
  const CAPS = C.capitulos;
  const PARTES = {
    inicio: [["inicio", "Portada"], ["vivero-que", "La institución"], ["mundo", "La residencia"], ["promo", "El video promocional"], ["entrar", "Entrar"]],
    escritorio: [["escritorio", "Portada"], ["llamada", "La llamada"], ["esc-objetos", "La mesa"], ["archivo", "Archivo personal"]],
    camaras: [["camaras", "Portada"], ["cam-proy", "Las dos proyecciones"], ["cam-cuadricula", "La cuadrícula"], ["cam-edades", "11, 15 y 18 años"], ["cam-dato", "De escena a dato"]],
    ingesta: [["ingesta", "Portada"], ["ing-b", "El monitor"], ["ingesta-obras", "El protocolo"], ["ing-veredicto", "El veredicto"], ["ing-extrae", "Lo que extrae"], ["ing-corpus", "El corpus"], ["profundizar", "Seguir"]],
    documentacion: [["documentacion", "Portada"], ["sala", "La sala"], ["recorrido", "El recorrido"], ["exp-espacio", "El espacio"], ["registros", "Registros"], ["doc-dia", "El día"]],
    resultados: [["resultados", "Cómo se conversó"], ["sesiones", "Las siete conversaciones"], ["reacciones", "Lo que provocó"], ["siete-temas", "Siete temas"], ["quedo", "Lo que le hizo a la tesis"], ["lexico", "Las palabras de la sala"], ["criterios", "Ocho criterios"], ["conclusion", "Lo que deja"], ["res-memoria", "Capítulo 7 completo"]],
    investigacion: [["investigacion", "La memoria"]]
  };
  /* navegación interna de una sección: sus partes, en una línea discreta bajo la portada */
  const enEsta = (id, rotulo = "En esta fase") => `<nav class="enesta" aria-label="${esc(rotulo)}"><span class="etq">${esc(rotulo)}</span><ol>${PARTES[id].slice(1).map(([h, t], k) => `<li><a href="#${h}"><span>${String(k + 1).padStart(2, "0")}</span>${esc(t)}</a></li>`).join("")}</ol></nav>`;
  const MEM = window.MEMORIA || {};

  /* colocación del archivo del escritorio: [col inicio, col fin, margen superior (vw), giro, col móvil inicio, fin, parallax] */
  const ARCHIVO = [
    [1, 6, 0, 0, 1, 13, .05], [7, 10, 8, -1.6, 1, 8, -.04], [11, 13, 2, 0, 7, 13, .03],
    [2, 5, -4, 1.4, 1, 8, -.05], [6, 11, 6, 0, 1, 13, .04], [1, 5, 4, -1.2, 6, 13, -.03],
    [6, 9, 10, 0, 1, 8, .05], [10, 13, -2, 1.8, 6, 13, -.04], [1, 7, 4, 0, 1, 13, .03],
    [8, 11, 0, -1.4, 1, 8, -.05], [3, 6, 6, 1.2, 6, 13, .04], [7, 10, 10, 0, 1, 8, -.03],
    [10, 13, 2, -1.6, 6, 13, .05]
  ];

  /* posición de cada obra «sobre la mesa» antes de ordenarse: desplazamiento x, y (% de su celda) y giro */
  const OBRAS = [[30, 40, -8], [-20, 70, 6], [60, -10, 11], [-40, 20, -5], [10, -50, 9], [-70, 30, -12],
                 [50, 60, 7], [-10, -40, -9], [40, 10, 13], [-60, -20, 4], [20, -60, -7], [-30, 50, 10]];

  /* ==================================================================== RENDER */
  const R = {};

  R.apertura = () => {
    const a = C.apertura;
    return `
    <section id="inicio" class="sec apertura" data-plano="presente" aria-labelledby="t-ap">
      <div class="escena escena--apertura" data-escena="apertura" data-suave>
        <div class="pin">
          <p class="ap-meta"><span>${esc(C.meta.subtitulo)}</span><span>${esc(C.meta.lugar)} · ${esc(C.meta.fecha)}</span></p>
          <div class="ap-ventana">
            ${img(a.imagen, "100vw", "ap-img", false)}
          </div>
          <div class="ap-portada">
            <h1 id="t-ap" class="ap-logo">VIVERO<span>./</span></h1>
            <p class="ap-frase" title="${esc(a.fraseFuente)}">${a.frase.map((l, i) => `<span class="ln"><span>${i ? `<em>${esc(l)}</em>` : esc(l)}</span></span>`).join("")}</p>
          </div>
          <p class="ap-scroll" aria-hidden="true"><span>Desplázate para entrar</span><i></i></p>
          <p class="ap-caps" aria-hidden="true">${CAPS.filter(c => c.fase).map(c => `<span>${c.fase} ${esc(c.t)}</span>`).join("")}</p>
          <div class="ap-ctx" id="contexto-intro">
            <p class="kicker">${esc(C.presenta.kicker)}</p>
            <h2 class="ap-ctx__t">Un consorcio de IA que recluta niñas y niños de 11 años en el Chile rural y los cría como <em>fuente de novedad.</em></h2>
          </div>
        </div>
      </div>
      <p class="visually-hidden pie__f">Portada: ${esc(a.imagen.pie)} ${esc(a.imagen.fuente)} Frase: ${esc(a.fraseFuente)}.</p>
    </section>`;
  };

  /* lo secundario de la entrada: la ficha de la institución y la residente 0031, y una línea que declara la ficción */
  R.presenta = () => {
    const x = C.presenta, m = C.mundo;
    return `
    <section id="vivero-que" class="sec pres" data-plano="ficcion" aria-labelledby="t-pres">
      <div class="g pres__a">
        <div class="pres__inst c-1-6 rv">
          <h2 id="t-pres" class="pres__k">La institución</h2>
          <dl class="ficha pres__ficha">${m.ficha.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
        </div>
        <figure class="pres__0031 c-8-12 rv">
          ${img(m.protagonista.marcos[0].img, "(min-width:760px) 30vw, 80vw")}
          <figcaption><span class="pres__k">${esc(x.quien.t)}</span><span class="pres__qd">${md(x.quien.d)}</span><span class="pie__f">${esc(m.protagonista.marcos[0].img.fuente)}</span></figcaption>
        </figure>
      </div>
      <p class="pres__aviso"><span class="sello">Ficción</span> ${esc(x.aviso)} <a href="#investigacion">Sobre el proyecto →</a></p>
    </section>`;
  };

  /* salida de la entrada: las frases de la proyección de introducción y el paso al escritorio */
  R.puente = () => {
    const P = C.contexto.puente;
    return `
    <section class="sec entrar" id="entrar" data-plano="ficcion" aria-label="Entrar a Vivero">
      <a class="ctx-puente pres__puente" href="#escritorio">
        <span class="ctx-puente__img">${img({ src: "e2-05", alt: "Un dormitorio de la residencia, con una ventana ovalada hacia el bosque." }, "(min-width:760px) 58vw, 100vw")}</span>
        <span class="ctx-puente__tx">
          <span class="ctx-puente__antes">«${esc(P.antes)}»</span>
          <span class="ctx-puente__q">${esc(P.pregunta)}</span>
          <span class="ctx-puente__ano"><b>${esc(P.ano)}</b> ${esc(P.funda)}</span>
          <span class="ctx-puente__ir">Entrar a Vivero <i aria-hidden="true">→</i></span>
        </span>
      </a>
      <p class="pie__f">Frases de la proyección de introducción de la sala. Imagen: un dormitorio de Vivero (E2-05), elaboración propia con IA.</p>
    </section>`;
  };

  /* 01 · contexto como introducción editorial: tres movimientos con su imagen, una pausa para la pregunta
     y el paso hacia Vivero con las mismas palabras de la proyección de la sala */
  R.contexto = () => {
    const x = C.contexto, V = x.visual, P = x.puente;
    const mov = (b, i) => {
      const v = V[i] || { imgs: [] };
      const tx = `<div class="mv__tx">
          <p class="mv__n">${b.n} <span>/ 03</span></p>
          <h3 class="mv__t">${esc(b.t)}</h3>
          <p class="mv__c">${md(b.corto)}</p>
          ${v.dice ? `<p class="mv__dice"><span class="etq">En la proyección</span>«${esc(v.dice)}»</p>` : ""}
          <details class="mas"><summary>Leer más</summary><p>${esc(b.d)}</p></details>
        </div>`;
      /* 01: dibujo y generación, dos formas de producir una imagen, a la misma escala */
      const par = v.par ? `<div class="mv__par">
          ${v.par.map((f, k) => `<figure class="mv__pf mv__pf--${k}">
            <p class="mv__rot"><b>${esc(f.rotulo)}</b> <span>${esc(f.sub)}</span></p>
            ${img(f, "(min-width:900px) 32vw, 50vw")}
            ${pie(f)}
          </figure>`).join("")}
        </div>${v.prompt ? `<p class="mv__prompt"><span class="etq">Instrucción · ${esc(v.prompt.herramienta)}</span><span class="mv__prompt-t">${esc(v.prompt.texto)}</span></p>` : ""}` : "";
      /* 02: la serie completa, una sola vez: se lee como hoja de contactos */
      const S = v.serie;
      const serie = S ? `<figure class="mv__serie" role="group" aria-label="${esc(S.alt)}">
          <ol class="mv__hoja">${Array.from({ length: S.n }, (_, k) => {
            const nn = String(k + 1).padStart(2, "0");
            return `<li${k + 1 === S.marca ? ' class="es-marca"' : ""}>${img({ src: `ctx_serie_${nn}`, alt: "" }, "(min-width:900px) 12vw, 25vw")}<span>${nn}</span></li>`;
          }).join("")}</ol>
          <figcaption class="mv__serie-pie">
            <p class="mv__serie-i">${esc(S.intro)}</p>
            <p class="mv__serie-l">${esc(S.lectura)}</p>
            <p class="mv__serie-f"><span>${esc(S.nota)}</span> <span class="pie__f">${esc(S.fuente)}</span></p>
          </figcaption>
        </figure>` : "";
      const im = (v.imgs || []).map((f, k) => `<figure class="foto mv__f mv__f--${k}">${img(f, k ? "(min-width:760px) 44vw, 100vw" : "(min-width:760px) 40vw, 100vw")}${pie(f)}</figure>`).join("");
      const fr = (v.fragmentos || []).map(f => `<blockquote class="mv__frag"><p>${esc(f.t)}</p><footer>${esc(f.f)}</footer></blockquote>`).join("");
      return `<article class="mv mv--${i}" aria-labelledby="mv-${i}">${tx.replace('class="mv__t"', `class="mv__t" id="mv-${i}"`)}${par}${serie}${im}${fr ? `<div class="mv__frags">${fr}</div>` : ""}</article>`;
    };
    return `
    <section id="contexto" class="sec contexto ctx5" data-plano="presente" aria-labelledby="t-ctx">
      <header class="g inv-cab"><p class="inv-cap__n c-1-3">Contexto</p><h2 id="t-ctx" class="inv-cap__t c-1-9">El presente, en tres movimientos</h2><p class="texto-s c-1-7">Lo que mostraba la proyección de introducción de la sala, con sus fuentes.</p></header>
      ${x.bloques.map(mov).join("")}
      <div class="ctx-pausa" id="pregunta">
        <p class="etq">${esc(x.preguntaNota)}</p>
        <p class="ctx-pausa__q">${md(x.pregunta)}</p>
        <p class="ctx-pausa__r">${md(x.respuestaCorta)}</p>
        <details class="mas ctx-pausa__hip"><summary>La hipótesis</summary><p>${md(x.hallazgo.d)}</p></details>
      </div>

    </section>`;
  };

  /* un capítulo de la memoria: título, primera frase y cada sección completa en un desplegable */
  const primeraOracion = h => { const m = (h || "").match(/<p>(.*?)<\/p>/); if (!m) return ""; const t = m[1]; const o = t.match(/^.+?[.!?](?=\s+[A-ZÁÉÍÓÚÑ¿«]|$)/); return o ? o[0] : t; };
  const memoriaCap = (n, id, titulo, rotulo, extra = "", solo) => {
    const c = MEM[n]; if (!c) return "";
    const secs = solo ? c.secciones.filter((x, k) => solo.includes(k)) : c.secciones;
    const lead = primeraOracion(c.intro || (secs[0] && secs[0].html));
    return `
    <section id="${id}" class="sec inv-cap" data-plano="presente" aria-labelledby="t-${id}">
      <header class="g inv-cab">
        <p class="inv-cap__n c-1-3">${esc(rotulo)}</p>
        <h2 id="t-${id}" class="inv-cap__t c-1-9">${esc(titulo)}</h2>
        ${lead ? `<p class="inv-cap__lead c-1-8">${lead}</p>` : ""}
        <p class="inv-cap__m pie__f c-9-12">${n === "00" ? "Introducción de la memoria" : `Memoria, capítulo ${+n} · «${esc(c.t)}»`}</p>
      </header>
      ${extra}
      ${c.intro && n !== "00" ? `<div class="g"><details class="desp c-1-12 inv-sec"><summary><span class="etq">Entrada del capítulo</span></summary><div class="mem">${c.intro}</div></details></div>` : ""}
      ${n === "00" ? `<div class="g"><div class="mem mem--abierta c-1-9">${c.intro}</div></div>` : ""}
      <ol class="g inv-secs">${secs.map((x, k) => `<li class="c-1-12"><details class="desp inv-sec" id="${solo && n === "07" ? `${id}-${x.id}` : x.id}"><summary><span class="etq">${String(k + 1).padStart(2, "0")}</span><span>${esc(x.t)}</span></summary><div class="mem">${x.html}</div></details></li>`).join("")}</ol>
    </section>`;
  };

  /* Investigación: una página para descargar la memoria completa */
  R.invDescarga = () => {
    const CAPS_M = [["01", "Introducción"], ["02", "Dónde reside el valor"], ["03", "Del hallazgo al what if"], ["04", "Investigar especulando"], ["05", "Vivero"], ["06", "La dirección a la vista"], ["07", "La sala habitada"], ["08", "Conclusiones"]];
    return `
    <section id="investigacion" class="sec desc" data-plano="presente" aria-labelledby="t-inv">
      <div class="g desc__g">
        <figure class="desc__tapa c-1-5 rv">${img({ src: "memoria_portada", alt: "Portada de la memoria «La frontera invisible»." }, "(min-width:760px) 34vw, 80vw")}</figure>
        <div class="desc__tx c-7-12 rv">
          <p class="desc__k">Investigación · memoria de título</p>
          <h2 id="t-inv" class="desc__t">La frontera <em>invisible</em></h2>
          <p class="desc__meta">Agustina Porter · Diseño de Interacción Digital · Universidad del Desarrollo · 2026</p>
          <p class="desc__d">${md(C.contexto.respuestaCorta)}</p>
          <a class="desc__b" href="media/doc/La_Frontera_Invisible_Porter_2026.pdf" download>Descargar la memoria <span>PDF · 186 páginas · 7,2 MB</span><i aria-hidden="true">↓</i></a>
          <a class="desc__ver" href="media/doc/La_Frontera_Invisible_Porter_2026.pdf" target="_blank" rel="noopener">Abrir en otra pestaña ↗</a>
          <ol class="desc__caps" aria-label="Capítulos">${CAPS_M.map(([n, t]) => `<li><span>${n}</span>${esc(t)}</li>`).join("")}</ol>
        </div>
      </div>
    </section>`;
  };

  R.invAb = () => `
    <section id="investigacion" class="sec inv-ab" data-plano="presente" aria-labelledby="t-inv">
      <div class="g">
        <p class="cab__n c-1-6">Investigación y memoria</p>
        <h2 id="t-inv" class="tit tit--l c-1-10 rv">De dónde nace Vivero y por qué se tomaron sus decisiones.</h2>
        <p class="lead c-1-7 rv">${md(C.contexto.respuesta)}</p>
        <p class="texto-s c-8-12 rv">Esta sección reúne la memoria de título «La Frontera Invisible» (Diseño de Interacción Digital, UDD, 2026): cada parte abre con una línea y guarda el texto completo de la memoria en sus desplegables.</p>
        <div class="c-1-12">${enEsta("investigacion", "En esta sección")}</div>
      </div>
    </section>`;

  R.invCaps = () => {
    const m = C.mundo;
    const senales = `<div class="g inv-senales"><details class="desp c-1-12" id="critica"><summary><span class="etq">Señales del presente</span><span>${esc(m.critica.t)}</span></summary>
          <p>${esc(m.critica.d)}</p>
          <table class="tabla"><thead><tr><th scope="col">Rasgo de Vivero</th><th scope="col">Señal del presente</th></tr></thead>
          <tbody>${m.critica.senales.map(([a, b], i, arr) => `<tr${i === arr.length - 1 ? ' class="destaca"' : ""}><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table>
          <p class="pie__f">${esc(m.critica.fuente)}</p>
        </details></div>`;
    const k = C.camaras, ing = C.ingesta;
    const mira = `<div class="cam-princ inv-mira" id="cam-mira">
        <div class="g cam-princ__cab"><p class="etq c-1-6">Cómo mira Vivero · principios de dirección</p><p class="pie__f c-8-12">${esc(k.principiosFuente)} Fotogramas de las proyecciones. Elaboración propia con IA.</p></div>
        <ol class="mira" aria-label="Cinco reglas de la mirada de Vivero">${k.principios.map((x, i) => `<li class="mira__i" style="--i:${i}"><figure class="mira__img">${img(x.img, "(min-width:1100px) 19vw, (min-width:760px) 30vw, 78vw")}<figcaption class="pie"><span>${esc(x.img.pie)}</span></figcaption></figure><p class="mira__n">${String(i + 1).padStart(2, "0")}</p><p class="mira__t">${md(x.t)}</p></li>`).join("")}</ol>
      </div>`;
    const lecturas = `<div class="g inv-lect"><div class="c-1-8"><p class="etq">Lecturas de la autora sobre la sala</p>
        <p>${esc(k.cierre)}</p><p>${esc(ing.estilo)}</p><p>${md(ing.baja)}</p><p>${md(ing.proceso)}</p>
        <p class="pie__f">Antes estaban dentro de las fases Cámaras e Ingesta. Desarrollo completo en las secciones de este capítulo.</p></div></div>`;
    return [
      memoriaCap("00", "inv-pregunta", "Problemática, pregunta y objetivos", "Pregunta y objetivos"),
      memoriaCap("02", "inv-02", "Dónde reside el valor", "Fundamentos teóricos"),
      memoriaCap("03", "inv-03", "Del hallazgo al what if", "Diseño especulativo"),
      memoriaCap("04", "inv-04", "Investigar especulando", "Metodología"),
      memoriaCap("05", "inv-05", "Vivero: decisiones conceptuales", "Decisiones conceptuales", senales + mira + lecturas),
      memoriaCap("06", "inv-06", "La dirección a la vista", "Proceso de desarrollo"),
      memoriaCap("07", "inv-ref", "Las reacciones como resultado", "Antecedentes y referentes", "", [0]),
      memoriaCap("08", "inv-conc", "Conclusiones", "Conclusiones académicas", "", [0, 1, 5])
    ].join("");
  };

  /* al final del recorrido de Vivero y de cada dimensión: las otras, como accesos editoriales */
  R.profundizar = (sin = "vivero") => {
    const D = C.dimensiones.filter(d => d.id !== sin);
    const ir = d => d.id === "vivero" ? "inicio" : d.id;
    if (sin === "vivero") {
      const P = [["documentacion", "Cómo fue la experiencia presencial"], ["resultados", "Qué surgió de las entrevistas y observaciones"], ["investigacion", "De dónde nace el proyecto"]];
      return `
    <nav class="prof prof--fin" id="profundizar" aria-label="Seguir: otras dimensiones del proyecto">
      <div class="prof__cab"><p class="prof__k">Aquí termina el recorrido por Vivero.</p><p class="prof__s">Si quieres, puedes seguir por fuera del mundo:</p></div>
      <ol class="prof__tres">${P.map(([id, t]) => { const c = CAPS.find(x => x.id === id), d = C.dimensiones.find(x => x.id === id); return `<li><a class="prof__c" href="#${id}"><span class="prof__img${id === "investigacion" ? " prof__img--libro" : ""}">${img({ src: c.img, alt: id === "investigacion" ? "Portada de la memoria «La frontera invisible»." : "" }, "(min-width:760px) 30vw, 100vw")}</span><span class="prof__n">${esc(d.t)}</span><span class="prof__q">${esc(t)} <i aria-hidden="true">→</i></span></a></li>`; }).join("")}</ol>
    </nav>`;
    }
    return `
    <nav class="prof" id="${sin === "vivero" ? "profundizar" : `prof-${sin}`}" aria-label="Otras dimensiones del proyecto">
      <p class="prof__k">${sin === "vivero" ? "Aquí termina el recorrido por Vivero. Si quieres seguir:" : "Seguir por otra dimensión del proyecto:"}</p>
      <ol>${D.map(d => `<li><a class="prof__a${d.id === "vivero" ? " prof__a--vivero" : ""}" href="#${ir(d)}"><span class="prof__t">${esc(d.t)} <em>${esc(d.sub)}</em></span><span class="prof__d">${esc(d.d)}</span><i aria-hidden="true">→</i></a></li>`).join("")}</ol>
    </nav>`;
  };

  R.mundo = () => {
    const m = C.mundo;
    return `
    <section id="mundo" class="sec mundo" data-acto="imaginamos" data-plano="ficcion" aria-labelledby="t-mundo">
      <header class="cap-hero">
        ${img(m.imagenes[0], "100vw", "cap-hero__img")}
        <div class="cap-hero__t"><p class="cap-hero__n">La residencia</p><h2 id="t-mundo" class="cap-hero__h">Vivero<span>./</span></h2></div>
        <p class="pie__f">${esc(m.imagenes[0].pie)} ${esc(m.imagenes[0].fuente)}</p>
      </header>
      <div class="g mundo-imgs" id="promo">
        <div class="mundo-video c-1-9 rv">${medio(m.video, "medio--grande")}</div>
        <div class="mundo-lado c-10-12">
          <p class="mundo-linea rv">Concreto blanco curvo, madera clara, textiles, plantas por todas partes y talleres.</p>
          <figure class="mundo-taller rv">${img(m.imagenes[1], "(min-width:760px) 25vw, 100vw")}<figcaption class="pie__f">${esc(m.imagenes[1].pie)} ${esc(m.imagenes[1].fuente)}</figcaption></figure>
        </div>
      </div>
      <div class="g mundo-b">
        ${m.roles.map((r, i) => `<div class="rol rol--${i} rv"><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p></div>`).join("")}
      </div>
    </section>`;
  };

  R.camaras = () => {
    const k = C.camaras, P = k.proyecciones, Pm = C.mundo.protagonista;
    const pts = Pm.marcos.map((x, i) => [20 + i * 80, 100 - (+x.indice.replace(",", ".")) * 100]);
    const curva = `<svg class="curva" viewBox="0 0 200 70" aria-hidden="true"><polyline points="${pts.map(q => q.join(",")).join(" ")}" /><g>${pts.map((q, i) => `<circle data-i="${i}" cx="${q[0]}" cy="${q[1]}" r="3.2"/>`).join("")}</g></svg>`;
    /* cada edad es una secuencia: el número grande, las dos tomas del mismo minuto y lo que registra la interfaz sobre la imagen */
    const edad = (a, i) => `
      <article class="edad edad--${i}" id="edad-${i}" aria-labelledby="edad-t-${i}">
        <div class="edad__sec">
          <p class="edad__n" aria-hidden="true">${a.edad}</p>
          <figure class="edad__cam rv">${img(a.cam, "(min-width:760px) 56vw, 100vw")}<figcaption><span class="edad__hud">CÁMARAS · ${esc(a.cam.pie.split(".")[0].replace(/^Cámaras · /, ""))}</span></figcaption></figure>
          <figure class="edad__lente rv">${img(a.lente, "(min-width:760px) 50vw, 100vw")}<figcaption><span class="edad__hud">LENTE 0031 · ${a.ano}</span><ul class="edad__reg">${a.registra.map(r => `<li>${esc(r)}</li>`).join("")}</ul></figcaption></figure>
          <div class="edad__t rv">
            <p class="edad__meta"><span>${esc(a.marco)} · ${a.ano}</span><span class="edad__idx" aria-label="Distancia al promedio del modelo: ${a.indice}">${a.indice}</span></p>
            <h3 id="edad-t-${i}">${a.edad} años · ${esc(a.t)}</h3>
            <p>${esc(a.d)}</p>
          </div>
          <figure class="edad__ficha rv">${img({ src: a.ficha, alt: `0031 a los ${a.edad} años, de espaldas.` }, "(min-width:760px) 14vw, 30vw")}</figure>
        </div>
      </article>`;
    return `
    <section id="camaras" class="sec camaras" data-acto="imaginamos" data-plano="ficcion" aria-labelledby="t-camaras">
      <header class="g dim-cab cam-cab">
        <p class="kicker fase-k c-1-4">${esc(k.kicker)}</p>
        <h2 id="t-camaras" class="tit tit--dim c-1-12 rv rv-mask"><span class="ln"><span>${esc(k.titulo)}</span></span></h2>
        <div class="credencial c-8-12 rv" aria-label="Credencial">
          <p class="credencial__a">${esc(k.credencial.acceso)} · ${esc(k.credencial.rol)}</p>
          <p class="credencial__d">${md(k.entrada)}</p>
        </div>
      </header>
      <div class="proy clips" id="cam-proy">
        <div class="clips__v rv">
          <div class="clips__marco"><video class="clips__video" muted playsinline preload="none" poster="media/video/${k.clips[0].src}.jpg" aria-label="Fragmentos de las dos proyecciones de la sala"></video></div>
          <p class="proy__lbls" aria-hidden="true"><span><b>Izquierda</b> Cámaras de la residencia</span><span><b>Derecha</b> Lente de 0031 e interfaz</span></p>
        </div>
        <ol class="clips__l" aria-label="Momentos">${k.clips.map((c, i) => `<li><button type="button" class="clips__b${i ? "" : " on"}" data-i="${i}" aria-pressed="${!i}"><span class="clips__e">${c.edad} años</span><span class="clips__t">${esc(c.t)}</span><i class="clips__p" aria-hidden="true"></i></button></li>`).join("")}</ol>
        <p class="pie__f">${esc(k.clipsFuente)}</p>
      </div>
      <div class="escena escena--camaras" data-escena="camaras" id="cam-cuadricula">
        <div class="pin">
          <div class="cams" role="list" aria-label="Placas de cámara">
            ${k.placas.map((c, i) => `<div class="cam${i === 4 ? " cam--foco" : ""}" role="listitem">${img({ src: c.src, alt: `${c.cod}, ${c.lugar}: espacio vacío visto por la cámara.` }, "33vw")}<span class="cam__lbl"><b>${esc(c.cod)}</b> <span>${esc(c.lugar.toUpperCase())}</span></span><span class="cam__rec">● REC</span><span class="cam__marcas" aria-hidden="true"></span></div>`).join("")}
          </div>
          <div class="cams-zoom">
            ${img({ src: k.zoom.src, alt: "Cámara de vigilancia: dos niñas sentadas una junto a la otra dibujando en una mesa larga." }, "100vw")}
            <span class="cam__lbl">${esc(k.zoom.cod)}</span>
            <p class="cams-zoom__d">${esc(k.zoom.d)}</p>
          </div>
          <p class="cams-pie pie__f">${esc(k.placasFuente)}</p>
        </div>
      </div>
      <div class="escena escena--marcos" data-escena="marcos" id="cam-edades">
        <div class="pin marcos">
          <div class="marcos__cab"><p class="kicker">${esc(Pm.t)}</p><p class="marcos__d">${esc(Pm.d)}</p>${curva}</div>
          ${Pm.marcos.map((x, i) => `
          <article class="marco" data-i="${i}" id="edad-${i}">
            <figure class="marco__img">${img(x.img, "(min-width: 760px) 40vw, 80vw")}<figcaption class="pie"><span>${esc(x.img.pie)}</span> <span class="pie__f">${esc(x.img.fuente)}</span></figcaption></figure>
            <div class="marco__txt">
              <p class="marco__idx" aria-label="Índice de novedad ${esc(x.indice)}">${esc(x.indice)}</p>
              <p class="marco__meta"><span>${esc(x.n)}</span><span>${esc(x.ano)}</span><span>${esc(x.edad)}</span></p>
              <h3 class="marco__t">${esc(x.t)}</h3>
              <p>${esc(x.d)}</p>
            </div>
          </article>`).join("")}
        </div>
      </div>
      <div class="g cam-dato" id="cam-dato">
        <div class="cam-dato__txt c-1-4 rv"><h3 class="tit tit--m">${esc(k.dato.t)}</h3><p>${md(k.dato.d)}</p><p class="comp__ayuda etq" aria-hidden="true">Arrastra ↔</p></div>
        <figure class="comp c-5-12 rv" style="--x:50%">
          <div class="comp__marco">
            ${img(k.dato.toma, "(min-width:760px) 64vw, 100vw", "comp__a")}
            <div class="comp__b">${img(k.dato.interfaz, "(min-width:760px) 64vw, 100vw")}</div>
            <span class="comp__l comp__l--a" aria-hidden="true">Escena</span>
            <span class="comp__l comp__l--b" aria-hidden="true">Dato</span>
            <span class="comp__h" aria-hidden="true"><i></i></span>
            <input class="comp__r" type="range" min="0" max="100" value="50" step="1" aria-label="Cuánta interfaz se ve: 0 es la toma sola, 100 es la toma con toda la interfaz de Vivero">
          </div>
          <figcaption class="pie"><span>${esc(k.dato.pie)}</span> <span class="pie__f">${esc(k.dato.fuente)}</span></figcaption>
        </figure>
      </div>
    </section>`;
  };

  R.escritorio = () => {
    const e = C.escritorio;
    let nObra = 0;
    /* la mesa: la foto general con un punto por objeto; al elegir uno, el detalle ampliado y su rótulo */
    const det = (o, i) => `<figure class="mesa__det${i ? "" : " on"}" data-i="${i}" style="--x:${o.x}%;--y:${o.y}%;--z:${o.z}"${i ? " hidden" : ""}>
          <div class="obj__img">${img({ src: o.src, alt: o.alt }, "(min-width:760px) 34vw, 100vw")}</div>
          <figcaption><span class="mesa__n">${String(i + 1).padStart(2, "0")}</span><span class="mesa__t">${esc(o.t)}</span><span class="mesa__k">${esc(o.k)}</span><span class="mesa__d">${esc(o.d)}</span></figcaption>
        </figure>`;
    return `
    <section id="escritorio" class="sec escritorio" data-acto="imaginamos" data-plano="ficcion" aria-labelledby="t-escritorio">
      <div class="esc-hero">
        ${img(e.fotoPrincipal, "100vw", "esc-hero__img")}
        <div class="esc-hero__t"><p class="kicker fase-k">${esc(e.kicker)}</p><h2 id="t-escritorio" class="tit tit--dim rv rv-mask"><span class="ln"><span>${esc(e.titulo)}</span></span></h2><p class="esc-hero__l">${md(e.entradaMundo)}</p></div>
        <p class="pie__f">${esc(e.fotoPrincipal.pie)} ${esc(e.fotoPrincipal.fuente)}</p>
      </div>
      <div class="g esc-madre" id="llamada">
        <div class="esc-madre__v c-1-8 rv">${medio(e.madre.video, "medio--grande")}</div>
        <div class="esc-madre__t c-9-12 rv">
          <h3 class="h3">${esc(e.madre.t)}</h3>
          <p>${esc(e.madre.d)}</p>
        </div>
      </div>
      <div class="mesa" id="esc-objetos">
        <div class="mesa__foto rv">
          ${img(e.fotoMesa, "(min-width:760px) 64vw, 100vw")}
          ${e.objetos.map((o, i) => `<button class="mesa__p${i ? "" : " on"}" type="button" data-i="${i}" style="left:${o.h[0]}%;top:${o.h[1]}%" aria-label="${String(i + 1).padStart(2, "0")} · ${esc(o.t)}" aria-pressed="${i ? "false" : "true"}"><span>${String(i + 1).padStart(2, "0")}</span><em>${esc(o.t)}</em></button>`).join("")}
        </div>
        <div class="mesa__panel" aria-live="polite">
          ${e.objetos.map(det).join("")}
          <ol class="mesa__lista" aria-label="Objetos de la mesa">${e.objetos.map((o, i) => `<li><button type="button" class="mesa__b${i ? "" : " on"}" data-i="${i}"><span>${String(i + 1).padStart(2, "0")}</span> ${esc(o.t)}</button></li>`).join("")}</ol>
        </div>
        <p class="pie__f">${esc(e.objetosFuente)}</p>
      </div>
      <h3 class="esc-arc-t" id="archivo-cab">Archivo personal</h3>
      <div class="archivo" id="archivo" role="list" aria-label="Archivo de 0031">
        ${e.archivo.map((a, i) => { const L = ARCHIVO[i % ARCHIVO.length]; const id = a.obra ? `0031 · ${String(++nObra).padStart(2, "0")}` : a.pie.replace(/\.$/, ""); return `<figure class="arc rv${a.obra ? " arc--obra" : ""}" role="listitem" style="--c0:${L[0]};--c1:${L[1]};--mt:${L[2]}vw;--rot:${L[3]}deg;--m0:${L[4]};--m1:${L[5]}" data-par="${L[6]}"><button class="arc__ver" type="button" data-k="${i}" aria-label="Ampliar: ${esc(a.alt || a.pie || "pieza del archivo")}">${img(a, "(min-width:760px) 30vw, 70vw")}<span class="arc__lupa" aria-hidden="true">Ampliar</span></button><figcaption class="arc__id">${esc(id)}</figcaption></figure>`; }).join("")}
      </div>
      <p class="pie__f">Obras del archivo: elaboración propia, hechas a mano y escaneadas. Dibujos del refrigerador y «Mamá»: archivo de la obra.</p>
    </section>`;
  };

  R.ingesta = () => {
    const n = C.ingesta, V = n.veredicto, X = C.camaras.extrae;
    return `
    <section id="ingesta" class="sec ingesta" data-acto="imaginamos" data-plano="ficcion" aria-labelledby="t-ingesta">
      <p class="ing-banda" aria-hidden="true"><span>${esc(n.acceso)}</span><span>Operador · credencial requerida</span><span>${esc(n.acceso)}</span></p>
      <header class="ing-ab">
        <div class="ing-ab__t">
          <p class="cap-hero__n fase-k">${esc(n.kicker)}</p>
          <h2 id="t-ingesta" class="ing-ab__h">${esc(n.titulo)}</h2>
          <p class="lead ing-ab__lead">${md(n.entrada)}</p>
        </div>
        <div class="ing-ab__comp">
          <figure class="ing-ab__obra">${img({ src: "scan3-11", alt: "Ramo de tulipanes rosados con lazo rojo sobre fondo azul de crayón." }, "(min-width:760px) 40vw, 90vw")}<figcaption class="pie__f">Obra del archivo de 0031. Elaboración propia, hecha a mano y escaneada.</figcaption></figure>
          <figure class="ing-ab__mon">${img(n.foto, "(min-width:760px) 30vw, 70vw")}<figcaption class="pie"><span>${esc(n.foto.pie)}</span> <span class="pie__f">${esc(n.foto.fuente)}</span></figcaption></figure>
        </div>
      </header>

      <div class="ing-b" id="ing-b">
        <div class="ing-b__v rv">${medio(n.video, "medio--monitor")}</div>
      </div>

      <div class="escena escena--obras" data-escena="obras" data-suave id="ingesta-obras">
        <div class="pin">
          <div class="obras__txt">
            <p class="etq">Protocolo · cuatro pasos</p>
            <p class="obras__d">${esc(n.continuidad.d)}</p>
            <ol class="protocolo">
              ${n.pasos.map((x, i) => `<li data-i="${i}"><span class="num">${x.n}</span><div><strong>${esc(x.t)}</strong><span>${esc(x.d)}</span></div></li>`).join("")}
            </ol>
          </div>
          <div class="obras__mesa" role="list" aria-label="Obras que pasan del escritorio a la ingesta">
            ${n.obras.map((o, i) => `<figure class="obra" role="listitem" style="--i:${i};--sx:${OBRAS[i][0]};--sy:${OBRAS[i][1]};--sr:${OBRAS[i][2]}">${img(o, "(min-width:760px) 14vw, 30vw")}<figcaption class="obra__lbl">OBRA 0031 · ${String(i + 1).padStart(2, "0")}</figcaption></figure>`).join("")}
            <span class="obras__scan" aria-hidden="true"></span>
          </div>
          <p class="obras__pie pie__f">${esc(n.obrasFuente)}</p>
        </div>
      </div>

      <div class="verd" id="ing-veredicto">
        <h3 class="verd__t rv">${esc(V.t)}</h3>
        <ol class="verd__cards">${V.lista.map((f, i) => `<li class="vc vc--${i} rv"><figure class="vc__img">${img(f, "(min-width:760px) 33vw, 100vw")}</figure><div class="vc__tx"><p class="vc__v"><i aria-hidden="true"></i>${esc(f.v)}</p><p class="vc__d">${esc(f.pie)}</p></div></li>`).join("")}</ol>
        <p class="pie__f">${esc(V.fuente)}</p>
      </div>
      <div class="extrae" id="ing-extrae">
        <h3 class="verd__t rv">${esc(X.t)}</h3>
        <div class="extrae__l">${X.lista.map(f => `<figure class="extrae__i rv">${img(f, "(min-width:760px) 33vw, 100vw")}<figcaption class="pie"><span>${esc(f.pie)}</span></figcaption></figure>`).join("")}</div>
        <p class="pie__f">${esc(X.fuente)}</p>
      </div>
      <div class="corpus" id="ing-corpus">
        <figure class="corpus__img rv">${img(V.corpus, "(min-width:760px) 66vw, 100vw")}<figcaption class="pie"><span>${esc(V.corpus.pie)}</span></figcaption></figure>
        <ul class="reglas rv" aria-label="Reglas de la ingesta">${n.reglas.map(r => `<li><b>${esc(r.t)}</b><span>${esc(r.d)}</span></li>`).join("")}</ul>
      </div>
      <div class="ing-reg">
        <ul class="registros rv">${n.registros.map(r => `<li>${img({ src: r, alt: `Registro ${r.toUpperCase()} de la ingesta.` }, "12vw")}<span>${r.toUpperCase()}</span></li>`).join("")}</ul>
        <p class="pie"><span>${esc(n.registrosPie)}</span> <span class="pie__f">${esc(n.registrosFuente)}</span></p>
      </div>
    </section>`;
  };

  R.umbral = () => {
    const u = C.umbral;
    return `
    <section id="documentacion" class="sec exp-ab" data-plano="realidad" aria-labelledby="t-exp">
      <figure class="exp-ab__img">${img(u.img, "100vw")}</figure>
      <div class="exp-ab__vidrio">
        <p class="cap-hero__n">Documentación de la experiencia</p>
        <p class="exp-ab__fecha">${esc(u.fecha)}</p>
        <h2 id="t-exp" class="exp-ab__h">${esc(u.titulo)} <em>${esc(u.bajada)}</em></h2>
        ${enEsta("documentacion", "En esta sección")}
      </div>
      <p class="pie exp-ab__pie"><span>${esc(u.img.pie)}</span> <span class="pie__f">${esc(u.img.fuente)}</span></p>
    </section>`;
  };

  R.sala = () => {
    const s = C.sala, c = C.dia.cifras;
    const datos = [["Dónde", "Centro DES, UDD"], ["Cuándo", "26.11.2026"], ["Quiénes", `${c.personas} personas`], ["Cómo", `${c.conversaciones} turnos`], ["Qué", "2 proyecciones, 1 escritorio, 1 rincón"]];
    return `
    <section id="sala" class="sec sala2" data-acto="construimos" data-plano="realidad" aria-labelledby="t-sala">
      <div class="g exp-intro">
        <h2 id="t-sala" class="tit tit--l c-1-7 rv rv-mask"><span class="ln"><span>${esc(s.titulo)}</span></span></h2>
        <p class="lead c-8-12 rv">${md(s.entrada)}</p>
      </div>
      <dl class="exp-datos rv">${datos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>

      <div class="recorrido" id="recorrido">
        <div class="g rec-cab">
          <div class="c-1-6 rv"><p class="etq">De la entrada a la conversación</p><h3 class="tit tit--m">El recorrido</h3></div>
          <div class="carr__ctl c-8-12 rv">
            <span class="carr__prog" aria-hidden="true"><i></i></span>
            <button class="carr__b carr__b--ant" type="button" aria-label="Paso anterior" aria-controls="rec-pista">←</button>
            <button class="carr__b carr__b--sig" type="button" aria-label="Paso siguiente" aria-controls="rec-pista">→</button>
          </div>
        </div>
        <ol class="rec carr" id="rec-pista" tabindex="0" aria-label="El recorrido en seis pasos. Desplázate hacia el lado.">${s.estaciones.map((e, i) => `
          <li class="rec__i" style="--i:${i}">
            <figure class="rec__img">${img(e.img, "(min-width:1100px) 30vw, (min-width:760px) 45vw, 85vw")}</figure>
            <p class="rec__n">${esc(e.n === "→" ? "6" : e.n)}</p>
            <h4 class="rec__t">${esc(e.t)}</h4>
            <p class="rec__d">${esc(e.d)}</p>
          </li>`).join("")}</ol>
        <p class="g"><span class="pie__f c-1-12">Fotografías de la sala el 26 de noviembre de 2026. Elaboración propia.</span></p>
      </div>

      <div class="g exp-espacio" id="exp-espacio">
        ${s.espacio.map((f, i) => fig(f, i % 3 ? "(min-width:760px) 34vw, 100vw" : "(min-width:760px) 58vw, 100vw", `ee ee--${i} rv`)).join("")}
      </div>

      <div class="g exp-rasgos">
        <h3 class="tit tit--m c-1-6 rv">${esc(s.rasgos.t)}</h3>
        <ol class="c-1-12 rasgos5">${s.rasgos.lista.map((t, i) => `<li class="rv"><span class="num">0${i + 1}</span><p>${esc(t)}</p></li>`).join("")}</ol>
      </div>

      <div id="registros" class="exp-reg">
        <div class="g"><h3 class="tit tit--m c-1-5 rv">${esc(s.medios.t)}</h3><p class="texto-s c-7-12 rv">${esc(s.medios.d)}</p></div>
        ${s.medios.lista.filter(v => v.ancho).map(v => `<div class="exp-reg__panor rv">${medio(v, "medio--panor")}</div>`).join("")}
        <div class="g exp-reg__cab"><p class="etq c-1-6">Fragmentos del día · corren en silencio</p>
          <div class="carr__ctl c-8-12"><span class="carr__prog" aria-hidden="true"><i></i></span><button class="carr__b carr__b--ant" type="button" aria-label="Anteriores">←</button><button class="carr__b carr__b--sig" type="button" aria-label="Siguientes">→</button></div></div>
        <ol class="exp-reg__pista carr" aria-label="Registros de la sala">${s.medios.lista.filter(v => !v.ancho).map(v => `<li>${medio(v)}</li>`).join("")}</ol>
      </div>
    </section>`;
  };

  R.docDia = () => {
    const d = C.dia, c = d.cifras, k = C.conclusion;
    const datos = [["Turnos", `${c.conversaciones}, de una hora`], ["Desde", c.desde], ["Hasta", c.hasta], ["Personas", `${c.personas}, en seis parejas y un trío`], ["Después", "Conversación sin pauta, grabada con consentimiento"]];
    return `
    <section id="doc-dia" class="sec doc-dia" data-plano="realidad" aria-labelledby="t-docdia">
      <div class="g">
        <h2 id="t-docdia" class="tit tit--m c-1-6 rv">El día</h2>
        <dl class="doc-dia__d c-1-12 rv">${datos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
        <p class="texto-s c-1-7 rv">${esc(k.sigue)}</p>
        <p class="cruce c-1-12 rv"><span class="etq">Resultados</span> Lo que se habló en esas conversaciones está en <a href="#resultados">Resultados →</a></p>
      </div>
    </section>`;
  };

  R.dia = () => {
    const d = C.dia, c = d.cifras;
    return `
    <section id="resultados" class="sec dia" data-plano="realidad" aria-labelledby="t-dia">
      <header class="g cab cab--dia">
        <p class="cab__n c-1-6">Resultados · entrevistas y observaciones</p>
        <p class="res-k c-1-9 rv">Después del recorrido, cada turno se sentó a conversar. Esto es lo que surgió de ese encuentro: no es parte de la experiencia, es lo que se recogió después.</p>
        <h2 id="t-dia" class="dia-t c-1-12 rv">${md(d.entrada)}</h2>
      </header>
      <div class="g dia-b">
        <p class="dia-quienes c-1-7 rv">${esc(d.quienes)}</p>
        <details class="desp desp--s c-8-12 rv"><summary><span class="etq">Cómo se registró</span><span>Consentimiento y análisis</span></summary><p>${esc(d.metodo)}</p></details>
        <p class="frase frase--m c-1-9 rv">${esc(d.umbralFrase)}</p>
        <div class="c-1-12">${enEsta("resultados", "En esta sección")}</div>
      </div>
    </section>`;
  };

  /* conversaciones: una colección horizontal de las siete; cada una abre su vista individual */
  const valorDe = sid => (C.temas.lista[2].tabla.find(r => r[0] === sid) || []);
  const primeraFrase = t => (t.match(/^.+?[.:](?=\s|$)/) || [t])[0].replace(/:$/, ".");
  const FORMAS = ["alta", "ancha", "cuadrada", "alta", "ancha", "cuadrada", "alta"];
  R.sesiones = () => `
    <section id="sesiones" class="sec sesiones" data-acto="ocurrio" data-plano="realidad" aria-labelledby="t-ses">
      <header class="g cab cab--ses">
        <p class="cab__n c-1-3">Las conversaciones</p>
        <h2 id="t-ses" class="tit tit--xl c-1-8 rv rv-mask"><span class="ln"><span>Las siete</span></span><span class="ln"><span><em>conversaciones</em></span></span></h2>
        <p class="c-9-12 texto-s rv">Después del recorrido, cada turno se sentó a conversar frente a las proyecciones. <strong>Elige una para entrar.</strong> Las palabras de las personas van en <em>itálica</em>; la lectura de la autora, marcada aparte.</p>
      </header>
      <div class="sescol" id="ses-col">
        <div class="g sescol__cab"><p class="etq c-1-6">Siete turnos · 15 personas · 26.11.2026</p>
          <div class="carr__ctl c-8-12" aria-label="Recorrer la colección"><span class="carr__prog" aria-hidden="true"><i></i></span><button class="carr__b carr__b--ant" type="button" aria-label="Anteriores">←</button><button class="carr__b carr__b--sig" type="button" aria-label="Siguientes">→</button></div></div>
        <ol class="sescol__pista carr" aria-label="Las siete conversaciones">${C.sesiones.map((x, i) => `
          <li class="sc sc--${FORMAS[i]}">
            <a class="sc__a" href="#${x.id}" aria-label="${x.id}: «${esc(x.titulo)}». Abrir la conversación">
              <span class="sc__img">${img(x.foto, "(min-width:760px) 30vw, 78vw")}</span>
              <span class="sc__meta"><b>${x.id}</b><span>${x.hora}</span><span>${x.personas} ${x.personas === 1 ? "persona" : "personas"}</span><span>${x.min} min</span></span>
              <span class="sc__q">«${esc(x.titulo)}»</span>
              <span class="sc__d">${esc(primeraFrase(x.quienes))}</span>
              <span class="sc__ver" aria-hidden="true">Ver conversación ↗</span>
            </a>
          </li>`).join("")}
        </ol>
      </div>
    </section>`;

  R.sesVista = () => {
    const per = C.reacciones.personas;
    const cols = C.reacciones.columnas;
    const escala = sid => {
      const ps = per.filter(p => p.c.startsWith(sid + "-"));
      return `<div class="escala" aria-label="Qué tan cerca lo vieron">${cols.map((c, ci) => `<span class="escala__c${ci === 3 ? " escala__c--ya" : ""}${ci === 4 ? " escala__c--fuera" : ""}"><span class="escala__l">${esc(c)}</span>${ps.filter(p => p.col === ci).map(p => `<i class="escala__p escala__p--${p.f}" title="${esc(p.c)}"><span>${esc(p.c.split("-")[1])}</span></i>`).join("")}${ps.filter(p => p.desde === ci).map(() => `<i class="escala__p escala__p--antes" aria-hidden="true"></i>`).join("")}</span>`).join("")}</div>`;
    };
    const L = C.sesiones.length;
    return `
    <div id="sesv" class="sesv" role="dialog" aria-modal="true" aria-label="Conversación" hidden>
      <div class="sesv__barra">
        <a class="sesv__volver" href="#ses-col"><i aria-hidden="true">←</i> Las siete conversaciones</a>
        <p class="sesv__pos" aria-live="polite"></p>
        <nav class="sesv__nav" aria-label="Otra conversación"><a class="sesv__ant" href="#S1">← <span>Anterior</span></a><a class="sesv__sig" href="#S2"><span>Siguiente</span> →</a></nav>
      </div>
      ${C.sesiones.map((x, i) => {
        const tm = temaDe(x.id), v = valorDe(x.id);
        return `
      <article id="${x.id}" class="sv" data-i="${i}" aria-labelledby="t-${x.id}" hidden>
        <header class="sv__ab">
          <figure class="sv__foto"><div class="ses__marco">${img(x.foto, "(min-width:900px) 60vw, 100vw")}<span class="ses__tc" aria-hidden="true">${esc(x.id)} · REGISTRO ${esc(x.foto.tc)}</span></div>
            <figcaption class="pie"><span>${esc(x.foto.pie)}</span> <span class="pie__f">${esc(x.foto.fuente)} Minuto ${esc(x.foto.tc)}.</span></figcaption></figure>
          <div class="sv__t">
            <p class="ses__id">${x.id}</p>
            <p class="ses__meta"><span>${x.hora}</span><span>${x.min} min</span><span class="ses__pp" aria-label="${x.personas} personas">${"<i></i>".repeat(x.personas)}</span></p>
            <h3 id="t-${x.id}" class="sv__h">«${esc(x.titulo)}»</h3>
            <p class="sv__quienes">${esc(x.quienes)}</p>
            <p class="primeras"><span class="etq">Sus primeras palabras</span> <mark>«${esc(x.primeras.q)}»</mark> <span class="cod">${esc(x.primeras.c)}</span></p>
          </div>
        </header>
        <div class="sv__cita">${voz(x.cita, "voz--xl")}</div>
        <div class="sv__frag">
          <div class="dato sv__provoco"><p class="etq">Lo que provocó</p><p>${esc(x.provoco)}</p>${x.provocoCita ? voz(x.provocoCita, "voz--m") : ""}</div>
          <div class="dato sv__cerca"><p class="etq">Qué tan cerca lo vieron</p>${escala(x.id)}<p class="cerca">«${esc(x.cerca.q)}» <span class="cod">${esc(x.cerca.c)}${x.cerca.ref ? `, ${esc(x.cerca.ref)}` : ""}</span>${x.cerca.extra ? `<br><span class="cerca__x">${esc(x.cerca.extra)}</span>` : ""}</p></div>
          <div class="dato sv__mas"><p class="etq">También dijeron</p>${x.mas.map(q => voz(q, "voz--m")).join("")}</div>
          <div class="sv__lado">
            <div class="dato"><p class="etq">Lo que abrió</p><ul class="abrio sv__abrio">${x.abrio.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
            ${v[0] ? `<div class="dato sv__valor"><p class="etq">Dónde puso el valor</p><p class="sv__valor-q">${esc(v[2])}</p><p class="sv__valor-d"><span class="etq">Síntesis de la autora</span> ${esc(v[1])}</p></div>` : ""}
            ${lectura(x.lectura)}
          </div>
        </div>
        <div class="sv__cierre">
          <div class="ses__preg"><p class="etq">La pregunta que deja</p><p>${esc(x.pregunta)}</p></div>
          <div class="dato"><p class="etq">Temas presentes</p><ul class="ses__temas">${tm.map(t => `<li class="${t.v === "-" ? "no" : ""}"><a href="#tema-${t.n}">${marca(t.v)}<span>${t.n}</span> ${esc(t.t)}</a></li>`).join("")}</ul></div>
          ${x.video ? `<div class="sv__video">${medio(x.video)}</div>` : ""}
        </div>
        <nav class="sv__pie" aria-label="Seguir">
          <a class="sv__pie-a" href="#ses-col">← Volver a las siete</a>
          ${i < L - 1 ? `<a class="sv__pie-s" href="#${C.sesiones[i + 1].id}"><span class="etq">Siguiente conversación</span><span>${C.sesiones[i + 1].id} · «${esc(C.sesiones[i + 1].titulo)}» →</span></a>` : `<a class="sv__pie-s" href="#reacciones"><span class="etq">Después de las siete</span><span>Lo que provocó en las quince personas →</span></a>`}
        </nav>
      </article>`;
      }).join("")}
    </div>`;
  };

  R.reacciones = () => {
    const r = C.reacciones;
    const filas = r.filas.map(f => {
      const ps = r.personas.filter(p => p.f === f.id);
      // empaque por líneas: cada persona ocupa el tramo [min(desde,col), max(desde,col)]; nunca se cruzan
      const lineas = [];
      ps.forEach(p => {
        const a = Math.min(p.desde ?? p.col, p.col), b = Math.max(p.desde ?? p.col, p.col);
        let k = lineas.findIndex(l => l.every(([x, y]) => b < x || a > y));
        if (k < 0) { k = lineas.length; lineas.push([]); }
        lineas[k].push([a, b]); p._k = k;
      });
      const alto = Math.max(1, lineas.length);
      return `<div class="f13__fila" style="--alto:${alto}" role="row">
        <div class="f13__rot" role="rowheader"><p class="f13__n">${f.n}</p><p class="f13__t">${esc(f.t)}</p><p class="f13__d">${esc(f.d)}</p></div>
        <div class="f13__campo" role="cell">
          ${ps.map(p => `${p.desde !== undefined ? `<span class="f13__antes" style="--col:${p.desde};--k:${p._k}"><i></i><em>«${esc(p.q0)}»</em></span><span class="f13__flecha" style="--de:${p.desde};--a:${p.col};--k:${p._k}"></span>` : ""}
          <span class="f13__p f13__p--c${p.col} f13__p--${f.id}${p.desde !== undefined ? " f13__p--mueve" : ""}" style="--col:${p.col};--de:${p.desde !== undefined ? p.desde : p.col};--k:${p._k}" tabindex="0"><span class="f13__foto" aria-hidden="true"><img src="media/img/conv-s${p.c[1]}-s.webp" alt="" loading="lazy"></span><i></i><b>${esc(p.c)}</b><em>«${esc(p.q)}»</em><small class="f13__m">${esc(r.columnas[p.col])}${p.desde !== undefined ? ` · antes ${esc(r.columnas[p.desde].toLowerCase())}: «${esc(p.q0)}»` : ""}</small></span>`).join("")}
        </div>
      </div>`;
    }).join("");
    const conteo = [0, 1, 2, 3, 4].map(ci => r.personas.filter(p => p.col === ci).length);
    return `
    <section id="reacciones" class="sec reacciones" data-acto="ocurrio" data-plano="realidad" aria-labelledby="t-reac">
      <div class="g">
        ${kicker(r.kicker, "c-1-6")}
        <h2 id="t-reac" class="tit tit--l c-1-9 rv rv-mask"><span class="ln"><span>${esc(r.titulo)}</span></span></h2>
        <p class="lead c-1-7 rv">${esc(r.entrada)}</p>
      </div>
      <ul class="g notas">${r.notas.map(n => `<li class="rv"><span class="big">${esc(n.n)}</span><span>${esc(n.d)}</span></li>`).join("")}</ul>
      <div class="g"><details class="desp desp--f13 c-1-12 rv" id="f13-desp"><summary><span class="etq">Ver a las quince personas</span><span>Qué tan cerca vio cada una a Vivero, y quién cambió mientras conversaba</span></summary>
      <figure class="f13" aria-labelledby="f13-pie">
        <div class="f13__scroll" tabindex="0" aria-label="Figura desplazable horizontalmente">
          <div class="f13__tabla" role="table" aria-label="Lo que provocó y qué tan cerca lo vieron: las quince personas">
            <div class="f13__cols" role="row"><div role="columnheader" class="f13__eje">De más lejos a más cerca →</div>${r.columnas.map((c, i) => `<div role="columnheader" class="f13__col${i === 3 ? " ya" : ""}${i === 4 ? " fuera" : ""}"><span>${esc(c)}</span><b>${conteo[i]}</b></div>`).join("")}</div>
            ${filas}
          </div>
        </div>
        <div class="f13__ley"><span><i class="lp"></i> Dónde quedó al final de la conversación</span><span><i class="lp lp--h"></i> Cambió de distancia mientras conversaban</span><button type="button" class="f13__otra">Ver de nuevo el desplazamiento</button></div>
        <figcaption id="f13-pie" class="pie"><span class="pie__f">${esc(r.fuente)}</span></figcaption>
      </figure>
      </details></div>
      <div class="g"><details class="desp c-2-10 rv"><summary><span class="etq">Lectura de la autora</span><span>${esc(r.lectura.t)}</span></summary>${r.lectura.d.map(t => `<p>${esc(t)}</p>`).join("")}</details></div>
    </section>`;
  };

  R.temas = () => {
    const t = C.temas;
    const conteo = m => { const s = [...m].filter(x => x === "s").length, i = [...m].filter(x => x === "i").length; return { tot: s + i, s, i }; };
    return `
    <section id="temas" class="sec temas" data-acto="descubrimos" data-plano="realidad" aria-labelledby="t-temas">
      <header class="cap-ab">
        ${(() => { const f = { src: "sala_3282", alt: "Tres personas sentadas frente a las proyecciones, conversando.", pie: "Después del recorrido, la conversación frente a las proyecciones.", fuente: "Registro de la sala, 26.11.2026." }; return `<figure class="cap-ab__img">${img(f, "(min-width:760px) 60vw, 100vw")}${pie(f)}</figure>`; })()}
        <div class="cap-ab__t"><p class="cap-hero__n">Siete temas</p><h2 id="t-temas" class="cap-ab__h rv">${esc(C.quedo.titulo)}</h2></div>
      </header>
      <div class="tcol" id="siete-temas">
        <div class="tcol__indice" id="temas-indice">
          <div class="g tcol__cab">
            <p class="etq c-1-4">Lo que descubrimos · 07 ideas</p>
            <h3 class="tcol__h c-1-9">Siete ideas que atravesaron las conversaciones.</h3>
            <p class="texto-s c-9-12">${md(t.entrada)}</p>
          </div>
          <ol class="tlista">${t.lista.map((x, k) => `
            <li><a class="tl" href="#tema-${x.n}"><span class="tl__n">${x.n}</span><span class="tl__t">${esc(x.t)}</span><span class="tl__d">${esc(x.d)}</span><span class="tl__ir" aria-hidden="true">Leer →</span></a></li>`).join("")}
          </ol>
        </div>
        ${t.lista.map((x, k) => {
          const f = t.imagenes?.[x.n], L = t.lista.length, ant = t.lista[k - 1], sig = t.lista[k + 1];
          const por = v => [...x.m].map((m, i) => m === v ? `S${i + 1}` : null).filter(Boolean);
          const c = conteo(x.m), sola = por("s"), preg = por("i"), no = por("-");
          const lnk = arr => arr.map(id => `<a href="#${id}">${id}</a>`).join(" ");
          return `
        <article class="tpan tpan--${k % 3}" id="tema-${x.n}" aria-labelledby="th-${x.n}" tabindex="-1" hidden>
          <nav class="tpan__nav" aria-label="Temas">
            <a class="tpan__volver" href="#siete-temas">← Las siete ideas</a>
            <span class="tpan__pos">${x.n} / 0${L}</span>
            <span class="tpan__pn">${ant ? `<a href="#tema-${ant.n}" aria-label="Tema anterior: ${esc(ant.t)}">←</a>` : `<span aria-hidden="true">←</span>`}${sig ? `<a href="#tema-${sig.n}" aria-label="Tema siguiente: ${esc(sig.t)}">→</a>` : `<span aria-hidden="true">→</span>`}</span>
          </nav>
          <h4 class="tpan__t" id="th-${x.n}">${esc(x.t)}</h4>
          ${f ? `<figure class="foto tpan__foto">${img(f, "(min-width:760px) 52vw, 100vw")}${pie(f)}</figure>` : ""}
          <div class="tpan__txt">
            <p class="tpan__d">${esc(x.d)}</p>
            ${voz(x.dijeron[0], "tpan__voz")}
            ${lectura([x.leo], "Lo que lee la autora")}
            <p class="tpan__meta"><span>En ${c.tot} de las 7 conversaciones.</span>${sola.length ? ` <span>${esc(t.leyenda.s)}: ${lnk(sola)}.</span>` : ""}${preg.length ? ` <span>${esc(t.leyenda.i)}: ${lnk(preg)}.</span>` : ""}${no.length ? ` <span>${esc(t.leyenda.n)}: ${lnk(no)}.</span>` : ""}</p>
            <details class="desp desp--s"><summary><span class="etq">Leer más</span><span>Más voces${x.especulo ? " y lo que especula" : ""}</span></summary>
              <div class="tpan__mas">
                ${x.dijeron.length > 1 ? `<div><p class="etq">También dijeron</p>${x.dijeron.slice(1).map(q => voz(q, "voz--m")).join("")}</div>` : ""}
                <div>${x.especulo ? `<aside class="especulo"><p class="etq">Especula</p><p>${esc(x.especulo)}</p></aside>` : ""}${x.nota ? `<p class="pie__f">${esc(x.nota)}</p>` : ""}</div>
                ${x.n === "03" ? `<div class="mz__tabla tpan__valor"><p class="etq">Dónde puso el valor cada conversación</p><ol>${x.tabla.map(([sid, d, q]) => `<li><a href="#${sid}"><b>${sid}</b> <em>${esc(q)}</em></a> <span>${esc(d)}</span></li>`).join("")}</ol><p class="pie__f">${esc(x.tablaFuente)} Las frases son de los participantes; la síntesis de cada sesión es de la autora.</p></div>` : ""}
                ${x.tabla && x.n !== "03" ? `<div class="mz__tabla"><p class="etq">${esc(x.tablaTitulo || "Lo que la sala reconoció en su presente")}</p><table class="tabla tabla--s"><tbody>${x.tabla.map(r => `<tr>${r.map(cc => `<td>${esc(cc)}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="pie__f">${esc(x.tablaFuente)}</p></div>` : ""}
              </div>
            </details>
          </div>
          <a class="tpan__sig" href="${sig ? `#tema-${sig.n}` : "#siete-temas"}"><span class="etq">${sig ? "Siguiente idea" : "Volver"}</span><span>${sig ? `${sig.n} ${esc(sig.t)} →` : "Las siete ideas ↑"}</span></a>
        </article>`; }).join("")}
        <p class="g tcol__fuente"><span class="pie__f c-1-12">${esc(t.fuente)}</span></p>
      </div>
    </section>`;
  };

  R.quedo = () => {
    const q = C.quedo, tb = q.tabla;
    const col = (t, arr, cls) => `<div class="libro__col libro__col--${cls} rv"><p class="libro__t"><span>${t}</span><b>${arr.length}</b></p><ul>${arr.map(([a, b]) => `<li><p>${esc(a)}</p><span class="cod">${esc(b)}</span></li>`).join("")}</ul></div>`;
    return `
    <section id="quedo" class="sec quedo" data-plano="realidad" aria-labelledby="t-quedo">
      <div class="g marcador rv">
        <h2 id="t-quedo" class="etq c-1-12">El marcador de la dirección</h2>
        <p class="marcador__antes c-1-12"><s>${esc(q.marcador.antes)}</s></p>
        <p class="marcador__desp c-1-12">${esc(q.marcador.despues)}</p>
        <p class="c-7-12 texto-s">${md(q.marcador.d)}</p>
      </div>
      <div class="g">
        <details class="desp c-2-11 rv"><summary><span class="etq">Lectura ampliada</span><span>Lo que la sala confirma, complica y agrega</span></summary>
          <div class="libro">${col("Confirma", tb.confirma, "c")}${col("Complica", tb.complica, "x")}${col("Agrega", tb.agrega, "a")}</div>
          <p class="pie__f">${esc(tb.fuente)}</p>
        </details>
      </div>
      <div class="g"><details class="desp c-2-11 rv" id="lexico"><summary><span class="etq">Lectura ampliada</span><span>${esc(q.palabras.t)}</span></summary>
        <p class="texto-s">${esc(q.palabras.d)} <span class="ley-lex"><i class="dot dot--sala"></i> de la sala <i class="dot dot--autora"></i> de la autora</span></p>
        <dl class="lexico">${q.palabras.lista.map(w => `<div class="lex lex--${w.quien}"><dt>${esc(w.t)}</dt><dd>${esc(w.d)}<span class="cod">${esc(w.o)}</span></dd></div>`).join("")}</dl>
        <p class="pie__f">${esc(q.palabras.fuente)}</p>
      </details></div>
      <div class="preguntas">
        <div class="g"><h3 class="tit tit--m c-1-8 rv">${esc(q.preguntas.t)}</h3><p class="c-9-12 texto-s rv">${esc(q.preguntas.d)}</p></div>
        <ol>${q.preguntas.lista.map((p, i) => `<li class="preg-i rv"><a class="cod" href="#${p.s}">${p.s}</a><p>${esc(p.q)}</p></li>`).join("")}</ol>
      </div>
    </section>`;
  };

  R.colofon = () => {
    const k = C.colofon;
    return `
    <footer class="colofon" aria-label="Colofón">
      <p class="colofon__logo" aria-hidden="true">VIVERO./</p>
      <dl class="g">${k.creditos.map(([a, b]) => `<div class="c-col"><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
      <p class="g"><span class="c-1-8 texto-s">${esc(k.consentimiento)}</span></p>
      <p class="colofon__arriba"><a href="#inicio">Volver al inicio ↑</a></p>
    </footer>`;
  };

  /* lo que antes estaba dentro de las fases y en realidad es resultado */
  R.ecos = () => {
    const e = C.escritorio, sec = (MEM["07"] || { secciones: [] }).secciones;
    const cont = sec.find(x => /contingente/i.test(x.t));
    return `
    <section id="ecos" class="sec ecos" data-plano="realidad" aria-labelledby="t-ecos">
      <div class="g">
        <h2 id="t-ecos" class="etq c-1-12 rv">Desde las fases</h2>
        <div class="eco c-1-6 rv"><p class="frase frase--m">${esc(e.tesis)}</p><p class="pie__f">${esc(e.tesisNota)} <a href="#escritorio">Fase 01 · Escritorio →</a></p></div>
        <div class="eco c-8-12 rv"><p class="etq">La llamada, en la sala</p><p>${esc(e.madre.eco)}</p><p class="pie__f">${esc(e.madre.ecoRef)} <a href="#S6">Ver S6 →</a> <a href="#llamada">Ver la llamada →</a></p></div>
        ${cont ? `<details class="desp c-1-12 rv"><summary><span class="etq">Capítulo 7</span><span>${esc(cont.t)}</span></summary><div class="mem">${cont.html}</div></details>` : ""}
      </div>
    </section>`;
  };

  /* capítulo 8: los ocho criterios, lo que la sala le pregunta a quien forma creativos y la posición de la autora */
  R.criterios = () => {
    const sec = (MEM["08"] || { secciones: [] }).secciones;
    const cr = sec.find(x => /criterios/i.test(x.t)), pr = sec.find(x => /pregunta a quien/i.test(x.t)), po = sec.find(x => /posición/i.test(x.t));
    if (!cr) return "";
    const partes = cr.html.split('<h5 class="mem-h">');
    const intro = partes.shift();
    const items = partes.map(h => { const [t, resto] = h.split("</h5>"); const m = resto.match(/^<p>(.*?)<\/p>/); return { t, q: m ? m[1] : "", r: m ? resto.slice(m[0].length) : resto }; });
    return `
    <section id="criterios" class="sec criterios" data-plano="realidad" aria-labelledby="t-crit">
      <header class="g cab"><p class="cab__n c-1-3">Capítulo 8</p><h2 id="t-crit" class="tit tit--l c-1-9 rv">${esc(cr.t)}</h2><div class="mem texto-s c-1-8 rv">${intro}</div></header>
      <ol class="crit">${items.map(it => `<li class="crit__i rv"><p class="crit__t">${it.t}</p><p class="crit__q">${it.q}</p><details class="desp desp--s"><summary><span class="etq">Leer la reflexión</span></summary><div class="mem">${it.r}</div></details></li>`).join("")}</ol>
      <div class="g crit-mas">
        ${[pr, po].filter(Boolean).map(x => `<details class="desp c-1-12 rv"><summary><span class="etq">Capítulo 8</span><span>${esc(x.t)}</span></summary><div class="mem">${x.html}</div></details>`).join("")}
      </div>
    </section>`;
  };

  /* el capítulo 7 completo, para quien quiera leerlo tal como está en la memoria */
  R.resMemoria = () => memoriaCap("07", "res-memoria", "La sala habitada, completo", "Capítulo 7");

  R.conclusion = () => {
    const c = C.conclusion, k = C.colofon;
    return `
    <section id="conclusion" class="sec conclusion" data-acto="descubrimos" data-plano="realidad" aria-labelledby="t-conc">
      <header class="g cab">
        <p class="cab__n c-1-3">Lo que deja</p>
        <h2 id="t-conc" class="tit tit--l c-4-12 rv">${md(c.apertura)}</h2>
      </header>
      <ol class="tres">${c.tres.map((t, i) => `<li class="tres__i rv"><span class="tres__n">0${i + 1}</span><h3 class="tres__t">${esc(t.t)}</h3><p class="tres__d">${md(t.d)}</p></li>`).join("")}</ol>
      <div class="g"><blockquote class="posicion c-2-11 rv"><p>${esc(c.posicion)}</p><footer class="pie__f">${esc(c.posicionRef)}</footer></blockquote></div>
      <div class="conc-cierre">
        <figure class="foto conc-foto rv">${img({ src: "sala_1547", alt: "Dos visitantes de espaldas frente a la proyección: una mano apoyada en el vidrio y la camioneta afuera." }, "(min-width:760px) 58vw, 100vw")}<figcaption class="pie"><span>Frente al Marco 3: la mano en el vidrio, la camioneta que se va.</span> <span class="pie__f">Registro de la sala, 26.11.2026.</span></figcaption></figure>
        <div class="final">
          <p class="final__1 rv">${esc(c.cierre1)}</p>
          <p class="final__2 rv rv-mask"><span class="ln"><span>${esc(c.cierre2)}</span></span></p>
        </div>
      </div>
      <div class="g alc">
        <details class="desp c-1-12 rv"><summary><span class="etq">Para cerrar</span><span>${esc(c.alcances.t)} y lo que sigue</span></summary>
          <div class="alc__in"><div>${c.alcances.d.map(t => `<p class="texto-s">${esc(t)}</p>`).join("")}</div>
          <div><p class="etq">Lo que sigue</p><p class="texto-s">${esc(c.sigue)}</p>
          ${k.memoria.pendiente ? `<p class="pendiente pendiente--s"><span class="etq">Espacio reservado</span> Enlace al PDF de la memoria completa.</p>` : `<a class="boton" href="${esc(k.memoria.href)}">${esc(k.memoria.t)} →</a>`}</div></div>
        </details>
      </div>
    </section>
`;
  };

  /* ------------------------------------------------------------ montaje: ocho capítulos
     Cada capítulo es una «página»: se muestra uno a la vez, con scroll vertical propio.
     Se cambia de capítulo por la barra, el índice o el cierre de cada capítulo. */
  const siguiente = i => {
    const c = CAPS[i], s2 = CAPS[i + 1], a = CAPS[i - 1];
    if (c.dim !== "vivero") return R.profundizar(c.dim);
    if (!s2 || !s2.fase) return R.profundizar("vivero");
    if (!c.fase) return "";
    const fin = c.fase ? `Fin de la fase ${c.fase} · ${esc(c.t)}` : "Fin de la presentación";
    return `<nav class="sig" aria-label="${fin}">
      <p class="sig__fin"><span>${fin}</span></p>
      <a class="sig__a" href="#${s2.id}">
        <span class="sig__img">${img({ src: s2.img, alt: "" }, "(min-width:760px) 44vw, 100vw")}</span>
        <span class="sig__txt"><span class="sig__k">Siguiente · Fase ${s2.fase}</span><span class="sig__t">${esc(s2.t)}<i aria-hidden="true">→</i></span><span class="sig__d">${esc(s2.d)}</span></span>
      </a>
      ${a ? `<a class="sig__ant" href="#${a.id}"><i aria-hidden="true">←</i> ${a.fase ? `Fase ${a.fase} · ` : ""}${esc(a.t)}</a>` : ""}
    </nav>`;
  };
  const GRUPOS = [
    [R.apertura, R.presenta, R.mundo, R.puente],
    [R.escritorio],
    [R.camaras],
    [R.ingesta],
    [R.umbral, R.sala, R.docDia],
    [R.dia, R.sesiones, R.reacciones, R.temas, R.quedo, R.ecos, R.criterios, R.conclusion, R.resMemoria],
    [R.invDescarga]
  ];
  const COLA = { 3: () => R.colofon() };
  const main = $("#pub");
  document.body.insertAdjacentHTML("beforeend", R.sesVista());
  main.innerHTML = GRUPOS.map((g, i) => `<div class="cap" data-cap="${i}" data-id="${CAPS[i].id}" aria-label="${CAPS[i].fase ? `Fase ${CAPS[i].fase}: ` : ""}${esc(CAPS[i].t)}" role="region" hidden>${g.map(f => f()).join("")}${siguiente(i)}${COLA[i] ? COLA[i]() : ""}</div>`).join("");

  /* barra: Vivero y sus tres fases es la entrada principal; las otras tres dimensiones van aparte, más discretas.
     El índice baja desde la barra con los mismos dos niveles. */
  const MOM = C.dimensiones.map(d => ({ ...d, caps: CAPS.map((c, i) => i).filter(i => CAPS[i].dim === d.id) }));
  const momDe = i => MOM.findIndex(m => m.caps.includes(i));
  const rotulo = c => c.fase ? `Fase ${c.fase} · ${c.t}` : c.t;
  $("#caps").innerHTML = `
    <li class="mom mom--vivero" data-m="0">
      <a class="mom__a" href="#inicio"><span class="mom__t">Vivero</span></a>
      <span class="mom__caps">${MOM[0].caps.filter(i => CAPS[i].fase).map(i => `<a class="mom__c" href="#${CAPS[i].id}" data-i="${i}"><span aria-hidden="true">${CAPS[i].fase}</span><em>${esc(CAPS[i].t)}</em></a>`).join("")}</span>
      <span class="caps__bar" aria-hidden="true"><span></span></span>
    </li>
    <li class="mom mom--sobre">
      <button class="mom__a sobre__b" type="button" aria-expanded="false" aria-controls="sobre-m"><span class="mom__t">Sobre el proyecto</span><span class="sobre__act"></span><i aria-hidden="true"></i></button>
      <ul class="sobre__m" id="sobre-m" hidden>${MOM.slice(1).map((m, j) => { const c = CAPS[m.caps[0]]; return `<li><a class="sobre__a" href="#${c.id}" data-m="${j + 1}"><span class="sobre__t">${esc(m.t)}</span><span class="sobre__d">${esc(c.d)}</span></a></li>`; }).join("")}</ul>
      <span class="caps__bar" aria-hidden="true"><span></span></span>
    </li>`;
  /* índice: un mapa. Vivero y sus tres fases, con imagen; debajo, lo que está fuera del mundo */
  $("#indice-lista").innerHTML = `
    <li class="ix-m ix-m--vivero" style="--i:0">
      <p class="ix-m__t">Vivero</p>
      <ol>${MOM[0].caps.map(i => { const c = CAPS[i]; return `
        <li class="ix-c" data-i="${i}">
          <a class="ix-c__a" href="#${c.id}"><span class="ix-c__img">${img({ src: c.img, alt: "" }, "200px")}</span><span class="ix-c__n">${c.fase ? `Fase ${c.fase}` : "Entrada"}</span><span class="ix-c__t">${esc(c.fase ? c.t : "Qué es Vivero")}</span><span class="ix-c__d">${esc(c.fase ? c.d : "La institución, la residencia y 0031.")}</span></a>
        </li>`; }).join("")}</ol>
    </li>
    <li class="ix-m ix-m--otras" style="--i:1">
      <p class="ix-m__t">Sobre el proyecto</p>
      <ol>${MOM.slice(1).map(m => { const i = m.caps[0], c = CAPS[i]; return `
        <li class="ix-c ix-c--otra" data-i="${i}">
          <a class="ix-c__a" href="#${c.id}"><span class="ix-c__t">${esc(m.t)}</span><span class="ix-c__d">${esc(c.d)}</span></a>
        </li>`; }).join("")}</ol>
    </li>`;

  /* créditos: en las fases de Vivero las fuentes de cada imagen bajan a una capa secundaria al final
     de la fase (no se borra ninguna). Se agrupan por fuente, con el pie de cada imagen cuando lo hay. */
  $$(".cap").forEach(cap => {
    const c = CAPS[+cap.dataset.cap];
    if (c.dim !== "vivero") return;
    const grupos = new Map();
    $$(".pie__f", cap).forEach(f => {
      const t = f.textContent.trim(); if (!t) return;
      f.classList.add("pie__f--capa");
      const pa = f.parentElement;
      const pieTxt = pa && pa.matches(".pie") ? [...pa.children].filter(x => x !== f && !x.matches(".medio__t")).map(x => x.textContent.trim()).join(" ").trim() : "";
      if (!grupos.has(t)) grupos.set(t, []);
      if (pieTxt) grupos.get(t).push(pieTxt.replace(/\.$/, ""));
    });
    if (!grupos.size) return;
    const html = `<details class="creditos"><summary>Créditos y fuentes</summary><ul>${[...grupos].map(([f, l]) => `<li><span>${esc(f)}</span>${l.length ? ` <em>${esc([...new Set(l)].join(" · "))}</em>` : ""}</li>`).join("")}</ul></details>`;
    const sig = $(":scope > .sig, :scope > .prof", cap);
    if (sig) sig.insertAdjacentHTML("beforebegin", html); else cap.insertAdjacentHTML("beforeend", html);
  });

  /* ==================================================================== COMPORTAMIENTO */

  /* revelado al entrar en pantalla (una vez) */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".rv").forEach(el => io.observe(el));

  /* escenas */
  const escenas = $$("[data-escena]").map(el => ({ el, tipo: el.dataset.escena, pin: $(".pin", el), suave: el.hasAttribute("data-suave"), cur: 0, cap: el.closest(".cap") }));
  const capLis = $$("#caps li.mom"), capCs = $$("#caps .mom__c");
  let actual = -1;
  const marcos = $$(".marco");
  const curvaPts = $$(".curva circle");
  const protocolo = $$(".protocolo li");
  let vh = innerHeight, mobile = matchMedia("(max-width: 759px)");
  const ios = t => (1 - Math.cos(Math.PI * t)) / 2;   /* seno: acelera y frena sin tirón */
  const io2 = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   /* ease in-out */

  const tick = {
    apertura(p, el) {
      /* 1: portada quieta · 2: la imagen se abre y VIVERO se retira · 3: entra el contexto */
      el.style.setProperty("--a", io2(sub(p, 0.06, 0.55)).toFixed(4));
      el.style.setProperty("--l", io2(sub(p, 0.02, 0.4)).toFixed(4));
      el.style.setProperty("--c", io2(sub(p, 0.5, 0.82)).toFixed(4));
      el.style.setProperty("--t", sub(p, 0.0, 0.06).toFixed(4));
    },
    marcos(p) {
      const i = Math.min(2, Math.floor(sub(p, 0.05, 0.95) * 3));
      marcos.forEach((m, j) => m.classList.toggle("on", j === i));
      curvaPts.forEach((c, j) => c.classList.toggle("on", j <= i));
    },
    camaras(p, el) {
      /* acercamiento largo y continuo; el cuadro final entra mientras el zoom aún avanza */
      /* un movimiento a la vez: primero el acercamiento, después el cuadro final, después el texto */
      el.style.setProperty("--z", ios(sub(p, 0.04, 0.58)).toFixed(4));
      el.style.setProperty("--f", ios(sub(p, 0.6, 0.8)).toFixed(4));
      el.style.setProperty("--d", ios(sub(p, 0.82, 0.94)).toFixed(4));
    },
    obras(p, el) {
      el.style.setProperty("--o", io2(sub(p, 0.12, 0.55)).toFixed(4));
      el.style.setProperty("--s", sub(p, 0.6, 0.92).toFixed(4));
      const k = Math.min(3, Math.floor(sub(p, 0.08, 0.96) * 4));
      protocolo.forEach((li, j) => li.classList.toggle("on", j === k));
    },
  };

  /* alto de la cabecera de los marcos: la cifra de cada marco parte justo debajo */
  const marcosCab = $(".marcos__cab"), marcosPin = $(".marcos");
  const medirMarcos = () => { if (marcosCab && marcosPin && marcosCab.offsetParent) marcosPin.style.setProperty("--cabh", marcosCab.offsetHeight + "px"); };
  const ajustarHorizontal = () => { medirMarcos(); };

  const parallax = $$("[data-par]");
  const barraProg = $("#progreso span");

  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY;
    let otra = false;
    if (!doc.classList.contains("rm")) {
      for (const s of escenas) {
        if (s.cap.hidden) continue;
        const r = s.el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const meta = clamp(-r.top / Math.max(1, r.height - vh));
        /* las escenas marcadas «suave» siguen al scroll con inercia: el movimiento no salta */
        if (s.suave) {
          s.cur += (meta - s.cur) * 0.3;
          if (Math.abs(meta - s.cur) > 0.0006) otra = true; else s.cur = meta;
        } else s.cur = meta;
        const p = s.cur;
        s.el.style.setProperty("--p", p.toFixed(4));
        tick[s.tipo] && tick[s.tipo](p, s.el);
      }
      if (!mobile.matches) for (const el of parallax) {
        if (!el.offsetParent) continue;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const c = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.setProperty("--py", `${(c * +el.dataset.par * -400).toFixed(1)}px`);
      }
    }
    const tot = doc.scrollHeight - vh;
    const pc = (y / Math.max(1, tot)).toFixed(4);
    barraProg.style.transform = `scaleX(${pc})`;
    const mk = momDe(actual), li = capLis[mk ? 1 : 0]; if (li) li.style.setProperty("--ap", (mk ? +pc : (MOM[0].caps.indexOf(actual) + +pc) / MOM[0].caps.length).toFixed(4));
    doc.classList.toggle("scrolled", y > vh * 0.6);
    if (otra) onScroll();
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { vh = innerHeight; medirMarcos(); onScroll(); });

  /* estados de reducción de movimiento: marcos y palabras visibles */
  const aplicarRM = () => {
    const rm = RM.matches; doc.classList.toggle("rm", rm);
    if (rm) { protocolo.forEach(w => w.classList.add("on")); marcos.forEach(m => m.classList.add("on")); curvaPts.forEach(c => c.classList.add("on")); $$(".rv").forEach(e => e.classList.add("is-in")); }
    ajustarHorizontal(); onScroll();
  };
  RM.addEventListener?.("change", aplicarRM);
  mobile.addEventListener?.("change", () => { ajustarHorizontal(); onScroll(); });

  /* plano de lo que se ve: presente, ficción o registro */
  const plano = $("#plano");
  const ioSec = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const pl = e.target.dataset.plano; if (!pl) return;
    plano.dataset.plano = pl;
    plano.querySelector("span").textContent = pl === "ficcion" ? "Ficción" : pl === "realidad" ? "Registro" : "Presente";
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main .sec").forEach(s => ioSec.observe(s));

  /* índice (menú expandido) */
  const ix = $("#indice"), ixBtn = $("#btn-indice");
  let ultimoFoco = null;
  const abrirIx = () => { ultimoFoco = document.activeElement; ix.hidden = false; requestAnimationFrame(() => ix.classList.add("abierto")); ixBtn.setAttribute("aria-expanded", "true"); ixBtn.textContent = "Cerrar"; doc.classList.add("ix-on"); };
  const cerrarIx = (foco = true) => { if (ix.hidden) return; ix.classList.remove("abierto"); ixBtn.setAttribute("aria-expanded", "false"); ixBtn.textContent = "Índice"; doc.classList.remove("ix-on"); setTimeout(() => { if (!ix.classList.contains("abierto")) ix.hidden = true; }, RM.matches ? 0 : 260); if (foco) ixBtn.focus(); };
  ixBtn.addEventListener("click", () => { if (ix.hidden) { abrirIx(); setTimeout(() => $("#indice .ix-c.on .ix-c__a, #indice a")?.focus({ preventScroll: true }), 30); } else cerrarIx(); });
  ix.addEventListener("click", e => { if (e.target.closest("a")) cerrarIx(false); else if (e.target === ix) cerrarIx(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !ix.hidden) cerrarIx(); });
  document.addEventListener("pointerdown", e => { if (!ix.hidden && !e.target.closest("#indice, #btn-indice")) cerrarIx(false); });
  ix.addEventListener("focusout", e => { if (e.relatedTarget && !ix.contains(e.relatedTarget) && e.relatedTarget !== ixBtn) cerrarIx(false); });

  /* temas: un índice de siete ideas; cada una se lee como un artículo en el mismo lugar */
  const tIndice = $("#temas-indice"), tPans = $$(".tpan");
  const abrirTemaHash = () => {
    const m = location.hash.match(/^#tema-(\d+)/);
    const k = m ? tPans.findIndex(p => p.id === "tema-" + m[1]) : -1;
    const antes = tPans.findIndex(p => !p.hidden);
    tIndice.hidden = k >= 0;
    tPans.forEach((p, j) => { p.hidden = j !== k; });
    if (k >= 0 && k !== antes) { const p = tPans[k]; p.classList.remove("entra"); void p.offsetWidth; p.classList.add("entra"); p.focus({ preventScroll: true }); }
  };


  /* figura 13: desplazamiento hacia el presente al entrar */
  const f13 = $(".f13");
  const moverF13 = () => { f13.classList.remove("mueve"); void f13.offsetWidth; setTimeout(() => f13.classList.add("mueve"), 350); };
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { moverF13(); o.disconnect(); } }), { threshold: 0.4 }).observe(f13);
  $(".f13__otra").addEventListener("click", moverF13);
  $("#f13-desp")?.addEventListener("toggle", e => { if (e.target.open) moverF13(); });

  /* videos documentales: corren solos y en silencio dentro de la pantalla; se pausan al salir */
  const medios = $$("[data-medio]");
  const cargar = v => {
    if (v.getAttribute("src") || !v.dataset.src) return;
    v.src = v.dataset.src;
    /* un video que empieza más adelante (#t=…) vuelve a ese punto al terminar, no al comienzo del archivo */
    /* data-t0: el archivo parte con un fundido desde negro; se empieza después, para no mostrar una pantalla negra */
    const m = v.dataset.src.match(/#t=(\d+)/), t0 = m ? +m[1] : +(v.dataset.t0 || 0);
    if (t0) { v.loop = false; v.addEventListener("loadedmetadata", () => { if (v.currentTime < t0 - .2) v.currentTime = t0; }, { once: true }); v.addEventListener("ended", () => { v.currentTime = t0; v.play().catch(() => {}); }); }
  };
  const setPausaBtn = (f, corriendo) => {
    const b = $(".medio__pausa", f); f.classList.toggle("corre", corriendo); if (!b) return;
    b.textContent = corriendo ? b.dataset.on : b.dataset.off; b.setAttribute("aria-label", corriendo ? "Pausar" : "Reproducir");
  };
  const play = f => { const v = $("video", f); cargar(v); v.play().then(() => setPausaBtn(f, true)).catch(() => setPausaBtn(f, false)); };
  /* registros de sala: corren solos y en silencio, pero de a uno: el que más se ve.
     Los videos marcados «manual» (con voz) esperan a que la persona los inicie. */
  const vis = new Map();
  const elegirVideo = () => {
    if (RM.matches) return;
    let mejor = null, r0 = 0.35;
    vis.forEach((r, f) => { if (r >= r0 && !f.dataset.pausadoPorUsuario && !f.hasAttribute("data-manual") && f.offsetParent) { r0 = r; mejor = f; } });
    medios.forEach(f => { const v = $("video", f); if (f === mejor) { if (v.paused) play(f); } else if (!v.paused && !f.dataset.porUsuario) { v.pause(); setPausaBtn(f, false); } });
  };
  const ioMed = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) vis.set(e.target, e.intersectionRatio); else { vis.delete(e.target); const v = $("video", e.target); delete e.target.dataset.porUsuario; if (!v.paused) { v.pause(); setPausaBtn(e.target, false); } } });
    elegirVideo();
  }, { threshold: [0, 0.35, 0.6, 0.9] });
  medios.forEach(f => { ioMed.observe(f); setPausaBtn(f, false); });
  document.addEventListener("click", e => {
    const bp = e.target.closest(".medio__pausa");
    if (bp) {
      const f = bp.closest("[data-medio]"), v = $("video", f);
      if (v.paused) { delete f.dataset.pausadoPorUsuario; f.dataset.porUsuario = "1"; medios.forEach(o => { if (o !== f) { const ov = $("video", o); if (!ov.paused) { ov.pause(); setPausaBtn(o, false); delete o.dataset.porUsuario; } } }); play(f); } else { v.pause(); f.dataset.pausadoPorUsuario = "1"; delete f.dataset.porUsuario; setPausaBtn(f, false); }
      return;
    }
    const bs = e.target.closest(".medio__son");
    if (bs) {
      const f = bs.closest("[data-medio]"), v = $("video", f), activar = v.muted;
      $$("[data-medio]").forEach(o => { const ov = $("video", o), ob = $(".medio__son", o); if (ov !== v) { ov.muted = true; if (ob) { ob.setAttribute("aria-pressed", "false"); ob.textContent = "Sonido"; } } });
      v.muted = !activar; bs.setAttribute("aria-pressed", String(activar)); bs.textContent = activar ? "Silenciar" : "Sonido";
      if (activar) f.dataset.porUsuario = "1";
      if (v.paused) { delete f.dataset.pausadoPorUsuario; play(f); }
    }
  });

  /* carrusel del recorrido: botones, arrastre con el mouse y barra de avance */
  $$(".carr").forEach(pista => {
    const ctl = pista.closest(".recorrido, .sescol, .exp-reg, .objcar")?.querySelector(".carr__ctl"); if (!ctl) return;
    const ant = $(".carr__b--ant", ctl), sig = $(".carr__b--sig", ctl), prog = $(".carr__prog i", ctl);
    const paso = () => (pista.querySelector("li")?.getBoundingClientRect().width || 300) + (parseFloat(getComputedStyle(pista).columnGap) || 0);
    const estado = () => {
      const max = pista.scrollWidth - pista.clientWidth, x = pista.scrollLeft;
      ant.disabled = x < 4; sig.disabled = x > max - 4;
      prog.style.transform = `scaleX(${max > 0 ? Math.max(.08, (x + pista.clientWidth) / pista.scrollWidth) : 1})`;
    };
    ant.addEventListener("click", () => pista.scrollBy({ left: -paso(), behavior: RM.matches ? "instant" : "smooth" }));
    sig.addEventListener("click", () => pista.scrollBy({ left: paso(), behavior: RM.matches ? "instant" : "smooth" }));
    pista.addEventListener("scroll", estado, { passive: true });
    new ResizeObserver(estado).observe(pista);
    /* arrastre con el mouse: captura del puntero en la propia pista, sin escuchas globales */
    let x0 = null, s0 = 0, movio = false;
    const soltar = () => { if (x0 === null) return; x0 = null; pista.classList.remove("arrastra"); };
    pista.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button !== 0) return; x0 = e.clientX; s0 = pista.scrollLeft; movio = false; pista.classList.add("arrastra"); });
    pista.addEventListener("pointermove", e => {
      if (x0 === null) return; if (!e.buttons) return soltar(); const d = e.clientX - x0;
      if (!movio && Math.abs(d) > 4) { movio = true; pista.setPointerCapture(e.pointerId); }
      if (movio) pista.scrollLeft = s0 - d;
    });
    pista.addEventListener("pointerup", soltar); pista.addEventListener("pointercancel", soltar); pista.addEventListener("lostpointercapture", soltar);
    pista.addEventListener("dragstart", e => e.preventDefault());   /* que el enlace o la imagen no se arrastren solos */
    pista.addEventListener("click", e => { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
    requestAnimationFrame(estado);
  });

  /* de escena a dato: la interfaz se enciende sobre la misma toma */
  $$(".comp").forEach(f => {
    const r = $(".comp__r", f);
    r.addEventListener("input", () => f.style.setProperty("--x", r.value + "%"));
    r.addEventListener("pointerdown", () => f.classList.add("arrastra"));
    ["pointerup", "pointercancel"].forEach(ev => r.addEventListener(ev, () => f.classList.remove("arrastra")));
  });

  /* vista ampliada: el mismo registro con controles, a pedido */
  const visor = $("#visor"), vVid = $("#visor video"), vT = $("#visor-t"), vD = $("#visor-d");
  let vOrigen = null;
  document.addEventListener("click", e => {
    const b = e.target.closest(".medio__full[data-video]"); if (!b) return;
    vOrigen = b;
    const f = b.closest("[data-medio]"), orig = f && $("video", f);
    vVid.src = "media/video/" + b.dataset.video;
    vVid.poster = b.dataset.poster ? "media/video/" + b.dataset.poster : "";
    vVid.muted = orig ? orig.muted : false;
    if (orig && orig.currentTime) vVid.currentTime = orig.currentTime;
    if (orig && !orig.paused) { orig.pause(); setPausaBtn(f, false); f.dataset.volver = "1"; }
    vT.textContent = b.dataset.titulo;
    vD.textContent = [b.dataset.desc, b.dataset.fuente].filter(Boolean).join(" · ");
    if (typeof visor.showModal === "function") visor.showModal(); else visor.setAttribute("open", "");
    vVid.play().catch(() => {});
  });
  const cerrarVisor = () => {
    vVid.pause(); vVid.removeAttribute("src"); vVid.load(); visor.close?.(); visor.removeAttribute("open");
    const f = vOrigen?.closest("[data-medio]"); if (f?.dataset.volver) { delete f.dataset.volver; play(f); }
    vOrigen?.focus();
  };
  $("#visor-cerrar").addEventListener("click", cerrarVisor);
  visor.addEventListener("cancel", e => { e.preventDefault(); cerrarVisor(); });
  visor.addEventListener("click", e => { if (e.target === visor) cerrarVisor(); });

  /* vista individual de una conversación: se abre sobre la colección y se cierra volviendo a ella */
  const sesv = $("#sesv"), svArts = $$(".sv", sesv), svPos = $(".sesv__pos", sesv), svAnt = $(".sesv__ant", sesv), svSig = $(".sesv__sig", sesv);
  let svAbierta = null;
  const abrirSes = id => {
    const k = svArts.findIndex(x => x.id === id); if (k < 0) return;
    svArts.forEach((x, j) => { x.hidden = j !== k; });
    const L = svArts.length, ant = svArts[k - 1], sig = svArts[k + 1];
    svPos.innerHTML = `<b>${id}</b> · ${k + 1} de ${L}`;
    svAnt.href = ant ? "#" + ant.id : "#ses-col"; svAnt.classList.toggle("off", !ant);
    svSig.href = sig ? "#" + sig.id : "#ses-col"; svSig.classList.toggle("off", !sig);
    const nueva = svAbierta === null;
    sesv.hidden = false; doc.classList.add("sesv-on");
    if (nueva) requestAnimationFrame(() => sesv.classList.add("abierta"));
    else { svArts[k].classList.remove("entra"); void svArts[k].offsetWidth; svArts[k].classList.add("entra"); }
    sesv.scrollTop = 0; svAbierta = id;
    sesv.setAttribute("aria-label", `Conversación ${id}`);
    setTimeout(() => $(".sesv__volver", sesv).focus({ preventScroll: true }), nueva ? 60 : 0);
  };
  const cerrarSes = () => {
    if (svAbierta === null) return;
    const id = svAbierta; svAbierta = null;
    sesv.classList.remove("abierta"); doc.classList.remove("sesv-on");
    $$("video", sesv).forEach(v => v.pause());
    setTimeout(() => { if (svAbierta === null) sesv.hidden = true; }, RM.matches ? 0 : 260);
    $(`.sc__a[href="#${id}"]`)?.focus({ preventScroll: true });
  };
  const sincSes = el => { if (el && el.closest("#sesv")) { abrirSes(el.id); return true; } cerrarSes(); return false; };
  sesv.addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); $(".sesv__volver", sesv).click(); }
    if (e.key === "Tab") { const f = $$("a, button, [tabindex='0']", sesv).filter(x => x.offsetParent); const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.closest("video, input")) { const l = e.key === "ArrowRight" ? svSig : svAnt; if (!l.classList.contains("off")) l.click(); }
  });

  /* clips de las proyecciones: corren mudos, uno tras otro, mientras están en pantalla; se puede elegir uno */
  const clipV = $(".clips__video"), clipBs = $$(".clips__b"), CL = C.camaras.clips;
  if (clipV) {
    let ci = 0, visible = false;
    const poner = (i, jugar) => {
      ci = (i + CL.length) % CL.length;
      clipV.poster = `media/video/${CL[ci].src}.jpg`; clipV.src = `media/video/${CL[ci].src}.mp4`;
      clipBs.forEach((b, j) => { b.classList.toggle("on", j === ci); b.setAttribute("aria-pressed", String(j === ci)); b.style.setProperty("--p", 0); });
      if (jugar) clipV.play().catch(() => {});
    };
    clipV.addEventListener("ended", () => poner(ci + 1, visible && !RM.matches));
    clipV.addEventListener("timeupdate", () => { const b = clipBs[ci]; if (b && clipV.duration) b.style.setProperty("--p", (clipV.currentTime / clipV.duration).toFixed(3)); });
    clipBs.forEach(b => b.addEventListener("click", () => poner(+b.dataset.i, true)));
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      if (visible) { if (!clipV.getAttribute("src")) poner(ci, false); if (!RM.matches) clipV.play().catch(() => {}); }
      else clipV.pause();
    }), { threshold: 0.35 }).observe(clipV);
  }

  /* la mesa: elegir un objeto (punto en la foto o nombre en la lista) muestra su detalle y su rótulo */
  const mesaDets = $$(".mesa__det"), mesaPs = $$(".mesa__p"), mesaBs = $$(".mesa__b");
  const verObj = k => {
    mesaDets.forEach(d => { const on = +d.dataset.i === k; d.hidden = !on; d.classList.toggle("on", on); });
    mesaPs.forEach(b => { const on = +b.dataset.i === k; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
    mesaBs.forEach(b => { const on = +b.dataset.i === k; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  };
  [...mesaPs, ...mesaBs].forEach(b => {
    b.addEventListener("click", () => verObj(+b.dataset.i));
    if (b.classList.contains("mesa__p")) b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") verObj(+b.dataset.i); });
  });

  /* archivo del escritorio: cada pieza se puede ver en grande, con su pie; flechas para recorrerlas */
  const lupa = $("#lupa"), lImg = $("#lupa img"), lPie = $("#lupa-pie"), lN = $("#lupa-n");
  const arcs = C.escritorio.archivo;
  let lK = 0, lOrigen = null;
  const verLupa = k => {
    lK = (k + arcs.length) % arcs.length; const a = arcs[lK];
    lImg.src = `media/img/${a.src}.webp`; lImg.alt = a.alt || "";
    lPie.innerHTML = `${a.pie ? `<span>${esc(a.pie)}</span>` : ""} ${a.fuente ? `<span class="pie__f">${esc(a.fuente)}</span>` : ""}`;
    lN.textContent = `${String(lK + 1).padStart(2, "0")} / ${String(arcs.length).padStart(2, "0")}`;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest(".arc__ver"); if (!b) return;
    lOrigen = b; verLupa(+b.dataset.k);
    if (typeof lupa.showModal === "function") lupa.showModal(); else lupa.setAttribute("open", "");
  });
  const cerrarLupa = () => { lupa.close?.(); lupa.removeAttribute("open"); lOrigen?.focus(); };
  $("#lupa-cerrar").addEventListener("click", cerrarLupa);
  $("#lupa-ant").addEventListener("click", () => verLupa(lK - 1));
  $("#lupa-sig").addEventListener("click", () => verLupa(lK + 1));
  lupa.addEventListener("cancel", e => { e.preventDefault(); cerrarLupa(); });
  lupa.addEventListener("click", e => { if (e.target === lupa || e.target.classList.contains("lupa__in")) cerrarLupa(); });
  lupa.addEventListener("keydown", e => { if (e.key === "ArrowRight") verLupa(lK + 1); if (e.key === "ArrowLeft") verLupa(lK - 1); });

  /* ==================================================================== CAPÍTULOS
     Uno a la vez. Al cambiar, el capítulo actual se corre apenas y se apaga, y el nuevo
     entra desde el lado contrario sobre el mismo papel (≈ .6 s en total).
     Con movimiento reducido el cambio es directo. Los enlaces internos (#S3, #tema-02…)
     abren su capítulo y bajan hasta el lugar. Atrás y adelante del navegador funcionan. */
  const caps = $$(".cap");
  const donde = $("#donde");
  let enCurso = false;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  const sobreB = $("#caps .sobre__b"), sobreM = $("#sobre-m");
  function cerrarSobre(foco) { if (sobreM.hidden) return; sobreM.hidden = true; sobreB.setAttribute("aria-expanded", "false"); if (foco) sobreB.focus(); }
  sobreB.addEventListener("click", () => { const abrir = sobreM.hidden; sobreM.hidden = !abrir; sobreB.setAttribute("aria-expanded", String(abrir)); if (abrir) $(".sobre__a", sobreM).focus({ preventScroll: true }); });
  document.addEventListener("pointerdown", e => { if (!e.target.closest(".mom--sobre")) cerrarSobre(); });
  $(".mom--sobre").addEventListener("keydown", e => {
    if (e.key === "Escape") { e.preventDefault(); cerrarSobre(true); }
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !sobreM.hidden) { e.preventDefault(); const ls = $$(".sobre__a", sobreM), k = ls.indexOf(document.activeElement); ls[(k + (e.key === "ArrowDown" ? 1 : -1) + ls.length) % ls.length].focus(); }
  });
  $(".mom--sobre").addEventListener("focusout", e => { if (!e.relatedTarget || !e.relatedTarget.closest(".mom--sobre")) cerrarSobre(); });

  const marcarCap = i => {
    const k = momDe(i);
    const g = k ? 1 : 0;
    capLis.forEach((li, j) => { li.classList.toggle("on", j === g); if (j !== g) li.style.setProperty("--ap", 0); });
    const va = $("#caps .mom--vivero > .mom__a"); if (i === 0) va.setAttribute("aria-current", "page"); else va.removeAttribute("aria-current");
    $$("#caps .sobre__a").forEach(a => { const on = +a.dataset.m === k; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("#caps .sobre__act").textContent = k ? MOM[k].t : "";
    cerrarSobre();
    capCs.forEach(a => { const on = +a.dataset.i === i; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $$("#indice-lista .ix-c").forEach(li => li.classList.toggle("on", +li.dataset.i === i));
    $$("#indice-lista .ix-m").forEach((li, j) => li.classList.toggle("on", (j === 0) === (k === 0)));
    donde.textContent = rotulo(CAPS[i]);
    doc.dataset.cap = CAPS[i].id;
    document.title = i ? `${CAPS[i].t} · VIVERO` : "VIVERO · Una publicación sobre una experiencia especulativa";
  };
  const destino = hash => {
    const id = decodeURIComponent((hash || "").replace(/^#/, ""));
    const el = id ? document.getElementById(id) : null;
    const cap = el && (el.closest(".cap") || (el.closest("#sesv") && $('.cap[data-id="resultados"]')));
    return cap ? { el, i: +cap.dataset.cap } : { el: null, i: 0 };
  };
  const llevarA = (el, i, suave) => {
    if (el && el.closest("#sesv")) el = $("#ses-col");
    if (el && el.classList.contains("tpan")) el = $(".tcol");
    if (el && el.id === "siete-temas") el = $(".tcol");
    if (!el || el.id === CAPS[i].id) { scrollTo({ top: 0, behavior: "instant" }); return; }
    const det = el.closest("details"); if (det) det.open = true;
    const y = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(doc).scrollPaddingTop) || 70);
    scrollTo({ top: Math.max(0, y), behavior: suave && !RM.matches ? "smooth" : "instant" });
    /* al saltar a una parte, las imágenes de arriba terminan de cargar y empujan: se corrige el lugar
       durante un momento, salvo que la persona ya se haya movido */
    if (!suave) {
      const t0 = performance.now(); let movio = false;
      const alto = () => { movio = true; };
      ["wheel", "touchstart", "keydown"].forEach(ev => addEventListener(ev, alto, { once: true, passive: true }));
      const fijo = () => {
        if (movio || performance.now() - t0 > 1800) return;
        const y2 = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(doc).scrollPaddingTop) || 70);
        if (Math.abs(y2 - scrollY) > 3) scrollTo({ top: Math.max(0, y2), behavior: "instant" });
        requestAnimationFrame(fijo);
      };
      requestAnimationFrame(fijo);
    }
  };
  const mostrar = i => {
    caps.forEach((c, j) => { c.hidden = j !== i; c.classList.toggle("activo", j === i); });
    actual = i; marcarCap(i); vh = innerHeight;
  };
  const ir = (hash, { anim = true } = {}) => {
    const { el, i } = destino(hash);
    if (i === actual) { const vista = sincSes(el); abrirTemaHash(); llevarA(el, i, !vista); return; }
    if (enCurso) return;
    const cambiar = () => { mostrar(i); medirMarcos(); sincSes(el); abrirTemaHash(); llevarA(el, i, false); escenas.forEach(s => { s.cur = 0; }); onScroll(); };
    if (!anim || RM.matches || actual < 0) { cambiar(); return; }
    enCurso = true;
    /* sin velo: el capítulo actual se corre apenas y se apaga; el nuevo entra desde el lado contrario */
    doc.style.setProperty("--dir", i > actual ? 1 : -1);
    caps[actual].classList.add("sale");
    setTimeout(() => {
      caps.forEach(c => c.classList.remove("sale"));
      cambiar();
      caps[i].classList.add("llega");
      $$(".rv", caps[i]).forEach(el => { if (el.getBoundingClientRect().top < vh) { el.classList.add("is-in"); io.unobserve(el); } });
      setTimeout(() => {
        caps[i].classList.remove("llega"); enCurso = false;
        main.focus({ preventScroll: true });
      }, 440);
    }, 200);
  };
  main.setAttribute("tabindex", "-1");
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const h = a.getAttribute("href"); if (h.length < 2) return;
    e.preventDefault();
    if (location.hash !== h) history.pushState(null, "", h);
    ir(h);
  });
  addEventListener("popstate", () => ir(location.hash));
  /* en la barra, las flechas recorren los capítulos */
  $("#caps").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const ls = $$("#caps a"), k = ls.indexOf(document.activeElement); if (k < 0) return;
    e.preventDefault(); ls[(k + (e.key === "ArrowRight" ? 1 : -1) + ls.length) % ls.length].focus();
  });

  /* arranque */
  aplicarRM();
  ir(location.hash, { anim: false });
  addEventListener("load", () => { medirMarcos(); onScroll(); });
  document.fonts?.ready.then(medirMarcos);
  onScroll();
})();
