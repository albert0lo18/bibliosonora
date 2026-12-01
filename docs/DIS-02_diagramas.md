# DIS-02 Diagramas del sistema

Versión del documento: v1.0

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
    B -->|Guardar| C
    A -.-> H((Ayuda))
    B -.-> H
    C -.-> H
````

## 2. Flujo de registro de préstamo
````mermaid
flowchart TD
    I([Inicio]) --> F[Capturar matrícula, libro y días]
    F --> V{¿Datos válidos?}
    V -- No --> E[Mostrar Dato inválido]
    E --> F
    V -- Sí --> G[Guardar préstamo y marcar libro como prestado]
    G --> M[Mostrar Guardado]
    M --> P[Ir a Préstamos activos]
    P --> Z([Fin])
````

## 3. Flujo de devolución
````mermaid
flowchart TD
    I([Inicio]) --> L[Abrir Préstamos activos]
    L --> B[Presionar Registrar devolución]
    B --> D[Quitar préstamo y marcar libro como disponible]
    D --> M[Mostrar Listo]
    M --> Z([Fin])
````

## 4. Casos de uso
| Actor | Casos de uso |
|---|---|
| Bibliotecario | Consultar catálogo, registrar préstamo, consultar préstamos activos, registrar devolución, consultar ayuda |
| Alumno | Consultar catálogo |