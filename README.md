# DevTask

Aplicación web local de gestión de tareas para equipos de desarrollo. Solución de referencia del taller; no es un diseño obligatorio.

## Ejecutar
Descomprimí en una carpeta nueva, abrila en VS Code y abrí index.html con Live Preview o un servidor HTTP local. No requiere dependencias de aplicación. Usá siempre el mismo origen y puerto para conservar localStorage. No sobrescribas el proyecto personal. Los datos son ficticios.

## Funcionalidades
Crear, listar, editar, completar y volver a pendiente, eliminar con confirmación; título de 1 a 80 caracteres después de trim; persistencia local.
Prioridad baja, media o alta (predeterminada media), vencimiento opcional en formato YYYY-MM-DD y edición de ambos. Las tareas antiguas conservan sus datos, con prioridad media y vencimiento vacío si faltan.

## Inicio común — Día 3
Base derivada del checkpoint final del Día 2 proporcionado para el taller. Extraé en una carpeta nueva y abrí index.html con Live Preview en una URL HTTP local. La clave `devtask-day03-tasks-v1` es independiente del Día 2. En un navegador/contexto nuevo aparecen seis tareas ficticias (4 pendientes, 2 completadas); las siguientes cargas respetan los datos guardados, incluso si la lista está vacía. Si querés volver al conjunto inicial sin borrar datos ajenos, utilizá un perfil o contexto aislado nuevo. No uses file://.

AGENTS.md incluye las convenciones del Día 3. Se conserva la Skill devtask-development original. REQ-002 y REQ-003 están implementados en este checkpoint. La API documentada sigue siendo un contrato futuro: no hay backend.

## Checkpoint 02 — Final del Día 3
Esta referencia incluye REQ-002 y REQ-003 implementados, ambos agentes, loop, Skill de QA, datos ficticios y cinco pruebas de búsqueda. Ejecutá `node --test` para validar la lógica. Los informes fechados incluidos son referencias preparadas para que el QA tenga contexto al recuperar el avance, no registros de agentes realmente ejecutados. Los informes del participante deben generarse en una nueva ejecución.

La Skill de QA incorpora el procedimiento Playwright MCP. El servidor debe configurarse y autorizarse según D05; no se distribuye una configuración activa que instale componentes automáticamente. Continuá con el Día 4. El informe REQ-003-QA incluido es un ejemplo de referencia, no una ejecución real. La coordinación y aprobación siguen siendo humanas.
