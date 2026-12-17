# Arquitectura de DevTask

Aplicación estática sin backend. index.html presenta formulario y listado, styles.css define diseño, app.js coordina eventos y renderiza usando textContent. task-model.js contiene operaciones de tareas y resumen; validation.js valida títulos, prioridades y fechas. storage.js serializa en localStorage con clave devtask-day03-tasks-v1 y normaliza tareas antiguas al leerlas.

```mermaid
flowchart TD
  U[Usuario] --> UI[index.html y styles.css]
  UI --> APP[app.js]
  APP --> M[task-model.js]
  APP --> V[validation.js]
  M --> V
  APP --> S[storage.js]
  S --> M
  S --> LS[localStorage]
```

Contrato futuro: specs/api/openapi.yaml. No existe servidor HTTP de API; el servidor local solo sirve archivos estáticos.

Día 3: storage.js importa data/initial-tasks.js para sembrar seis tareas únicamente cuando falta la clave del laboratorio; no vuelve a sembrar una lista vacía guardada.

REQ-002: task-model.js exporta searchTasks; app.js usa su resultado para renderizar la lista visible, manteniendo los contadores globales. El evento input actualiza la vista, sin guardar datos. REQ-003: el botón Limpiar vacía la consulta, vuelve a renderizar y enfoca el campo. Ambas operaciones conservan el modelo y el almacenamiento.
