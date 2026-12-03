---
id: CR-001
tipo: CR
titulo: Tarifa nocturna de $60 fijos
estado: implementado        # propuesto → analizado → aprobado | rechazado → implementado → verificado
version: 1.1
autor: B
fecha: 2026-11-16
solicitado_por: cliente (anunciado por el instructor, Práctica 3, paso 3)
depende_de: [SRS-01, SDD-01]
trazabilidad:
  origen: [SRS-01 v1.1, SDD-01 v1.0]
  afecta: [SRS-01 v1.2, SDD-01 v1.1, logica.js, pruebas.js, docs/BITACORA.md]   # index.html no cambia (PA-030)
---

# CR-001 — Tarifa nocturna de $60 fijos

> **Regla:** no edites el SRS ni el SDD directamente. Este documento es el que autoriza el cambio
> y deja la evidencia para la auditoría.

## 1. Lo que hay hoy
> ❓ **¿Cómo funciona hoy esa parte del sistema? Verifícalo en el código, no de memoria.**
> 💡 Pide al agente: "Lee el código y describe cómo funciona hoy X. Cita funciones y FR. No cambies nada." Si retomas el trabajo de tu compañero, esto es lo primero que haces (y registras el relevo en la BITACORA).

Verificado en el código del commit **52feb22**, sin cambiarlo. `node pruebas.js` (Node v22.11.0) da 62 PASS / 0 FAIL y código 0.

**Hoy el cobro no depende de la hora del día. Solo depende de m (los minutos de estancia) y de la casilla.**

1. **Validación (pasos ① a ⑤ de BR-010).** `validarCaptura(entrada, salida, opciones)` (`logica.js`, comentario FR-03-001..004, BR-010) llama dos veces a `validarFechaHora`. Esta función sí obtiene `hora` y `minuto` de cada campo, pero `validarCaptura` **solo devuelve m** = `minutosAbsolutos(salida) − minutosAbsolutos(entrada)` (`Date.UTC`, DD-006, SUP-001). La hora de entrada se pierde en ese punto: ninguna función posterior la recibe.
2. **Tarifa (pasos ⑥ a ⑧).** `calcularDetalle(m, boletoPerdido)` (FR-01-001..006, BR-001..006, BR-008, DD-008) decide en este orden:
   - ⑥ `boletoPerdido` → total = `CONFIG.BOLETO_PERDIDO_PESOS` (250);
   - ⑦ m ≤ `CONFIG.TOLERANCIA_MIN` (15) → total = 0; esto cubre también m = 0 (BR-008);
   - ⑧ n = ⌊m / `BLOQUE_MIN`⌋, r = m − n × 1440, total = n × 150 + `costoBloque(r)`, donde `costoBloque` = mínimo(150, 20 + 10 × techo((r − 60) / 15)) (BR-002..005).

   Devuelve el detalle de SDD-01 §4.2: `minutos`, `boletoPerdido`, `tolerancia`, `bloquesCompletos`, `costoUltimoBloque` y `total`.
3. **API.** `cobrar` (FR-01-007) y `presentarCobro` (FR-02-002, FR-02-003, DD-011) llaman a `validarCaptura` y a `calcularDetalle(m, opciones.boletoPerdido)`. Es la única fuente de la tarifa (DD-008). `presentarCobro` solo devuelve `{ estado: "total", total: "Total: $N" }` (F-01) o `{ estado: "error", mensaje }`. Todavía no tiene estancia (T-05) ni desglose (T-09).
4. **CONFIG** (SDD-01 §4.4, DD-009) está congelado a fondo y tiene 11 claves numéricas: `TOLERANCIA_MIN`, `PRIMERA_HORA_MIN`, `PRIMERA_HORA_PESOS`, `FRACCION_MIN`, `FRACCION_PESOS`, `BLOQUE_MIN`, `TOPE_BLOQUE_PESOS`, `BOLETO_PERDIDO_PESOS`, `ESTANCIA_MAX_MIN`, `ANIO_MIN` y `ANIO_MAX`, además de `MENSAJES`. No tiene ninguna clave de horario ni de tarifa nocturna.
5. **`index.html`** no calcula nada: pasa los textos a `presentarCobro` y pinta `r.total` o `r.mensaje` con `textContent` (FR-02-002..004, DD-001, DD-016).
6. **`pruebas.js`.** Casi todos los CA del área 01 usan la entrada `E = 2026-11-16T10:00`, que está fuera de la ventana nocturna. La **única** prueba de una captura válida con la entrada dentro de la ventana es **FR-01-005 CA4** (`2026-12-31T23:50` → `2027-01-01T00:10`, que espera `20`). La prueba `SDD-01 §4.4 valores de CONFIG` comprueba las 11 claves. Si se agregan claves nuevas, la prueba no falla, pero tampoco las cubre.

