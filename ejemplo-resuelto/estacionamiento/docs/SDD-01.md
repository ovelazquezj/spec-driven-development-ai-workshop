---
id: SDD-01
tipo: SDD
titulo: Diseño de Cobro del estacionamiento
estado: aprobado
version: 1.1
autor: Pareja del ejemplo (A y B)
fecha: 2026-11-16
depende_de: [SRS-01]
srs_origen_version: 1.2
implementa: [FR-01-001, FR-01-002, FR-01-003, FR-01-004, FR-01-005, FR-01-006, FR-01-007, FR-01-008,
             FR-02-001, FR-02-002, FR-02-003, FR-02-004, FR-02-005, FR-02-006, FR-02-007, FR-02-008, FR-02-010, FR-02-011,
             FR-03-001, FR-03-002, FR-03-003, FR-03-004, FR-03-005]
trazabilidad:
  origen: [SRS-01, CR-001]
  afecta: [logica.js, index.html, pruebas.js, docs/BITACORA.md]
---

# SDD-01 — Diseño de Cobro del estacionamiento

## 1. Vista general
3 archivos. Las reglas y la presentación son puras y viven en `logica.js`. `index.html` solo toca la página. `pruebas.js` prueba `logica.js` con Node. (pareja: DD-001)

| Módulo | Archivo | Responsabilidad | FR que satisface |
|---|---|---|---|
| CONFIG | `logica.js` (global, congelado) | Todos los valores de las reglas y los mensajes M-01 a M-06. | Todos los de FR-01 y FR-03 |
| Validación | `logica.js` (privado) | Comprobar el tipo, el patrón, los rangos y el calendario de `entrada` y `salida`; comprobar `opciones`; aplicar el orden de BR-013; lanzar un `Error` con el mensaje fijo. | FR-03-001 a FR-03-005, FR-01-007 CA2 |
| Tiempo | `logica.js` (privado) | Convertir una fecha y hora ya validada a minutos absolutos con `Date.UTC`, y calcular m = salida − entrada. Dar el minuto del día de la entrada (hora × 60 + minuto) y decidir si la estancia es nocturna, sin `Date` local (DD-021). | FR-01-005 CA4, FR-01-008, FR-03-003, FR-03-004 (SUP-001) |
| Tarifa | `logica.js` (privado) | Calcular el detalle del cobro: boleto perdido, tolerancia, bloques completos, costo del último bloque con tope y tope nocturno (DD-022). | FR-01-001 a FR-01-006, FR-01-008 |
| API de cobro | `logica.js` (global `cobrar`) | Validar, calcular el detalle y devolver solo el total como número. | FR-01-007 y, a través de los módulos anteriores, FR-01 y FR-03 |
| Presentación | `logica.js` (global `presentarCobro`) | Con los textos de los campos y la casilla, devolver qué mostrar: estado, texto del total, de la estancia y del desglose, o un mensaje. Nunca lanza. | FR-02-002, FR-02-003, FR-02-005, FR-02-011 |
| Interfaz | `index.html` (`<script>` y `<style>` internos) | Formulario, eventos de envío, de reinicio y de edición, pintar la zona de resultado con `textContent`, foco y anuncio a lectores de pantalla. | FR-02-001, FR-02-004, FR-02-006, FR-02-007, FR-02-008, FR-02-010 y la parte visual de FR-02-002/003/005/011 |
| Pruebas | `pruebas.js` | Cargar `logica.js`, correr los CA automáticos nombrados por su ID, buscar las APIs prohibidas, medir NFR-004, imprimir el resumen y fijar el código de salida. | NFR-001, NFR-004, NFR-005, NFR-006 |

## 2. Estados u operaciones
Estados de la zona de resultado. Los campos pueden tener datos en cualquier estado. (pareja)

```text
[abrir] ─────────────────────────────► VACÍO
VACÍO         ── Calcular (válida) ──► TOTAL
VACÍO         ── Calcular (no válida) ► ERROR
TOTAL | ERROR ── Calcular ───────────► TOTAL | ERROR
TOTAL | ERROR ── editar campo/casilla ► VACÍO      (FR-02-010)
VACÍO         ── editar ─────────────► VACÍO, sin ningún mensaje
cualquiera    ── Nuevo cobro ─────────► VACÍO, con los campos vacíos, la casilla desmarcada y el foco en Entrada (FR-02-006)
```

