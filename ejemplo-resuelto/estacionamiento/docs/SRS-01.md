---
id: SRS-01
tipo: SRS
titulo: Requisitos de Cobro del estacionamiento
estado: aprobado
version: 1.2
autor: Pareja del ejemplo (A y B)
fecha: 2026-11-16
depende_de: [VISION-00]
trazabilidad:
  origen: [VISION-00, ENUNCIADO-01, CR-001]
  afecta: [SDD-01]
---

# SRS-01 — Requisitos de Cobro del estacionamiento

## 1. Glosario
| Término | Definición |
|---|---|
| Cajero | Único usuario. Captura los datos y lee el resultado. |
| Captura | Los 3 datos que da el cajero: fecha y hora de entrada, fecha y hora de salida, y si el boleto se perdió. |
| Fecha y hora | Texto con el formato exacto `AAAA-MM-DDTHH:MM` en hora local, con precisión de minutos. |
| Minutos de estancia (m) | Diferencia en minutos entre la salida y la entrada, según la hora de reloj capturada (SUP-001). |
| Tolerancia | Estancia completa de 0 a 15 minutos, inclusive. Se cobra $0. Aplica solo a la estancia completa, nunca a un bloque. |
| Bloque de 24 h | Cada periodo de 1440 minutos contado desde la entrada. No es un día de calendario. |
| Bloque final incompleto | Los minutos que sobran después del último bloque de 24 h completo (r = m mod 1440). |
| Primera hora | Los minutos 1 a 60 de un bloque. Valen $20 en cuanto el bloque se cobra. |
| Fracción | Cada periodo de 15 minutos, o la parte iniciada de uno, después del minuto 60 de un bloque. Vale $10. |
| Tope por bloque | Máximo de $150 por cada bloque de 24 h. |
| Boleto perdido | Casilla que marca el cajero. Fija el total en $250. |
| Ventana nocturna | Horas de reloj de la entrada de 22:00 a 05:59, inclusive (BR-011, CR-001). |
| Tarifa nocturna | Tope de $60 al total cuando la entrada está en la ventana nocturna y la salida es anterior a la primera 08:00 después de la entrada (BR-011, CR-001). |
| Total | Monto que paga el auto, en pesos enteros, mayor o igual a 0. |
| Mensaje de error | Texto fijo M-nn (§3.0) que se muestra en lugar del total cuando la captura no es válida. |
| Zona de resultado | Parte de la pantalla donde aparecen el total, la estancia, el desglose o un mensaje de error. |

## 2. Áreas del sistema
| AA | Área |
|---|---|
| 01 | Reglas de cálculo del cobro (pareja) |
| 02 | Pantalla de la caseta (pareja) |
| 03 | Validación de datos y seguridad (pareja) |

## 3. Requisitos funcionales

### 3.0 Textos de la pantalla (pareja; propuestos por el chat y aprobados por la pareja)
| ID | Cuándo | Texto exacto |
|---|---|---|
| M-01 | Entrada no válida | `Captura una fecha y hora de entrada válida.` |
| M-02 | Salida no válida | `Captura una fecha y hora de salida válida.` |
| M-03 | Salida anterior a la entrada | `La salida no puede ser anterior a la entrada.` |
| M-04 | Estancia mayor a 30 días | `La estancia no puede ser mayor a 30 días.` |
| M-05 | Opciones no válidas | `Las opciones del cobro no son válidas.` |
| M-06 | Falla inesperada al calcular (pantalla) | `No se pudo calcular el cobro.` |
| F-01 | Total | `Total: $N` (N entero, sin separador de miles; SUP-009) |
| F-02 | Estancia | `Estancia: H h M min` (horas totales y minutos; SUP-010) |

Convención de los CA del área 01, salvo que el CA diga otra cosa:
- entrada `2026-11-16T10:00`, que está fuera de la ventana nocturna (los CA de FR-01-008 fijan su propia entrada);
- `opciones` = `{ boletoPerdido: false }`;
- "devuelve X" significa que `cobrar(entrada, salida, opciones)` devuelve el número X;
- "lanza M-nn" significa que lanza un `Error` cuyo mensaje es exactamente M-nn.

Los CA marcados **[manual]** se verifican en el navegador y se registran en la BITACORA (SUP-012). Todos los demás son automáticos en `node pruebas.js`.

### FR-01-001 — Tolerancia
- **Descripción:** Si m ≤ 15, el sistema cobra $0.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T10:15` (15 min), **cuando** se calcula, **entonces** devuelve `0`.
- **CA2 — Dado** salida `2026-11-16T10:00` (0 min, igual a la entrada), **cuando** se calcula, **entonces** devuelve `0`.
- **CA3 — Dado** salida `2026-11-16T10:16` (16 min), **cuando** se calcula, **entonces** devuelve `20`.

### FR-01-002 — Primera hora
- **Descripción:** Si m > 15, el sistema cobra desde el minuto 0: los minutos 1 a 60 valen $20.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T11:00` (60 min), **cuando** se calcula, **entonces** devuelve `20`.
- **CA2 — Dado** salida `2026-11-16T11:01` (61 min), **cuando** se calcula, **entonces** devuelve `30`.