Lo que cobra hoy el código en los casos que toca el pedido (salida real de `cobrar`, con las opciones indicadas):

| Entrada | Salida | Boleto perdido | m | Hoy | Con $60 fijo literal |
|---|---|---|---|---|---|
| `2026-11-16T22:00` | `2026-11-17T07:59` | no | 599 | 150 | 60 |
| `2026-11-17T05:59` | `2026-11-17T07:59` | no | 120 | 60 | 60 |
| `2026-11-17T00:00` | `2026-11-17T01:45` | no | 105 | 50 | 60 |
| `2026-11-16T23:00` | `2026-11-17T00:00` | no | 60 | 20 | 60 |
| `2026-12-31T23:50` | `2027-01-01T00:10` | no | 20 | 20 (**FR-01-005 CA4**) | 60 |
| `2026-11-16T23:00` | `2026-11-16T23:10` | no | 10 | 0 (tolerancia) | ¿0 o 60? (PA-026) |
| `2026-11-16T23:00` | `2026-11-16T23:00` | no | 0 | 0 (BR-008) | ¿0 o 60? (PA-026) |
| `2026-11-17T03:00` | `2026-11-17T03:00` | sí | 0 | 250 | ¿250 o 60? (PA-027) |
| `2026-11-16T22:00` | `2026-11-17T08:00` | no | 600 | 150 | 150 si 08:00 no cuenta (PA-024) |
| `2026-11-16T23:00` | `2026-11-17T08:30` | no | 570 | 150 | ¿150? (PA-028) |
| `2026-11-16T23:00` | `2026-11-18T07:00` | no | 1920 | 300 | ¿300 o 60? (PA-024) |

Datos que salen de la tabla:
- **Con la tarifa normal, una estancia de 16 a 105 min cuesta menos de $60.** Con 106 min ya cuesta $60. Con 241 min o más llega al tope de $150. Por eso, un $60 *fijo* le sube el precio a las estancias nocturnas cortas, y solo es un descuento para las largas.
- Si "antes de las 08:00" significa la primera 08:00 después de la entrada, la estancia nocturna más larga es de 22:00 a 07:59 (599 min). Esa estancia nunca llega a un bloque de 24 h, así que BR-004 y BR-005 no se cruzan con la tarifa nocturna.

## 2. Lo que se pide y por qué
> ❓ **¿Qué cambio se solicita, quién lo pide y qué problema resuelve?**
> 💡 Escríbelo como lo pidió el cliente y como lo verá el usuario: "Los usuarios con credencial de profesor pueden tener 10 libros en lugar de 5."

**Pedido del cliente, textual:**
> "Vamos a tener tarifa nocturna: los autos que entran entre las 22:00 y las 05:59 y salen antes de las 08:00 de la mañana pagan $60 fijo."

**Cómo lo verá el cajero:** si el auto entró de noche (de 22:00 a 05:59) y sale antes de las 08:00, al pulsar "Calcular" la pantalla muestra `Total: $60` en lugar del total que daría la tarifa por tiempo. En cualquier otro caso, el cobro sigue igual.

**Quién lo pide:** el cliente. Lo anunció el instructor en la Práctica 3, paso 3 (esto responde PA-018 de la BITACORA).

**Por qué:** el cliente no dio el motivo. Hace falta saberlo para decidir si los $60 son un precio fijo o un tope (PA-025).

## 3. Requisitos nuevos o modificados
> ❓ **¿Qué FR, BR o NFR se agregan, se modifican o quedan obsoletos?**
> 💡 Los nuevos llevan un ID nuevo y `origen: CR-001`. Los modificados reciben un ID nuevo y el anterior se marca `obsoleto`. Escribe sus CA con Dado/Cuando/Entonces.

Con las respuestas a PA-023..032 (§4.2). Aprobado por la pareja el 2026-11-16 (§6). El texto completo quedó publicado en SRS-01 v1.2.

