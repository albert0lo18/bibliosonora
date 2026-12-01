# DIS-01 Diseño de interfaz

Versión del documento: v1.1

## 1. Pantallas
| Pantalla | Propósito | Elementos principales |
|---|---|---|
| Catálogo | Consultar y buscar libros | Campo de búsqueda, lista de libros, etiqueta Disponible o Prestado, botón «Prestar» |
| Registrar préstamo | Capturar un préstamo | Campos matrícula, libro y días; ayuda de matrícula; botón «Revisar y guardar» |
| Préstamos activos | Ver y cerrar préstamos | Lista de préstamos, etiqueta «Vencido», botón «Registrar devolución» |

Todas las pantallas comparten el encabezado con el nombre del sistema, la navegación y el botón «Ayuda».

## 2. Navegación
- El menú superior permite ir a cualquiera de las tres pantallas.
- El botón «Prestar» del catálogo abre el formulario con el libro ya elegido.
- Al confirmar un préstamo, el sistema lleva a Préstamos activos.
- El botón «Ayuda» abre una ventana con los pasos de uso.
- Las ventanas de confirmación se pueden cancelar y no cambian de pantalla.

## 3. Principios de diseño aplicados
| Principio | Cómo se aplica en v1.1 |
|---|---|
| Consistencia | Mismo encabezado, mismos botones y misma disposición en las tres pantallas. Las dos confirmaciones usan la misma ventana. |
| Simplicidad | Una operación principal por pantalla. |
| Organización de la información | Listas con título y datos secundarios, etiquetas de estado de color y búsqueda para encontrar libros rápido. |
| Retroalimentación | Confirmación previa, aviso al terminar, errores específicos junto a cada campo, advertencias y estados vacíos con una acción sugerida. |
| Ayuda | Botón «Ayuda» siempre visible, ayuda bajo el campo de matrícula y textos que explican cómo corregir errores. |

## 4. Mensajes del sistema (v1.1)
| Situación | Mensaje | Tipo |
|---|---|---|
| Antes de guardar | «¿Guardar este préstamo?» con título, matrícula y días | Confirmación |
| Préstamo guardado | «Préstamo guardado.» | Aviso de éxito |
| Antes de devolver | «¿Registrar devolución?» con el título del libro | Confirmación |
| Devolución de préstamo vencido | Se añade «Este préstamo está vencido.» | Advertencia |
| Devolución registrada | «Devolución registrada.» | Aviso de éxito |
| Matrícula incorrecta | «La matrícula debe tener exactamente 7 números.» | Error |
| Libro sin elegir | «Elige un libro disponible de la lista.» | Error |
| Días fuera de rango | «Escribe un número de días entre 1 y 14.» | Error |
| Más de 7 días | «Aviso: más de 7 días retrasa a otros lectores. Aun así puedes guardar.» | Advertencia |
| Búsqueda sin resultados | «No hay resultados para “…”. Prueba con otra palabra o borra la búsqueda.» | Estado vacío |
| No hay préstamos | «No hay préstamos activos. Registra un préstamo.» | Estado vacío |

## 5. Decisiones visuales
- Tipografía Atkinson Hyperlegible, pensada para lectura clara.
- Colores: azul marino para el texto, verde azulado como acento, ámbar para advertencias y rojo para errores.
- Los botones que producen cambios difíciles de deshacer (devolución) usan color de alerta.
- Modo claro y modo oscuro según la configuración del dispositivo.

## 6. Cambios respecto a v1.0
| Elemento | v1.0 | v1.1 |
|---|---|---|
| Guardar préstamo | Se guarda al instante | Pide confirmación |
| Devolución | Un clic | Pide confirmación |
| Búsqueda en catálogo | No existe | Por título o autor |
| Errores | «Dato inválido.» al guardar | Mensajes específicos al salir de cada campo |
| Préstamos largos | Sin aviso | Advertencia a partir de 8 días |
| Campo matrícula | Sin ayuda | Con ayuda de dónde encontrarla |