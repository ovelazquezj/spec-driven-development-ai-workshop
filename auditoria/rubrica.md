---
id: AUD-01
tipo: RUBRICA
titulo: Rúbrica de evaluación de proyectos construidos con agentes de IA
estado: aprobado
version: 1.3
autor: Omar Francisco Velazquez Juarez
fecha: 2026-11-16
---

# Rúbrica — Proyecto SDD con agente de IA


**Uso:** con la salida de `verificar_trazabilidad.py` y la revisión de la evidencia (guía 3 del participante, paso 8). Se puntúa la **evidencia**, no la impresión.
El código pesa poco a propósito: lo que se evalúa es el trabajo de **ingeniero y arquitecto**.

| # | Criterio | Peso | 4 · Excelente | 3 · Bien | 2 · Suficiente | 1 · Insuficiente |
|---|---|---|---|---|---|---|
| 1 | **Calidad de los requisitos** (SRS) | 20 % | Todos los FR son atómicos y observables, con ≥ 2 CA Dado/Cuando/Entonces (uno de error o borde) y números concretos. NFR con métrica, umbral y verificación. | La mayoría cumple; hay pocos CA vagos. | Hay FR, pero con muchos CA vagos o sin números. | Lista de deseos ("debe ser divertido"), sin CA. |
| 2 | **Supuestos y preguntas abiertas** | 10 % | Supuestos etiquetados con fuente. Las PA están respondidas: las reglas del negocio por el cliente y el resto por la pareja, con cada decisión marcada `(cliente)`/`(pareja)`/`(supuesto)` y al menos una propuesta de la IA rechazada o corregida con argumento. | Supuestos etiquetados; PA respondidas. | Supuestos sin etiquetar o algunas PA sin cerrar. | No hay supuestos ni PA: el agente decidió solo. |
| 3 | **Arquitectura reflejada en requisitos** (SDD) | 20 % | Módulos con sus FR, estados, flujo principal, valores de las reglas en un solo lugar, DD con alternativa descartada y plan T-nn por hitos con CA. | Falta uno de esos elementos. | El SDD existe pero no cita FR, o no tiene plan de tareas. | No hay SDD, o se escribió después del código. |
| 4 | **Dirección del agente** (protocolo) | 15 % | La bitácora muestra confirmar → validar → aprobar → instruir, instrucciones con IDs, correcciones al agente y un commit por tarea que cita IDs. | El protocolo se ve, pero con pocas correcciones registradas. | Hay instrucciones, pero vagas o sin aprobación explícita. | No hay evidencia de interacción. |
| 5 | **Verificación** (incluye seguridad) | 15 % | Cada CA Must está en PASS, con evidencia concreta, y se confirma al probar 3 al azar. `node pruebas.js` pasa completo. Revisión de seguridad registrada y sin hallazgos abiertos (OWASP ASVS 2.2.1, 1.2.1, 1.3.2). | CA Must en PASS; 1 falla al probar. | Verificación parcial o evidencia genérica ("funciona"). | Sin verificación, o los PASS no se sostienen. |
| 6 | **Control de cambios y relevo** (CR) | 15 % | El CR tiene sus 7 secciones: estado actual verificado en el código, impacto con CA a volver a probar, decisiones y aprobación. El SRS y el SDD subieron de versión y citan el CR. Los IDs reemplazados quedaron obsoletos. Quien aplicó el CR lo hizo solo con lo que había en el repositorio y registró el relevo. | El CR está completo, pero falta un reflejo en el SRS o el SDD. | Hay CR, pero sin análisis de impacto o sin aprobación. | El cambio se hizo "por chat" o editando el SRS sin CR. |
| 7 | **Producto funcionando** | 5 % | Hito deseable o más, usable de principio a fin. | Hito mínimo completo. | Hito mínimo parcial. | No se puede usar. |

**Cálculo:** Σ (nivel × peso) / 4 × 100.

## Notas para el docente
- **Proyecto entregado sin especificación:** el criterio 7 da como máximo 5 puntos. Es intencional: con un agente, producir código ya no demuestra competencia de ingeniería.
- **Evidencia mínima a pedir:**
  - el repositorio del proyecto (archivo de instrucciones, `docs/`, código, `pruebas.js` e historial de Git);
  - la salida de `verificar_trazabilidad.py`;
  - opcionalmente, un CR resuelto sin ayuda (por ejemplo la tarea del cierre) con su análisis de impacto y verificación.
- **Defensa oral breve (5 min):** pide al alumno que explique **una decisión marcada `(pareja)`**, **una DD**, **el CR** y **una función del código** que tú elijas, diciendo a qué FR responde. Lo que importa es que pueda justificarlos, no recitarlos.
- **Por qué pedir que explique código:** en un curso universitario con agentes de IA (Tanaka et al., CSEE&T 2026; ver `docs/fuentes.md`) la productividad subió, pero la comprensión del código cayó en la semana de mayor uso de IA y se recuperó cuando los profesores empezaron a pedir que cada alumno explicara el código que subía. Los autores recomiendan revisiones de comprensión regulares y exigir que el alumno pueda explicar cualquier código generado por IA.
- **Integridad:** usar el agente es lo esperado. La falta grave es presentar como verificado algo que no se verificó (criterio 5) o reescribir la historia de cambios (criterio 6).

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