| Acción | ID | Texto / CA | Prioridad |
|---|---|---|---|
| agregar | BR-011 | **Tarifa nocturna.** Si la hora de reloj de la entrada está entre 22:00 y 05:59, inclusive (PA-023), y la salida es anterior a la **primera 08:00 después de la entrada** (PA-024; salir a las 08:00 exactas ya no es nocturna), el total es el **menor** entre la tarifa por tiempo (BR-002 a BR-005) y $60 (PA-025: es un tope). Si la salida es a las 08:00 o después, se cobra la tarifa normal completa desde la entrada (PA-028). Aplica todos los días (SUP-013). (cliente) | Must |
| modificar | BR-012 (reemplaza a BR-006, que queda **obsoleto**) | Con boleto perdido, el total es $250 fijos y gana sobre BR-001 a BR-005 y sobre BR-011 (PA-027). (cliente) | Must |
| modificar | BR-013 (reemplaza a BR-010, que queda **obsoleto**) | Orden de evaluación: ① formato de la entrada, ② formato de la salida, ③ opciones, ④ salida anterior a la entrada, ⑤ estancia máxima, ⑥ boleto perdido, ⑦ tolerancia, ⑧ tarifa por bloques, ⑨ tope nocturno. La tolerancia gana sobre la tarifa nocturna (PA-026). (cliente: ④ antes de ⑥; ⑥ y ⑦ antes de ⑨) / (pareja: el resto, SUP-006) | Must |
| agregar | FR-01-008 | **Tarifa nocturna** (BR-011). CA1: entrada `2026-11-16T22:00`, salida `2026-11-17T07:59` (599 min; la normal daría 150) → `60`. CA2: entrada `2026-11-16T21:59`, salida `2026-11-17T07:59` (fuera de la ventana) → `150`. CA3: entrada `2026-11-17T05:00`, salida `2026-11-17T07:59` (madrugada; el límite es las 08:00 del mismo día; la normal daría 100) → `60`. CA4: entrada `2026-11-16T22:00`, salida `2026-11-17T08:00` (08:00 exactas) → `150`. CA5: entrada `2026-11-16T23:00`, salida `2026-11-18T07:00` (no es la primera 08:00) → `300`. CA6: entrada `2026-11-17T00:00`, salida `2026-11-17T01:45` (la normal, 50, es menor que el tope) → `50`. CA7: entrada `2026-11-16T23:00`, salida `2026-11-16T23:10` (tolerancia) → `0`. CA8: entrada y salida `2026-11-16T23:00` (BR-008) → `0`. CA9: entrada y salida `2026-11-17T03:00` con `boletoPerdido: true` → `250`. CA10: entrada `2026-11-16T23:00`, salida `2026-11-17T08:30` (tarifa normal completa) → `150`. CA11: entrada `2026-12-31T22:00`, salida `2027-01-01T07:00` (cambio de año) → `60`. CA12: con la captura de CA1, `presentarCobro` devuelve `{ estado: "total", total: "Total: $60" }` (PA-030). | Must |
| sin cambio | FR-01-005 CA4 | Sigue esperando `20`: entra en la ventana, pero 20 < 60 (PA-025, PA-029). | — |
| sin cambio | BR-001, BR-008, FR-01-001, FR-01-006 | La tolerancia y la salida igual a la entrada siguen dando $0 (PA-026). FR-01-006 ya dice "sin importar el tiempo" y que gana sobre "la tarifa y el tope"; la interacción con la tarifa nocturna queda probada en FR-01-008 CA9 (D5). | — |
| modificar | FR-02-011 (reemplaza a FR-02-009, que queda **obsoleto**) | Desglose del cobro: las 4 líneas de FR-02-009 más `Tarifa nocturna: $60` (PA-030). CA1 y CA2 iguales a los de FR-02-009. CA3: con la captura de FR-01-008 CA1, se muestran solo `Tarifa nocturna: $60` y `Total: $60`. CA4: con la captura de FR-01-008 CA6, se muestran solo `Último bloque: $50` y `Total: $50`. Se construye en T-09; hoy no (PA-030). | Could |
| agregar | SUP-013 | La tarifa nocturna aplica todos los días, incluidos fines de semana y días festivos (PA-031, a criterio de la pareja). [supuesto] | — |
| modificar | SRS-01 §1 y §4 | Glosario: "Ventana nocturna" y "Tarifa nocturna". §4: la fórmula de referencia aplica sin boleto perdido; si BR-011 aplica, total = mínimo(total, 60). | — |
| sin cambio | VISION-00 | No cambia (PA-032). | — |

## 4. Análisis de impacto
> ❓ **¿Qué documentos, decisiones, tareas y código toca este cambio? ¿Qué podría romperse?**
> 💡 Pide al agente: "Analiza el impacto de CR-001 en SRS-01, SDD-01 y el código. Lista lo afectado por ID, incluida su interacción con las reglas que ya existen. Lo que no esté claro va como PA. No implementes."

### 4.1 Impacto por ID

