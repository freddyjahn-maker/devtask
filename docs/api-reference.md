# Referencia de API — DevTask (propuesta)

**API especificada, pero todavía no implementada.** Fuente: specs/api/openapi.yaml, OpenAPI 3.1.0. Las rutas y respuestas son contratos previstos; los ejemplos curl son ilustrativos y no deben ejecutarse contra un servicio inexistente. La confirmación de eliminación es responsabilidad de la interfaz.

| Método | Ruta | Solicitud | Éxito | Errores |
|---|---|---|---|---|
| GET | /api/tasks | Sin cuerpo | 200 (array) | — |
| GET | /api/tasks/{id} | UUID en ruta | 200 (tarea) | 404 |
| POST | /api/tasks | TaskCreate | 201 (tarea) | 400 |
| PUT | /api/tasks/{id} | UUID y TaskUpdate | 200 (tarea) | 400, 404 |
| DELETE | /api/tasks/{id} | UUID en ruta | 204 sin cuerpo | 404 |

## Campos y validaciones
POST requiere title (1–80 caracteres tras trim); description, priority y dueDate opcionales con valores predeterminados '', media y ''. Crea estado pendiente. PUT reemplaza los campos editables: title, description, completed, priority y dueDate obligatorios; el id se toma de la ruta. Prioridad baja/media/alta; fecha YYYY-MM-DD o ''; completed booleano. No se aceptan campos adicionales en entradas.

## Ejemplo de tarea (GET 200, POST 201, PUT 200)
```json
{
  "id": "00000000-0000-4000-8000-000000000001",
  "title": "Documentar DevTask",
  "description": "Actualizar README",
  "completed": false,
  "priority": "alta",
  "dueDate": "2026-12-31"
}
```
GET de colección responde un array de tareas; puede ser vacío. DELETE 204 no devuelve JSON. Los errores 400 y 404 devuelven un objeto `message` de texto, por ejemplo `{"message":"Datos inválidos."}` o `{"message":"Tarea no encontrada."}`.

## Ejemplos curl (solo ilustrativos)
El host `https://devtask.example` es ficticio, no está definido como servidor operativo.

```bash
curl https://devtask.example/api/tasks
curl https://devtask.example/api/tasks/00000000-0000-4000-8000-000000000001
curl -X POST https://devtask.example/api/tasks \
  -H 'Content-Type: application/json' -d '{"title":"Documentar DevTask","description":"Actualizar README","priority":"alta","dueDate":"2026-12-31"}'
curl -X PUT https://devtask.example/api/tasks/00000000-0000-4000-8000-000000000001 \
  -H 'Content-Type: application/json' -d '{"title":"Documentar DevTask","description":"Actualizar README","completed":false,"priority":"alta","dueDate":"2026-12-31"}'
curl -X DELETE https://devtask.example/api/tasks/00000000-0000-4000-8000-000000000001
```
