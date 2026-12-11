"use strict";

/* ==========================================================================
   ÍNDICE
   1. Elementos del DOM
   2. Imágenes (rutas para rellenar a mano)
   3. Datos: libros y autores
   4. Estado de la aplicación y utilidades
   5. Vistas: Inicio, Catálogo, Detalle, Autores, Mi cuenta, Quiénes somos
   6. Navegación y menú
   7. Bolsa
   8. Búsqueda
   9. Precio flotante (catálogo)
   10. Eventos
   11. Imágenes que faltan
   12. Arranque
   ========================================================================== */


/* ==========================================================================
   1. ELEMENTOS DEL DOM
   ========================================================================== */
const contenido = document.querySelector("#contenido");
const cabecera = document.querySelector("#cabecera");
const menu = document.querySelector("#menu-libros");
const botonLibros = document.querySelector("#boton-libros");
const botonBolsa = document.querySelector("#boton-bolsa");
const botonBuscar = document.querySelector("#boton-buscar");
const bolsa = document.querySelector("#bolsa");
const buscar = document.querySelector("#buscar");
const consulta = document.querySelector("#consulta");


/* ==========================================================================
   2. IMÁGENES (rutas para rellenar a mano)
   Las portadas de cada libro están en el apartado 3 (campo "imagen").
   El logo está en index.html.
   ========================================================================== */
const IMAGENES = {
  // Ficha de la Agenda: foto en perspectiva (galería, foto 1)
  agendaPerspectiva: "img/Agenda-Blackie-2027-6.jpg",

  // Quiénes somos: foto de la oficina de Blackie Books en Barcelona
  oficina: "img/blackie-oficina-1023x1536.jpg",

  // Autores: retrato de Ana Alba (aparece al pasar el cursor)
  retratoAna: "img/RetratoAna.jpg"   // CAMBIA la extensión si no es .png
};


/* ==========================================================================
   3. DATOS: LIBROS Y AUTORES
   posicion: [x %, y %, ancho %] dentro de la composición del catálogo
   ========================================================================== */
const libros = [
  {
    id: "cara-de-nube", titulo: "Cara de nube", autor: "Julen Azcona",
    precio: 24.50,
    // IMAGEN: portada de "Cara de nube"
    imagen: "img/Julen-azcona-cara-nube.png",
    posicion: [1.8, 8.4, 14.2]
  },
  {
    id: "la-torre-de-marfil", titulo: "La torre de marfil", autor: "Masato Tanaka",
    precio: 20,
    // IMAGEN: portada de "La torre de marfil"  (CAMBIA por tu archivo real)
    imagen: "img/Torre-marfil-libro-filosofia.png",
    posicion: [29.4, 0, 29]
  },
  {
    id: "gran-historia-visual", titulo: "Gran historia visual de la filosofía",
    autor: "Masato Tanaka", precio: 22,
    // IMAGEN: portada de "Gran historia visual de la filosofía"
    imagen: "img/gran-historia-visual-filosofia-cubierta-min.png",
    posicion: [1.9, 47.3, 22.5]
  },
  {
    id: "cannon", titulo: "CANNON", autor: "Lee Lai",
    precio: 18,
    // IMAGEN: portada de "CANNON"
    imagen: "img/lee-lai-cannon-comic-1.png",
    posicion: [69.8, 26, 15.5]
  },
  {
    id: "los-asquerosos", titulo: "Los asquerosos", autor: "Santiago Lorenzo",
    precio: 22,
    // IMAGEN: portada de "Los asquerosos"  (CAMBIA por tu archivo real)
    imagen: "img/asquerosos-santiago-lorenzo-cubierta-min.png",
    posicion: [72.5, 62.7, 12.8]
  },
  {
    id: "agenda", titulo: "Agenda 2027", autor: "Blackie Books",
    precio: 19,
    // IMAGEN: portada de la "Agenda 2027"
    imagen: "img/Agenda-2027-Cast.png"
  }
];

// Libros que salen en "Novedades" del inicio (por posición en el array de arriba)
const novedades = [libros[2], libros[5], libros[0], libros[3]];

