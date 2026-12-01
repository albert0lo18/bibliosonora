# REQ-01 Descripción y requisitos del sistema

Versión del documento: v1.1

## 1. Propósito
BiblioSon es un prototipo de sistema para gestionar el préstamo de libros en una biblioteca universitaria.
Muestra de forma clara las operaciones principales mediante una interfaz web.

## 2. Usuarios principales
| Usuario | Descripción |
|---|---|
| Bibliotecario | Registra préstamos y devoluciones en el mostrador. Es el usuario principal de la interfaz. |
| Alumno | Consulta qué libros hay y si están disponibles. |

## 3. Operaciones principales
1. Consultar el catálogo y buscar libros por título o autor.
2. Registrar un préstamo (matrícula, libro y días), con confirmación.
3. Consultar los préstamos activos.
4. Registrar la devolución de un libro, con confirmación.
5. Consultar la ayuda.

## 4. Requisitos funcionales
| ID | Requisito | Versión |
|---|---|---|
| RF-01 | El sistema debe mostrar la lista de libros con su título, autor y estado. | v1.0 |
| RF-02 | El sistema debe permitir registrar un préstamo con matrícula, libro y días. | v1.0 |
| RF-03 | La matrícula debe tener exactamente 7 dígitos. | v1.0 |
| RF-04 | Los días de préstamo deben estar entre 1 y 14. | v1.0 |
| RF-05 | Solo se pueden prestar libros disponibles. | v1.0 |
| RF-06 | El sistema debe mostrar los préstamos activos y marcar los vencidos. | v1.0 |
| RF-07 | El sistema debe permitir registrar la devolución de un libro, que vuelve a quedar disponible. | v1.0 |
| RF-08 | El sistema debe mostrar mensajes de confirmación y de error. | v1.0 |
| RF-09 | El sistema debe ofrecer una ayuda accesible desde todas las pantallas. | v1.0 |
| RF-10 | El sistema debe pedir confirmación antes de guardar un préstamo. | v1.1 |
| RF-11 | El sistema debe pedir confirmación antes de registrar una devolución y advertir si el préstamo está vencido. | v1.1 |
| RF-12 | El catálogo debe permitir buscar libros por título o autor. | v1.1 |
| RF-13 | Los mensajes de error deben indicar qué campo falla y cómo corregirlo, y mostrarse al salir de cada campo. | v1.1 |
| RF-14 | El sistema debe advertir, sin impedir el guardado, cuando el préstamo pase de 7 días. | v1.1 |

## 5. Requisitos no funcionales
| ID | Requisito |
|---|---|
| RNF-01 | La interfaz debe ser consistente en todas las pantallas. |
| RNF-02 | La interfaz debe adaptarse a pantallas de celular y de computadora. |
| RNF-03 | El sistema debe funcionar sin base de datos ni servidor. |
| RNF-04 | La interfaz debe poder usarse con teclado y tener contraste legible. |

## 6. Alcance y limitaciones
- Es un prototipo. Los datos se pierden al recargar la página.
- No incluye inicio de sesión ni base de datos.

## 7. Cambios respecto a v1.0
Se agregaron los requisitos RF-10 a RF-14, originados en las observaciones OBS-01 a OBS-04 de `PRU-01`.