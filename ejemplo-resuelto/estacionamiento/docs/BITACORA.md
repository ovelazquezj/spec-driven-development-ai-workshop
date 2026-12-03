---
id: BITACORA
tipo: BITACORA
titulo: Bitácora de Cobro del estacionamiento
estado: vivo
version: —
autor: Pareja del ejemplo (A y B)
fecha: 2026-11-16
depende_de: [SRS-01, SDD-01]
trazabilidad:
  origen: []
  afecta: [auditoría]
---

# BITACORA — Cobro del estacionamiento

<!-- Una línea por evento. Lo más reciente al final. Si pasa de ~150 líneas, resume y archiva. -->

## 1. Decisiones y relevos
> ❓ **¿Qué decidiste, cuándo y dónde está la evidencia? ¿Quién retomó el trabajo de quién?**
> 💡 `2026-11-05 10:42 · Aprobado SRS-01 v1.0 · PA-001..003 respondidas (cliente)`
> 💡 Relevo: `2026-11-05 12:10 · B retoma desde el commit 3fbd038, sin contacto con A · leyó AGENTS.md, SRS-01, SDD-01, esta BITACORA`

| Fecha/hora | Evento | Referencia |
|---|---|---|
| 2026-11-16 18:01 | Aprobados VISION-00 v1.1, SRS-01 v1.1, SDD-01 v1.0 y AGENTS.md (fases 0 a 4, chat socrático). PA-001..007 cerradas en SRS-01 §7. | commit 2686f49 |
| 2026-11-16 18:03 | PA-008 · El paso 4 de AGENTS.md decía "propone el commit", pero la guía y la instrucción piden "haz commit". → Haz commit; manda la guía. La línea de AGENTS.md se corrige en el commit de T-01. (pareja) | AGENTS.md §Protocolo, guia-protocolo.md |
| 2026-11-16 18:03 | PA-009 · ¿Se llena el encabezado de la BITACORA y se borran las filas de ejemplo de la plantilla? → Sí, en el commit de T-01. (pareja) | docs/BITACORA.md |
| 2026-11-16 18:03 | PA-010 · ¿Cómo se busca NFR-005 sin falsos positivos por subcadena (por ejemplo, "evaluación")? → Por llamada o uso, no por subcadena: `\beval\s*\(`, y lo mismo para las demás APIs. (pareja) | NFR-005, DD-019; patrones en `pruebas.js` |
| 2026-11-16 18:03 | PA-011 · ¿Qué devuelve `cobrar` en T-01 con una captura válida? ¿Cuándo se declara `presentarCobro`? → En T-01, `cobrar` valida y lanza los M-nn; con una captura válida devuelve 0 de forma provisional, que T-02 reemplaza. `presentarCobro` se declara en T-03. (pareja) | SDD-01 §6, T-01 a T-03 |
| 2026-11-16 18:03 | PA-012 · Respuesta: "sí, así es". (pareja) — El texto de la pregunta no quedó en el repositorio; la pareja debe completarlo. | — |
| 2026-11-16 18:03 | PA-013 · ¿El agente puede marcar NFR-003 y los CA [manual]? → No: quedan PENDIENTE-HUMANO hasta que la pareja los verifique. (pareja) | SUP-012, AGENTS.md |
| 2026-11-16 18:03 | PA-014, PA-015 y PA-016 · Respuesta: aprobadas. (pareja) — El texto de las preguntas no quedó en el repositorio; la pareja debe completarlo. | — |
| 2026-11-16 18:03 | "Aprobado: empieza." Instrucción: implementar solo T-01. | AGENTS.md §Protocolo |
| 2026-11-16 18:06 | Instrucción: implementar solo T-02 (cálculo completo, DD-008). Confirmé y validé la tarea contra SRS-01 y SDD-01: la fórmula de SRS-01 §4 coincide con todos los CA y no hubo PA nuevas. | SDD-01 §6 T-02 |
| 2026-11-16 18:10 | Instrucción: implementar solo T-03 (presentación, pantalla y borrar al editar). Confirmé y validé la tarea contra SRS-01 y SDD-01 (FR-02-001..004, FR-02-010; DD-011, DD-012, DD-013, DD-015, DD-016, DD-018, DD-019) y no hubo PA nuevas. Quedan fuera, por ser de otras tareas: la estancia (T-05), "Nuevo cobro" (T-06), `role="status"` (T-08) y el desglose (T-09). | SDD-01 §6 T-03 |
| 2026-11-16 18:11 | Instrucción: implementar solo T-04 (revisión de seguridad del hito mínimo, ASVS 5.0 N1 2.2.1 y 1.2.1, más 1.3.2). Confirmé y validé la tarea contra SRS-01 (NFR-005..007, FR-02-004, FR-03-005) y SDD-01 (DD-007, DD-010, DD-016, DD-019) y no hubo PA nuevas. La revisión no encontró hallazgos, así que no cambió ni `logica.js` ni `index.html`; solo se agregaron 4 pruebas de respaldo en `pruebas.js`. T-10 no se tocó. | SDD-01 §6 T-04 |
| 2026-11-16 18:14 | Instrucción: implementar solo T-10 (revisión final: todas las pruebas, revisión de seguridad sobre todo lo construido, NFR-002 y NFR-003, y tablero). Confirmé y validé la tarea contra SRS-01 (NFR-001..007, FR-02-004) y SDD-01 §6 y §7. No hubo PA nuevas. T-05 a T-09 no se construyeron, como pide el "orden de hoy" de SDD-01 §6. | SDD-01 §6 T-10 |
| 2026-11-16 18:14 | Hallazgo de trazabilidad en T-10: `auditoria/verificar_trazabilidad.py` no expande rangos como `FR-03-001..004`. Por eso marcaba como CRÍTICO que FR-01-006, FR-03-003 y FR-03-004 no estaban en el código, aunque sí estaban implementados y probados. → Se escribieron los IDs explícitos en 3 comentarios de `logica.js` y en 1 de `index.html`. No cambió ninguna instrucción ejecutable. Después de corregirlo: 0 hallazgos críticos. | `logica.js` líneas 88, 111 y 140; `index.html` línea 2 |
| 2026-11-16 18:14 | Respuestas de las PA de construcción, consolidadas para la auditoría: PA-008, PA-009, PA-010, PA-011, PA-013 cerradas, respondidas por la pareja (ver las filas de 18:03). PA-012, PA-014, PA-015 y PA-016 están aprobadas por la pareja, pero **falta el texto de la pregunta** en el repositorio. | Filas de 18:03 de esta tabla |
| 2026-11-16 18:14 | **Relevo A → B (entrega).** Estado al entregar: hito mínimo (T-01 a T-04) construido y T-10 corrida. `node pruebas.js` da 62 PASS / 0 FAIL, código 0. Hay 50 de 57 CA Must en PASS; los 7 restantes son [manual] y están PENDIENTE-HUMANO. NFR-003 también está PENDIENTE-HUMANO. No hay CR. **B debe empezar por:** (1) leer AGENTS.md y SDD-01 §6, y después esta BITACORA (§2 tiene la tabla de CA y §5, el tablero); (2) verificar en el navegador los 7 CA [manual] Must y NFR-003 (lista en §2, filas "T-10 · pendiente para cerrar"); (3) completar el texto de PA-012 y PA-014..016; (4) T-05 a T-09 siguen sin construir. Si se construyen, van en orden y T-10 se vuelve a correr al final. El agente no hizo `git push` (AGENTS.md): **A debe hacer el push** para que B haga el pull. | commit de T-10 (este) sobre 349e3c6 |
| 2026-11-16 18:17 | **Relevo A → B (recepción).** B retoma desde el commit **52feb22** (T-10), sin contacto con A. `main` está al día con `origin/main` en 52feb22, así que A sí hizo el push. **Leyó:** AGENTS.md, guia-protocolo.md, ENUNCIADO.md, cheatsheet.md, agentes-viables.md, plantillas/CR-001.md, docs/VISION-00 v1.1, docs/SRS-01 v1.1, docs/SDD-01 v1.0 y esta BITACORA. No hay `docs/CR-*.md`. También leyó el historial de git (6 commits, de 2686f49 a 52feb22, todos de A, todos citan IDs) y, sin cambiarlos, `logica.js`, `index.html` y `pruebas.js`. **Comprobó:** `node pruebas.js` (Node v22.11.0) da 62 PASS / 0 FAIL, código 0. La búsqueda de NFR-005 da `index.html:0` y `logica.js:0`. `python auditoria/verificar_trazabilidad.py .` da código 0, 0 hallazgos críticos y 5 menores (FR-02-005..009, no construidos). El estado coincide con la entrega de A de las 18:14. **Observación:** el commit 3440194 (T-02) tiene una línea en blanco entre la línea de IDs y la de resultado, distinto del formato de AGENTS.md. No se corrige, porque no se reescribe el historial. No se cambió código. PA nuevas: PA-017..022 (filas siguientes). | commit 52feb22; AGENTS.md; guia-protocolo.md Práctica 3 |
| 2026-11-16 18:17 | PA-017 · abierta · PA-012 y PA-014..016 tienen solo la resolución ("sí, así es" / aprobadas), pero no la pregunta. B no puede saber qué se decidió ni si afecta reglas, código o pruebas. ¿Cuál era el texto de cada una? Lo puede completar la pareja; A tiene el chat del que salieron. | Filas de 18:03 y 18:14 de esta tabla |
| 2026-11-16 18:17 | PA-018 · abierta · VISION-00 §7 y ENUNCIADO (Entregables) piden `docs/CR-001.md` aplicado por B, pero el repositorio no tiene ese CR ni dice cuál es el cambio. ¿Qué cambio pide el cliente? Lo anuncia el instructor (guia-protocolo.md, Práctica 3, paso 3). Para el cliente. | VISION-00 §7; plantillas/CR-001.md |
| 2026-11-16 18:17 | PA-019 · abierta · Faltan 7 CA [manual] Must (FR-02-001 CA1–CA2, FR-02-003 CA2, FR-02-004 CA1, FR-02-010 CA1–CA3), NFR-003 y la confirmación de la pareja de NFR-002. ¿Quién los verifica ahora que A entregó? Además, este relevo corre en una PC local con Windows, no en Codespaces, y NFR-003 pide la vista previa de Codespaces además de `file://`, en Chrome y Edge. ¿En qué entornos se verifican? | §2 filas "T-10 · pendiente para cerrar"; PA-013; NFR-003 |
| 2026-11-16 18:17 | PA-020 · abierta · NFR-001 pide que pase en "Node 18 o superior", pero toda la evidencia de T-01 a T-10 y de este relevo usa Node v22.11.0. ¿Basta con eso o hay que correr también en Node 18? | SRS-01 NFR-001 |
| 2026-11-16 18:17 | PA-021 · abierta · SUP-001 dice "Falta la fuente citada sobre la eliminación del horario de verano en México". ¿La pareja agrega la fuente (por CR, porque toca SRS-01) o se queda como [supuesto] sin fuente? | SRS-01 §6 SUP-001; DD-006 |
| 2026-11-16 18:17 | PA-022 · abierta · ¿Qué orden sigue B? VISION-00 §4 dice que no se pasa al siguiente hito sin terminar el anterior, y el hito mínimo y T-10 siguen sin cerrar (PA-019). ¿CR-001 espera a que se cierren los [manual]? ¿B construye T-05..T-09 (SDD-01 §6: "hoy no se construyen") o solo CR-001? | VISION-00 §4; SDD-01 §6; relevo de 18:14, punto (4) |
| 2026-11-16 18:24 | PA-018 · cerrada · respondida por el cliente, anunciada por el instructor: el cambio es la tarifa nocturna ("los autos que entran entre las 22:00 y las 05:59 y salen antes de las 08:00 de la mañana pagan $60 fijo"). | docs/CR-001.md §2 |
| 2026-11-16 18:24 | **CR-001 abierto (estado `analizado`).** Se copió `plantillas/CR-001.md` a `docs/CR-001.md` y se llenaron §2 (pedido textual del cliente), §1 (cómo funciona hoy, verificado en `logica.js` y `pruebas.js` del commit 52feb22, con 11 casos corridos con `cobrar`) y §4 (impacto por ID). Hallazgos: (1) **FR-01-005 CA4** (`23:50` → `00:10`, espera 20) cae en la ventana nocturna y pasaría a FAIL con $60 fijos; (2) con la tarifa normal, de 16 a 105 min cuesta menos de $60, así que "fijo" encarece las estancias nocturnas cortas; (3) hay interacción con BR-001, BR-006, BR-008 y BR-010, y riesgo con SUP-002 (boleto perdido de madrugada); (4) `validarCaptura` hoy solo devuelve m, y la regla necesita la hora de la entrada. Las PA nuevas, **PA-023..032**, están abiertas en CR-001 §4.2 (7 para el cliente y 3 para la pareja). §3, §5 y §6 quedan para la pareja. No se cambió código ni SRS/SDD. | docs/CR-001.md |
| 2026-11-16 18:33 | PA-023..032 · cerradas. Las respuestas quedaron en la tabla de CR-001 §4.2 con quién respondió: el cliente respondió PA-023..028 (ventana de 22:00 a 05:59 inclusive; la primera 08:00 después de la entrada; **tope**, no fijo; gana la tolerancia; gana el boleto perdido; tarifa normal completa si sale a las 08:00 o después). PA-031 la dejó a criterio y quedó como SUP-013 (aplica todos los días). La pareja respondió PA-029 (FR-01-005 CA4 sigue en 20), PA-030 (basta con `Total: $60`; la línea "Tarifa nocturna" va al desglose cuando se construya) y PA-032 (VISION-00 no cambia; tarea nueva T-11; no espera a los [manual]). PA-022 queda respondida en parte por PA-032: CR-001 no espera a los [manual]. Sigue abierta la parte de T-05..T-09. | docs/CR-001.md §4.2 |
| 2026-11-16 18:33 | **CR-001 aprobado** por la pareja (2026-11-16). §3 (requisitos), §5 (D1–D8) y §6 llenos. Se publican **SRS-01 v1.2** y **SDD-01 v1.1**, con historial que cita CR-001. Nuevos: FR-01-008, BR-011, SUP-013, DD-021, DD-022 y T-11. Reemplazos: BR-006 → BR-012, BR-010 → BR-013 y FR-02-009 → FR-02-011; los anteriores quedan **obsoletos**. VISION-00 no cambia. | docs/CR-001.md §3, §5, §6; SRS-01 §8; SDD-01 §8 |
| 2026-11-16 18:33 | **CR-001 implementado (T-11).** Primero se escribieron las pruebas: 70 PASS / 5 FAIL, código 1. Las 8 pruebas nuevas que ya pasaban son los casos en los que la regla dice que el cobro no cambia (CA2, CA4–CA10). Después se implementó en `logica.js`: las 4 claves `NOCTURNA_*` en CONFIG, `minutoDelDia`, `esNocturna`, `validarCaptura` devuelve `{ minutos, minutoDiaEntrada }`, y el paso ⑨ en `calcularDetalle`, con el campo `nocturna`. Resultado: 75 PASS / 0 FAIL, código 0. `index.html` no cambió (PA-030). **Hallazgo D7:** el borde 05:59/06:00 no cambia el total, porque si el auto entra a las 05:45 o después la tarifa normal hasta las 07:59 ya es de $60 o menos. Se implementó tal como lo respondió el cliente, sin un CA propio. Estado del CR: `implementado`. Pasa a `verificado` cuando la pareja lo decida; se recomienda ver `Total: $60` en el navegador. | CR-001 §5 D7, §7 |

