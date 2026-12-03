---
id: STD-00
tipo: ESTANDAR
titulo: Estándar SDD ligero para trabajo con agentes de IA
estado: aprobado
version: 1.5
autor: Omar Francisco Velazquez Juarez
fecha: 2026-12-01
---

# Estándar SDD ligero para trabajo con agentes de IA

Es una versión compacta del estándar de documentación agent-first que el autor usa en sus proyectos
de I+D. No pretende cumplir IEEE 830 ni ISO/IEC/IEEE 29148. El objetivo es que **un agente de IA
pueda leerlo, obedecerlo y verificarlo**, y que **un humano pueda auditarlo**.

El estándar es independiente de la herramienta. La IA participa en dos papeles:
en las fases 0 a 4, un **chat** pregunta y redacta lo que el humano decide; en las fases 5 a 7, un **agente de código**
ejecuta, prueba y documenta. El archivo de instrucciones del agente se nombra según lo que lee cada agente
(`AGENTS.md` para Copilot y muchos otros agentes; `CLAUDE.md` para Claude Code). Lo que se escribe y se audita es lo mismo con cualquier herramienta.

> Principio: en SDD el trabajo del ingeniero deja de ser escribir el código.
> Ahora consiste en **decidir qué se construye, cómo se organiza y cómo se comprueba**, y dejar
> evidencia de esas decisiones.

## 1. El método: 8 fases y 7 documentos

| Fase | Nombre | Qué produce | Documento | Dónde ocurre |
|---|---|---|---|---|
| 0 | Fundamentos | El prompt socrático como primer mensaje del chat, y la bitácora abierta | `BITACORA` | Chat socrático |
| 1 | Explorar | Experiencia, alcance por hitos, fuera de alcance | `VISION-00` | Chat socrático |
| 2 | Especificar | Qué y por qué, con criterios verificables, sin tecnología | `SRS-01` | Chat socrático |
| 3 | Diseñar | Cómo: arquitectura y decisiones | `SDD-01` §1–§5, `ADR` | Chat socrático |
| 4 | Descomponer | Tareas pequeñas, ordenadas y trazables | `SDD-01` §6 (`T-nn`) | Chat socrático |
| 5 | Implementar | Código, una tarea por instrucción y por commit | código | Agente de código |
| 6 | Verificar | Resultado contrastado con la spec, incluida la seguridad | `BITACORA` §2–§3, pruebas, script de trazabilidad | Agente y humano |
| 7 | Consolidar | Spec viva actualizada con lo construido | `CR`, versiones nuevas de SRS y SDD, `BITACORA` | Agente y humano |

Principios transversales: artefactos persistentes, compuertas humanas entre fases y rigor que escala con el tamaño del cambio.
El método es una síntesis del autor a partir de Spec Kit, Kiro, OpenSpec y BMAD; no tiene validación empírica propia.

| # | Documento | Responde | Lo escribe | Lo lee el agente |
|---|---|---|---|---|
| 1 | `VISION-00` | ¿Qué experiencia y qué alcance? | El chat redacta lo que el humano decide; el humano revisa y aprueba | Siempre al inicio |
| 2 | `SRS-01` | ¿**Qué** debe hacer, de forma verificable? | El chat redacta; las reglas del negocio las decide el cliente; el humano aprueba | Antes de diseñar o codificar |
| 3 | `SDD-01` | ¿**Cómo** se organiza y en qué orden se construye? | El chat redacta lo que el humano decide; el humano aprueba | Antes de codificar |
| 4 | `ADR-nnnn` | ¿Por qué se decidió X y no Y? | Humano o chat; el humano aprueba | Cuando toca esa decisión |
| 5 | `CR-nnn` | ¿Qué cambia después de aprobado y qué impacto tiene? | Humano, con el análisis del agente | Al aplicar el cambio |
| 6 | `AGENTE` (`AGENTS.md`, `CLAUDE.md`…) | ¿Cómo debe trabajar el agente de código aquí? | El humano lo escribe al crear el repositorio, después de aprobar la VISION, con la plantilla; no se le pega al chat | Automáticamente, en cada sesión del agente de código |
| 7 | `BITACORA` | ¿Qué se decidió y verificó, cuándo, quién retomó y dónde está la evidencia? | El chat o el agente, desde el primer mensaje; el humano la revisa | Al retomar una sesión |