const autores = {
  A: ["Ana Alba"], B: ["Clara Beltrán", "Pablo Blanco"], C: ["Elena Campos"],
  D: ["Inés Díaz", "Javier Durán"], G: ["Marta García", "Nicolás Gil"],
  M: ["Lola Martín", "Andrés Molina"], P: ["Sara Pardo"],
  R: ["Julia Ríos", "Daniel Ruiz"], S: ["Irene Soler"], Z: ["Tomás Zúñiga"]
};


/* ==========================================================================
   4. ESTADO DE LA APLICACIÓN Y UTILIDADES
   ========================================================================== */
const cesta = new Map();
const estado = {
  ruta: "",
  cantidad: 1,
  foto: 0,
  letra: "",
  recuperar: false
};

const formatoPrecio = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR"
});

const euros = cantidad => formatoPrecio.format(cantidad);
const enlaceLibro = libro => `#/libros/${libro.id}`;
const obtenerLibro = id => libros.find(libro => libro.id === id);

function libroActual() {
  return estado.ruta.startsWith("/libros/")
    ? obtenerLibro(estado.ruta.split("/")[2])
    : undefined;
}

// Portada de un libro; "ancho" es el % de ancho que ocupa en su contenedor
function portada(libro, ancho = 100) {
  return `<img class="portada" style="--ancho:${ancho}%"
    src="${libro.imagen}" alt="Cubierta de ${libro.titulo}">`;
}

// Selector de cantidad (− 1 +)
function fichaCantidad(valor, id = "detalle") {
  const etiqueta = id === "detalle" ? "Cantidad" : `Cantidad de ${obtenerLibro(id).titulo}`;
  return `
    <div class="cantidad" role="group" aria-label="${etiqueta}">
      <button type="button" data-cantidad="-1" data-id="${id}"
        aria-label="Reducir ${etiqueta.toLowerCase()}" ${valor <= 1 ? "disabled" : ""}>−</button>
      <output aria-live="polite">${valor}</output>
      <button type="button" data-cantidad="1" data-id="${id}"
        aria-label="Aumentar ${etiqueta.toLowerCase()}" ${valor >= 99 ? "disabled" : ""}>+</button>
    </div>`;
}

// Campo de correo reutilizado en los formularios
function campoCorreo(id, obligatorio = false) {
  return `
    <label for="${id}">Correo electrónico${obligatorio ? " *" : ""}
      <input id="${id}" name="correo" type="email" autocomplete="email" required>
    </label>`;
}


/* ==========================================================================
   5. VISTAS
   ========================================================================== */

/* ---------- Inicio ---------- */
function vistaInicio() {
  const frase = "Envíos gratuitos a la península a partir de 29€  /  ¡Nueva colección de clásicos liberados!  /  Últimas láminas merch Blackie Books";
  const anchos = [57, 57, 59, 74];   // ancho (%) de cada portada en Novedades

  return `
    <!-- Texto de bienvenida -->
    <section class="bienvenida" aria-labelledby="titulo-bienvenida">
      <h1 id="titulo-bienvenida">Blackie Books es la editorial independiente de Barcelona con nombre de perrita.</h1>
      <a class="subrayado" href="#/libros">Libritos ↗</a>
    </section>

    <!-- Marquesina -->
    <section class="marquesina" aria-label="${frase}">
      <div class="marquesina-ventana" aria-hidden="true">
        <div class="marquesina-pista"><span>${frase}</span><span>${frase}</span></div>
      </div>
    </section>

    <!-- Novedades -->
    <section class="novedades" id="novedades" aria-labelledby="titulo-novedades">
      <div class="novedades-cabecera">
        <h2 id="titulo-novedades" class="etiqueta">Novedades</h2>
        <a class="subrayado" href="#/libros">Ver todo ↗</a>
      </div>
      <div class="novedades-grid">
        ${novedades.map((libro, i) => `
          <a class="tarjeta" href="${enlaceLibro(libro)}">
            <div class="tarjeta-imagen">${portada(libro, anchos[i])}</div>
            <p class="tarjeta-autor">${libro.autor}</p>
            <h3>${libro.titulo}</h3>
            <p class="tarjeta-precio">${euros(libro.precio)}</p>
          </a>`).join("")}
      </div>
    </section>`;
}