## 2. Verificación
> ❓ **¿Qué criterios de aceptación comprobaste y con qué resultado?**
> 💡 Una fila por CA. Evidencia = qué observaste (salida de `node pruebas.js`, valor, captura). El script de auditoría lee esta tabla.
> Antes de cerrar una tarea o un CR se vuelven a correr **todas** las pruebas.

| Fecha/hora | CA | Resultado | Evidencia |
|---|---|---|---|
| 2026-11-16 18:03 | FR-03-001/CA2 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA2`: `2026-02-30T10:00` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA3 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA3`: `2026-11-16 10:00` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA4 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA4`: `2026-11-16T10:00:00` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA5 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA5`: `""` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA6 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA6`: el número `1763287200000` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA7 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA7`: `1999-12-31T23:59` lanza M-01 |
| 2026-11-16 18:03 | FR-03-001/CA8 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA8`: salida `2026-11-16T24:00` lanza M-02 |
| 2026-11-16 18:03 | FR-03-001/CA9 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA9`: salida `2027-02-29T10:00` lanza M-02 |
| 2026-11-16 18:03 | FR-03-001/CA10 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA10`: entrada y salida `""` lanzan M-01 (la entrada va primero) |
| 2026-11-16 18:03 | FR-03-002/CA2 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA2`: sin `opciones` lanza M-05 |
| 2026-11-16 18:03 | FR-03-002/CA3 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA3`: `opciones` = `null` lanza M-05 |
| 2026-11-16 18:03 | FR-03-002/CA4 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA4`: `opciones` = `{}` lanza M-05 |
| 2026-11-16 18:03 | FR-03-002/CA5 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA5`: `boletoPerdido: "sí"` lanza M-05 |
| 2026-11-16 18:03 | FR-03-002/CA6 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA6`: `boletoPerdido: 1` lanza M-05 |
| 2026-11-16 18:03 | FR-03-002/CA7 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA7`: entrada `""` con `opciones` = `null` lanza M-01 |
| 2026-11-16 18:03 | FR-03-003/CA2 | PASS | `node pruebas.js` → `PASS  FR-03-003 CA2`: salida `2026-11-16T09:59` lanza M-03 |
| 2026-11-16 18:03 | FR-03-004/CA2 | PASS | `node pruebas.js` → `PASS  FR-03-004 CA2`: salida `2026-12-16T10:01` (43 201 min) lanza M-04 |
| 2026-11-16 18:03 | FR-03-005/CA1 | PASS | `node pruebas.js` → `PASS  FR-03-005 CA1`: `<img src=x onerror=alert(1)>` lanza exactamente M-01, sin `<` |
| 2026-11-16 18:03 | FR-03-005/CA2 | PASS | `node pruebas.js` → `PASS  FR-03-005 CA2`: `<script>alert(1)</script>` lanza exactamente M-02 |
| 2026-11-16 18:03 | FR-01-007/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-007 CA2`: `"hola"` lanza una instancia de `Error` y no devuelve nada |
| 2026-11-16 18:03 | NFR-005 (logica.js) | PASS | `node pruebas.js` → `PASS  NFR-005 logica.js`: 0 apariciones con los patrones por llamada o uso de PA-010 |
| 2026-11-16 18:03 | NFR-002 | PASS | Revisión del agente: no hay `package.json` ni librerías; `pruebas.js` usa solo `node:fs`, `node:path` y `node:vm`; `logica.js` no tiene `import`, `export` ni `require`. Falta que la pareja lo confirme. |
| 2026-11-16 18:03 | T-01 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → 24 PASS / 0 FAIL, código 0. Antes de implementar: 0 PASS / 24 FAIL, código 1 (sin `logica.js`). Incluye 3 pruebas de estructura: DD-003, DD-009 y valores de SDD-01 §4.4. |
| 2026-11-16 18:06 | FR-01-001/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-001 CA1`: salida `2026-11-16T10:15` (15 min) devuelve `0` |
| 2026-11-16 18:06 | FR-01-001/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-001 CA2`: salida `2026-11-16T10:00` (0 min) devuelve `0` |
| 2026-11-16 18:06 | FR-01-001/CA3 | PASS | `node pruebas.js` → `PASS  FR-01-001 CA3`: salida `2026-11-16T10:16` (16 min) devuelve `20` |
| 2026-11-16 18:06 | FR-01-002/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-002 CA1`: salida `2026-11-16T11:00` (60 min) devuelve `20` |
| 2026-11-16 18:06 | FR-01-002/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-002 CA2`: salida `2026-11-16T11:01` (61 min) devuelve `30` |
| 2026-11-16 18:06 | FR-01-003/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-003 CA1`: salida `2026-11-16T11:15` (75 min) devuelve `30` |
| 2026-11-16 18:06 | FR-01-003/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-003 CA2`: salida `2026-11-16T11:16` (76 min) devuelve `40` |
| 2026-11-16 18:06 | FR-01-003/CA3 | PASS | `node pruebas.js` → `PASS  FR-01-003 CA3`: salida `2026-11-16T11:30` (90 min) devuelve `40` |
| 2026-11-16 18:06 | FR-01-003/CA4 | PASS | `node pruebas.js` → `PASS  FR-01-003 CA4`: salida `2026-11-16T14:00` (240 min) devuelve `140` |
| 2026-11-16 18:06 | FR-01-004/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-004 CA1`: salida `2026-11-16T14:01` (241 min) devuelve `150` |
| 2026-11-16 18:06 | FR-01-004/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-004 CA2`: salida `2026-11-17T10:00` (1440 min) devuelve `150` |
| 2026-11-16 18:06 | FR-01-005/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-005 CA1`: salida `2026-11-17T11:00` (1500 min) devuelve `170` |
| 2026-11-16 18:06 | FR-01-005/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-005 CA2`: salida `2026-11-17T10:05` (1445 min) devuelve `170` |
| 2026-11-16 18:06 | FR-01-005/CA3 | PASS | `node pruebas.js` → `PASS  FR-01-005 CA3`: salida `2026-11-18T10:00` (2880 min) devuelve `300` |
| 2026-11-16 18:06 | FR-01-005/CA4 | PASS | `node pruebas.js` → `PASS  FR-01-005 CA4`: `2026-12-31T23:50` → `2027-01-01T00:10` (20 min, cambio de año) devuelve `20` |
| 2026-11-16 18:06 | FR-01-006/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-006 CA1`: 10 min con `boletoPerdido: true` devuelve `250` |
| 2026-11-16 18:06 | FR-01-006/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-006 CA2`: 3 bloques (`2026-11-19T10:00`) con `boletoPerdido: true` devuelve `250` |
| 2026-11-16 18:06 | FR-01-006/CA3 | PASS | `node pruebas.js` → `PASS  FR-01-006 CA3`: salida `2026-11-16T09:59` con `boletoPerdido: true` lanza M-03 |
| 2026-11-16 18:06 | FR-01-007/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-007 CA1`: 80 min devuelve `40`, de tipo `number` y `Number.isInteger` verdadero |
| 2026-11-16 18:06 | FR-03-001/CA1 | PASS | `node pruebas.js` → `PASS  FR-03-001 CA1`: `2028-02-29T10:00` → `2028-02-29T11:00` (bisiesto) devuelve `20` |
| 2026-11-16 18:06 | FR-03-002/CA1 | PASS | `node pruebas.js` → `PASS  FR-03-002 CA1`: `{ boletoPerdido: false, extra: 1 }` con 80 min devuelve `40` |
| 2026-11-16 18:06 | FR-03-003/CA1 | PASS | `node pruebas.js` → `PASS  FR-03-003 CA1`: salida igual a la entrada devuelve `0` |
| 2026-11-16 18:06 | FR-03-003/CA3 | PASS | `node pruebas.js` → `PASS  FR-03-003 CA3`: salida `2026-11-16T09:59` con `boletoPerdido: true` lanza M-03 y no devuelve `250` |
| 2026-11-16 18:06 | FR-03-004/CA1 | PASS | `node pruebas.js` → `PASS  FR-03-004 CA1`: salida `2026-12-16T10:00` (43 200 min) devuelve `4500` |
| 2026-11-16 18:06 | FR-03-004/CA3 | PASS | `node pruebas.js` → `PASS  FR-03-004 CA3`: salida `2026-12-16T10:01` con `boletoPerdido: true` lanza M-04 |
| 2026-11-16 18:06 | NFR-004 | PASS | `node pruebas.js` → `PASS  NFR-004`: una llamada con m = 43 200 tardó 0.025 ms (umbral 50 ms) y devolvió `4500` |
| 2026-11-16 18:06 | NFR-005 (logica.js) | PASS | `node pruebas.js` → `PASS  NFR-005 logica.js`: 0 apariciones después de agregar la tarifa |
| 2026-11-16 18:06 | T-02 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → 50 PASS / 0 FAIL, código 0. Con las pruebas nuevas y antes de implementar: 30 PASS / 20 FAIL, código 1. 6 de las 26 pruebas nuevas ya pasaban con el 0 provisional de PA-011 o con las validaciones de T-01 (FR-01-001 CA1–CA2, FR-01-006 CA3, FR-03-003 CA1 y CA3, FR-03-004 CA3). Las 24 pruebas de T-01 siguen en PASS. |
| 2026-11-16 18:10 | FR-02-002/CA1 | PASS | `node pruebas.js` → `PASS  FR-02-002 CA1`: `presentarCobro("2026-11-16T10:00", "2026-11-16T11:20", { boletoPerdido: false })` devuelve `{ estado: "total", total: "Total: $40" }` |
| 2026-11-16 18:10 | FR-02-002/CA2 | PASS | `node pruebas.js` → `PASS  FR-02-002 CA2`: 10 min con `boletoPerdido: true` devuelve `Total: $250` |
| 2026-11-16 18:10 | FR-02-002/CA3 | PASS | `node pruebas.js` → `PASS  FR-02-002 CA3`: salida `2026-12-16T10:00` (30 días) devuelve `Total: $4500`, sin separador de miles |
| 2026-11-16 18:10 | FR-02-003/CA1 | PASS | `node pruebas.js` → `PASS  FR-02-003 CA1`: Entrada `""` y Salida `2026-11-16T11:00` devuelven `{ estado: "error", mensaje: M-01 }`, sin ningún total |
| 2026-11-16 18:10 | FR-02-004/CA2 | PASS | `node pruebas.js` → `PASS  FR-02-004 CA2 / NFR-005 index.html` y `PASS  NFR-005 logica.js`: 0 apariciones con los patrones de PA-010. También 0 con una búsqueda simple por subcadena (`grep -c`) en los 2 archivos. |
| 2026-11-16 18:10 | DD-011 (M-06) | PASS | `node pruebas.js` → `PASS  DD-011 lanzado que no es Error → M-06`: unas `opciones` cuyo `boletoPerdido` lanza un texto (no un `Error`) devuelven `{ estado: "error", mensaje: M-06 }` y `presentarCobro` no lanza |
| 2026-11-16 18:10 | DD-012/DD-018 (estructura) | PASS | `node pruebas.js` → `PASS  DD-012/DD-018 estructura de index.html`: `<form novalidate>`, ningún `input` con `required` o `step`, `logica.js` cargado antes del script interno y `<style>` interno. No sustituye los CA [manual]. |
| 2026-11-16 18:10 | FR-02-001/CA1 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | FR-02-001/CA2 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | FR-02-003/CA2 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | FR-02-010/CA1 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | FR-02-010/CA2 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | FR-02-010/CA3 | PENDIENTE-HUMANO | [manual] Lo verifica la pareja en el navegador (PA-013). |
| 2026-11-16 18:10 | NFR-003 | PENDIENTE-HUMANO | [manual] `file://` y vista previa de Codespaces, en Chrome y Edge. Lo verifica la pareja (PA-013). |
| 2026-11-16 18:10 | T-03 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → 57 PASS / 0 FAIL, código 0. Con las pruebas nuevas y antes de implementar: 50 PASS / 7 FAIL, código 1 (`presentarCobro` no existía y faltaba `index.html`). Las 50 pruebas de T-01 y T-02 siguen en PASS. |
| 2026-11-16 18:11 | T-04 · NFR-005 = 0 (FR-02-004 CA2) | PASS | `node pruebas.js` → `PASS  NFR-005 logica.js` y `PASS  FR-02-004 CA2 / NFR-005 index.html`. La búsqueda simple por subcadena (`grep -cE` de las 5 APIs) también da 0 en `index.html` y en `logica.js`. |
| 2026-11-16 18:11 | T-04 · NFR-006 (ASVS 2.2.1) | PASS | `node pruebas.js` → `PASS  T-04 NFR-006 capturas no válidas por presentarCobro`: las 18 capturas no válidas de los CA de FR-03-001..004 pasan por la ruta de la pantalla y cada una devuelve su M-nn exacto, sin ningún total. |
| 2026-11-16 18:11 | T-04 · FR-03-005 / NFR-007 (los mensajes no repiten lo capturado) | PASS | `node pruebas.js` → `PASS  T-04 FR-03-005 ningún mensaje repite lo capturado`: 4 cargas de marcado en Entrada, en Salida y en `boletoPerdido` dan solo mensajes de SRS-01 §3.0 que no contienen la carga. Ningún valor de `CONFIG.MENSAJES` tiene `< > & " '`. |
| 2026-11-16 18:11 | T-04 · toda escritura en pantalla con `textContent` (DD-016) | PASS | `node pruebas.js` → `PASS  T-04 ASVS 1.2.1/1.3.2 revisión estática de escrituras`: el script interno solo asigna `className` y `textContent`; no hay manejadores en atributos ni `setAttribute`; tampoco hay `Function` ni temporizadores con texto. Se confirmó con una revisión del código. |
| 2026-11-16 18:11 | T-04 · simulación de FR-02-004 CA1 | PASS | `node pruebas.js` → `PASS  T-04 simulación FR-02-004 CA1 (no sustituye el [manual])`: el script real de `index.html` corre sobre una pantalla falsa que no acepta propiedades nuevas; `<img src=x onerror=alert(1)>` en Entrada muestra M-01 en un solo `<p class="error">` y no crea ningún otro elemento. Lo mismo pasa con la carga en Salida, que muestra M-02. Es solo un respaldo: no cuenta como PASS de CA1. |
| 2026-11-16 18:11 | FR-02-004/CA1 | PENDIENTE-HUMANO | [manual] La pareja lo verifica en el navegador con DevTools (PA-013). |
| 2026-11-16 18:11 | T-04 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → 61 PASS / 0 FAIL, código 0. Las 4 pruebas nuevas pasaron a la primera porque la revisión no encontró hallazgos. Para comprobar que detectan defectos, se corrieron sobre copias alteradas fuera del repositorio (`innerHTML` escrito con corchetes en `agregarLinea` y un mensaje que concatena el valor) → 53 PASS / 8 FAIL, código 1; las 4 de T-04 fallaron, incluida la escritura con corchetes que NFR-005 no ve. Las 57 pruebas de T-01 a T-03 siguen en PASS. |
| 2026-11-16 18:14 | T-10 · NFR-001 (`node pruebas.js` al 100 %, código 0) | PASS | `node pruebas.js` (Node v22.11.0) → 62 PASS / 0 FAIL, código 0. Las 61 pruebas de T-01 a T-04 siguen en PASS después de cambiar los comentarios de trazabilidad. |
| 2026-11-16 18:14 | T-10 · NFR-005 = 0 (FR-02-004 CA2) | PASS | `node pruebas.js` → `PASS  NFR-005 logica.js` y `PASS  FR-02-004 CA2 / NFR-005 index.html`. La búsqueda simple por subcadena (`grep -cE` de las 5 APIs) también da `index.html:0` y `logica.js:0`. |
| 2026-11-16 18:14 | NFR-002 | PASS | Prueba nueva: `node pruebas.js` → `PASS  T-10 NFR-002 sin dependencias externas`. No hay `package.json`, `package-lock.json` ni `node_modules`. `pruebas.js` solo carga `node:fs`, `node:path` y `node:vm`. `logica.js` no tiene `import`, `export` ni `require`. `index.html` solo carga `logica.js`, sin `<link>` ni CDN. La prueba pasó a la primera porque el código ya cumplía. Para comprobar que detecta defectos, se corrió sobre 4 copias alteradas fuera del repositorio: con `package.json`, con `require("lodash")` en `pruebas.js`, con `require("fs")` en `logica.js` y con un script de CDN. Las 4 dieron FAIL y código 1. La pareja todavía debe confirmar la revisión del repositorio. |
| 2026-11-16 18:14 | T-10 · auditoría de trazabilidad | PASS | `python auditoria/verificar_trazabilidad.py .` → código 0. Hay 22/22 FR con diseño y 17/22 en el código; los 5 que faltan son FR-02-005..009, de T-05 a T-09, que no se construyeron. De 69 CA: 50 PASS · 0 FAIL · 7 PENDIENTE-HUMANO · 12 sin verificar (Should y Could no construidos). 0 PA abiertas. Antes de corregir los comentarios había 3 hallazgos CRÍTICOS (ver §1, 18:14). |
| 2026-11-16 18:14 | FR-02-004/CA1 | PENDIENTE-HUMANO | [manual] T-10 · pendiente para cerrar. La pareja lo verifica en el navegador con DevTools (PA-013). La simulación de T-04 sigue en PASS, pero no lo sustituye. |
| 2026-11-16 18:14 | NFR-003 | PENDIENTE-HUMANO | [manual] T-10 · pendiente para cerrar. FR-02-001 a FR-02-003 en `file://` y en la vista previa de Codespaces, en Chrome y en Edge. Lo verifica la pareja (PA-013). |
| 2026-11-16 18:14 | T-10 · todos los CA Must en PASS | PENDIENTE-HUMANO | 50 de 57 CA Must en PASS y 0 en FAIL. Los 7 que faltan son [manual] y la pareja los tiene que verificar. T-10 · pendiente para cerrar: FR-02-001/CA1, FR-02-001/CA2, FR-02-003/CA2, FR-02-004/CA1, FR-02-010/CA1, FR-02-010/CA2, FR-02-010/CA3. Hasta que estén en PASS, T-10 no está terminada (SDD-01 §6). |
| 2026-11-16 18:14 | T-10 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → 62 PASS / 0 FAIL, código 0. Con la prueba nueva y antes de corregir los comentarios también fue 62 / 0, porque T-10 no cambia el comportamiento del producto. |
| 2026-11-16 18:33 | FR-01-008/CA1 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA1`: `2026-11-16T22:00` → `2026-11-17T07:59` (599 min; la normal daría 150) devuelve `60` |
| 2026-11-16 18:33 | FR-01-008/CA2 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA2`: `2026-11-16T21:59` → `2026-11-17T07:59` (fuera de la ventana) devuelve `150` |
| 2026-11-16 18:33 | FR-01-008/CA3 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA3`: `2026-11-17T05:00` → `2026-11-17T07:59` (madrugada; la normal daría 100) devuelve `60` |
| 2026-11-16 18:33 | FR-01-008/CA4 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA4`: `2026-11-16T22:00` → `2026-11-17T08:00` (08:00 exactas) devuelve `150` |
| 2026-11-16 18:33 | FR-01-008/CA5 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA5`: `2026-11-16T23:00` → `2026-11-18T07:00` (no es la primera 08:00) devuelve `300` |
| 2026-11-16 18:33 | FR-01-008/CA6 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA6`: `2026-11-17T00:00` → `2026-11-17T01:45` (la normal, 50, es menor que el tope) devuelve `50` |
| 2026-11-16 18:33 | FR-01-008/CA7 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA7`: `2026-11-16T23:00` → `2026-11-16T23:10` (tolerancia) devuelve `0` |
| 2026-11-16 18:33 | FR-01-008/CA8 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA8`: entrada y salida `2026-11-16T23:00` devuelve `0` |
| 2026-11-16 18:33 | FR-01-008/CA9 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA9`: entrada y salida `2026-11-17T03:00` con `boletoPerdido: true` devuelve `250` |
| 2026-11-16 18:33 | FR-01-008/CA10 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA10`: `2026-11-16T23:00` → `2026-11-17T08:30` devuelve `150` |
| 2026-11-16 18:33 | FR-01-008/CA11 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA11`: `2026-12-31T22:00` → `2027-01-01T07:00` (cambio de año) devuelve `60` |
| 2026-11-16 18:33 | FR-01-008/CA12 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA12`: `presentarCobro` con la captura de CA1 devuelve `{ estado: "total", total: "Total: $60" }` |
| 2026-11-16 18:33 | FR-01-005/CA4 | PASS | Se volvió a probar por el conflicto de CR-001 §4.1: `PASS  FR-01-005 CA4`. `2026-12-31T23:50` → `2027-01-01T00:10` entra en la ventana nocturna y sigue devolviendo `20`, porque 20 < 60 (PA-029). |
| 2026-11-16 18:33 | CR-001 · `SDD-01 §4.4 valores de CONFIG` | PASS | La prueba ahora cubre las 15 claves numéricas, incluidas `NOCTURNA_INICIO_MIN` = 1320, `NOCTURNA_FIN_MIN` = 360, `NOCTURNA_SALIDA_MIN` = 480 y `NOCTURNA_TOPE_PESOS` = 60. Antes de implementar daba FAIL. `PASS  DD-009` sigue en PASS: CONFIG está congelado a fondo. |
| 2026-11-16 18:33 | CR-001 · DD-021 (sin `Date` local y sin números sueltos) | PASS | `PASS  CR-001 DD-021 sin Date local en la ventana nocturna`. Además, `node pruebas.js` con `TZ` = UTC, America/Mexico_City, Asia/Tokyo y Pacific/Kiritimati da 75 PASS / 0 FAIL en los 4 casos. |
| 2026-11-16 18:33 | CR-001 · las pruebas detectan defectos | PASS | 5 mutaciones sobre copias de `logica.js` fuera del repositorio. "Salir a las 08:00 cuenta": falla CA4. "22:00 no cuenta": fallan CA1, CA11 y CA12. "$60 fijos en lugar de tope": fallan FR-01-005 CA4 y FR-01-008 CA6. "Segunda 08:00": fallan CA4, CA5 y CA10. "06:00 cuenta": 0 FAIL, que es lo esperado porque ese borde no cambia el total (D7). |
| 2026-11-16 18:33 | NFR-004 | PASS | `node pruebas.js` → `PASS  NFR-004`: 0.007 ms con m = 43 200 (umbral 50 ms), después de agregar el paso ⑨. |
| 2026-11-16 18:33 | NFR-005 (logica.js) | PASS | `PASS  NFR-005 logica.js` y `PASS  FR-02-004 CA2 / NFR-005 index.html`. La búsqueda simple por subcadena (`grep -cE` de las 5 APIs) da `index.html:0` y `logica.js:0`. |
| 2026-11-16 18:33 | CR-001 (todas las pruebas) | PASS | `node pruebas.js` (Node v22.11.0) → **75 PASS / 0 FAIL, código 0**. Son 62 pruebas anteriores y 13 nuevas (FR-01-008 CA1–CA12 y la de DD-021). Las 62 anteriores siguen en PASS, incluidas todas las que CR-001 §4.1 pidió volver a probar. Antes de implementar: 70 PASS / 5 FAIL, código 1. |

