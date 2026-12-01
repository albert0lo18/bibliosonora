// ============================================================
// BiblioSon v1.1 - Prototipo de préstamos de biblioteca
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

// ---------- Retroalimentación: ventana de confirmación (mejora v1.1) ----------
function pedirConfirmacion({
  titulo,
  texto,
  botonAceptar,
  alAceptar,
  peligro = false,
}) {
  porId("dialogoTitulo").textContent = titulo;
  porId("dialogoTexto").textContent = texto;

  const botonOk = porId("dialogoAceptar");
  botonOk.textContent = botonAceptar;
  botonOk.className = peligro ? "danger" : "primary";
  botonOk.onclick = () => {
    porId("dialogoConfirmar").close();
    alAceptar();
  };

  porId("dialogoConfirmar").showModal();
}

porId("dialogoCancelar").onclick = () => porId("dialogoConfirmar").close();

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

// ---------- Pantalla 1: Catálogo con búsqueda (mejora v1.1) ----------
function dibujarCatalogo() {
  const textoBusqueda = porId("busqueda").value.toLowerCase();
  const resultados = libros.filter((libro) =>
    `${libro.titulo} ${libro.autor}`.toLowerCase().includes(textoBusqueda),
  );

  if (resultados.length === 0) {
    porId("listaLibros").innerHTML =
      `<div class="empty">No hay resultados para “${escaparHtml(porId("busqueda").value)}”. ` +
      `Prueba con otra palabra o borra la búsqueda.</div>`;
    return;
  }

  porId("listaLibros").innerHTML = resultados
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

porId("busqueda").oninput = dibujarCatalogo;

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

// Muestra (o borra) un mensaje debajo de un campo. tipo: "err" o "warn".
function mostrarMensaje(idContenedor, texto, tipo) {
  porId(idContenedor).innerHTML = texto
    ? `<p class="msg ${tipo}" role="alert">${texto}</p>`
    : "";
}

// Validación en línea: cada error explica cómo corregirlo (mejora v1.1).
function validarFormulario() {
  const matricula = porId("matricula").value.trim();
  const dias = Number(porId("dias").value);

  const errorMatricula = /^\d{7}$/.test(matricula)
    ? ""
    : "La matrícula debe tener exactamente 7 números.";
  const errorLibro = porId("libro").value
    ? ""
    : "Elige un libro disponible de la lista.";
  const errorDias =
    dias >= 1 && dias <= 14 ? "" : "Escribe un número de días entre 1 y 14.";

  mostrarMensaje("error-matricula", errorMatricula, "err");
  mostrarMensaje("error-libro", errorLibro, "err");
  mostrarMensaje("error-dias", errorDias, "err");
  porId("matricula").setAttribute("aria-invalid", Boolean(errorMatricula));
  porId("dias").setAttribute("aria-invalid", Boolean(errorDias));

  // Advertencia (no bloquea): préstamos largos dejan a otros sin el libro.
  if (!errorDias && dias > 7) {
    mostrarMensaje(
      "error-dias",
      "Aviso: más de 7 días retrasa a otros lectores. Aun así puedes guardar.",
      "warn",
    );
  }

  return !errorMatricula && !errorLibro && !errorDias;
}

["matricula", "libro", "dias"].forEach((id) => {
  porId(id).addEventListener("blur", validarFormulario);
});

porId("botonGuardar").onclick = () => {
  if (!validarFormulario()) return;

  const matricula = porId("matricula").value.trim();
  const libro = buscarLibro(porId("libro").value);
  const dias = Number(porId("dias").value);

  pedirConfirmacion({
    titulo: "¿Guardar este préstamo?",
    texto: `${libro.titulo} · matrícula ${matricula} · ${dias} días.`,
    botonAceptar: "Guardar préstamo",
    alAceptar: () => {
      libro.disponible = false;
      prestamos.push({ idLibro: libro.id, matricula, dias, vencido: false });

      // Limpia el formulario para el siguiente préstamo.
      porId("matricula").value = "";
      porId("libro").value = "";
      porId("dias").value = 7;
      ["error-matricula", "error-libro", "error-dias"].forEach((id) =>
        mostrarMensaje(id, ""),
      );

      refrescarPantallas();
      mostrarAviso("Préstamo guardado.");
      location.hash = "prestamos";
    },
  });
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

porId("listaPrestamos").onclick = (evento) => {
  const posicion = evento.target.dataset.devolver;
  if (posicion === undefined) return;

  const prestamo = prestamos[posicion];
  const libro = buscarLibro(prestamo.idLibro);
  const advertencia = prestamo.vencido ? " Este préstamo está vencido." : "";

  pedirConfirmacion({
    titulo: "¿Registrar devolución?",
    texto: `“${libro.titulo}” volverá al catálogo como disponible.${advertencia}`,
    botonAceptar: "Sí, registrar",
    peligro: true,
    alAceptar: () => {
      libro.disponible = true;
      prestamos.splice(posicion, 1);
      refrescarPantallas();
      mostrarAviso("Devolución registrada.");
    },
  });
};

// ---------- Arranque ----------
function refrescarPantallas() {
  dibujarCatalogo();
  dibujarSelectorLibros();
  dibujarPrestamos();
}

refrescarPantallas();
mostrarVista();