| Elemento | ID | Impacto | Riesgo |
|---|---|---|---|
| Requisito | BR nuevo (tarifa nocturna) y FR nuevo en el área 01 | Hay que agregar una regla y un FR con sus CA (los IDs los asigna la pareja en §3). Es la primera regla que depende de la **hora del día** de la entrada y la salida, no solo de m. | Alto: las respuestas a PA-023..028 definen qué hace la regla |
| Requisito | BR-010 (orden de evaluación) | Hay que insertar un paso nuevo. Su lugar depende de PA-026 y PA-027: antes de ⑥ (gana sobre el boleto perdido), entre ⑥ y ⑦ (pierde con el boleto perdido y gana sobre la tolerancia) o entre ⑦ y ⑧ (la tolerancia gana). Los pasos ① a ⑤ no cambian: la tarifa nocturna nunca se aplica a una captura no válida. | Alto: si el orden sale mal, cambia el total |
| Requisito | BR-001 / FR-01-001 (tolerancia) | Interacción: una estancia de 0 a 15 min dentro de la ventana hoy cuesta $0. Con un $60 "fijo" literal costaría $60 (PA-026). | Medio |
| Requisito | BR-008 (salida igual a la entrada = $0) | Misma interacción con m = 0 dentro de la ventana (PA-026). BR-008 es una regla del cliente: si gana la tarifa nocturna, hay que modificar BR-008. | Medio |
| Requisito | BR-002..BR-005 / FR-01-002..005 (tarifa por tiempo, tope, bloques) | La tarifa nocturna las **reemplaza** cuando aplica. Con m de 16 a 105 min la tarifa normal es menor a $60 (§1), así que hay que decidir si son $60 fijos o el mínimo entre la normal y $60 (PA-025). Bloques de 24 h: no se cruzan si se elige "la primera 08:00 después de la entrada" (máximo 599 min); sí se cruzan con otra lectura (PA-024). | Alto |
| Requisito | **FR-01-005 CA4** | **Conflicto directo.** `2026-12-31T23:50` → `2027-01-01T00:10` entra a las 23:50 y sale antes de las 08:00, así que cae en la ventana nocturna. Hoy espera `20`; con $60 fijos daría `60`. Si se mantiene $60 fijos, el CA tiene que cambiar (nuevo CA y el anterior queda obsoleto) sin perder lo que prueba, que es el cambio de año (PA-029). | Alto: hoy está en PASS y pasaría a FAIL |
| Requisito | BR-006 / FR-01-006 (boleto perdido gana sobre todo) | Interacción: con boleto perdido y entrada de noche, ¿$250 o $60? Con SUP-002, si el cajero no conoce la entrada, captura la misma hora que la salida. Si la tarifa nocturna gana sobre el boleto perdido, perder el boleto de madrugada costaría $60 en vez de $250 (PA-027). BR-006 dice "gana sobre BR-001 a BR-005"; hay que ampliar el texto para que también nombre la regla nueva. | Alto: riesgo de negocio (incentiva "perder" el boleto) |
| Requisito | SUP-002 | Ver la fila de BR-006. Si BR-006 gana, SUP-002 no cambia. | Bajo, si BR-006 gana |
| Requisito | SUP-001 (hora de reloj, sin horario de verano) | La ventana se compara con la **hora de reloj capturada**, lo que es coherente con SUP-001. PA-021 sigue abierta, pero no bloquea este CR. | Bajo |
| Requisito | BR-009 / FR-03-004 (máximo 30 días) | Sin cambio. Se valida antes (⑤). | Ninguno |
| Requisito | FR-02-002 (F-01) | El texto `Total: $60` ya cumple F-01. No hace falta un mensaje nuevo para el hito mínimo. FR-02-002 CA1–CA3 usan la entrada 10:00, así que no los afecta. | Bajo |
| Requisito | FR-02-009 (desglose, Could, T-09 sin construir) | Si se construye, necesita una línea nueva (por ejemplo, la tarifa nocturna) con su texto exacto en SRS-01 §3.0, y una regla en SDD-01 §4.3 (PA-030). | Bajo (no está construido) |
| Requisito | FR-02-005 (estancia, T-05 sin construir) | Sin cambio: la estancia sigue siendo m. | Ninguno |
| Requisito | SRS-01 §1 (glosario) y §4 (fórmula de referencia y ejemplos del cliente) | Hay que agregar los términos "tarifa nocturna" y "ventana nocturna", y anotar que la fórmula de §4 aplica cuando no hay boleto perdido **ni tarifa nocturna**. | Bajo |
| Requisito | VISION-00 §2 | El problema enumera "tolerancia, fracciones, tope por bloque de 24 h y boleto perdido". Si se quiere que siga completo, entra en este CR (PA-032). §5 (fuera de alcance) no choca: excluye tarifas por **tipo de vehículo**, no por horario. | Bajo |
| Diseño | SDD-01 §3 paso 6 y §1 (módulo Tarifa) | Hay que agregar el paso nuevo en la posición que decida BR-010. El módulo Tarifa pasa a necesitar la **hora del día de la entrada** además de m. | Medio |
| Diseño | SDD-01 §1 (módulo Tiempo) y DD-006 | Tiempo hoy solo produce m. Tiene que producir también los minutos del día de la entrada (hora × 60 + minuto, a partir de los campos ya validados, sin `Date` local) y el límite "antes de las 08:00". Así se conserva DD-006: el resultado no depende de la zona horaria de Codespaces ni de la PC. Probablemente lleve un DD nuevo. | Medio: si se usa `new Date(texto)`, falla en otra zona horaria |
| Diseño | SDD-01 §4.2 (detalle interno) | Hay que agregar un campo, por ejemplo `nocturna: booleano`, y ajustar el significado de `bloquesCompletos` y `costoUltimoBloque` (0 cuando aplica la tarifa nocturna). | Bajo |
| Diseño | SDD-01 §4.3 (salida de `presentarCobro`, reglas del desglose) | Hay que agregar la regla del desglose para la tarifa nocturna (PA-030). Para el hito mínimo no cambia. | Bajo |
| Diseño | SDD-01 §4.4 (CONFIG) y DD-009 | Hay que agregar claves; por ejemplo: inicio de la ventana de entrada (22:00 = 1320 min del día), fin (05:59, o 06:00 exclusivo = 360), límite de salida (08:00 = 480) y precio (60). Ningún número fuera de `CONFIG` (AGENTS.md). Sigue congelado a fondo. | Bajo |
| Diseño | DD-008 (una sola fuente de la tarifa) | Se conserva: la regla nueva va dentro de `calcularDetalle`, no en `cobrar` ni en `presentarCobro` por separado. | Medio, si se duplica |
| Diseño | SDD-01 §6 (plan de tareas) y §7 | Hay que agregar la tarea del CR (¿T-11 nueva o reabrir T-02? PA-032) y repetir T-10 al final (regla de §6). `implementa:` del frontmatter tiene que incluir el FR nuevo. | Bajo |
| Código | `logica.js` · `CONFIG` | Claves nuevas (ver la fila de §4.4) con su comentario de trazabilidad. | Bajo |
| Código | `logica.js` · `validarCaptura` | Hoy devuelve solo m. Tiene que devolver también lo que necesita la regla (los minutos del día de la entrada, o la entrada ya validada). Los pasos ① a ⑤ y sus mensajes no cambian. | Medio: es el punto de entrada de toda la validación (ASVS 2.2.1) |
| Código | `logica.js` · `calcularDetalle` | Su firma cambia de `(m, boletoPerdido)` a algo como `(m, minutoDiaEntrada, boletoPerdido)`, y se agrega el paso nuevo en el orden de BR-010. | Alto: es donde vive toda la tarifa |
| Código | `logica.js` · `cobrar` y `presentarCobro` | Solo cambia la llamada a `calcularDetalle`. `cobrar` sigue devolviendo un entero ≥ 0 (FR-01-007). `presentarCobro` sigue sin lanzar nunca (DD-011). | Bajo |
| Código | `index.html` | Sin cambio para el hito mínimo: ya muestra `r.total`. Solo cambia si PA-030 pide avisar "tarifa nocturna" en la pantalla. En ese caso, solo con `createElement` y `textContent` (DD-016). | Bajo |
| Código | `pruebas.js` | Agregar las pruebas de los CA nuevos. Ajustar **FR-01-005 CA4** según PA-029. Extender la prueba `SDD-01 §4.4 valores de CONFIG` a las claves nuevas. Sin cambio: NFR-004 (entrada 10:00), las pruebas de T-04 (sus capturas fallan en ① a ⑤ o usan la entrada 10:00) y NFR-002. | Medio |
| Verificación | Todos los CA automáticos (62 pruebas) | CA que hay que volver a probar: **todos**, con `node pruebas.js` (AGENTS.md: M FAIL = 0 y código 0). Sobre todo estos, porque pasan por `calcularDetalle`: FR-01-001 CA1–CA3; FR-01-002 CA1–CA2; FR-01-003 CA1–CA4; FR-01-004 CA1–CA2; FR-01-005 CA1–CA4 (**CA4 en conflicto**); FR-01-006 CA1–CA3; FR-01-007 CA1; FR-03-001 CA1; FR-03-002 CA1; FR-03-003 CA1, CA3; FR-03-004 CA1, CA3; FR-02-002 CA1–CA3; NFR-004; `SDD-01 §4.4 valores de CONFIG`; DD-009. | — |
| Verificación | Seguridad (ASVS 5.0 N1) | Revisión de seguridad obligatoria al cerrar el CR (guia-protocolo.md, paso 6): 2.2.1, porque cambia `validarCaptura`; 1.2.1, si se toca `index.html` (FR-02-004 CA2, NFR-005 = 0 y FR-02-004 CA1 [manual]); y 1.3.2. | Medio |
| Verificación | CA [manual] | Si `index.html` no cambia: ningún CA [manual] nuevo. Recomendado: que la pareja vea `Total: $60` en el navegador con una captura nocturna (parte de NFR-003). Siguen PENDIENTE-HUMANO los 7 CA Must de PA-019, que este CR no cierra. | — |
| Verificación | Auditoría (`auditoria/verificar_trazabilidad.py`) | Al cerrar: CR-001 en el historial de SRS-01 §8 y en SDD-01, sin FR citados que no existan, y el estado del CR en `implementado` o `verificado`. | Bajo |