## 3. Revisión de seguridad
> ❓ **¿Qué revisaste de seguridad antes de cerrar cada tarea o CR, y qué encontraste?**
> 💡 `T-05 · ASVS 2.2.1 entradas validadas: PASS · ASVS 1.2.1 salida codificada: FAIL (innerHTML en el nombre) → corregido · ASVS 1.3.2 sin eval(): PASS`

| Fecha/hora | Tarea o CR | Requisito ASVS | Resultado | Evidencia |
|---|---|---|---|---|
| 2026-11-16 18:03 | T-01 | 2.2.1 entradas validadas según el negocio | PASS | Validación explícita de tipo, patrón, rangos y calendario (DD-007), en el orden ① a ⑤ de BR-010. Los CA de FR-03 de T-01 y FR-01-007 CA2 están en PASS. |
| 2026-11-16 18:03 | T-01 | 1.2.1 (parte de lógica): los mensajes no repiten lo capturado | PASS | Todo `Error` usa un texto de `CONFIG.MENSAJES` sin concatenar valores (DD-010); FR-03-005 CA1 y CA2 en PASS. La parte de `textContent` se revisa en T-03 y T-04, porque todavía no hay `index.html`. |
| 2026-11-16 18:03 | T-01 | 1.3.2 sin `eval()` | PASS | NFR-005 sobre `logica.js` = 0. |
| 2026-11-16 18:06 | T-02 | 2.2.1 entradas validadas según el negocio | PASS | La tarifa solo corre después de los pasos ① a ⑤ (`validarCaptura`). FR-03-003 CA3 y FR-03-004 CA3 confirman que el boleto perdido no salta las validaciones. Esta revisión no es obligatoria en T-02 porque no toca `index.html`; se registra por continuidad. |
| 2026-11-16 18:06 | T-02 | 1.3.2 sin `eval()` | PASS | NFR-005 sobre `logica.js` = 0. |
| 2026-11-16 18:10 | T-03 | 2.2.1 entradas validadas según el negocio | PASS | La pantalla no valida por su cuenta: pasa los textos tal como están a `presentarCobro`, que usa la misma `validarCaptura` (pasos ① a ⑤) y el mismo `calcularDetalle` que `cobrar` (DD-008). FR-02-003 CA1 en PASS. |
| 2026-11-16 18:10 | T-03 | 1.2.1 salida codificada | PASS | Revisión de `index.html`: la única escritura en pantalla es `agregarLinea`, que usa `createElement` y `textContent`; la zona se vacía con `removeChild`. Los mensajes vienen de `CONFIG.MENSAJES` y nunca incluyen lo capturado (FR-03-005). FR-02-004 CA2 = 0. FR-02-004 CA1 [manual] queda para T-04. |
| 2026-11-16 18:10 | T-03 | 1.3.2 sin `eval()` | PASS | NFR-005 sobre `index.html` y `logica.js` = 0. No hay CDN ni scripts externos además de `logica.js`. |
| 2026-11-16 18:11 | T-04 | 2.2.1 entradas validadas según el negocio | PASS | Sin hallazgos. `validarCaptura` es el único punto de entrada y la comparten `cobrar` y `presentarCobro` (DD-008). Valida el tipo, el patrón ASCII exacto, el rango de años de `CONFIG`, los días por mes con la regla de bisiesto (DD-007), las opciones estrictas y los límites de orden y de 30 días, en el orden ① a ⑤ de BR-010. La pantalla no valida por su cuenta (`novalidate`, DD-012). NFR-006: las 18 capturas no válidas dan M-nn por las 2 rutas (`cobrar` y `presentarCobro`). |
| 2026-11-16 18:11 | T-04 | 1.2.1 salida codificada | PASS (automático) · FR-02-004 CA1 [manual] PENDIENTE-HUMANO | Sin hallazgos. La única escritura es `agregarLinea` (`createElement("p")` + `textContent`), y solo se asignan `className` y `textContent`. La zona se vacía con `removeChild`. No hay manejadores en atributos ni `setAttribute`. Los mensajes salen de `CONFIG.MENSAJES` congelado, sin concatenar lo capturado (DD-010), y no tienen caracteres de marcado. FR-03-005 CA1–CA2 y las pruebas de T-04 están en PASS. La simulación de FR-02-004 CA1 con la pantalla falsa pasa, pero el CA1 real lo verifica la pareja. |
| 2026-11-16 18:11 | T-04 | 1.3.2 sin `eval()` | PASS | Sin hallazgos. NFR-005 = 0 en `index.html` y `logica.js`, por uso y por subcadena. Tampoco hay `Function` ni `setTimeout` o `setInterval` con texto. El único script externo es `logica.js` (local), sin CDN. |
| 2026-11-16 18:14 | T-10 | 2.2.1 entradas validadas según el negocio (NFR-006) | PASS | Sin hallazgos. Se repitió sobre todo lo construido: el código ejecutable de `logica.js` e `index.html` no cambió desde T-04 (`git diff` solo muestra comentarios). `validarCaptura` sigue siendo el único punto de entrada para `cobrar` y para `presentarCobro`. `PASS  T-04 NFR-006 capturas no válidas por presentarCobro` y los CA de FR-03-001..004 están en PASS. |
| 2026-11-16 18:14 | T-10 | 1.2.1 salida codificada (NFR-007, FR-02-004) | PASS (automático) · FR-02-004 CA1 [manual] PENDIENTE-HUMANO | Sin hallazgos. La única escritura sigue siendo `agregarLinea` (`createElement` + `textContent`). `grep` de `setAttribute`, manejadores `on…=`, `Function(`, `setTimeout`, `setInterval`, `.src =` y `href` en `index.html` y `logica.js`: 0. FR-03-005 CA1–CA2, `T-04 FR-03-005 …`, `T-04 ASVS 1.2.1/1.3.2 …` y la simulación de CA1 están en PASS. El CA1 real lo verifica la pareja. |
| 2026-11-16 18:14 | T-10 | 1.3.2 sin `eval()` (NFR-005) | PASS | Sin hallazgos. NFR-005 da 0 por uso y por subcadena en los 2 archivos. NFR-002: no hay dependencias ni CDN (prueba `T-10 NFR-002`). |
| 2026-11-16 18:33 | CR-001 (T-11) | 2.2.1 entradas validadas según el negocio (NFR-006) | PASS | Sin hallazgos. `validarCaptura` cambió solo lo que devuelve (`{ minutos, minutoDiaEntrada }`). Los pasos ① a ⑤ y sus mensajes no cambiaron, y siguen antes de la tarifa: la tarifa nocturna nunca se aplica a una captura no válida. `minutoDiaEntrada` sale de campos ya validados (hora de 0 a 23, minuto de 0 a 59). Siguen en PASS `T-04 NFR-006 capturas no válidas por presentarCobro` (18 capturas) y todos los CA de FR-03. El boleto perdido sigue ganando (FR-01-008 CA9). |
| 2026-11-16 18:33 | CR-001 (T-11) | 1.2.1 salida codificada (NFR-007, FR-02-004) | PASS (automático) · FR-02-004 CA1 [manual] PENDIENTE-HUMANO | Sin hallazgos. `index.html` no cambió (`git diff` vacío). `presentarCobro` sigue devolviendo solo F-01 (`Total: $60`), con un número entero de CONFIG. No hay mensajes nuevos y ninguno repite lo capturado. Siguen en PASS `T-04 FR-03-005 …`, `T-04 ASVS 1.2.1/1.3.2 …` y la simulación de CA1. El CA1 real sigue pendiente para la pareja (PA-019). |
| 2026-11-16 18:33 | CR-001 (T-11) | 1.3.2 sin `eval()` (NFR-005) | PASS | Sin hallazgos. NFR-005 da 0 por uso y por subcadena en los 2 archivos. No hay `Function`, temporizadores ni `new Date(` en `logica.js`. NFR-002: sin dependencias (`PASS  T-10 NFR-002`). |