### FR-01-003 — Fracciones de 15 minutos
- **Descripción:** Después del minuto 60 de un bloque, el sistema cobra $10 por cada fracción de 15 minutos. Una fracción iniciada se cobra completa.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T11:15` (75 min), **cuando** se calcula, **entonces** devuelve `30`.
- **CA2 — Dado** salida `2026-11-16T11:16` (76 min), **cuando** se calcula, **entonces** devuelve `40`.
- **CA3 — Dado** salida `2026-11-16T11:30` (90 min), **cuando** se calcula, **entonces** devuelve `40`.
- **CA4 — Dado** salida `2026-11-16T14:00` (240 min), **cuando** se calcula, **entonces** devuelve `140`.

### FR-01-004 — Tope de $150 por bloque de 24 h
- **Descripción:** El cobro de un bloque nunca pasa de $150.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T14:01` (241 min), **cuando** se calcula, **entonces** devuelve `150`.
- **CA2 — Dado** salida `2026-11-17T10:00` (1440 min, un bloque exacto), **cuando** se calcula, **entonces** devuelve `150`.

### FR-01-005 — Varios bloques de 24 h
- **Descripción:**
  - Cada bloque de 24 h completo cuesta $150.
  - El bloque final incompleto se cobra con la tarifa completa (primera hora, fracciones y tope), aunque dure pocos minutos.
  - El bloque final no tiene tolerancia.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-17T11:00` (25 h = 1500 min), **cuando** se calcula, **entonces** devuelve `170`.
- **CA2 — Dado** salida `2026-11-17T10:05` (1445 min; el bloque final dura 5 min), **cuando** se calcula, **entonces** devuelve `170`.
- **CA3 — Dado** salida `2026-11-18T10:00` (2880 min, dos bloques exactos), **cuando** se calcula, **entonces** devuelve `300`.
- **CA4 — Dado** entrada `2026-12-31T23:50` y salida `2027-01-01T00:10` (20 min, con cambio de año), **cuando** se calcula, **entonces** devuelve `20`.

### FR-01-006 — Boleto perdido
- **Descripción:** Con `boletoPerdido: true` y una captura válida, el sistema cobra $250 fijos sin importar el tiempo. Esta regla gana sobre la tolerancia, la tarifa y el tope. Las validaciones de FR-03 van antes.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T10:10` (10 min) y `boletoPerdido: true`, **cuando** se calcula, **entonces** devuelve `250`.
- **CA2 — Dado** salida `2026-11-19T10:00` (3 bloques; sin pérdida pagaría $450) y `boletoPerdido: true`, **cuando** se calcula, **entonces** devuelve `250`.
- **CA3 — Dado** salida `2026-11-16T09:59` y `boletoPerdido: true`, **cuando** se calcula, **entonces** lanza M-03.

