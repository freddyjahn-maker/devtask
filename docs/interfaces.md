# Interfaces de la aplicación

| Función | Parámetros | Retorno |
|---|---|---|
| validateTitle | title | booleano |
| validatePriority | value | booleano |
| validateDueDate | value | booleano; vacío permitido |
| normalizeTask | task | copia con prioridad y vencimiento normalizados |
| createTask | title, description, priority='media', dueDate='' | tarea nueva con id y estado pendiente |
| editTask | tasks, id, title, description, priority, dueDate | nuevo array con cambios para el id |
| setTaskStatus | tasks, id, completed | nuevo array |
| removeTask | tasks, id | nuevo array sin la tarea |
| summarizeTasks | tasks | objeto total, pending, completed |
| loadTasks | ninguno | array de tareas válidas (normalizadas) |
| saveTasks | tasks | sin retorno; puede fallar si no se puede escribir |

Ejemplo de modelo (validar primero desde el formulario):
```javascript
const task = createTask('Documentar DevTask', 'Actualizar README', 'alta', '2026-12-31');
const totals = summarizeTasks([task]); // {total: 1, pending: 1, completed: 0}
```
El modelo trabaja sobre tareas válidas, el controlador aplica la validación de entrada. Los identificadores son generados con crypto.randomUUID en un contexto seguro (por ejemplo localhost).

## Día 3 — Búsqueda
`searchTasks(tasks, query)` devuelve un nuevo array con las tareas cuyo título incluye la consulta normalizada (trim y minúsculas). No muta el array ni los objetos. Una consulta vacía devuelve todas las tareas.