### 4.2 Preguntas abiertas del CR

| ID | Pregunta | Respuesta | Quién respondió | Estado |
|---|---|---|---|---|
| PA-023 | Bordes de la ventana de entrada: ¿22:00 y 05:59 cuentan como "de noche" y 06:00 ya no? (Propuesta: la entrada es nocturna si su hora está entre 22:00 y 23:59 o entre 00:00 y 05:59, inclusive.) | Sí. 22:00 y 05:59 están incluidas; 06:00 ya no es de noche. | (cliente) | cerrada |
| PA-024 | "Salen antes de las 08:00 de la mañana": ¿de qué día? Propuesta: la **primera** 08:00 después de la entrada (entra a las 23:00 del 16 → límite el 17 a las 08:00; entra a la 01:00 del 17 → límite el 17 a las 08:00). Así, entrar el lunes a las 23:00 y salir el miércoles a las 07:00 **no** es nocturna (hoy, $300). ¿Una salida a las 08:00 exactas ya no es nocturna? | Es la primera 08:00 después de la entrada, como se propone. Del lunes 23:00 al miércoles 07:00 no es nocturna ($300). Salir a las 08:00 exactas ya no es nocturna. | (cliente) | cerrada |
| PA-025 | ¿Los $60 son **fijos** aunque la tarifa normal salga más barata (de 16 a 105 min la normal da $20–$50), o son un **tope** (se cobra lo menor entre la normal y $60)? ¿Cuál es el motivo de la tarifa nocturna? | Es un tope: se cobra la menor entre la tarifa normal y $60. El motivo no cambia la regla. | (cliente) | cerrada |
| PA-026 | Tolerancia y salida igual a la entrada dentro de la ventana: entra a las 23:00 y sale a las 23:10 (10 min), o a las 23:00 (0 min). ¿Paga $0 (ganan BR-001 y BR-008) o $60? | $0. La tolerancia gana. | (cliente) | cerrada |
| PA-027 | Boleto perdido con entrada nocturna: ¿$250 (BR-006 sigue ganando sobre todo) o $60? Ojo: con SUP-002, quien pierde el boleto de madrugada capturaría la entrada igual a la salida y pagaría $60. | $250. El boleto perdido gana sobre todo. | (cliente) | cerrada |
| PA-028 | Si entra de noche y sale a las 08:00 o después (por ejemplo, de 23:00 a 08:30), ¿se cobra la tarifa normal completa desde la entrada (hoy, $150), o $60 más lo que pase de las 08:00? | La tarifa normal completa desde la entrada. | (cliente) | cerrada |
| PA-029 | FR-01-005 CA4 (`23:50` → `00:10`, espera `20`) cae en la ventana. Si la respuesta a PA-025 es "fijos", ¿se reemplaza por un CA nuevo con una entrada fuera de la ventana que siga cruzando el año (por ejemplo, `2026-12-31T21:50` → `2027-01-01T00:10`, 140 min, que hoy da `80`), más otro CA nocturno que también lo cruce, y el CA4 actual queda obsoleto? | Con la respuesta a PA-025, FR-01-005 CA4 sigue dando 20; no se reemplaza. | (pareja) | cerrada |
| PA-030 | Pantalla: ¿el cajero debe ver que se aplicó la tarifa nocturna (una línea aparte con su texto exacto en §3.0, que tocaría `index.html`), o basta con `Total: $60`? ¿Qué línea lleva el desglose de FR-02-009 cuando se construya? | Basta con `Total: $60`. Cuando se construya el desglose (FR-02-009, ahora FR-02-011), llevará una línea "Tarifa nocturna"; hoy no. | (pareja) | cerrada |
| PA-031 | ¿La tarifa nocturna aplica todos los días, incluidos los fines de semana y los días festivos? | A criterio de la pareja; se registra como supuesto (SUP-013: aplica todos los días). | (cliente: a criterio) / (pareja: SUP-013) | cerrada |
| PA-032 | Alcance del CR: ¿se actualiza también VISION-00 §2? ¿Se implementa como una tarea nueva (T-11) o reabriendo T-02? ¿Espera a que se cierren los [manual] de PA-019 (relacionado con PA-022)? | VISION-00 no cambia. Es una tarea nueva, T-11. No espera a los [manual]. | (pareja) | cerrada |

