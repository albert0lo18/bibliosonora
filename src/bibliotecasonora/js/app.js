// ============================================================
// BiblioSon v1.0 - Prototipo inicial de préstamos de biblioteca
// Línea base: sin confirmaciones, sin búsqueda y con validación básica.
// No usa base de datos: todo vive en memoria mientras la página está abierta.
// ============================================================

// ---------- Datos de ejemplo ----------
const libros = [
  {
    id: 1,
    titulo: "Ingeniería del Software",
    autor: "Pressman",
    disponible: true,
  },
  {
    id: 2,
    titulo: "Ingeniería de Software",
    autor: "Sommerville",
    disponible: true,
  },
  { id: 3, titulo: "Pro Git", autor: "Chacon y Straub", disponible: true },
  {
    id: 4,
    titulo: "Diseño de interfaces",
    autor: "Shneiderman",
    disponible: false,
  },
  { id: 5, titulo: "Código limpio", autor: "Martin", disponible: true },
];

const prestamos = [
  { idLibro: 4, matricula: "2200987", dias: 7, vencido: true },
];

// ---------- Utilidades ----------
const porId = (id) => document.getElementById(id);

// Evita que el texto escrito por el usuario se interprete como HTML.
function escaparHtml(texto) {
  const reemplazos = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  return String(texto).replace(/[&<>"]/g, (caracter) => reemplazos[caracter]);
}

function buscarLibro(id) {
  return libros.find((libro) => libro.id === Number(id));
}

// ---------- Retroalimentación: aviso temporal ----------
let temporizadorAviso;
function mostrarAviso(texto) {
  const aviso = porId("aviso");
  aviso.textContent = texto;
  aviso.style.display = "block";
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => (aviso.style.display = "none"), 3500);
}

// ---------- Ayuda ----------
porId("botonAyuda").onclick = () => porId("dialogoAyuda").showModal();
porId("cerrarAyuda").onclick = () => porId("dialogoAyuda").close();

// ---------- Navegación entre pantallas (usa el # de la URL) ----------
function mostrarVista() {
  let vista = location.hash.slice(1) || "catalogo";
  if (!porId(vista)) vista = "catalogo";

  document.querySelectorAll(".view").forEach((seccion) => {
    seccion.classList.toggle("on", seccion.id === vista);
  });
  document.querySelectorAll("nav a").forEach((enlace) => {
    if (enlace.dataset.v === vista) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", mostrarVista);

// ---------- Pantalla 1: Catálogo (lista completa, sin búsqueda) ----------
function dibujarCatalogo() {
  porId("listaLibros").innerHTML = libros
    .map((libro) => {
      const estado = libro.disponible
        ? `<span class="tag ok">Disponible</span> <button data-prestar="${libro.id}">Prestar</button>`
        : `<span class="tag no">Prestado</span>`;
      return `
        <div class="row">
          <div><b>${escaparHtml(libro.titulo)}</b><span>${escaparHtml(libro.autor)}</span></div>
          <div>${estado}</div>
        </div>`;
    })
    .join("");
}

// Al presionar "Prestar" se abre el formulario con el libro ya elegido.
porId("listaLibros").onclick = (evento) => {
  const idLibro = evento.target.dataset.prestar;
  if (!idLibro) return;
  location.hash = "prestar";
  porId("libro").value = idLibro;
  porId("matricula").focus();
};

// ---------- Pantalla 2: Registrar préstamo ----------
function dibujarSelectorLibros() {
  const seleccionActual = porId("libro").value;
  const opciones = libros
    .filter((libro) => libro.disponible)
    .map(
      (libro) =>
        `<option value="${libro.id}">${escaparHtml(libro.titulo)}</option>`,
    )
    .join("");

  porId("libro").innerHTML =
    `<option value="">Elige un libro…</option>${opciones}`;
  porId("libro").value = seleccionActual;
}

// Muestra (o borra) un mensaje de error debajo de un campo.
function mostrarMensaje(idContenedor, texto, tipo) {
  porId(idContenedor).innerHTML = texto
    ? `<p class="msg ${tipo}" role="alert">${texto}</p>`
    : "";
}

// Validación básica: solo avisa que el dato es inválido, sin explicar la causa.
function validarFormulario() {
  const matricula = porId("matricula").value.trim();
  const dias = Number(porId("dias").value);

  const errorMatricula = /^\d{7}$/.test(matricula) ? "" : "Dato inválido.";
  const errorLibro = porId("libro").value ? "" : "Dato inválido.";
  const errorDias = dias >= 1 && dias <= 14 ? "" : "Dato inválido.";

  mostrarMensaje("error-matricula", errorMatricula, "err");
  mostrarMensaje("error-libro", errorLibro, "err");
  mostrarMensaje("error-dias", errorDias, "err");
  porId("matricula").setAttribute("aria-invalid", Boolean(errorMatricula));
  porId("dias").setAttribute("aria-invalid", Boolean(errorDias));

  return !errorMatricula && !errorLibro && !errorDias;
}

// Se guarda de inmediato, sin pedir confirmación.
porId("botonGuardar").onclick = () => {
  if (!validarFormulario()) return;

  const matricula = porId("matricula").value.trim();
  const libro = buscarLibro(porId("libro").value);
  const dias = Number(porId("dias").value);

  libro.disponible = false;
  prestamos.push({ idLibro: libro.id, matricula, dias, vencido: false });

  // Limpia el formulario para el siguiente préstamo.
  porId("matricula").value = "";
  porId("libro").value = "";
  porId("dias").value = 7;

  refrescarPantallas();
  mostrarAviso("Guardado.");
  location.hash = "prestamos";
};

// ---------- Pantalla 3: Préstamos activos ----------
function dibujarPrestamos() {
  porId("contadorPrestamos").textContent = prestamos.length;

  if (prestamos.length === 0) {
    porId("listaPrestamos").innerHTML =
      `<div class="empty">No hay préstamos activos. <a href="#prestar">Registra un préstamo</a>.</div>`;
    return;
  }

  porId("listaPrestamos").innerHTML = prestamos
    .map((prestamo, posicion) => {
      const etiquetaVencido = prestamo.vencido
        ? `<span class="tag warn">Vencido</span> `
        : "";
      return `
        <div class="row">
          <div>
            <b>${escaparHtml(buscarLibro(prestamo.idLibro).titulo)}</b>
            <span>Matrícula ${prestamo.matricula} · ${prestamo.dias} días</span>
          </div>
          <div>
            ${etiquetaVencido}
            <button class="danger" data-devolver="${posicion}">Registrar devolución</button>
          </div>
        </div>`;
    })
    .join("");
}

// La devolución se registra con un solo clic, sin confirmar.
porId("listaPrestamos").onclick = (evento) => {
  const posicion = evento.target.dataset.devolver;
  if (posicion === undefined) return;

  const prestamo = prestamos[posicion];
  buscarLibro(prestamo.idLibro).disponible = true;
  prestamos.splice(posicion, 1);

  refrescarPantallas();
  mostrarAviso("Listo.");
};

// ---------- Arranque ----------
function refrescarPantallas() {
  dibujarCatalogo();
  dibujarSelectorLibros();
  dibujarPrestamos();
}

refrescarPantallas();
mostrarVista();
