# DIS-02 Diagramas del sistema

Versión del documento: v1.1

## 1. Navegación entre pantallas
````mermaid
flowchart LR
    A[Catálogo] -->|Menú| B[Registrar préstamo]
    A -->|Menú| C[Préstamos activos]
    B -->|Menú| A
    B -->|Menú| C
    C -->|Menú| A
    C -->|Menú| B
    A -->|Botón Prestar| B
    B -->|Confirmar| C
    A -.-> H((Ayuda))
    B -.-> H
    C -.-> H
````

## 2. Flujo de registro de préstamo
````mermaid
flowchart TD
    I([Inicio]) --> F[Capturar matrícula, libro y días]
    F --> V{¿Datos válidos?}
    V -- No --> E[Mostrar el error específico del campo]
    E --> F
    V -- Sí --> W{¿Más de 7 días?}
    W -- Sí --> A[Mostrar advertencia]
    W -- No --> C
    A --> C[Pedir confirmación]
    C --> D{¿Confirma?}
    D -- No --> F
    D -- Sí --> G[Guardar préstamo y marcar libro como prestado]
    G --> M[Mostrar Préstamo guardado]
    M --> P[Ir a Préstamos activos]
    P --> Z([Fin])
````

## 3. Flujo de devolución
````mermaid
flowchart TD
    I([Inicio]) --> L[Abrir Préstamos activos]
    L --> B[Presionar Registrar devolución]
    B --> C[Pedir confirmación, con advertencia si está vencido]
    C --> D{¿Confirma?}
    D -- No --> L
    D -- Sí --> R[Quitar préstamo y marcar libro como disponible]
    R --> M[Mostrar Devolución registrada]
    M --> Z([Fin])
````

## 4. Flujo de búsqueda en el catálogo
````mermaid
flowchart TD
    I([Inicio]) --> B[Escribir en el campo de búsqueda]
    B --> R{¿Hay coincidencias?}
    R -- Sí --> L[Mostrar los libros que coinciden]
    R -- No --> V[Mostrar mensaje de sin resultados]
    L --> Z([Fin])
    V --> Z
````

## 5. Casos de uso
| Actor | Casos de uso |
|---|---|
| Bibliotecario | Consultar y buscar en el catálogo, registrar préstamo, consultar préstamos activos, registrar devolución, consultar ayuda |
| Alumno | Consultar y buscar en el catálogo |

## 6. Cambios respecto a v1.0
- Se agregó el paso de confirmación en los flujos de préstamo y devolución.
- Se agregó la advertencia de más de 7 días al flujo de préstamo.
- Se agregó el flujo de búsqueda (diagrama 4).