## 5. Decisiones
> ❓ **¿Qué opciones había para implementarlo y cuál eliges?**
> 💡 Tú decides; el agente puede proponer. Si la decisión es de arquitectura, abre un ADR.

| ID | Pregunta | Decisión | Justificación |
|---|---|---|---|
| D1 | ¿Dónde vive la regla nueva? | Dentro de `calcularDetalle`, como paso ⑨, después de la tarifa por bloques (⑧): si la estancia es nocturna y el total pasa de $60, el total es $60. | DD-008 (una sola fuente de la tarifa) y BR-013. Como es un tope, ponerlo después de ⑧ da el mínimo sin duplicar la fórmula, y ⑥ (boleto perdido) y ⑦ (tolerancia) ganan solos, como piden PA-026 y PA-027. → DD-022 |
| D2 | ¿Cómo se sabe la hora de la entrada sin depender de la zona horaria? | `validarCaptura` devuelve `{ minutos, minutoDiaEntrada }`, donde `minutoDiaEntrada` = hora × 60 + minuto de los campos ya validados. La estancia es nocturna si la entrada está en la ventana y m es menor que los minutos que faltan para la primera 08:00: 480 − minuto del día si la entrada es antes de las 08:00, y 1440 − minuto del día + 480 si no. | Conserva DD-006: no usa `Date` local, así que el resultado es el mismo en Codespaces (UTC) y en una PC local. Comprobado con `TZ` = UTC, America/Mexico_City, Asia/Tokyo y Pacific/Kiritimati. Alternativa descartada: `new Date(texto).getHours()`. → DD-021 |
| D3 | ¿Qué claves se agregan a CONFIG? | `NOCTURNA_INICIO_MIN` = 1320 (22:00, inclusive), `NOCTURNA_FIN_MIN` = 360 (06:00, exclusivo), `NOCTURNA_SALIDA_MIN` = 480 (08:00, exclusivo) y `NOCTURNA_TOPE_PESOS` = 60. Los 60 min por hora y los 1440 min por día son hechos del calendario, no reglas, y van junto a `MS_POR_MINUTO`. | AGENTS.md: ningún número de las reglas fuera de `CONFIG`. DD-009: sigue congelado a fondo. |
| D4 | ¿Qué significa el campo `nocturna` del detalle (§4.2)? | Vale `true` solo cuando el tope **bajó** el total, y entonces `bloquesCompletos` y `costoUltimoBloque` valen 0. Si la tarifa normal ya es de $60 o menos, `nocturna` vale `false` y el detalle es el normal. | Así, el desglose futuro (FR-02-011) no muestra "Tarifa nocturna: $60" junto a un total de $20. |
| D5 | ¿Se modifica FR-01-006? | No. Su texto ya cubre el caso ("sin importar el tiempo"; gana sobre "la tarifa y el tope"). Sí se modifica BR-006 (pasa a BR-012), porque enumeraba "BR-001 a BR-005" y no nombraba la regla nueva. | Evita cambiar el ID de un FR Must con sus 3 CA en PASS cuando su comportamiento no cambia. La interacción queda probada en FR-01-008 CA9. |
| D6 | ¿Cambia `index.html`? | No (PA-030). `presentarCobro` sigue devolviendo solo F-01. | No hay CA [manual] nuevos. Recomendado: que la pareja vea `Total: $60` en el navegador con la captura de FR-01-008 CA1. |
| D7 | Hallazgo al probar: el borde 05:59/06:00 de PA-023 no cambia el total. | Se implementa tal como lo respondió el cliente (`NOCTURNA_FIN_MIN` = 360, exclusivo), sin un CA propio. | Si el auto entra a las 05:45 o después, la estancia más larga antes de las 08:00 dura a lo más 134 min, y con eso la tarifa normal ya es de $60 o menos: el tope nunca baja el total. Lo confirmó una mutación (`<` → `<=` en `NOCTURNA_FIN_MIN`), que dio 0 FAIL. Los bordes que sí cambian el total tienen su CA: 21:59/22:00 (CA1, CA2) y 07:59/08:00 (CA1, CA4). |
| D8 | ¿Cómo entra la tarea? | Como T-11 en SDD-01 §6 (PA-032). Después de T-11 se repite la parte automática de T-10 (todas las pruebas y la revisión de seguridad), según la regla de §6. | La pareja eligió una tarea nueva en lugar de reabrir T-02. |

