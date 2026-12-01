# INV-01 Inventario de objetos de configuración

Versión del documento: v1.0 · Línea base: v1.0

## 1. Convención de nombres
Formato: `TIPO-NN_nombre-en-minusculas.ext`

| Prefijo | Naturaleza |
|---|---|
| REQ | Requisitos |
| DIS | Diseño |
| AYU | Ayuda al usuario (se clasifica como diseño) |
| INV | Gestión de configuración (se clasifica como requisitos) |
| PRU | Pruebas |
| COD | Código fuente |

Los nombres no llevan espacios ni acentos. El número NN es consecutivo dentro de cada tipo.
Versiones: etiquetas de Git `vX.Y`. Ramas: `feature/nombre-corto`.

## 2. Inventario
| ID | Archivo | Descripción | Naturaleza | Ubicación | Versión | Responsable |
|---|---|---|---|---|---|---|
| CI-01 | README.md | Descripción general y uso | Requisitos | / | v1.0 | [Nombre] |
| CI-02 | REQ-01_descripcion-requisitos.md | Descripción y requisitos del sistema | Requisitos | docs/ | v1.0 | [Nombre] |
| CI-03 | DIS-01_diseno-interfaz.md | Diseño de la interfaz | Diseño | docs/ | v1.0 | [Nombre] |
| CI-04 | DIS-02_diagramas.md | Diagramas de navegación y flujos | Diseño | docs/ | v1.0 | [Nombre] |
| CI-05 | AYU-01_manual-usuario.md | Manual de usuario | Diseño | docs/ | v1.0 | [Nombre] |
| CI-06 | INV-01_inventario-ci.md | Inventario de configuración | Requisitos | docs/ | v1.0 | [Nombre] |
| CI-07 | PRU-01_evaluacion-cliente.md | Evaluación como cliente simulado | Pruebas | docs/ | v1.0 | [Nombre] |
| CI-08 | index.html | Estructura de las pantallas | Código | src/ | v1.0 | [Nombre] |
| CI-09 | css/styles.css | Estilos | Código | src/ | v1.0 | [Nombre] |
| CI-10 | js/app.js | Lógica del prototipo | Código | src/ | v1.0 | [Nombre] |

## 3. Líneas base
| Línea base | Etiqueta | Contenido |
|---|---|---|
| LB-1 | v1.0 | Todos los CI de este inventario, prototipo inicial |