| Estado | Contenido de la zona | Entra con | Sale con |
|---|---|---|---|
| VACÍO | Nada | Abrir la pantalla, "Nuevo cobro" o editar | "Calcular" |
| TOTAL | F-01. Desde T-05, también F-02. Desde T-09, también el desglose. | "Calcular" con una captura válida | "Calcular", editar o "Nuevo cobro" |
| ERROR | Un mensaje M-nn | "Calcular" con una captura no válida | "Calcular", editar o "Nuevo cobro" |

## 3. Flujo de una operación
1. El cajero pulsa "Calcular" o Enter, lo que envía el formulario. La interfaz cancela la recarga de la página. (DD-012)
2. La interfaz lee 3 valores: el texto de Entrada y el de Salida tal como están (pueden estar vacíos) y si la casilla está marcada. No valida nada. (FR-02-003)
3. La interfaz llama a `presentarCobro(entrada, salida, { boletoPerdido })`.
4. Validación, en el orden de BR-013:
   - ① formato de la entrada: si falla, M-01;
   - ② formato de la salida: si falla, M-02;
   - ③ opciones: si fallan, M-05;
   - ④ salida anterior a la entrada: M-03;
   - ⑤ m > `ESTANCIA_MAX_MIN`: M-04.

   El primer fallo lanza `Error(CONFIG.MENSAJES.x)`, con un mensaje fijo que no incluye nada de lo capturado. (FR-03, NFR-006)
5. Tiempo: con los campos ya validados, m = minutos(salida) − minutos(entrada), donde minutos se calcula con `Date.UTC(año, mes − 1, día, hora, minuto)` / 60 000. (DD-006) También da el minuto del día de la entrada, d = hora × 60 + minuto. (DD-021)
6. Tarifa, que produce el detalle interno (DD-008):
   - ⑥ con boleto perdido: total = `BOLETO_PERDIDO_PESOS`;
   - ⑦ si no, con m ≤ `TOLERANCIA_MIN`: total = 0;
   - ⑧ si no: n = parte entera de m / `BLOQUE_MIN`, r = m − n × `BLOQUE_MIN`, total = n × `TOPE_BLOQUE_PESOS` + costo(r), según la fórmula del SRS-01 §4;
   - ⑨ tope nocturno (BR-011, DD-022): la estancia es nocturna si d ≥ `NOCTURNA_INICIO_MIN` o d < `NOCTURNA_FIN_MIN`, y además m < los minutos que faltan para la primera 08:00 (`NOCTURNA_SALIDA_MIN` − d si d < `NOCTURNA_SALIDA_MIN`; si no, 1440 − d + `NOCTURNA_SALIDA_MIN`). Si es nocturna y el total de ⑧ pasa de `NOCTURNA_TOPE_PESOS`, el total es `NOCTURNA_TOPE_PESOS`.
7. Presentación:
   - Si todo salió bien, devuelve `{ estado: "total", total }`. Con T-05 se agrega `estancia` y con T-09, `desglose`.
   - Si se lanzó un `Error`, devuelve `{ estado: "error", mensaje: e.message }`.
   - Si se lanzó algo que no es un `Error`, devuelve `{ estado: "error", mensaje: M-06 }`. (DD-011)
8. La interfaz vacía la zona y crea un elemento por cada línea, con `createElement` y `textContent`. Nunca usa HTML. (DD-016, FR-02-004)
9. Desde T-08, la zona es una región `role="status"`, que el lector de pantalla anuncia sin mover el foco. (DD-017, FR-02-008)
10. No se registra nada: no hay persistencia (VISION-00 §5).

`cobrar` sigue los pasos 4 a 6 y devuelve solo el total. Ante cualquier fallo, deja pasar el `Error`.

## 4. Modelo de datos y CONFIG