### FR-01-007 — Contrato de `cobrar`
- **Descripción:**
  - `logica.js` define la función global `cobrar(entrada, salida, opciones)`.
  - Con una captura válida, devuelve el total como número entero ≥ 0.
  - Con una captura no válida, lanza un `Error` y no devuelve nada.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T11:20` (80 min), **cuando** se calcula, **entonces** devuelve el número `40`: de tipo número, entero, no el texto `"40"`.
- **CA2 — Dado** entrada `"hola"`, **cuando** se calcula, **entonces** lo lanzado es una instancia de `Error` y no se devuelve ningún valor.

### FR-01-008 — Tarifa nocturna
- **Descripción:**
  - Si la hora de reloj de la entrada está entre 22:00 y 05:59, inclusive, y la salida es anterior a la primera 08:00 después de la entrada, el total es el menor entre la tarifa por tiempo (FR-01-002 a FR-01-005) y $60 (BR-011).
  - Salir a las 08:00 exactas, o después, ya no es nocturna: se cobra la tarifa normal completa desde la entrada.
  - La tolerancia (FR-01-001), la salida igual a la entrada (BR-008) y el boleto perdido (FR-01-006) ganan sobre la tarifa nocturna (BR-012, BR-013).
  - Aplica todos los días (SUP-013).
- **Prioridad:** Must
- **Decidió:** (cliente: PA-023..028) / (pareja: PA-029, PA-030; SUP-013)
- **Origen:** CR-001
- **CA1 — Dado** entrada `2026-11-16T22:00` y salida `2026-11-17T07:59` (599 min; la tarifa normal daría 150), **cuando** se calcula, **entonces** devuelve `60`.
- **CA2 — Dado** entrada `2026-11-16T21:59` y salida `2026-11-17T07:59` (fuera de la ventana), **cuando** se calcula, **entonces** devuelve `150`.
- **CA3 — Dado** entrada `2026-11-17T05:00` y salida `2026-11-17T07:59` (madrugada: el límite es las 08:00 del mismo día; la tarifa normal daría 100), **cuando** se calcula, **entonces** devuelve `60`.
- **CA4 — Dado** entrada `2026-11-16T22:00` y salida `2026-11-17T08:00` (08:00 exactas), **cuando** se calcula, **entonces** devuelve `150`.
- **CA5 — Dado** entrada `2026-11-16T23:00` y salida `2026-11-18T07:00` (no es la primera 08:00), **cuando** se calcula, **entonces** devuelve `300`.
- **CA6 — Dado** entrada `2026-11-17T00:00` y salida `2026-11-17T01:45` (105 min; la tarifa normal, 50, es menor que el tope), **cuando** se calcula, **entonces** devuelve `50`.
- **CA7 — Dado** entrada `2026-11-16T23:00` y salida `2026-11-16T23:10` (10 min, tolerancia), **cuando** se calcula, **entonces** devuelve `0`.
- **CA8 — Dado** entrada y salida `2026-11-16T23:00` (0 min), **cuando** se calcula, **entonces** devuelve `0`.
- **CA9 — Dado** entrada y salida `2026-11-17T03:00` y `boletoPerdido: true`, **cuando** se calcula, **entonces** devuelve `250`.
- **CA10 — Dado** entrada `2026-11-16T23:00` y salida `2026-11-17T08:30` (570 min), **cuando** se calcula, **entonces** devuelve `150`.
- **CA11 — Dado** entrada `2026-12-31T22:00` y salida `2027-01-01T07:00` (540 min, con cambio de año), **cuando** se calcula, **entonces** devuelve `60`.
- **CA12 — Dado** entrada `2026-11-16T22:00`, salida `2026-11-17T07:59` y la casilla desmarcada, **cuando** se llama a `presentarCobro`, **entonces** devuelve `{ estado: "total", total: "Total: $60" }`.

### FR-02-001 — Pantalla de captura
- **Descripción:** La pantalla, en español, tiene:
  - 2 campos de fecha y hora con las etiquetas visibles "Entrada" y "Salida";
  - una casilla "Boleto perdido";
  - un botón "Calcular";
  - una zona de resultado.
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 [manual] — Dado** la pantalla recién abierta, **cuando** el cajero la ve, **entonces** aparecen los 4 controles con sus etiquetas visibles, la casilla desmarcada y la zona de resultado vacía.
- **CA2 [manual] — Dado** la pantalla recién abierta, **cuando** el cajero la ve, **entonces** Entrada y Salida están vacíos y no se llenan con la hora del reloj.

### FR-02-002 — Mostrar el total
- **Descripción:** Al pulsar "Calcular", la pantalla pasa los valores de los campos y de la casilla a `cobrar` y muestra el total con el formato F-01.
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 — Dado** Entrada `2026-11-16T10:00`, Salida `2026-11-16T11:20` y la casilla desmarcada, **cuando** pulsa "Calcular", **entonces** la zona muestra `Total: $40`.
- **CA2 — Dado** Entrada `2026-11-16T10:00`, Salida `2026-11-16T10:10` y la casilla marcada, **cuando** pulsa "Calcular", **entonces** la zona muestra `Total: $250`.
- **CA3 — Dado** Entrada `2026-11-16T10:00` y Salida `2026-12-16T10:00` (30 días), **cuando** pulsa "Calcular", **entonces** la zona muestra `Total: $4500`.

### FR-02-003 — Mostrar el error
- **Descripción:**
  - Si `cobrar` lanza un `Error`, la zona de resultado muestra su mensaje y ningún total.
  - La pantalla no valida por su cuenta: le pasa a `cobrar` los textos tal como están, incluso vacíos.
  - Si lo lanzado no es un `Error`, muestra M-06 (SUP-011).
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 — Dado** Entrada vacía y Salida `2026-11-16T11:00`, **cuando** pulsa "Calcular", **entonces** la zona muestra M-01 y ningún total.
- **CA2 [manual] — Dado** que la zona muestra `Total: $40`, **cuando** el cajero cambia Salida a `2026-11-16T09:00` y pulsa "Calcular", **entonces** la zona muestra M-03 y ya no muestra `Total: $40`.

### FR-02-004 — Salida codificada
- **Descripción:** Todo lo que la pantalla muestra (total, estancia, desglose y mensajes) se inserta como texto plano y nunca se interpreta como HTML.
- **Prioridad:** Must
- **Decidió:** (cliente: ASVS 1.2.1) / (pareja: forma de verificar)
- **CA1 [manual] — Dado** que en DevTools el campo Entrada se cambia a `type="text"` y se captura `<img src=x onerror=alert(1)>`, **cuando** pulsa "Calcular", **entonces** la zona muestra M-01 como texto, no aparece ninguna alerta y no se agrega ninguna imagen.
- **CA2 — Dado** `index.html` y `logica.js`, **cuando** se buscan `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` y `eval`, **entonces** hay 0 apariciones.

### FR-02-005 — Tiempo de estancia
- **Descripción:** Junto al total, la pantalla muestra la estancia con el formato F-02. También la muestra con boleto perdido. No la muestra cuando hay error.
- **Prioridad:** Should
- **Decidió:** (pareja)
- **CA1 — Dado** Entrada `2026-11-16T10:00` y Salida `2026-11-16T11:20`, **cuando** pulsa "Calcular", **entonces** se muestra `Estancia: 1 h 20 min`.
- **CA2 — Dado** Entrada `2026-11-16T10:00` y Salida `2026-11-17T11:00`, **cuando** pulsa "Calcular", **entonces** se muestra `Estancia: 25 h 0 min`.
- **CA3 — Dado** Salida anterior a Entrada, **cuando** pulsa "Calcular", **entonces** se muestra M-03 y no se muestra ninguna estancia.

### FR-02-006 — Nuevo cobro
- **Descripción:** El botón "Nuevo cobro":
  - vacía Entrada y Salida;
  - desmarca la casilla;
  - vacía la zona de resultado;
  - deja el foco en Entrada.
- **Prioridad:** Should
- **Decidió:** (pareja)
- **CA1 [manual] — Dado** un total mostrado y la casilla marcada, **cuando** pulsa "Nuevo cobro", **entonces** los campos quedan vacíos, la casilla desmarcada, la zona vacía y el foco en Entrada.
- **CA2 [manual] — Dado** la pantalla ya vacía, **cuando** pulsa "Nuevo cobro", **entonces** sigue vacía y no aparece ningún mensaje.

### FR-02-007 — Operación con teclado
- **Descripción:**
  - Tab recorre los controles en este orden: Entrada → Salida → Boleto perdido → Calcular → Nuevo cobro.
  - Enter en cualquier campo equivale a pulsar "Calcular".
- **Prioridad:** Should
- **Decidió:** (pareja)
- **CA1 [manual] — Dado** el foco en Entrada, **cuando** pulsa Tab 4 veces, **entonces** el foco pasa en ese orden por Salida, Boleto perdido, Calcular y Nuevo cobro.
- **CA2 [manual] — Dado** Entrada `2026-11-16T10:00` y Salida `2026-11-16T11:20`, **cuando** pulsa Enter en Salida, **entonces** la zona muestra `Total: $40`.
- **CA3 [manual] — Dado** Entrada vacía, **cuando** pulsa Enter en Salida, **entonces** la zona muestra M-01.

### FR-02-008 — Anuncio a lectores de pantalla
- **Descripción:** Cada vez que cambia la zona de resultado, el lector de pantalla anuncia su contenido sin mover el foco.
- **Prioridad:** Could
- **Decidió:** (pareja)
- **CA1 [manual] — Dado** Narrador activo y datos válidos de 80 min, **cuando** pulsa "Calcular", **entonces** el lector anuncia "Total: $40" y el foco sigue en "Calcular".
- **CA2 [manual] — Dado** Narrador activo y Entrada vacía, **cuando** pulsa "Calcular", **entonces** el lector anuncia M-01.

### ~~FR-02-009~~ — Desglose del cobro (obsoleto)
- **Estado:** obsoleto. Lo reemplaza FR-02-011 (CR-001), que agrega la línea de la tarifa nocturna.
- **Descripción:** Debajo del total, la pantalla muestra cómo se formó, con estas líneas:
  - `Bloques de 24 h completos: n × $150`
  - `Último bloque: $X`
  - `Tolerancia: $0`
  - `Boleto perdido: $250`

  Solo aparecen las líneas que aplican.
- **Prioridad:** Could
- **Decidió:** (pareja)
- **CA1 — Dado** una estancia de 1500 min, **cuando** pulsa "Calcular", **entonces** se muestran `Bloques de 24 h completos: 1 × $150`, `Último bloque: $20` y `Total: $170`.
- **CA2 — Dado** 10 min con la casilla marcada, **cuando** pulsa "Calcular", **entonces** se muestran solo `Boleto perdido: $250` y `Total: $250`.

### FR-02-011 — Desglose del cobro, con tarifa nocturna
- **Descripción:** Reemplaza a FR-02-009. Debajo del total, la pantalla muestra cómo se formó, con estas líneas:
  - `Bloques de 24 h completos: n × $150`
  - `Último bloque: $X`
  - `Tolerancia: $0`
  - `Boleto perdido: $250`
  - `Tarifa nocturna: $60`

  Solo aparecen las líneas que aplican. `Tarifa nocturna: $60` aparece sola, y solo cuando el tope de BR-011 bajó el total.
- **Prioridad:** Could
- **Decidió:** (pareja: PA-030)
- **Origen:** CR-001
- **CA1 — Dado** una estancia de 1500 min, **cuando** pulsa "Calcular", **entonces** se muestran `Bloques de 24 h completos: 1 × $150`, `Último bloque: $20` y `Total: $170`.
- **CA2 — Dado** 10 min con la casilla marcada, **cuando** pulsa "Calcular", **entonces** se muestran solo `Boleto perdido: $250` y `Total: $250`.
- **CA3 — Dado** Entrada `2026-11-16T22:00` y Salida `2026-11-17T07:59`, **cuando** pulsa "Calcular", **entonces** se muestran solo `Tarifa nocturna: $60` y `Total: $60`.
- **CA4 — Dado** Entrada `2026-11-17T00:00` y Salida `2026-11-17T01:45`, **cuando** pulsa "Calcular", **entonces** se muestran solo `Último bloque: $50` y `Total: $50`.

### FR-02-010 — Borrar el resultado al editar
- **Descripción:** En cuanto el cajero cambia Entrada, Salida o la casilla, la zona de resultado se vacía. Así no queda visible un total que ya no corresponde a la captura.
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 [manual] — Dado** que la zona muestra `Total: $40`, **cuando** el cajero cambia Salida, **entonces** la zona queda vacía.
- **CA2 [manual] — Dado** que la zona muestra M-03, **cuando** el cajero marca la casilla, **entonces** la zona queda vacía.
- **CA3 [manual] — Dado** la zona vacía, **cuando** el cajero edita Entrada, **entonces** la zona sigue vacía y no aparece ningún mensaje.

### FR-03-001 — Formato de entrada y salida
- **Descripción:** `entrada` y `salida` deben cumplir todo lo siguiente:
  - ser texto con el patrón exacto `AAAA-MM-DDTHH:MM`;
  - año de 2000 a 2099 (SUP-005);
  - mes de 01 a 12;
  - un día que exista en ese mes, contando los bisiestos;
  - hora de 00 a 23 y minuto de 00 a 59.

  Si no se cumple, lanza M-01 (entrada) o M-02 (salida). La entrada se valida primero.
- **Prioridad:** Must
- **Decidió:** (cliente: ASVS 2.2.1) / (pareja: validación estricta)
- **CA1 — Dado** entrada `2028-02-29T10:00` y salida `2028-02-29T11:00` (año bisiesto), **cuando** se calcula, **entonces** devuelve `20`.
- **CA2 — Dado** entrada `2026-02-30T10:00`, **cuando** se calcula, **entonces** lanza M-01.
- **CA3 — Dado** entrada `2026-11-16 10:00` (con espacio en lugar de `T`), **cuando** se calcula, **entonces** lanza M-01.
- **CA4 — Dado** entrada `2026-11-16T10:00:00` (con segundos), **cuando** se calcula, **entonces** lanza M-01.
- **CA5 — Dado** entrada `""`, **cuando** se calcula, **entonces** lanza M-01.
- **CA6 — Dado** entrada igual al número `1763287200000`, **cuando** se calcula, **entonces** lanza M-01.
- **CA7 — Dado** entrada `1999-12-31T23:59`, **cuando** se calcula, **entonces** lanza M-01.
- **CA8 — Dado** salida `2026-11-16T24:00`, **cuando** se calcula, **entonces** lanza M-02.
- **CA9 — Dado** salida `2027-02-29T10:00` (año no bisiesto), **cuando** se calcula, **entonces** lanza M-02.
- **CA10 — Dado** entrada `""` y salida `""`, **cuando** se calcula, **entonces** lanza M-01, porque la entrada va primero.

### FR-03-002 — Opciones
- **Descripción:** `opciones` es obligatorio. Debe ser un objeto (no `null`) con la propiedad `boletoPerdido` igual a `true` o `false` exactamente. Si no se cumple, lanza M-05. Las demás propiedades se ignoran (SUP-007).
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 — Dado** salida `2026-11-16T11:20` y `opciones` = `{ boletoPerdido: false, extra: 1 }`, **cuando** se calcula, **entonces** devuelve `40`.
- **CA2 — Dado** que se llama sin `opciones`, **cuando** se calcula, **entonces** lanza M-05.
- **CA3 — Dado** `opciones` = `null`, **cuando** se calcula, **entonces** lanza M-05.
- **CA4 — Dado** `opciones` = `{}`, **cuando** se calcula, **entonces** lanza M-05.
- **CA5 — Dado** `opciones` = `{ boletoPerdido: "sí" }`, **cuando** se calcula, **entonces** lanza M-05.
- **CA6 — Dado** `opciones` = `{ boletoPerdido: 1 }`, **cuando** se calcula, **entonces** lanza M-05.
- **CA7 — Dado** entrada `""` y `opciones` = `null`, **cuando** se calcula, **entonces** lanza M-01, porque la entrada va primero.

### FR-03-003 — Salida anterior a la entrada
- **Descripción:** Si la salida es anterior a la entrada, lanza M-03. Esta validación va antes que la regla del boleto perdido.
- **Prioridad:** Must
- **Decidió:** (cliente)
- **CA1 — Dado** salida `2026-11-16T10:00` (igual a la entrada), **cuando** se calcula, **entonces** devuelve `0`.
- **CA2 — Dado** salida `2026-11-16T09:59`, **cuando** se calcula, **entonces** lanza M-03.
- **CA3 — Dado** salida `2026-11-16T09:59` y `boletoPerdido: true`, **cuando** se calcula, **entonces** lanza M-03 y no devuelve `250`.

### FR-03-004 — Estancia máxima
- **Descripción:** Si m > 43 200 (30 días), lanza M-04. Va antes que la regla del boleto perdido (SUP-003, SUP-006).
- **Prioridad:** Must
- **Decidió:** (pareja; el cliente lo dejó a criterio)
- **CA1 — Dado** salida `2026-12-16T10:00` (43 200 min), **cuando** se calcula, **entonces** devuelve `4500`.
- **CA2 — Dado** salida `2026-12-16T10:01` (43 201 min), **cuando** se calcula, **entonces** lanza M-04.
- **CA3 — Dado** salida `2026-12-16T10:01` y `boletoPerdido: true`, **cuando** se calcula, **entonces** lanza M-04.

### FR-03-005 — Los mensajes no repiten lo capturado
- **Descripción:** El mensaje de error es siempre uno de los textos fijos M-01 a M-05. Nunca incluye el valor que se capturó.
- **Prioridad:** Must
- **Decidió:** (pareja)
- **CA1 — Dado** entrada `<img src=x onerror=alert(1)>`, **cuando** se calcula, **entonces** el mensaje lanzado es exactamente M-01 y no contiene el carácter `<`.
- **CA2 — Dado** salida `<script>alert(1)</script>`, **cuando** se calcula, **entonces** el mensaje lanzado es exactamente M-02.

## 4. Reglas del negocio (BR)
| ID | Regla | Decidió |
|---|---|---|
| BR-001 | Si m ≤ 15, el total es $0 (tolerancia). La tolerancia aplica solo a la estancia completa. | (cliente) |
| BR-002 | Si m > 15, se cobra desde el minuto 0. La primera hora de cada bloque vale $20. | (cliente) |
| BR-003 | Después del minuto 60 de un bloque, cada fracción de 15 min, iniciada o completa, vale $10. | (cliente) |
| BR-004 | La estancia se divide en bloques de 1440 min contados desde la entrada. Cada bloque se cobra por separado, con la tarifa completa y un tope de $150. | (cliente) |
| BR-005 | El bloque final incompleto se cobra con la tarifa completa aunque dure pocos minutos, y no tiene tolerancia. | (cliente) |
| ~~BR-006~~ | ~~Con boleto perdido, el total es $250 fijos y gana sobre BR-001 a BR-005.~~ **Obsoleto** (CR-001): lo reemplaza BR-012. | (cliente) |
| BR-007 | Si la salida es anterior a la entrada, es un error. Se valida antes de BR-006. | (cliente) |
| BR-008 | Si la salida es igual a la entrada, el total es $0. | (cliente) |
| BR-009 | Si la estancia pasa de 30 días (43 200 min), es un error. Se valida antes de BR-006. | (pareja; el cliente lo dejó a criterio) |
| ~~BR-010~~ | ~~Orden de evaluación: ① formato de la entrada, ② formato de la salida, ③ opciones, ④ salida anterior a la entrada, ⑤ estancia máxima, ⑥ boleto perdido, ⑦ tolerancia, ⑧ tarifa por bloques.~~ **Obsoleto** (CR-001): lo reemplaza BR-013. | (cliente: ④ antes de ⑥) / (pareja: el resto, SUP-006) |
| BR-011 | Tarifa nocturna: si la hora de reloj de la entrada está entre 22:00 y 05:59, inclusive, y la salida es anterior a la primera 08:00 después de la entrada, el total es el menor entre la tarifa por tiempo (BR-002 a BR-005) y $60. Con la salida a las 08:00 o después, se cobra la tarifa normal completa desde la entrada. Origen: CR-001. | (cliente: PA-023..025, PA-028) |
| BR-012 | Con boleto perdido, el total es $250 fijos y gana sobre BR-001 a BR-005 y sobre BR-011. Reemplaza a BR-006. Origen: CR-001. | (cliente: PA-027) |
| BR-013 | Orden de evaluación: ① formato de la entrada, ② formato de la salida, ③ opciones, ④ salida anterior a la entrada, ⑤ estancia máxima, ⑥ boleto perdido, ⑦ tolerancia, ⑧ tarifa por bloques, ⑨ tope nocturno (BR-011). Reemplaza a BR-010. Origen: CR-001. | (cliente: ④ antes de ⑥; ⑥ y ⑦ antes de ⑨, PA-026 y PA-027) / (pareja: el resto, SUP-006) |

Fórmula de referencia, cuando m > 15 y no hay boleto perdido (cliente):
- n = número de bloques completos = parte entera de m / 1440
- r = minutos restantes = m − n × 1440
- costo(0) = 0
- costo(r) = mínimo(150, 20 + 10 × f), donde f = techo((r − 60) / 15) si r > 60, y f = 0 en otro caso
- total = n × 150 + costo(r)
- si aplica la tarifa nocturna (BR-011): total = mínimo(total, 60) (CR-001)

Ejemplos que dio el cliente:

| m | Total |
|---|---|
| 15 | $0 |
| 16 | $20 |
| 60 | $20 |
| 61 | $30 |
| 75 | $30 |
| 76 | $40 |
| 90 | $40 |
| 1500 (25 h) | $170 |

## 5. Requisitos no funcionales (NFR), incluida la seguridad
| ID | Métrica | Umbral | Verificación |
|---|---|---|---|
| NFR-001 | CA automáticos que pasan con `node pruebas.js` en Node 18 o superior | 100 %, con código de salida 0 | Correr `node pruebas.js` y registrar el resultado en la BITACORA (pareja) |
| NFR-002 | Dependencias externas | 0: sin librerías, sin `npm` ni `package.json`; `pruebas.js` usa solo módulos nativos de Node | Revisión del repositorio (pareja) |
| NFR-003 | Funciona en `file://` (doble clic) y en la vista previa de Codespaces, en Chrome y Edge actuales | FR-02-001 a FR-02-003 en PASS en los 2 entornos | Prueba manual registrada en la BITACORA (pareja) |
| NFR-004 | Tiempo de una llamada a `cobrar` con m = 43 200 | Menos de 50 ms | Prueba automática que mide la llamada (pareja) |
| NFR-005 | Apariciones de `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` y `eval` en `index.html` y `logica.js` | 0 | Prueba automática en `pruebas.js` y revisión de seguridad (FR-02-004 CA2) (pareja) |
| NFR-006 | Validación de entradas según el negocio (ASVS 5.0 2.2.1, N1): capturas no válidas de FR-03-001 a FR-03-004 | 100 % rechazadas con un `Error` y su mensaje M-nn; ninguna devuelve un total | Pruebas automáticas de los CA de FR-03 (cliente) |
| NFR-007 | Codificación de salida (ASVS 5.0 1.2.1, N1): texto con `<img src=x onerror=alert(1)>` inyectado por DevTools | Se muestra como texto y no se ejecuta; los mensajes nunca contienen lo capturado | FR-02-004 CA1 [manual], FR-03-005 (automática) y NFR-005 (cliente) |

