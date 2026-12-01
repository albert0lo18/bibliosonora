# INV-01 Inventario de objetos de configuración

Versión del documento: v1.1 · Línea base vigente: v1.1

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
| CI-01 | README.md | Descripción general y uso | Requisitos | / | v1.1 | [Gallegos Solano Bryan] |
| CI-02 | REQ-01_descripcion-requisitos.md | Descripción y requisitos del sistema | Requisitos | docs/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-03 | DIS-01_diseno-interfaz.md | Diseño de la interfaz | Diseño | docs/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-04 | DIS-02_diagramas.md | Diagramas de navegación y flujos | Diseño | docs/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-05 | AYU-01_manual-usuario.md | Manual de usuario | Diseño | docs/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-06 | INV-01_inventario-ci.md | Inventario de configuración | Requisitos | docs/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-07 | PRU-01_evaluacion-cliente.md | Evaluación como cliente simulado | Pruebas | docs/ | v1.0 | [Pinela Alcaraz Francisco Alberto] |
| CI-08 | index.html | Estructura de las pantallas | Código | src/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |
| CI-09 | css/styles.css | Estilos | Código | src/ | v1.0 | [Pinela Alcaraz Francisco Alberto] |
| CI-10 | js/app.js | Lógica del prototipo | Código | src/ | v1.1 | [Pinela Alcaraz Francisco Alberto] |

`PRU-01` conserva la versión v1.0 porque documenta la evaluación de esa versión y sustenta los cambios. `styles.css` no se modificó.

## 3. Líneas base
| Línea base | Etiqueta | Contenido |
|---|---|---|
| LB-1 | v1.0 | Prototipo inicial y toda su documentación |
| LB-2 | v1.1 | Mejoras de interfaz (confirmaciones, búsqueda, validación) y documentación actualizada |

## 4. Historial de cambios
| Issue | Cambio | Motivo | CI afectados | Responsable |
|---|---|---|---|---|
| #1 | Confirmación antes de guardar y devolver | OBS-01 | CI-08, CI-10 | [Gallegos Solano Bryan] |
| #2 | Búsqueda, validación en línea y advertencia de 7 días | OBS-02, OBS-03, OBS-04 | CI-08, CI-10 | [Gallegos Solano Bryan] |
| #3 | Actualización de la documentación a v1.1 | Mantener consistencia con el código | CI-01 a CI-06 | [Gallegos Solano Bryan] |

## 5. Resumen de CI por versión
| CI | v1.0 | v1.1 | ¿Cambió? |
|---|---|---|---|
| CI-01 a CI-06 | Sí | Sí | Sí |
| CI-07 | Sí | Sí | No |
| CI-08 | Sí | Sí | Sí |
| CI-09 | Sí | Sí | No |
| CI-10 | Sí | Sí | Sí |