/* ---------- Catálogo de libros ---------- */
function vistaCatalogo() {
  return `
    <section class="catalogo">
      <h1 class="titulo-grande">LIBROS</h1>
      <div class="catalogo-etiquetas">
        <p class="activo">Todos los libros</p>
      </div>
      <div class="composicion">
        ${libros.slice(0, 5).map((libro, i) => {
          const [x, y, w] = libro.posicion;
          return `
            <a class="libro" href="${enlaceLibro(libro)}" data-libro="${libro.id}"
              style="--x:${x}%;--y:${y}%;--w:${w}%"
              aria-label="${libro.titulo}, ${euros(libro.precio)}">
              <span class="libro-numero">0${i + 1}</span>
              ${portada(libro)}
              <span class="libro-pie">${libro.titulo} · ${euros(libro.precio)}</span>
            </a>`;
        }).join("")}
      </div>
      <span class="precio-flotante" id="precio-flotante" aria-hidden="true" hidden></span>
    </section>`;
}

/* ---------- Detalle de libro ---------- */
function vistaDetalle(libro) {
  const agenda = libro.id === "agenda";
  const descripcion = agenda
    ? "Lo mejor que podemos hacer con nuestro tiempo es cuidarlo. Apreciar cada buen instante, no dar nada por sentado, ser conscientes de las horas felices y abandonarnos al placer cuando el placer nos encuentre. Por supuesto, es mucho más fácil decirlo que hacerlo, pero mientras averiguamos cómo hacerlo, podemos pasar este año en compañía. Ante nuestros ojos se extiende un nuevo año. Vayamos a su encuentro."
    : euros(libro.precio);

  return `
    <article class="detalle">
      <div class="detalle-galeria">
        <p class="detalle-numero">0${estado.foto + 1}</p>
        <figure>
          <div class="detalle-foto">
            ${agenda && estado.foto === 0
              ? `<img src="${IMAGENES.agendaPerspectiva}" alt="Agenda Blackie Books verde, vista en perspectiva">`
              : portada(libro, 45)}
          </div>
          ${agenda ? `
            <figcaption class="detalle-leyenda">
              Galería de fotos
              <button class="cerrar" type="button" data-foto
                aria-label="${estado.foto ? "Foto anterior" : "Siguiente foto"}">
                ${estado.foto ? "←" : "→"}
              </button>
            </figcaption>` : ""}
        </figure>
        <a class="detalle-volver" href="#/libros" aria-label="Volver a libros">←</a>
      </div>
      <div class="detalle-info">
        <p class="nota">${agenda ? "Comité Blackie Books" : libro.autor}</p>
        <h1>${libro.titulo}</h1>
        <p class="detalle-descripcion">${descripcion}</p>
        ${agenda ? `
          <dl class="ficha-tecnica">
            <dt>Páginas</dt><dd>200</dd>
            <dt>Impresión</dt><dd>Digital</dd>
            <dt>Tamaño</dt><dd>14 × 21 cm</dd>
            <dt>Precio</dt><dd>${euros(libro.precio)}</dd>
          </dl>` : ""}
        <div class="acciones">
          ${fichaCantidad(estado.cantidad)}
          <button class="pildora coral" type="button" data-anadir="${libro.id}">
            AÑADIR AL CARRITO
          </button>
        </div>
      </div>
    </article>`;
}

