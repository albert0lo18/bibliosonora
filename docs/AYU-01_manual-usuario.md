# AYU-01 Manual de usuario

Versión del documento: v1.0

## Cómo abrir el sistema
Abre el archivo `src/index.html` en tu navegador. No necesitas instalar nada ni conectarte a internet.

## Pantallas
El menú superior tiene tres opciones: **Catálogo**, **Registrar préstamo** y **Préstamos activos**.
El botón **Ayuda** está siempre visible arriba a la derecha.

## 1. Consultar el catálogo
1. Entra a **Catálogo**.
2. Cada libro muestra su autor y una etiqueta: **Disponible** o **Prestado**.
3. Los libros disponibles tienen el botón **Prestar**.

## 2. Registrar un préstamo
1. Presiona **Prestar** en un libro, o entra a **Registrar préstamo**.
2. Escribe la **matrícula** del alumno (7 números).
3. Elige el **libro** de la lista.
4. Escribe los **días de préstamo** (de 1 a 14).
5. Presiona **Guardar**.
6. Verás el aviso «Guardado.» y pasarás a **Préstamos activos**.

Importante: el préstamo se guarda de inmediato, sin pedir confirmación.

## 3. Registrar una devolución
1. Entra a **Préstamos activos**.
2. Busca el libro y presiona **Registrar devolución**.
3. Verás el aviso «Listo.» y el libro volverá a estar disponible.

Importante: la devolución se registra con un solo clic, sin pedir confirmación.

## Mensajes
| Mensaje | Qué significa |
|---|---|
| Guardado. | El préstamo se registró. |
| Listo. | La devolución se registró. |
| Dato inválido. | Un campo está mal. Revisa la matrícula (7 números), el libro elegido y los días (1 a 14). |
| Vencido | El préstamo pasó la fecha de entrega. |

## Limitaciones
- Los datos se borran al recargar la página.
- El catálogo no tiene búsqueda.