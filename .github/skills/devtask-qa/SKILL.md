---
name: devtask-qa
description: Revisa requerimientos de DevTask utilizando especificaciones, informes Dev, casos y datos ficticios y pruebas representativas. Usar en cada revisión de DevTask QA.
---
# Procedimiento QA
1. Leer la especificación funcional.
2. Analizar los informes de desarrollo asociados.
3. Identificar funcionalidades y criterios de aceptación.
4. Diseñar tres a cinco casos representativos por requerimiento, incluyendo normales, negativos y límite.
5. Preparar datos ficticios compatibles con el modelo, sin alterar datos de usuario.
6. Generar o reutilizar pruebas unitarias pequeñas en tests/ cuando sea viable. Usar node:test y node:assert/strict sin frameworks externos. Ejecutar `node --test` y registrar resultados reales. Si no es viable o no se ejecuta, marcar pendiente.
7. Comparar resultados esperados con obtenidos.
8. Identificar errores y posibles regresiones, severidad y pasos para reproducir.
9. Generar el informe QA según la convención del agente. No modificar código funcional, especificaciones ni flexibilizar pruebas para obtener éxito.

# QA funcional con Playwright MCP
Cuando Playwright MCP esté autorizado, conectado y disponible, utilizarlo para interactuar exclusivamente con DevTask en la URL local indicada, en un navegador aislado de sesiones personales. Emplear datos ficticios; si hace falta una base limpia, iniciar un contexto aislado nuevo sin borrar datos ajenos. Comparar resultados esperados y observados, comprobar que búsqueda y limpieza no alteren datos, y registrar acciones y evidencias reales. Conservar pruebas unitarias. Si MCP no está disponible, registrar el bloqueo y la validación manual, si realmente se ejecuta; no afirmar que se usó Playwright. No modificar código funcional.
