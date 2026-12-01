# DIS-01 Diseño de interfaz

Versión del documento: v1.0

## 1. Pantallas
| Pantalla | Propósito | Elementos principales |
|---|---|---|
| Catálogo | Consultar libros y su estado | Lista de libros, etiqueta Disponible o Prestado, botón «Prestar» |
| Registrar préstamo | Capturar un préstamo | Campos matrícula, libro y días; botón «Guardar» |
| Préstamos activos | Ver y cerrar préstamos | Lista de préstamos, etiqueta «Vencido», botón «Registrar devolución» |

Todas las pantallas comparten el encabezado con el nombre del sistema, la navegación y el botón «Ayuda».

## 2. Navegación
- El menú superior permite ir a cualquiera de las tres pantallas.
- El botón «Prestar» del catálogo abre el formulario con el libro ya elegido.
- Al guardar un préstamo, el sistema lleva a Préstamos activos.
- El botón «Ayuda» abre una ventana con los pasos de uso.

## 3. Principios de diseño aplicados
| Principio | Cómo se aplica en v1.0 |
|---|---|
| Consistencia | Mismo encabezado, mismos botones y misma disposición en las tres pantallas. |
| Simplicidad | Una operación principal por pantalla. |
| Organización de la información | Listas con título y datos secundarios, y etiquetas de estado de color. |
| Retroalimentación | Aviso temporal al guardar y al devolver. Mensaje «Dato inválido.» ante errores. Estados vacíos con una acción sugerida. |
| Ayuda | Botón «Ayuda» siempre visible con tres pasos de uso. |

## 4. Mensajes del sistema (v1.0)
| Situación | Mensaje | Tipo |
|---|---|---|
| Préstamo guardado | «Guardado.» | Confirmación |
| Devolución registrada | «Listo.» | Confirmación |
| Matrícula, libro o días incorrectos | «Dato inválido.» | Error |
| No hay préstamos | «No hay préstamos activos. Registra un préstamo.» | Estado vacío |

## 5. Decisiones visuales
- Tipografía Atkinson Hyperlegible, pensada para lectura clara.
- Colores: azul marino para el texto, verde azulado como acento, ámbar para advertencias y rojo para errores.
- Modo claro y modo oscuro según la configuración del dispositivo.