Flujo: `fase 0 (prompt socrático y bitácora) → 1 (VISION; luego AGENTE y repositorio) → 2 → 3 → 4 → 5 → 6`, con una compuerta humana (aprobar) entre fases.
Las reglas van primero: el chat trabaja con el **prompt socrático** desde su primer mensaje (`prompt-socratico.md`, que también le pide
la bitácora), y el agente de código lee `AGENTS.md` desde el repositorio, que nace con él después de la VISION. Al chat no se le pega `AGENTS.md`.
Cuando hay un cambio (fase 7): `CR → nueva versión de SRS/SDD → código → todas las pruebas → revisión de seguridad → BITACORA`.

## 2. Patrón común de las plantillas
Todos los documentos tienen la **misma forma**:

1. **Encabezado YAML** con los mismos campos:
   ```yaml
   id: SRS-01            # tipo + número
   tipo: SRS             # ENUNCIADO | VISION | SRS | SDD | ADR | CR | AGENTE | BITACORA
   titulo: ...
   estado: borrador      # borrador → en-revision → aprobado → obsoleto
   version: 0.1          # sube con cada CR aprobado
   autor: <nombre>
   fecha: AAAA-MM-DD
   depende_de: [VISION-00]
   trazabilidad:
     origen: []          # de qué documentos o CR nace
     afecta: []          # qué documentos dependen de este
   ```
2. **Secciones numeradas.** Cada una tiene:
   - `❓` una **pregunta detonadora**, que dice qué hay que pensar,
   - `💡` una **pista** con un mini ejemplo, que dice cómo escribirlo,
   - el espacio de respuesta.
3. **Pie de atribución** (CC BY 4.0) de una línea.

## 3. Identificadores
| Prefijo | Significa | Ejemplo |
|---|---|---|
| `FR-<AA>-<nnn>` | Requisito funcional; `AA` es el área del sistema (01, 02…) | `FR-02-003` |
| `CAn` | Criterio de aceptación de un FR | `FR-02-003/CA1` |
| `NFR-<nnn>` | Requisito no funcional, con métrica y umbral | `NFR-001` |
| `BR-<nnn>` | Regla del negocio que nunca se rompe | `BR-004` |
| `PA-<nnn>` | Pregunta abierta: el agente **no** la resuelve inventando | `PA-002` |
| `SUP-<nnn>` | Supuesto, con su etiqueta de evidencia | `SUP-001` |
| `DD-<nnn>` | Decisión de diseño en el SDD | `DD-005` |
| `T-<nn>` | Tarea del plan de construcción | `T-04` |
| `ADR-<nnnn>` | Registro de decisión de arquitectura | `ADR-0001` |
| `CR-<nnn>` | Change Request (solicitud de cambio) | `CR-001` |

**Reglas de los IDs:**
- **Son inmutables.** Un requisito que se elimina se marca `obsoleto`; su ID no se reutiliza y queda el hueco.
- **Se citan en todo:** documentos, comentarios del código (`// FR-02-003`), commits (`T-03: FR-02-001..003`) y bitácora.

## 4. Cómo se escribe un requisito
- **Un requisito expresa una sola idea y debe ser observable.** "El sistema debe ser fácil de usar" no es un requisito.
- **Va en presente indicativo:** "El sistema rechaza el préstamo si el usuario tiene una multa pendiente".
- **Cada FR lleva al menos 2 criterios de aceptación** en formato **Dado / Cuando / Entonces**:
  - uno del camino feliz,
  - al menos uno de error o de borde.