### 4.1 Entradas
| Dato | Tipo | Origen |
|---|---|---|
| `entrada`, `salida` | texto `AAAA-MM-DDTHH:MM` (o cualquier valor, que se valida) | El `.value` de cada `datetime-local`, o quien llame a la función |
| `opciones` | `{ boletoPerdido: true \| false }` | El `.checked` de la casilla, o quien llame a la función |

### 4.2 Detalle interno (privado; lo producen Tiempo y Tarifa)
| Campo | Tipo | Significado |
|---|---|---|
| `minutos` | entero de 0 a 43 200 | m |
| `boletoPerdido` | booleano | Si se aplicó BR-012 |
| `tolerancia` | booleano | Si se aplicó BR-001 (no aplica si hubo boleto perdido) |
| `nocturna` | booleano | Si el tope de BR-011 bajó el total (paso ⑨). Vale `false` si la tarifa normal ya era de $60 o menos. (CR-001) |
| `bloquesCompletos` | entero ≥ 0 | n (0 si hubo boleto perdido, tolerancia o tarifa nocturna) |
| `costoUltimoBloque` | entero de 0 a 150 | costo(r) (0 si hubo boleto perdido, tolerancia o tarifa nocturna) |
| `total` | entero ≥ 0 | Lo que devuelve `cobrar` |

### 4.3 Salida de `presentarCobro`
| Estado | Campos | Ejemplo |
|---|---|---|
| `"total"` | `total` (F-01). Desde T-05, `estancia` (F-02). Desde T-09, `desglose` (lista de textos). | `{ estado: "total", total: "Total: $170", estancia: "Estancia: 25 h 0 min", desglose: ["Bloques de 24 h completos: 1 × $150", "Último bloque: $20"] }` |
| `"error"` | `mensaje` (M-01 a M-06) | `{ estado: "error", mensaje: "La salida no puede ser anterior a la entrada." }` |

Reglas del desglose (FR-02-011, que reemplaza a FR-02-009 por CR-001):
- Con boleto perdido: solo `Boleto perdido: $250`.
- Con tolerancia: solo `Tolerancia: $0`.
- Con tarifa nocturna (`nocturna` = `true`): solo `Tarifa nocturna: $60`.
- En los demás casos:
  - `Bloques de 24 h completos: n × $150` si n > 0;
  - `Último bloque: $X` si r > 0.

### 4.4 CONFIG
Es global y está congelado a fondo: `CONFIG` y `CONFIG.MENSAJES`. (pareja: DD-009) Es el único lugar con números o textos de las reglas.

| Clave | Valor | Regla |
|---|---|---|
| `TOLERANCIA_MIN` | 15 | BR-001 |
| `PRIMERA_HORA_MIN` | 60 | BR-002 |
| `PRIMERA_HORA_PESOS` | 20 | BR-002 |
| `FRACCION_MIN` | 15 | BR-003 |
| `FRACCION_PESOS` | 10 | BR-003 |
| `BLOQUE_MIN` | 1440 | BR-004 |
| `TOPE_BLOQUE_PESOS` | 150 | BR-004 |
| `BOLETO_PERDIDO_PESOS` | 250 | BR-012 |
| `ESTANCIA_MAX_MIN` | 43200 | BR-009, SUP-003 |
| `ANIO_MIN` | 2000 | SUP-005 |
| `ANIO_MAX` | 2099 | SUP-005 |
| `NOCTURNA_INICIO_MIN` | 1320 (22:00, inclusive) | BR-011, CR-001 |
| `NOCTURNA_FIN_MIN` | 360 (06:00, exclusivo: 05:59 sí cuenta) | BR-011, CR-001 |
| `NOCTURNA_SALIDA_MIN` | 480 (08:00, exclusivo: salir a las 08:00 ya no es nocturna) | BR-011, CR-001 |
| `NOCTURNA_TOPE_PESOS` | 60 | BR-011, CR-001 |
| `MENSAJES.ENTRADA` | `Captura una fecha y hora de entrada válida.` | M-01 |
| `MENSAJES.SALIDA` | `Captura una fecha y hora de salida válida.` | M-02 |
| `MENSAJES.ORDEN` | `La salida no puede ser anterior a la entrada.` | M-03 |
| `MENSAJES.MAXIMO` | `La estancia no puede ser mayor a 30 días.` | M-04 |
| `MENSAJES.OPCIONES` | `Las opciones del cobro no son válidas.` | M-05 |
| `MENSAJES.INESPERADO` | `No se pudo calcular el cobro.` | M-06 |

