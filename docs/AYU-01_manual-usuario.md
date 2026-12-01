# AYU-01 Manual de usuario

Versión del documento: v1.1

## Cómo abrir el sistema
Abre el archivo `src/bibliotecasonora/index.html` en tu navegador. No necesitas instalar nada ni conectarte a internet.

## Pantallas
El menú superior tiene tres opciones: **Catálogo**, **Registrar préstamo** y **Préstamos activos**.
El botón **Ayuda** está siempre visible arriba a la derecha.

## 1. Consultar y buscar en el catálogo
1. Entra a **Catálogo**.
2. Cada libro muestra su autor y una etiqueta: **Disponible** o **Prestado**.
3. Para encontrar un libro, escribe parte del título o del autor en el campo de búsqueda. La lista se filtra mientras escribes.
4. Si no aparece nada, verás «No hay resultados». Prueba con otra palabra o borra la búsqueda.
5. Los libros disponibles tienen el botón **Prestar**.

## 2. Registrar un préstamo
1. Presiona **Prestar** en un libro, o entra a **Registrar préstamo**.
2. Escribe la **matrícula** del alumno (7 números). Está en su credencial.
3. Elige el **libro** de la lista.
4. Escribe los **días de préstamo** (de 1 a 14). Si pasas de 7 días verás un aviso, pero puedes continuar.
5. Presiona **Revisar y guardar**.
6. Se abre una ventana con el resumen del préstamo. Presiona **Guardar préstamo** para confirmar o **Cancelar** para volver al formulario.
7. Verás el aviso «Préstamo guardado.» y pasarás a **Préstamos activos**.

Si un campo tiene un error, aparece un mensaje debajo de él que explica cómo corregirlo. Los mensajes también aparecen al salir de cada campo.

## 3. Registrar una devolución
1. Entra a **Préstamos activos**.
2. Busca el libro y presiona **Registrar devolución**.
3. Se abre una ventana de confirmación. Si el préstamo está vencido, la ventana lo indica.
4. Presiona **Sí, registrar** para confirmar o **Cancelar** para dejarlo como estaba.
5. Verás el aviso «Devolución registrada.» y el libro volverá a estar disponible.

## Mensajes
| Mensaje | Qué significa |
|---|---|
| Préstamo guardado. | El préstamo se registró. |
| Devolución registrada. | La devolución se registró. |
| La matrícula debe tener exactamente 7 números. | Revisa que la matrícula tenga 7 dígitos y solo números. |
| Elige un libro disponible de la lista. | Falta seleccionar el libro. |
| Escribe un número de días entre 1 y 14. | Los días están vacíos o fuera del rango. |
| Aviso: más de 7 días retrasa a otros lectores. | Puedes guardar, pero el libro tardará en volver a estar disponible. |
| Vencido | El préstamo pasó la fecha de entrega. |

## Limitaciones
- Los datos se borran al recargar la página.
- No hay inicio de sesión ni base de datos.

## Novedades de la v1.1
- Confirmación antes de guardar y de devolver.
- Búsqueda en el catálogo.
- Mensajes de error más claros y aviso para préstamos largos.