## 6. Aprobación
> ❓ **¿Quién aprueba, cuándo y qué versiones salen de este CR?**

| Campo | Valor |
|---|---|
| Decisión | aprobado |
| Aprobó | La pareja (B), con las reglas que respondió el cliente (PA-023..028 y PA-031) |
| Fecha | 2026-11-16 |
| SRS-01 pasa a | v1.2 |
| SDD-01 pasa a | v1.1 |

## 7. Implementación y verificación
> ❓ **¿Qué tareas se ejecutaron y qué CA quedaron en PASS, incluidos los anteriores que el cambio podía romper?**
> 💡 Condiciones para cerrar el CR (`verificado`): **todas** las pruebas vuelven a pasar (`node pruebas.js`), la revisión de seguridad está registrada en BITACORA §3 y cada CA verificado tiene su línea en BITACORA §2.

Se ejecutó T-11 (SDD-01 v1.1 §6) el 2026-11-16 18:33, y después la parte automática de T-10 (todas las pruebas y la revisión de seguridad). Node v22.11.0.

| Tarea | CA | Resultado | Evidencia |
|---|---|---|---|
| T-11 | Pruebas primero | — | Con las 13 pruebas nuevas y antes de implementar: 70 PASS / 5 FAIL, código 1. Fallaron FR-01-008 CA1, CA3, CA11, CA12 y `SDD-01 §4.4 valores de CONFIG`. |
| T-11 | FR-01-008 CA1–CA12 | PASS | `node pruebas.js` → `PASS  FR-01-008 CA1` … `CA12`. Una fila por CA en BITACORA §2. |
| T-11 | FR-01-005 CA4 (en conflicto según §4.1) | PASS | Sigue devolviendo `20` (PA-029). |
| T-11 | Todos los CA automáticos anteriores (§4.1, fila Verificación) | PASS | Las 62 pruebas de T-01 a T-10 siguen en PASS. |
| T-11 | `SDD-01 §4.4 valores de CONFIG`, DD-009 | PASS | Las 4 claves `NOCTURNA_*` tienen los valores de §4.4, y CONFIG sigue congelado a fondo. |
| T-11 | DD-021 (zona horaria) | PASS | Prueba `CR-001 DD-021 …`. El mismo resultado, 75 / 0, con 4 valores de `TZ`. |
| T-11 | Las pruebas detectan defectos | PASS | 4 de 5 mutaciones dan FAIL. La del borde de las 06:00 da 0 FAIL, que es lo esperado (D7). |
| T-10 (repetición) | NFR-001, NFR-004, NFR-005 | PASS | **75 PASS / 0 FAIL, código 0.** NFR-004: 0.007 ms. NFR-005: `index.html:0`, `logica.js:0`. |
| T-10 (repetición) | Seguridad: ASVS 2.2.1, 1.2.1 y 1.3.2 | PASS | Sin hallazgos. Está registrada en BITACORA §3, filas de CR-001. `index.html` no cambió. |
| — | CA [manual] | PENDIENTE-HUMANO | Este CR no tiene CA [manual] nuevos. Siguen pendientes los 7 de PA-019. Recomendado: ver `Total: $60` en el navegador con la captura de FR-01-008 CA1. |
| — | Auditoría | PASS | `python auditoria/verificar_trazabilidad.py .` → código 0 y 0 hallazgos críticos. CR-001 aparece en el historial de SRS-01 y en SDD-01, y no cita ningún FR inexistente. |

**Estado:** `implementado`. Ya se cumplen las condiciones automáticas para `verificado`. El paso a `verificado` lo decide la pareja (por ejemplo, después de ver `Total: $60` en el navegador).

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