Los minutos por hora (60) y por día (1440) son hechos del calendario, no reglas: viven junto a `MS_POR_MINUTO` en `logica.js` (CR-001 D3). Los formatos F-01 y F-02 y las etiquetas del desglose no son valores de las reglas. Viven en `presentarCobro`, según SRS-01 §3.0. (DD-018)

## 5. Decisiones de diseño
| ID | Decisión | Satisface | Alternativa descartada | Decidió | ADR |
|---|---|---|---|---|---|
| DD-001 | Las reglas, la validación y la presentación son funciones puras en `logica.js`. `index.html` solo lee, llama y pinta. | FR-02-002/003/005/009, NFR-001, SUP-012 | Lógica de presentación en `index.html`, que solo se podría verificar a mano | (pareja) | — |
| DD-002 | `logica.js` es un bloque autoejecutable. Solo `CONFIG`, `cobrar` y `presentarCobro` son globales; los auxiliares son privados. | FR-01-007 | Todas las funciones globales | (pareja) | — |
| DD-003 | Los 3 globales se declaran con `var` en el nivel superior (no `const` ni `let`), para que sean propiedades del objeto global en el navegador y en Node. | FR-01-007, DD-004 | `const` de nivel superior: no queda como propiedad de `globalThis` | (pareja) | — |
| DD-004 | `pruebas.js` lee `logica.js` con `node:fs` y lo ejecuta con `node:vm`. `logica.js` es idéntico en el navegador y en Node. | Restricción "sin `import`/`export`", NFR-002 | Agregar a `logica.js` una línea que exporte `cobrar` si existe `module` | (pareja) | — |
| DD-005 | Se usa `vm.runInThisContext`, con el nombre `logica.js` para que aparezca en las trazas de error. | FR-01-007 CA2 (`instanceof Error`) | `vm.createContext`: los `Error` vendrían de otro contexto y no serían `instanceof Error` en `pruebas.js` | (pareja) | — |
| DD-006 | Los minutos se calculan con `Date.UTC` a partir de los campos ya validados. | SUP-001, FR-01-005 CA4, NFR-001 (mismo resultado en Codespaces en UTC y en una PC local) | `new Date(texto)` en hora local: depende de la zona horaria y del horario de verano | (pareja) | — |
| DD-007 | Validación explícita: tipo texto, patrón exacto de dígitos ASCII, rangos, y días por mes con la regla de bisiesto (divisible entre 4, salvo los divisibles entre 100 que no lo son entre 400). | FR-03-001, NFR-006 | Confiar en `Date`: convierte en silencio `2026-02-30` en `2026-03-02` | (pareja) | — |
| DD-008 | Una sola función privada calcula el detalle (§4.2). `cobrar` y `presentarCobro` la usan. | FR-01, FR-02-005, FR-02-011 (la regla vive en un solo lugar) | Que `presentarCobro` recalcule por su cuenta: dos fuentes de la verdad | (pareja) | — |
| DD-009 | `CONFIG` congelado a fondo: también `MENSAJES`. | §4.4, CR de la Fase 7 en un solo lugar | Objeto modificable, o congelado solo por fuera (`MENSAJES` quedaría modificable) | (pareja) | — |
| DD-010 | Los errores se lanzan como `Error` con un mensaje de `CONFIG.MENSAJES`, sin concatenar ningún valor capturado. | FR-01-007, FR-03-005, NFR-007 | Devolver `NaN` o `null`; mensajes que repiten el valor | (pareja) | — |
| DD-011 | `presentarCobro` nunca lanza: convierte un `Error` en `{ estado: "error", mensaje }` y cualquier otra cosa en M-06. | FR-02-003, SUP-011 | Manejar el error en `index.html`, que no se puede probar con Node | (pareja) | — |
| DD-012 | Formulario con `novalidate`, sin `required` ni `step` en los campos (así el valor queda en minutos). El evento de envío cancela la recarga. | FR-02-003, FR-02-007 (Enter nativo), NFR-003 (`file://`) | Botón con evento de clic y otro de teclado | (pareja) | — |
| DD-013 | Validación nativa del navegador desactivada. | FR-02-003 | Avisos propios del navegador, que tapan los M-nn | (pareja) | — |
| DD-014 | "Nuevo cobro" es un botón de tipo reinicio del formulario. El evento de reinicio vacía la zona y pone el foco en Entrada. | FR-02-006 | Limpiar cada campo a mano | (pareja) | — |
| DD-015 | Los eventos de edición y de cambio del formulario vacían la zona de resultado. | FR-02-010 | Dejar el resultado visible hasta el siguiente cálculo | (pareja) | — |
| DD-016 | La interfaz escribe solo con `createElement` y `textContent`. | FR-02-004, NFR-005, NFR-007 | `innerHTML` con escape manual | (pareja) | — |
| DD-017 | La zona de resultado tiene `role="status"`, que la anuncia sin mover el foco. | FR-02-008 | `alert()` o mover el foco a la zona | (pareja) | — |
| DD-018 | El `<script>` de la pantalla y el `<style>` van dentro de `index.html`, cargados después de `<script src="logica.js">`. Los formatos F-01, F-02 y el desglose viven en `presentarCobro`, no en `CONFIG`. | Entregables del enunciado, FR-02-002/005/009 | Archivos aparte (`pantalla.js`, `estilos.css`); formatos en `CONFIG` | (pareja) | — |
| DD-019 | `pruebas.js` busca las 5 APIs prohibidas en `index.html` y `logica.js`, no en `pruebas.js`. Por eso esos dos archivos no deben mencionarlas ni en comentarios. | NFR-005, FR-02-004 CA2 | Solo revisión manual | (pareja) | — |
| DD-020 | Cada prueba de `pruebas.js` lleva el ID de su CA. Un fallo no detiene las demás pruebas. Al final imprime `N PASS / M FAIL` y, si M > 0, el código de salida es 1. NFR-004 mide una llamada con m = 43 200 contra un umbral de 50 ms. | NFR-001, NFR-004 | Detenerse en el primer fallo, que oculta los demás | (pareja) | — |
| DD-021 | `validarCaptura` devuelve `{ minutos, minutoDiaEntrada }`. El minuto del día se saca de los campos ya validados (hora × 60 + minuto), y la ventana y el límite de las 08:00 se calculan con aritmética de minutos, sin `Date` local. Origen: CR-001. | FR-01-008, BR-011, SUP-001, DD-006 (mismo resultado en cualquier zona horaria) | `new Date(texto).getHours()`: depende de la zona horaria del proceso | (pareja) | — |
| DD-022 | La tarifa nocturna es el paso ⑨ de `calcularDetalle`, después de ⑧: si la estancia es nocturna y el total pasa de `NOCTURNA_TOPE_PESOS`, el total baja a ese valor y `nocturna` = `true`. Así, ⑥ y ⑦ ganan solos. Origen: CR-001. | FR-01-008, BR-012, BR-013, DD-008 | Un paso antes de ⑦ que fije $60 (contradice PA-025 y PA-026); calcularla en `cobrar` o en `presentarCobro` (dos fuentes de la verdad) | (pareja) | — |

