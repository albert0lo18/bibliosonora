# BiblioSon

Prototipo de interfaz para el préstamo de libros de una biblioteca universitaria.
Proyecto de la Act. 3: Administración de la Configuración del Software.

**Versión actual:** v1.1

## Propósito
Permitir que el personal de la biblioteca consulte el catálogo, registre préstamos y registre devoluciones.
El sistema no usa base de datos: los datos viven en memoria mientras la página está abierta.

## Novedades de la v1.1
- Confirmación antes de guardar un préstamo y antes de registrar una devolución.
- Búsqueda en el catálogo por título o autor.
- Mensajes de error específicos por campo, mostrados al salir de cada campo.
- Advertencia cuando un préstamo pasa de 7 días.
- Ayuda bajo el campo de matrícula.

## Cómo abrirlo
1. Descarga o clona el repositorio.
2. Abre `src/bibliotecasonora/index.html` en un navegador.

## Estructura
```
README.md
docs/   Requisitos, diseño, diagramas, manual, inventario y pruebas
src/bibliotecasonora    Código del prototipo (index.html, css/styles.css, js/app.js)
```

## Convención de nombres
`TIPO-NN_nombre.ext`, donde TIPO es REQ, DIS, AYU, INV, PRU o COD.
Ejemplo: `REQ-01_descripcion-requisitos.md`.

## Equipo
| Integrante | Rol |
|---|---|
| [Pinela Alcaraz Francisco Alberto] | [Desarrollador] |
| [Gallegos Solano Bryan] | [Desarrollador] |
| [Huerta Teran Mauricio Andres] | [Control de Calidad] |
| [Quintanar Maldonado Marco Antonio] | [Cliente] |

## Control de versiones
- Rama principal: `main`
- Ramas de desarrollo: `feature/*`
- Versiones: etiquetas `vX.Y`
  - v1.0: línea base inicial
  - v1.1: mejoras de interfaz y documentación