- **Lleva prioridad MoSCoW** (Must / Should / Could / Won't), alineada con los hitos de la VISION.
- **Los números se escriben como números.** Un NFR declara métrica, umbral y forma de verificarlo.
- **La seguridad también es un requisito.** Cada proyecto incluye NFR verificables de seguridad. Base: OWASP ASVS 5.0, nivel 1:
  validación de entradas según el negocio (2.2.1), codificación de la salida según su contexto (1.2.1) y nada de ejecución dinámica de código (1.3.2).
- **Lo que no sabes va como `PA-`.** Lo que supones va como `SUP-` con una etiqueta:
  - `[evidencia]`: hay fuente o medición, y se cita;
  - `[supuesto]`: decisión razonable del autor;
  - `[sin soporte]`: hay que validarlo antes de aprobar.
- **Cada decisión lleva quién la tomó:** `(cliente)`, `(pareja)` o `(supuesto)`. Así un auditor distingue lo que decidió
  el humano de lo que redactó el chat.

> EARS (Mavin et al., IEEE RE'09) es una alternativa válida; la usa Kiro.
> En este estándar usamos Dado/Cuando/Entonces porque el mismo texto sirve como guion de prueba.

## 5. Cómo la arquitectura se refleja en los requisitos
- El SDD declara `implementa: [FR-…]`, y cada decisión `DD-` cita los FR o NFR que satisface.
- Cada tarea `T-nn` del SDD lista los FR que implementa y los CA con los que se verifica.
- Toda desviación del SRS necesita un **ADR**, si es una decisión, o un **CR**, si es un cambio de requisito.
- El script `auditoria/verificar_trazabilidad.py` comprueba la cadena **SRS → SDD → código → bitácora → historial de Git**.

## 6. Change Requests: los cambios no se hacen sobre el requisito
Cuando un documento está `aprobado`, **nadie lo edita directamente**. Un cambio sigue estos pasos:
1. **Se abre `CR-nnn`** con lo que hay hoy (verificado en el código), lo que se pide y por qué.
2. **El agente analiza el impacto:** qué FR, DD, T y código toca, y cómo interactúa con las reglas que ya existen. Lo que no esté claro va como PA.
3. **El humano decide (D1…Dn) y aprueba.**
4. **Se publica una nueva versión del SRS y del SDD.** Los requisitos nuevos llevan `origen: CR-nnn`, los reemplazados pasan a `obsoleto` y el historial del documento registra el CR.
5. **Se implementa y se verifica:** se vuelven a correr **todas** las pruebas, no solo las nuevas, y se hace la revisión de seguridad.
   Se anota en la BITACORA y el CR pasa a `verificado`.

Estados de un CR: `propuesto → analizado → aprobado | rechazado → implementado → verificado`.

> El historial de CR es la **evidencia auditable** del trabajo del ingeniero como arquitecto.

## 7. Protocolo de interacción con el agente
| Paso | Quién | Qué ocurre | Ejemplo de instrucción |
|---|---|---|---|
| 1. **Confirmar** | Agente | Resume lo que entendió y lo que va a tocar | "Lee AGENTS.md y SRS-01 y confirma lo que entiendes. No escribas código." |
| 2. **Validar** | Agente → humano | Enumera supuestos y fuentes; separa "lo exige el SRS" de "lo recomiendo yo"; levanta `PA-` | "Lista supuestos y huecos como PA-. No los resuelvas." |
| 3. **Aprobar** | Humano | Responde las PA, ajusta y cambia `estado: aprobado` | "PA-001: 3 préstamos máximo (cliente). Aprobado SRS-01 v1.0." |
| 4. **Instruir** | Humano | Da una orden acotada, con IDs y criterio de terminado | "Implementa T-03 (FR-02-001..003). Corre todas las pruebas, haz la revisión de seguridad y anota en BITACORA." |

Regla: **formalizar un documento no da permiso para ejecutarlo.** El agente espera la instrucción.

### 7.1 Relevo: otra persona continúa el proyecto
El proyecto vive en un repositorio Git. Para entregarlo:
1. **Quien entrega** deja las pruebas en verde, la BITACORA al día y hace commit citando IDs; luego `push`.
2. **Quien recibe** hace `pull` (o `clone`) y abre una sesión nueva del agente. No le pregunta a quien entregó:
   todo lo necesario debe estar en el repositorio. Lo que falte se levanta como PA: es un hueco de documentación.
3. **Quien recibe** registra el relevo en BITACORA §1 (quién retoma, desde qué commit, qué leyó) antes de cambiar nada.

## 8. Economía de tokens y contexto
1. **Los documentos son memoria externa.** Una sesión nueva retoma el trabajo leyendo VISION, SRS, SDD y BITACORA, sin repetir la conversación.
2. **El archivo de instrucciones debe ser corto.** Es un índice que dice qué leer y cuándo, no un diario. Se carga en *cada* turno.
3. **Lectura bajo demanda.** No pegues documentos completos en el chat: menciónalos por ruta o pide al agente que los lea.
4. **Citar IDs en lugar de describir.** "Implementa T-03" cuesta menos tokens y es más preciso que un párrafo.
5. **Una tarea por instrucción**, y verificar antes de pasar a la siguiente. Así se evita el bucle de "arréglalo".
6. **Un prefijo estable se puede cachear.** Las instrucciones y las especificaciones casi no cambian, así que aprovechan el *prompt caching*.
7. **Antipatrón:** un archivo de instrucciones o una bitácora de miles de líneas. Cuando crecen, se resumen y se archivan.

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