## 6. Plan de tareas
Reglas para todas las tareas (pareja):
- Una tarea = una instrucción al agente = un commit.
- Dentro de la tarea, primero se escriben las pruebas de sus CA automáticos, se ven fallar y luego se implementa. Todo va en el mismo commit.
- El agente actualiza `docs/BITACORA.md` en el mismo commit: los CA en PASS o FAIL, el resultado de `node pruebas.js` y el tablero de madurez. Los CA [manual] los verifica la pareja y el agente registra lo que ella reporte.
- **Una tarea está terminada cuando:**
  - sus CA automáticos están en PASS;
  - todas las pruebas anteriores siguen pasando;
  - la búsqueda de NFR-005 da 0;
  - la pareja verificó los CA [manual] de la tarea;
  - la BITACORA está actualizada.
- **Orden de hoy:** T-01 → T-02 → T-03 → T-04 → T-10. T-05 a T-09 quedan especificadas y hoy no se construyen. Si después se construyen, van en orden y T-10 se vuelve a correr al final. (pareja / supuesto: orden de T-10)
- **CR-001:** T-11 → se repite la parte automática de T-10 (todas las pruebas y la revisión de seguridad). T-11 no espera a los CA [manual] pendientes (PA-032). (pareja)

| Tarea | Descripción | Implementa | Se verifica con | Hito |
|---|---|---|---|---|
| T-01 | Arnés de pruebas, CONFIG y todas las validaciones. `pruebas.js` carga `logica.js` (DD-004, DD-005), nombra cada prueba por su CA, imprime el resumen y fija el código de salida (DD-020), y busca las APIs prohibidas en `logica.js` (DD-019). En `logica.js`: los globales con `var` (DD-003), el bloque autoejecutable (DD-002), CONFIG completo y congelado a fondo (DD-009), y los módulos Validación (DD-007, DD-010) y Tiempo (DD-006) con el orden ① a ⑤ de BR-013 (antes BR-010). Ningún CA de esta tarea prueba el total de una captura válida. | FR-03-001..005, FR-01-007 (error), NFR-002, NFR-005 (en `logica.js`) | FR-03-001 CA2–CA10; FR-03-002 CA2–CA7; FR-03-003 CA2; FR-03-004 CA2; FR-03-005 CA1–CA2; FR-01-007 CA2; NFR-005 sobre `logica.js` = 0; NFR-002 por revisión | Mínimo |
| T-02 | Cálculo completo. Módulo Tarifa con el detalle interno (DD-008, §4.2): boleto perdido, tolerancia, primera hora, fracciones, tope y bloques de 24 h, con los pasos ⑥ a ⑧ de BR-013 (antes BR-010). `cobrar` devuelve el total entero. | FR-01-001..007 | FR-01-001 CA1–CA3; FR-01-002 CA1–CA2; FR-01-003 CA1–CA4; FR-01-004 CA1–CA2; FR-01-005 CA1–CA4; FR-01-006 CA1–CA3; FR-01-007 CA1; FR-03-001 CA1; FR-03-002 CA1; FR-03-003 CA1, CA3; FR-03-004 CA1, CA3; NFR-004 | Mínimo |
| T-03 | Presentación, pantalla y borrar al editar. `presentarCobro` con los estados total y error, y M-06 (DD-011). `index.html` con formulario `novalidate` (DD-012, DD-013), etiquetas visibles, zona de resultado pintada solo con `createElement` y `textContent` (DD-016), borrado al editar (DD-015), y script y estilo internos (DD-018). La búsqueda de NFR-005 se extiende a `index.html`. | FR-02-001..004, FR-02-010 | Automáticos: FR-02-002 CA1–CA3; FR-02-003 CA1; FR-02-004 CA2. [manual]: FR-02-001 CA1–CA2; FR-02-003 CA2; FR-02-010 CA1–CA3; NFR-003 (`file://` y vista previa de Codespaces, en Chrome y Edge) | Mínimo |
| T-04 | Revisión de seguridad del hito mínimo (ASVS 5.0 N1, 2.2.1 y 1.2.1). Si hay hallazgos, se corrigen en esta misma tarea. | NFR-005..007 | `node pruebas.js` al 100 % con NFR-005 = 0; FR-02-004 CA1 [manual]; revisión de que ningún mensaje incluye lo capturado (FR-03-005) y de que toda escritura en pantalla es con `textContent`; hallazgos y resultado registrados en la BITACORA | Mínimo |
| T-05 | Estancia: F-02 en `presentarCobro` y en la zona de resultado. | FR-02-005 | FR-02-005 CA1–CA3 | Deseable |
| T-06 | Nuevo cobro: botón de reinicio, que vacía la zona y pone el foco en Entrada (DD-014). | FR-02-006 | FR-02-006 CA1–CA2 [manual] | Deseable |
| T-07 | Teclado: verificar el orden de Tab y Enter; ajustar el orden de los controles en la página si hace falta. | FR-02-007 | FR-02-007 CA1–CA3 [manual] | Deseable |
| T-08 | Anuncio a lectores de pantalla: zona con `role="status"` (DD-017). | FR-02-008 | FR-02-008 CA1–CA2 [manual] | Extra |
| T-09 | Desglose: líneas de §4.3 en `presentarCobro` y en la zona de resultado, incluida `Tarifa nocturna: $60` (CR-001). | FR-02-011 (reemplaza a FR-02-009) | FR-02-011 CA1–CA4 | Extra |
| T-10 | Revisión final: correr todas las pruebas, repetir la revisión de seguridad de T-04 sobre todo lo construido, verificar NFR-002 y NFR-003, y poner al día el tablero de madurez. | NFR-001..007 | `node pruebas.js` al 100 % con código de salida 0; NFR-005 = 0; FR-02-004 CA1 [manual]; NFR-003 [manual]; todos los CA Must en PASS en la BITACORA | Cierre |
| T-11 | Tarifa nocturna (CR-001). CONFIG con las 4 claves `NOCTURNA_*` (§4.4, DD-009). Tiempo da el minuto del día de la entrada (DD-021). Tarifa agrega el paso ⑨ de BR-013 dentro de `calcularDetalle` (DD-008, DD-022) y el campo `nocturna` (§4.2). `cobrar` y `presentarCobro` solo cambian la llamada. `index.html` no cambia (PA-030). | FR-01-008, BR-011..013 | FR-01-008 CA1–CA12; `SDD-01 §4.4 valores de CONFIG` con las claves nuevas; todas las pruebas anteriores (CR-001 §4.1, fila Verificación), incluida FR-01-005 CA4 = 20; NFR-005 = 0 | CR-001 |

