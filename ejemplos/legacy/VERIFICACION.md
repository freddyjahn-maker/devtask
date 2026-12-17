# Comparación del ejemplo legacy

| Entrada | Antes | Después |
|---|---|---|
| [] | total 0, pending 0, completed 0 | total 0, pending 0, completed 0 |
| [{completed:false}] | total 1, pending 1, completed 0 | total 1, pending 1, completed 0 |
| [{completed:true}] | total 1, pending 0, completed 1 | total 1, pending 0, completed 1 |

La implementación conserva la interfaz; la mejora en DevTask aplica el mismo principio a summarizeTasks de task-model.js. Consultar el informe técnico interno para distinguir verificaciones realizadas de las pendientes.