/* ---------- Autores ---------- */
function vistaAutores() {
  const letras = [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"];
  const columnas = estado.letra
    ? [[estado.letra]]
    : [["A", "B", "C"], ["D", "G", "M"], ["P", "R", "S", "Z"]];

  return `
    <section class="autores">
      <h1 class="titulo-grande">AUTORES</h1>
      <nav class="abecedario" aria-label="Filtrar autores por inicial">
        ${letras.map(letra => `
          <button type="button" data-letra="${letra}" aria-pressed="${estado.letra === letra}">
            ${letra}
          </button>`).join("")}
      </nav>
      ${estado.letra ? '<button type="button" class="subrayado" data-letra="">Ver todos los autores</button>' : ""}
      ${estado.letra && !autores[estado.letra] ? `<p>No hay autores para la letra ${estado.letra}.</p>` : `
        <div class="autores-columnas">
          ${columnas.map(columna => `
            <div>
              ${columna.map(letra => `
                <section class="grupo-autor">
                  <h2>${letra}</h2>
                  <ul>
                    ${autores[letra].map(nombre => nombre === "Ana Alba"
                      ? `<li class="ana" tabindex="0">Ana Alba
                          <img class="retrato" src="${IMAGENES.retratoAna}" alt="Retrato de Ana Alba">
                        </li>`
                      : `<li>${nombre}</li>`).join("")}
                  </ul>
                </section>`).join("")}
            </div>`).join("")}
        </div>`}
    </section>`;
}

/* ---------- Mi cuenta ---------- */
function vistaCuenta() {
  return `
    <section class="cuenta">
      <h1>Mi cuenta</h1>
      <div class="cuenta-grid">
        <div>
          <form class="formulario" data-demo="${estado.recuperar ? "recuperar" : "acceso"}">
            <h2 class="etiqueta">${estado.recuperar ? "Recuperar contraseña" : "Iniciar sesión"}</h2>
            ${campoCorreo("correo-acceso", true)}
            ${estado.recuperar ? "" : `
              <label for="clave">Contraseña *
                <input id="clave" name="clave" type="password" autocomplete="current-password" required>
              </label>
              <label class="casilla"><input type="checkbox" name="recordar"> Recordar sesión</label>`}
            <button class="pildora" type="submit">${estado.recuperar ? "SOLICITAR ENLACE" : "ACCEDER"}</button>
            <p class="estado" role="status" hidden></p>
          </form>
          <button class="subrayado" type="button" data-recuperar>
            ${estado.recuperar ? "Volver a iniciar sesión" : "¿Has olvidado tu contraseña?"}
          </button>
        </div>
        <form class="formulario" data-demo="registro">
          <h2 class="etiqueta">Registrarse</h2>
          ${campoCorreo("correo-registro", true)}
          <p>En la versión con servicio de correo recibirás un enlace para crear tu contraseña.</p>
          <label class="casilla">
            <input type="checkbox" name="privacidad" required> Acepto la política de privacidad.
          </label>
          <button class="pildora" type="submit">REGISTRARME</button>
          <p class="estado" role="status" hidden></p>
        </form>
      </div>
      <p class="nota">Modo demo: los datos no se guardan ni se envían.</p>
    </section>`;
}

/* ---------- Quiénes somos + Newsletter ---------- */
function vistaEditorial() {
  return `
    <section class="editorial">
      <figure class="editorial-foto">
        <img src="${IMAGENES.oficina}" alt="Oficina de Blackie Books en Barcelona">
      </figure>
      <div class="editorial-texto">
        <h1>Quiénes somos</h1>
        <p>Editamos libros y acompañamos a quienes los escriben. Blackie Books es una editorial independiente de Barcelona, fundada en 2009 por Alice Incontrada y Jan Martí.</p>
        <p>Nuestro nombre es un homenaje a la pretensión de inmortalidad de la perrita Blackie, que sale en el logo y cuya historia se cuenta en las guardas de nuestros libros. En nuestra oficina de Barcelona se gestan mil proyectos con la lectura como juego y el juego como acceso feliz al conocimiento. El elogio de la fantasía, del giro imprevisible, de la belleza en lo cotidiano.</p>
        <p>En Blackie Little publicamos los libros que nos hubiera encantado leer de pequeños y, en Casa Blackie, organizamos cursos, clubes de lectura y actividades en los que compartimos nuestra visión del mundo con los lectores más allá de las páginas de nuestros libros.</p>
      </div>
    </section>
    <section class="newsletter">
      <div>
        <h2>Newsletter</h2>
        <p>Novedades de la editorial en tu correo.</p>
      </div>
      <form class="formulario" data-demo="newsletter">
        <div class="newsletter-fila">
          ${campoCorreo("correo-newsletter")}
          <button class="pildora" type="submit">Suscribirme</button>
        </div>
        <label class="casilla"><input type="checkbox" required> He leído la política de privacidad.</label>
        <p class="nota">Modo demo: no se realiza ninguna suscripción.</p>
        <p class="estado" role="status" hidden></p>
      </form>
    </section>`;
}


/* ==========================================================================
   6. NAVEGACIÓN Y MENÚ
   ========================================================================== */
function abrirMenu(abierto) {
  menu.hidden = !abierto;
  botonLibros.setAttribute("aria-expanded", String(abierto));
}

function pintarVista() {
  const { ruta } = estado;
  const inicio = ruta === "/" || ruta === "/novedades";
  const libro = libroActual();

  // Marca la sección activa en la cabecera
  botonLibros.classList.toggle("activo", inicio || ruta === "/libros" || Boolean(libro));
  cabecera.querySelectorAll(".navegacion > a, .utilidades > a").forEach(a => {
    const esActual = a.getAttribute("href") === `#${ruta}`;
    a.classList.toggle("activo", esActual);
    if (esActual) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  // Elige qué vista pintar
  if (inicio) contenido.innerHTML = vistaInicio();
  else if (ruta === "/libros") contenido.innerHTML = vistaCatalogo();
  else if (libro) contenido.innerHTML = vistaDetalle(libro);
  else if (ruta === "/autores") contenido.innerHTML = vistaAutores();
  else if (ruta === "/quienes-somos") contenido.innerHTML = vistaEditorial();
  else if (ruta === "/mi-cuenta") contenido.innerHTML = vistaCuenta();
  else contenido.innerHTML = `
    <section class="catalogo">
      <h1 class="titulo-grande">Página no encontrada</h1>
      <a class="subrayado" href="#/">Volver al inicio</a>
    </section>`;

  document.title = libro ? `${libro.titulo} — Blackie Books` : "Blackie Books — Libros y novedades";
}

function navegar(primeraVez = false) {
  const hash = location.hash;

  // El enlace de salto no es una ruta de la tienda.
  if (hash === "#contenido") {
    if (primeraVez) {
      estado.ruta = "/";
      pintarVista();
    }
    contenido.focus();
    return;
  }

  estado.ruta = hash.slice(1) || "/";
  estado.cantidad = 1;
  estado.foto = 0;
  estado.letra = "";
  estado.recuperar = false;
  abrirMenu(primeraVez && estado.ruta === "/");
  pintarVista();

  if (estado.ruta === "/novedades") {
    document.querySelector("#novedades")?.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
  if (!primeraVez) contenido.focus({ preventScroll: true });
}


/* ==========================================================================
   7. BOLSA
   ========================================================================== */
function pintarBolsa() {
  const filas = [...cesta];
  const unidades = filas.reduce((suma, [, cantidad]) => suma + cantidad, 0);
  const total = filas.reduce((suma, [id, cantidad]) =>
    suma + obtenerLibro(id).precio * cantidad, 0);
  const subtotal = document.querySelector("#subtotal");

  botonBolsa.textContent = unidades ? `Bolsa (${unidades})` : "Bolsa";
  subtotal.hidden = !unidades;
  subtotal.innerHTML = `<span>Subtotal</span><span>${euros(total)}</span>`;
  document.querySelector("#aviso-bolsa").hidden = !unidades;

  document.querySelector("#contenido-bolsa").innerHTML = !unidades
    ? `<div class="bolsa-vacia">
        <h3>Tu bolsa está vacía</h3>
        <p>Explora nuestro catálogo y añade los libros que te interesen.</p>
        <a class="pildora coral" href="#/libros" data-cerrar>REGRESAR A LA TIENDA</a>
      </div>`
    : `<ul>${filas.map(([id, cantidad]) => {
        const libro = obtenerLibro(id);
        return `
          <li class="linea-bolsa">
            <div class="miniatura">${portada(libro, 72)}</div>
            <div>
              <a href="${enlaceLibro(libro)}" data-cerrar>${libro.titulo}</a>
              <p>${euros(libro.precio)} por unidad</p>
              <div class="linea-acciones">
                ${fichaCantidad(cantidad, id)}
                <button class="subrayado" type="button" data-quitar="${id}"
                  aria-label="Quitar ${libro.titulo}">Quitar</button>
              </div>
            </div>
          </li>`;
      }).join("")}</ul>`;
}


/* ==========================================================================
   8. BÚSQUEDA
   ========================================================================== */
function pintarBusqueda() {
  const normalizar = texto => texto.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const termino = normalizar(consulta.value.trim());
  const resultados = libros.filter(libro =>
    normalizar(`${libro.titulo} ${libro.autor}`).includes(termino)
  );

  document.querySelector("#total-resultados").textContent =
    `${resultados.length} ${resultados.length === 1 ? "libro" : "libros"}`;

  document.querySelector("#resultados").innerHTML = resultados.map(libro => `
    <li>
      <a href="${enlaceLibro(libro)}" data-cerrar>
        <span>${libro.titulo}</span><span>${euros(libro.precio)}</span>
      </a>
    </li>`).join("");
}


/* ==========================================================================
   9. PRECIO FLOTANTE (catálogo)
   ========================================================================== */
function mostrarPrecio(enlace, x, y) {
  const circulo = document.querySelector("#precio-flotante");
  const libro = obtenerLibro(enlace.dataset.libro);
  if (!circulo || !libro) return;

  circulo.textContent = Number.isInteger(libro.precio)
    ? `${libro.precio} €` : euros(libro.precio);
  circulo.hidden = false;
  const ancho = circulo.offsetWidth;
  const izquierda = Math.max(4, Math.min(x + 12, window.innerWidth - ancho - 4));
  const arriba = Math.max(4, Math.min(y - ancho / 2, window.innerHeight - ancho - 4));
  circulo.style.transform = `translate(${izquierda}px, ${arriba}px)`;
}

function ocultarPrecio() {
  const circulo = document.querySelector("#precio-flotante");
  if (circulo) circulo.hidden = true;
}


/* ==========================================================================
   10. EVENTOS
   ========================================================================== */

/* ---------- Precio flotante: ratón, foco y scroll ---------- */
contenido.addEventListener("pointermove", evento => {
  const enlace = evento.target.closest("[data-libro]");
  if (enlace && evento.pointerType !== "touch") {
    mostrarPrecio(enlace, evento.clientX, evento.clientY);
  } else {
    ocultarPrecio();
  }
});
contenido.addEventListener("pointerleave", ocultarPrecio);
contenido.addEventListener("focusin", evento => {
  const enlace = evento.target.closest("[data-libro]");
  if (!enlace || !enlace.matches(":focus-visible")) return;
  const caja = enlace.getBoundingClientRect();
  mostrarPrecio(enlace, caja.right - 48, caja.top + 58);
});
contenido.addEventListener("focusout", ocultarPrecio);
window.addEventListener("scroll", ocultarPrecio, { passive: true });
window.addEventListener("resize", ocultarPrecio);

/* ---------- Menú de Libros ---------- */
botonLibros.addEventListener("click", () => abrirMenu(menu.hidden));
menu.addEventListener("click", evento => {
  if (evento.target.closest("a")) abrirMenu(false);
});
document.addEventListener("click", evento => {
  if (!cabecera.contains(evento.target)) abrirMenu(false);
});
cabecera.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && !menu.hidden) {
    abrirMenu(false);
    botonLibros.focus();
  }
});

/* ---------- Abrir bolsa y búsqueda ---------- */
botonBolsa.addEventListener("click", () => {
  pintarBolsa();
  bolsa.showModal();
});
botonBuscar.addEventListener("click", () => {
  consulta.value = "";
  pintarBusqueda();
  buscar.showModal();
});
consulta.addEventListener("input", pintarBusqueda);

/* ---------- Cerrar ventanas (clic fuera o en [data-cerrar]) ---------- */
for (const dialogo of [bolsa, buscar]) {
  dialogo.addEventListener("click", evento => {
    if (evento.target === dialogo || evento.target.closest("[data-cerrar]")) {
      dialogo.close();
    }
  });
}

/* ---------- Botones de la web (delegación de eventos) ---------- */
document.addEventListener("click", evento => {
  const boton = evento.target.closest("button");
  if (!boton) return;

  // Cambiar cantidad (ficha de libro o bolsa)
  if (boton.dataset.cantidad) {
    const { id, cantidad } = boton.dataset;
    const paso = Number(cantidad);

    if (id === "detalle") {
      estado.cantidad = Math.max(1, Math.min(99, estado.cantidad + paso));
      const grupo = boton.closest(".cantidad");
      grupo.querySelector("output").value = estado.cantidad;
      grupo.querySelector('[data-cantidad="-1"]').disabled = estado.cantidad === 1;
      grupo.querySelector('[data-cantidad="1"]').disabled = estado.cantidad === 99;
      if (boton.disabled) grupo.querySelector("button:not(:disabled)")?.focus();
    } else if (cesta.has(id)) {
      cesta.set(id, Math.max(1, Math.min(99, cesta.get(id) + paso)));
      pintarBolsa();
      const mismo = bolsa.querySelector(`[data-id="${id}"][data-cantidad="${cantidad}"]`);
      const otro = bolsa.querySelector(`[data-id="${id}"]:not(:disabled)`);
      (mismo && !mismo.disabled ? mismo : otro)?.focus();
    }
  }

  // Añadir a la bolsa
  if (boton.dataset.anadir) {
    const id = boton.dataset.anadir;
    cesta.set(id, Math.min(99, (cesta.get(id) || 0) + estado.cantidad));
    pintarBolsa();
    bolsa.showModal();
  }

  // Quitar de la bolsa
  if (boton.dataset.quitar) {
    cesta.delete(boton.dataset.quitar);
    pintarBolsa();
    bolsa.querySelector("[data-quitar], .bolsa-vacia a")?.focus();
  }

  // Galería de fotos de la agenda
  if (boton.hasAttribute("data-foto")) {
    estado.foto = 1 - estado.foto;
    pintarVista();
    contenido.querySelector("[data-foto]")?.focus();
  }

  // Filtro de autores por letra
  if (boton.hasAttribute("data-letra")) {
    const letra = boton.dataset.letra;
    estado.letra = estado.letra === letra ? "" : letra;
    pintarVista();
    const destino = letra
      ? contenido.querySelector(`[data-letra="${letra}"]`)
      : contenido.querySelector(".abecedario button");
    destino?.focus();
  }

  // Alternar "Recuperar contraseña"
  if (boton.hasAttribute("data-recuperar")) {
    estado.recuperar = !estado.recuperar;
    pintarVista();
    document.querySelector("#correo-acceso")?.focus();
  }
});

/* ---------- Formularios de demostración ---------- */
contenido.addEventListener("submit", evento => {
  const formulario = evento.target;
  if (!formulario.matches("[data-demo]")) return;
  evento.preventDefault();

  const mensajes = {
    acceso: "Formulario validado. No se ha iniciado una sesión real.",
    recuperar: "Solicitud validada. No se ha enviado ningún correo.",
    registro: "Formulario validado. No se ha creado una cuenta.",
    newsletter: "Formulario validado. No se ha enviado ninguna suscripción."
  };

  formulario.reset();
  const aviso = formulario.querySelector("[role='status']");
  aviso.hidden = false;
  aviso.textContent = mensajes[formulario.dataset.demo];
});

contenido.addEventListener("input", evento => {
  const aviso = evento.target.closest("[data-demo]")?.querySelector("[role='status']");
  if (aviso) aviso.hidden = true;
});

/* ---------- Cambio de ruta ---------- */
window.addEventListener("hashchange", () => navegar());


/* ==========================================================================
   11. IMÁGENES QUE FALTAN
   Muestra un texto en lugar de una imagen rota y avisa en la consola (F12)
   de la ruta exacta que no se ha encontrado.
   ========================================================================== */
document.addEventListener("error", evento => {
  const imagen = evento.target;
  if (!(imagen instanceof HTMLImageElement)) return;

  console.warn("Imagen no encontrada:", imagen.getAttribute("src"));

  const reemplazo = document.createElement("span");
  reemplazo.className = "imagen-faltante";
  reemplazo.textContent = imagen.alt || "Imagen no disponible";
  imagen.replaceWith(reemplazo);
}, true);


/* ==========================================================================
   12. ARRANQUE
   ========================================================================== */
navegar(true);
pintarBolsa();