## 7. Convención de trazabilidad en el código
- **`logica.js`:** un comentario antes de cada función y antes de CONFIG, con los IDs que implementa. Ejemplo: `// FR-01-004, FR-01-005, DD-008`. (pareja)
- **`index.html`:** un comentario por bloque, ya sea de la página o del script. Ejemplo: `<!-- FR-02-001 -->`. Ningún comentario menciona las APIs prohibidas, porque la búsqueda de NFR-005 lo contaría (DD-019). (pareja)
- **`pruebas.js`:** cada prueba se nombra con el ID de su CA. Ejemplo: `FR-01-005 CA1`. Al final imprime `N PASS / M FAIL`. (pareja)
- **Commits:** un commit por tarea. (pareja)
  - Primera línea: `T-nn: <IDs>`. Ejemplo: `T-02: FR-01-001..007`.
  - Segunda línea: el resultado de las pruebas. Ejemplo: `node pruebas.js: 48 PASS / 0 FAIL`.
- **Cambios después de aprobado:** entran por CR-nnn. El commit cita el CR y los IDs afectados. Ejemplo: `CR-001: BR-006, FR-01-006`. (pareja)

## 8. Historial
| Versión | Fecha | Cambio | Origen |
|---|---|---|---|
| 0.1 | 2026-11-16 | Borrador inicial | SRS-01 v1.0 |
| 0.5 | 2026-11-16 | §1 a §5: módulos, estados, flujo, datos, CONFIG y DD-001 a DD-020 | Fase 3 |
| 1.0 | 2026-11-16 | §6 (T-01 a T-10) y §7. La pareja aprueba los DD. Se alinea con SRS-01 v1.1. Aprobado. | Fase 4 |
| 1.1 | 2026-11-16 | Tarifa nocturna. Se alinea con SRS-01 v1.2. Se agregan DD-021 y DD-022, el paso ⑨ en §3, el campo `nocturna` en §4.2, la regla del desglose en §4.3, las 4 claves `NOCTURNA_*` en §4.4 y T-11 en §6. Las referencias pasan de BR-006, BR-010 y FR-02-009 (**obsoletos**) a BR-012, BR-013 y FR-02-011. T-09 implementa FR-02-011. | CR-001 |