## 6. Supuestos
| ID | Supuesto | Etiqueta | Fuente / justificación |
|---|---|---|---|
| SUP-001 | La duración es la diferencia entre las 2 horas de reloj capturadas, sin ajuste por horario de verano. | [supuesto] | Decisión de la pareja. Falta la fuente citada sobre la eliminación del horario de verano en México. |
| SUP-002 | Con boleto perdido, la entrada sigue siendo obligatoria y válida. Si el cajero no la conoce, captura la misma fecha y hora que la salida. El campo sigue activo. | [supuesto] | El cliente lo dejó a criterio. Su regla de validar "salida anterior" antes del boleto perdido necesita una entrada. VISION-00 §1. Aprobado por la pareja. |
| SUP-003 | Estancia máxima: 30 días (43 200 min), inclusive. | [supuesto] | El cliente lo dejó a criterio. Acota la validación de rango (ASVS 2.2.1). Aprobado por la pareja. |
| SUP-004 | No se rechazan fechas futuras. | [supuesto] | El cliente lo dejó a criterio. Leer el reloj está fuera de alcance (VISION-00 §5) y haría que las pruebas no fueran repetibles. Aprobado por la pareja. |
| SUP-005 | Años válidos: 2000 a 2099. | [supuesto] | Acota qué es una "fecha real" y evita años de 2 dígitos o fechas absurdas. Aprobado por la pareja. |
| SUP-006 | Todas las validaciones van antes que el boleto perdido, en el orden de BR-010. | [supuesto] | El cliente solo fijó "salida anterior" antes del boleto perdido. El resto sigue la misma lógica. Aprobado por la pareja. |
| SUP-007 | Las propiedades extra de `opciones` se ignoran. | [supuesto] | Hace la validación tolerante con los datos que no se usan. Aprobado por la pareja. |
| SUP-008 | Los textos M-01 a M-06, F-01 y F-02 son los de §3.0. | [supuesto] | Propuestos por el chat y aprobados por la pareja. |
| SUP-009 | Montos sin separador de miles: `$4500`. | [supuesto] | La pareja fijó el formato `$150`. Aprobado por la pareja. |
| SUP-010 | La estancia se muestra en horas totales y minutos (`25 h 0 min`). También con boleto perdido. | [supuesto] | Es el formato más simple de leer y probar. Aprobado por la pareja. |
| SUP-011 | Si lo lanzado no es un `Error`, la pantalla muestra M-06. | [supuesto] | Ninguna falla deja la pantalla sin un mensaje. Aprobado por la pareja. |
| SUP-012 | Lo que solo existe en el navegador (los CA marcados [manual] y NFR-003) se verifica a mano y se registra en la BITACORA. Todo lo demás es automático en `node pruebas.js`, incluido el texto que produce la pantalla (SDD-01 DD-001). | [supuesto] | El cliente lo dejó a criterio (PA-007). Decidido por la pareja. |
| SUP-013 | La tarifa nocturna (BR-011) aplica todos los días, incluidos fines de semana y días festivos. La ventana se compara con la hora de reloj capturada (SUP-001). | [supuesto] | El cliente lo dejó a criterio (PA-031, CR-001). Decidido por la pareja. |