## 4. Interacción con el agente
> ❓ **¿Qué instrucciones clave diste y qué corregiste del agente?**
> 💡 `T-04 · el agente propuso guardar en localStorage (fuera de alcance) → rechazado, ver VISION-00 §5`. Esto es evidencia de tu trabajo como arquitecto.

| Fecha/hora | Instrucción / corrección | Resultado |
|---|---|---|
| 2026-11-16 18:03 | Respuestas a PA-008..016 y "Aprobado: empieza. Implementa T-01 de SDD-01 […] No avances a la siguiente tarea." | T-01 implementada con las pruebas primero; T-02 no se tocó. AGENTS.md corregido (PA-008). |
| 2026-11-16 18:06 | "Implementa T-02 de SDD-01 […] No avances a la siguiente tarea." | T-02 implementada con las pruebas primero (20 FAIL → 0 FAIL); T-03 no se tocó. |
| 2026-11-16 18:10 | "Implementa T-03 de SDD-01 […] No avances a la siguiente tarea." | T-03 implementada con las pruebas primero (7 FAIL → 0 FAIL); T-04 no se tocó. Los CA [manual] quedan para la pareja. |
| 2026-11-16 18:11 | "Implementa T-04 de SDD-01 […] Haz la revisión de seguridad […] Registra el resultado en BITACORA §3 y actualiza el tablero de madurez (§5)." | Revisión de T-04 sin hallazgos y 4 pruebas de respaldo agregadas (se comprobó con copias alteradas que detectan defectos). No cambió el código del producto. T-10 no se tocó. FR-02-004 CA1 [manual] queda para la pareja. |
| 2026-11-16 18:14 | "Implementa T-10 de SDD-01 […] Es la revisión final […] Después, A entrega el proyecto a B (relevo): deja la BITACORA lista para que otra persona continúe." | Se agregó 1 prueba (NFR-002), comprobada con copias alteradas. Se corrigieron 4 comentarios de trazabilidad (hallazgo de la auditoría). La revisión de seguridad no tuvo hallazgos. El relevo quedó registrado en §1. No se hizo `git push` (AGENTS.md): lo hace A. T-05 a T-09 no se tocaron. |
| 2026-11-16 18:17 | (B) "Retomo este proyecto. Lee AGENTS.md, docs/ y el historial de git. Registra el relevo en BITACORA §1 […] Lo que no esté documentado, levántalo como PA. No cambies código." | Relevo registrado en §1. Se comprobó el estado sin cambiar código (62 PASS / 0 FAIL, NFR-005 = 0, auditoría con código 0). Se levantaron PA-017..022. No se hizo commit ni push. |
| 2026-11-16 18:24 | (B) "Copia plantillas/CR-001.md a docs/CR-001.md y llena §2 con ese pedido. Luego llena §1 (lo que hay hoy, verificado en el código) y §4 (impacto por ID […]). Lo que no esté claro va como PA en el CR. No implementes. Haz commit citando CR-001." | CR-001 con §1, §2 y §4 llenos y PA-023..032 abiertas. No se implementó nada. `node pruebas.js` → 62 PASS / 0 FAIL, código 0 (sin cambios de código). Un solo commit, que también incluye las filas del relevo de las 18:17 que no tenían commit. Sin push. |
| 2026-11-16 18:33 | (B) Respuestas a PA-023..032 y "Llena §3, §5 y §6 (aprobado por la pareja, hoy). CR-001 aprobado. Publica SRS-01 y SDD-01 en la versión de §6 […], implementa el cambio, agrega pruebas para los CA nuevos, corre TODAS las pruebas, haz la revisión de seguridad, registra §7 y la BITACORA, y haz commit citando CR-001." | §3, §5 (D1–D8) y §6 llenos. SRS-01 v1.2 y SDD-01 v1.1 publicados, con 3 IDs obsoletos. T-11 implementada con las pruebas primero (5 FAIL → 0 FAIL). Revisión de seguridad sin hallazgos. 75 PASS / 0 FAIL. Un solo commit, sin push. **Para que la pareja lo revise:** el agente propuso las decisiones de diseño D1–D8 y los textos de FR-01-008, FR-02-011 (incluido el texto exacto `Tarifa nocturna: $60`) y SUP-013, a partir de las respuestas dadas. |

