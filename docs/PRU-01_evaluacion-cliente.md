# PRU-01 Evaluación de la interfaz como cliente simulado

Versión evaluada: v1.0 · Evaluador (cliente simulado): [Quintanar Maldonado Marco Antonio]

## 1. Navegación
El menú superior permite pasar de una pantalla a otra desde cualquier punto. El botón «Prestar» del catálogo lleva al formulario con el libro ya elegido, y al guardar se pasa a Préstamos activos. La navegación es sencilla y lógica.

## 2. Opciones y funciones
Las tres opciones del menú y los botones «Prestar», «Guardar» y «Registrar devolución» se identifican fácilmente. Las etiquetas Disponible, Prestado y Vencido son claras.

## 3. Mensajes del sistema
| Mensaje | ¿Es claro y oportuno? |
|---|---|
| «Guardado.» y «Listo.» | Confirman la acción, pero son muy breves y no dicen qué se guardó ni qué libro se devolvió. |
| «Dato inválido.» | No es claro: no dice qué campo falla ni cómo corregirlo. |
| Estado vacío de préstamos | Claro y ofrece un enlace para registrar un préstamo. |

## 4. Interacción: dificultades posibles
- Un clic accidental en «Registrar devolución» devuelve el libro sin avisar y sin poder deshacerlo.
- El préstamo se guarda sin una revisión final de los datos.
- Con muchos libros, buscar uno exige recorrer toda la lista.
- El usuario no sabe dónde encontrar la matrícula ni cuál es el límite de días hasta que se equivoca.

## 5. Registro de observaciones
| N.º | Observación | Impacto | Mejora propuesta |
|---|---|---|---|
| OBS-01 | Guardar y devolver se ejecutan sin confirmación. | Alto: puede causar errores irreversibles. | Pedir confirmación antes de guardar y de devolver. |
| OBS-02 | El catálogo no tiene búsqueda. | Medio: lentitud con listas largas. | Agregar búsqueda por título o autor. |
| OBS-03 | El mensaje de error es solo «Dato inválido.». | Alto: el usuario no sabe cómo corregirlo. | Mensajes específicos por campo, mostrados al salir de cada campo. |
| OBS-04 | No hay aviso para préstamos largos. | Bajo. | Advertir cuando los días pasen de 7. |

## 6. Mejoras que se implementarán en v1.1
1. **Confirmaciones** (OBS-01). Evitan operaciones accidentales y dan control al usuario.
2. **Búsqueda y validación en línea** (OBS-02, OBS-03, OBS-04). Reducen el tiempo de consulta y los errores de captura.