## 7. Preguntas abiertas
| ID | Pregunta | Respuesta | Quién respondió | Estado |
|---|---|---|---|---|
| PA-001 | ¿Exactamente 15 min paga $0? | Sí, hasta 15 min inclusive es gratis. | (cliente) | cerrada |
| PA-002 | ¿Desde cuándo cuenta la primera hora? | Desde el minuto 0: 16 a 60 min pagan $20 y 61 min paga $30. | (cliente) | cerrada |
| PA-003 | ¿La fracción iniciada se cobra completa? | Sí. 75 min = $30; 76 min = $40; 90 min = $40. | (cliente) | cerrada |
| PA-004 | ¿Cómo funciona el tope diario? | Bloques de 24 h desde la entrada, cada uno con la tarifa completa y tope de $150. El bloque final se cobra igual y sin tolerancia. 25 h = $170. | (cliente) | cerrada |
| PA-005 | ¿Cuánto se cobra con boleto perdido? | $250 fijos; gana sobre todo. La captura de la entrada queda a criterio (SUP-002). | (cliente) | cerrada |
| PA-006 | ¿Salida igual, salida anterior, estancia máxima, fechas futuras? | Igual = $0. Anterior = `Error`, que se valida antes del boleto perdido. Máxima y futuras a criterio (SUP-003, SUP-004). | (cliente) | cerrada |
| PA-007 | ¿Se aceptan CA verificados a mano para lo que solo existe en el navegador? | A criterio de la pareja: sí, con registro en la BITACORA (SUP-012). | (cliente) / (pareja) | cerrada |
| PA-023..032 | Preguntas de CR-001 (tarifa nocturna) | Respondidas en CR-001 §4.2: reglas del cliente (PA-023..028), PA-031 a criterio (SUP-013) y PA-029, PA-030 y PA-032 de la pareja. | (cliente) / (pareja) | cerrada |