## 5. Tablero de madurez
> ❓ **¿Qué tan maduro está el producto al cerrar cada fase?**
> 💡 Actualízalo al cerrar cada fase. El Bloque C lo compara con el reporte del script de trazabilidad.

| Fase | Decisiones registradas (PA cerradas) | CA en PASS | Pruebas que se vuelven a correr | Revisión de seguridad | CR trazables | Script de trazabilidad |
|---|---|---|---|---|---|---|
| 0–4 Especificar y diseñar | 16 (PA-001..016) | — | — | — | — | — |
| 5–6 Implementar y verificar | PA-008..016 (sin PA nuevas en T-02 a T-10). Falta el texto de PA-012 y PA-014..016. | Hito mínimo construido (T-01 a T-04) y T-10 corrida. T-01 y T-02 cerradas. T-03, T-04 y T-10 tienen sus automáticos en PASS y les faltan sus [manual]. **50 de 57 CA Must en PASS**, 0 en FAIL y 7 [manual] PENDIENTE-HUMANO. De los 69 CA en total, 50 están en PASS; los 12 Should y Could (T-05 a T-09) no se construyeron. NFR-001, NFR-002, NFR-004, NFR-005 y NFR-006 están en PASS; NFR-007 en su parte automática. NFR-003 está PENDIENTE-HUMANO. | `node pruebas.js` completo: 62 PASS / 0 FAIL, código 0 (T-10) | T-04 y T-10 (todo lo construido): 2.2.1 PASS, 1.2.1 PASS en lo automático con FR-02-004 CA1 [manual] pendiente, 1.3.2 PASS; 0 hallazgos de seguridad | — (0 CR) | Corrido en T-10: código 0. Hay 0 hallazgos críticos después de escribir los IDs explícitos en los comentarios (antes eran 3). Quedan solo 5 menores, por FR-02-005..009, que no se construyeron. Los 4 menores de PA-009, PA-010, PA-011 y PA-013 se resolvieron con la fila de §1 de las 18:14 |
| 7 Consolidar (CR) | PA-018 cerrada. PA-017, PA-019..022 y PA-023..032 (CR-001) abiertas. | Sin cambio: 50 de 57 CA Must en PASS; no se implementó nada. | `node pruebas.js` → 62 PASS / 0 FAIL, código 0 (análisis de CR-001, 18:24) | Pendiente: se hace al aplicar CR-001 | CR-001 `analizado` (§1, §2, §4); falta §3, §5 y §6 | No se corrió en este paso |
| 7 Consolidar (CR-001 aplicado) | PA-018 y PA-023..032 cerradas. Siguen abiertas PA-017, PA-019..021 y PA-022 en parte (T-05..T-09). | **62 de 69 CA Must en PASS** (12 nuevos de FR-01-008), 0 en FAIL y 7 [manual] PENDIENTE-HUMANO (los mismos de PA-019). De los 83 CA vigentes, 62 están en PASS; los 14 Should y Could (T-05 a T-09, ahora con FR-02-011) no se construyeron. | `node pruebas.js` completo: 75 PASS / 0 FAIL, código 0 | CR-001 (T-11): 2.2.1 PASS, 1.2.1 PASS en lo automático con FR-02-004 CA1 [manual] pendiente, 1.3.2 PASS; 0 hallazgos | CR-001 `implementado`: en el historial de SRS-01 v1.2 y SDD-01 v1.1; 3 IDs obsoletos (BR-006, BR-010, FR-02-009) | `python auditoria/verificar_trazabilidad.py .` → código 0 y 0 críticos. Quedan solo menores: FR-02-005..008 y FR-02-011 no construidos, y PA-017 y PA-019..022 abiertas |

## 6. Consumo
> ❓ **¿Cuánto costó cada fase?**
> 💡 Mensajes del chat y del agente, y en qué momento cambiaste de conversación o de cuenta.

| Fase | Mensajes / interacciones | Nota |
|---|---|---|
| 5–6 (T-01) | 1 instrucción al agente | Respuestas a PA-008..016 e implementación de T-01 |
| 5–6 (T-02) | 1 instrucción al agente | Implementación de T-02 |
| 5–6 (T-03) | 1 instrucción al agente | Implementación de T-03 |
| 5–6 (T-04) | 1 instrucción al agente | Revisión de seguridad del hito mínimo (T-04) |
| 5–6 (T-10) | 1 instrucción al agente | Revisión final, auditoría de trazabilidad y entrega del relevo de A a B |
| 7 (relevo) | 1 instrucción al agente | B retoma: lectura, comprobación y PA-017..022 |
| 7 (CR-001) | 1 instrucción al agente | Análisis de impacto de CR-001 (§1, §2, §4) y PA-023..032 |
| 7 (CR-001, aplicar) | 1 instrucción al agente | Respuestas a las PA, aprobación, publicación de SRS-01 v1.2 y SDD-01 v1.1, T-11, revisión de seguridad y §7 |

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