## 8. Historial
| Versión | Fecha | Cambio | Origen |
|---|---|---|---|
| 0.1 | 2026-11-16 | Borrador inicial | VISION-00 |
| 0.9 | 2026-11-16 | Respuestas del cliente (PA-001 a PA-006) y de la pareja de la Fase 2. Pasa a en-revision. | Fase 2 |
| 1.0 | 2026-11-16 | Se agregan FR-02-010 y SUP-012. Se cierra PA-007. Se marcan [manual] los CA del navegador. La pareja aprueba los SUP y los textos. Aprobado. | Fase 3 |
| 1.1 | 2026-11-16 | FR-02-010 se confirma como Must. Decisión de la pareja antes de empezar a construir; desde esta versión, los cambios entran solo por CR. | Fase 4 |
| 1.2 | 2026-11-16 | Tarifa nocturna. Se agregan FR-01-008 (CA1–CA12), BR-011 y SUP-013, y los términos "Ventana nocturna" y "Tarifa nocturna" del glosario. BR-012 reemplaza a BR-006, BR-013 reemplaza a BR-010 y FR-02-011 reemplaza a FR-02-009; los 3 anteriores quedan **obsoletos**. Nota en la fórmula de §4. FR-01-005 CA4 no cambia (PA-029). VISION-00 no cambia (PA-032). | CR-001 |
