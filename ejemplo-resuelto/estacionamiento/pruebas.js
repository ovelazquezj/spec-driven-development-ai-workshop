// pruebas.js — Arnés de pruebas de Cobro del estacionamiento.
// Uso: node pruebas.js   (Node 18 o superior; solo módulos nativos: NFR-002)
// NFR-001, NFR-005, NFR-006, DD-004, DD-005, DD-019, DD-020
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// ---------------------------------------------------------------------------
// Carga de logica.js (DD-004, DD-005): se ejecuta en este mismo contexto para
// que los Error lanzados sean instanceof Error aquí.
// ---------------------------------------------------------------------------
const RUTA_LOGICA = path.join(__dirname, "logica.js");
let errorDeCarga = null;
try {
  vm.runInThisContext(fs.readFileSync(RUTA_LOGICA, "utf8"), { filename: "logica.js" });
} catch (e) {
  errorDeCarga = e;
}

// ---------------------------------------------------------------------------
// Mini arnés (DD-020): cada prueba lleva el ID de su CA; un fallo no detiene
// a las demás; al final imprime "N PASS / M FAIL" y fija el código de salida.
// ---------------------------------------------------------------------------
let pasan = 0;
let fallan = 0;

function prueba(id, fn) {
  try {
    if (errorDeCarga) {
      throw new Error("no se pudo cargar logica.js: " + errorDeCarga.message);
    }
    fn();
    pasan++;
    console.log("PASS  " + id);
  } catch (e) {
    fallan++;
    console.log("FAIL  " + id + " — " + (e && e.message ? e.message : String(e)));
  }
}

function afirmar(condicion, detalle) {
  if (!condicion) throw new Error(detalle);
}

// Llama a fn y exige que lance un Error cuyo mensaje sea exactamente `mensaje`,
// sin devolver ningún valor. Devuelve lo lanzado para revisiones extra.
function lanza(fn, mensaje) {
  let lanzado;
  let devolvio = false;
  let valor;
  try {
    valor = fn();
    devolvio = true;
  } catch (e) {
    lanzado = e;
  }
  afirmar(!devolvio, "se esperaba que lanzara, pero devolvió " + JSON.stringify(valor));
  afirmar(lanzado instanceof Error, "lo lanzado no es instancia de Error");
  if (mensaje !== undefined) {
    afirmar(lanzado.message === mensaje,
      "mensaje " + JSON.stringify(lanzado.message) + " ≠ " + JSON.stringify(mensaje));
  }
  return lanzado;
}

// Convención de SRS-01 §3.0 para los CA.
const E = "2026-11-16T10:00";          // entrada por omisión
const S = "2026-11-16T11:00";          // salida válida cuando el CA no la fija
const OP = { boletoPerdido: false };   // opciones por omisión

// Textos exactos de SRS-01 §3.0 (se escriben aquí, no se leen de CONFIG,
// para que la prueba detecte un cambio no autorizado en CONFIG).
const M01 = "Captura una fecha y hora de entrada válida.";
const M02 = "Captura una fecha y hora de salida válida.";
const M03 = "La salida no puede ser anterior a la entrada.";
const M04 = "La estancia no puede ser mayor a 30 días.";
const M05 = "Las opciones del cobro no son válidas.";

// ---------------------------------------------------------------------------
// T-01 — Estructura de logica.js (DD-002, DD-003, DD-009; SDD-01 §4.4)
// ---------------------------------------------------------------------------
prueba("DD-003 globales CONFIG y cobrar en globalThis", () => {
  afirmar(typeof globalThis.cobrar === "function", "cobrar no es una función global");
  afirmar(typeof globalThis.CONFIG === "object" && globalThis.CONFIG !== null, "CONFIG no es global");
});

prueba("DD-009 CONFIG y CONFIG.MENSAJES congelados a fondo", () => {
  afirmar(Object.isFrozen(CONFIG), "CONFIG no está congelado");
  afirmar(Object.isFrozen(CONFIG.MENSAJES), "CONFIG.MENSAJES no está congelado");
});

prueba("SDD-01 §4.4 valores de CONFIG", () => {
  const esperado = {
    TOLERANCIA_MIN: 15, PRIMERA_HORA_MIN: 60, PRIMERA_HORA_PESOS: 20,
    FRACCION_MIN: 15, FRACCION_PESOS: 10, BLOQUE_MIN: 1440, TOPE_BLOQUE_PESOS: 150,
    BOLETO_PERDIDO_PESOS: 250, ESTANCIA_MAX_MIN: 43200, ANIO_MIN: 2000, ANIO_MAX: 2099,
    // CR-001 (SDD-01 v1.1 §4.4): BR-011
    NOCTURNA_INICIO_MIN: 1320, NOCTURNA_FIN_MIN: 360, NOCTURNA_SALIDA_MIN: 480, NOCTURNA_TOPE_PESOS: 60,
  };
  for (const k of Object.keys(esperado)) {
    afirmar(CONFIG[k] === esperado[k], "CONFIG." + k + " = " + CONFIG[k] + ", se esperaba " + esperado[k]);
  }
  const mensajes = {
    ENTRADA: M01, SALIDA: M02, ORDEN: M03, MAXIMO: M04, OPCIONES: M05,
    INESPERADO: "No se pudo calcular el cobro.",
  };
  for (const k of Object.keys(mensajes)) {
    afirmar(CONFIG.MENSAJES[k] === mensajes[k], "CONFIG.MENSAJES." + k + " no coincide con SRS-01 §3.0");
  }
});

// ---------------------------------------------------------------------------
// T-01 — FR-03-001 Formato de entrada y salida
// ---------------------------------------------------------------------------
prueba("FR-03-001 CA2", () => lanza(() => cobrar("2026-02-30T10:00", S, OP), M01));
prueba("FR-03-001 CA3", () => lanza(() => cobrar("2026-11-16 10:00", S, OP), M01));
prueba("FR-03-001 CA4", () => lanza(() => cobrar("2026-11-16T10:00:00", S, OP), M01));
prueba("FR-03-001 CA5", () => lanza(() => cobrar("", S, OP), M01));
prueba("FR-03-001 CA6", () => lanza(() => cobrar(1763287200000, S, OP), M01));
prueba("FR-03-001 CA7", () => lanza(() => cobrar("1999-12-31T23:59", S, OP), M01));
prueba("FR-03-001 CA8", () => lanza(() => cobrar(E, "2026-11-16T24:00", OP), M02));
prueba("FR-03-001 CA9", () => lanza(() => cobrar(E, "2027-02-29T10:00", OP), M02));
prueba("FR-03-001 CA10", () => lanza(() => cobrar("", "", OP), M01));

// ---------------------------------------------------------------------------
// T-01 — FR-03-002 Opciones
// ---------------------------------------------------------------------------
prueba("FR-03-002 CA2", () => lanza(() => cobrar(E, S), M05));
prueba("FR-03-002 CA3", () => lanza(() => cobrar(E, S, null), M05));
prueba("FR-03-002 CA4", () => lanza(() => cobrar(E, S, {}), M05));
prueba("FR-03-002 CA5", () => lanza(() => cobrar(E, S, { boletoPerdido: "sí" }), M05));
prueba("FR-03-002 CA6", () => lanza(() => cobrar(E, S, { boletoPerdido: 1 }), M05));
prueba("FR-03-002 CA7", () => lanza(() => cobrar("", S, null), M01));

// ---------------------------------------------------------------------------
// T-01 — FR-03-003 Salida anterior a la entrada / FR-03-004 Estancia máxima
// ---------------------------------------------------------------------------
prueba("FR-03-003 CA2", () => lanza(() => cobrar(E, "2026-11-16T09:59", OP), M03));
prueba("FR-03-004 CA2", () => lanza(() => cobrar(E, "2026-12-16T10:01", OP), M04));

// ---------------------------------------------------------------------------
// T-01 — FR-03-005 Los mensajes no repiten lo capturado
// ---------------------------------------------------------------------------
prueba("FR-03-005 CA1", () => {
  const e = lanza(() => cobrar("<img src=x onerror=alert(1)>", S, OP), M01);
  afirmar(e.message.indexOf("<") === -1, "el mensaje contiene '<'");
});
prueba("FR-03-005 CA2", () => lanza(() => cobrar(E, "<script>alert(1)</script>", OP), M02));

// ---------------------------------------------------------------------------
// T-01 — FR-01-007 Contrato de cobrar (rama de error)
// ---------------------------------------------------------------------------
prueba("FR-01-007 CA2", () => lanza(() => cobrar("hola", S, OP)));

// ---------------------------------------------------------------------------
// T-02 — Cálculo completo (FR-01-001..007; BR-013 pasos ⑥ a ⑧, antes BR-010; DD-008)
// ---------------------------------------------------------------------------
// Exige que cobrar devuelva exactamente el número entero `esperado`.
function devuelve(valor, esperado) {
  afirmar(typeof valor === "number", "devolvió " + JSON.stringify(valor) + " (" + typeof valor + "), se esperaba el número " + esperado);
  afirmar(valor === esperado, "devolvió " + valor + ", se esperaba " + esperado);
}
const PERDIDO = { boletoPerdido: true };

// FR-01-001 Tolerancia
prueba("FR-01-001 CA1", () => devuelve(cobrar(E, "2026-11-16T10:15", OP), 0));
prueba("FR-01-001 CA2", () => devuelve(cobrar(E, "2026-11-16T10:00", OP), 0));
prueba("FR-01-001 CA3", () => devuelve(cobrar(E, "2026-11-16T10:16", OP), 20));

// FR-01-002 Primera hora
prueba("FR-01-002 CA1", () => devuelve(cobrar(E, "2026-11-16T11:00", OP), 20));
prueba("FR-01-002 CA2", () => devuelve(cobrar(E, "2026-11-16T11:01", OP), 30));

// FR-01-003 Fracciones de 15 minutos
prueba("FR-01-003 CA1", () => devuelve(cobrar(E, "2026-11-16T11:15", OP), 30));
prueba("FR-01-003 CA2", () => devuelve(cobrar(E, "2026-11-16T11:16", OP), 40));
prueba("FR-01-003 CA3", () => devuelve(cobrar(E, "2026-11-16T11:30", OP), 40));
prueba("FR-01-003 CA4", () => devuelve(cobrar(E, "2026-11-16T14:00", OP), 140));

// FR-01-004 Tope de $150 por bloque
prueba("FR-01-004 CA1", () => devuelve(cobrar(E, "2026-11-16T14:01", OP), 150));
prueba("FR-01-004 CA2", () => devuelve(cobrar(E, "2026-11-17T10:00", OP), 150));

// FR-01-005 Varios bloques de 24 h
prueba("FR-01-005 CA1", () => devuelve(cobrar(E, "2026-11-17T11:00", OP), 170));
prueba("FR-01-005 CA2", () => devuelve(cobrar(E, "2026-11-17T10:05", OP), 170));
prueba("FR-01-005 CA3", () => devuelve(cobrar(E, "2026-11-18T10:00", OP), 300));
prueba("FR-01-005 CA4", () => devuelve(cobrar("2026-12-31T23:50", "2027-01-01T00:10", OP), 20));

// FR-01-006 Boleto perdido
prueba("FR-01-006 CA1", () => devuelve(cobrar(E, "2026-11-16T10:10", PERDIDO), 250));
prueba("FR-01-006 CA2", () => devuelve(cobrar(E, "2026-11-19T10:00", PERDIDO), 250));
prueba("FR-01-006 CA3", () => lanza(() => cobrar(E, "2026-11-16T09:59", PERDIDO), M03));

// FR-01-007 Contrato de cobrar (rama válida)
prueba("FR-01-007 CA1", () => {
  const v = cobrar(E, "2026-11-16T11:20", OP);
  afirmar(typeof v === "number", "no es de tipo número: " + typeof v);
  afirmar(Number.isInteger(v), "no es entero: " + v);
  devuelve(v, 40);
});

// FR-03 — CA de captura válida (dependen del total)
prueba("FR-03-001 CA1", () => devuelve(cobrar("2028-02-29T10:00", "2028-02-29T11:00", OP), 20));
prueba("FR-03-002 CA1", () => devuelve(cobrar(E, "2026-11-16T11:20", { boletoPerdido: false, extra: 1 }), 40));
prueba("FR-03-003 CA1", () => devuelve(cobrar(E, "2026-11-16T10:00", OP), 0));
prueba("FR-03-003 CA3", () => lanza(() => cobrar(E, "2026-11-16T09:59", PERDIDO), M03));
prueba("FR-03-004 CA1", () => devuelve(cobrar(E, "2026-12-16T10:00", OP), 4500));
prueba("FR-03-004 CA3", () => lanza(() => cobrar(E, "2026-12-16T10:01", PERDIDO), M04));

// NFR-004 — una llamada con m = 43 200 tarda menos de 50 ms (DD-020)
prueba("NFR-004", () => {
  const t0 = process.hrtime.bigint();
  const v = cobrar(E, "2026-12-16T10:00", OP);
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  devuelve(v, 4500);
  afirmar(ms < 50, "tardó " + ms.toFixed(3) + " ms (umbral 50 ms)");
  console.log("      NFR-004: " + ms.toFixed(3) + " ms");
});

// ---------------------------------------------------------------------------
// CR-001 / T-11 — Tarifa nocturna (FR-01-008; BR-011, BR-012, BR-013 paso ⑨;
// DD-021, DD-022). Las entradas de estos CA están fijadas en cada CA
// (no usan la entrada por omisión E, que está fuera de la ventana).
// ---------------------------------------------------------------------------
prueba("FR-01-008 CA1", () => devuelve(cobrar("2026-11-16T22:00", "2026-11-17T07:59", OP), 60));
prueba("FR-01-008 CA2", () => devuelve(cobrar("2026-11-16T21:59", "2026-11-17T07:59", OP), 150));
prueba("FR-01-008 CA3", () => devuelve(cobrar("2026-11-17T05:00", "2026-11-17T07:59", OP), 60));
prueba("FR-01-008 CA4", () => devuelve(cobrar("2026-11-16T22:00", "2026-11-17T08:00", OP), 150));
prueba("FR-01-008 CA5", () => devuelve(cobrar("2026-11-16T23:00", "2026-11-18T07:00", OP), 300));
prueba("FR-01-008 CA6", () => devuelve(cobrar("2026-11-17T00:00", "2026-11-17T01:45", OP), 50));
prueba("FR-01-008 CA7", () => devuelve(cobrar("2026-11-16T23:00", "2026-11-16T23:10", OP), 0));
prueba("FR-01-008 CA8", () => devuelve(cobrar("2026-11-16T23:00", "2026-11-16T23:00", OP), 0));
prueba("FR-01-008 CA9", () => devuelve(cobrar("2026-11-17T03:00", "2026-11-17T03:00", PERDIDO), 250));
prueba("FR-01-008 CA10", () => devuelve(cobrar("2026-11-16T23:00", "2026-11-17T08:30", OP), 150));
prueba("FR-01-008 CA11", () => devuelve(cobrar("2026-12-31T22:00", "2027-01-01T07:00", OP), 60));
prueba("FR-01-008 CA12", () => presenta("2026-11-16T22:00", "2026-11-17T07:59", OP, { estado: "total", total: "Total: $60" }));

// Respaldo de CR-001 (no son CA): la regla no depende de la zona horaria del
// proceso (DD-006, DD-021) y la ventana es la de CONFIG, sin números sueltos.
prueba("CR-001 DD-021 sin Date local en la ventana nocturna", () => {
  const logica = fs.readFileSync(RUTA_LOGICA, "utf8");
  afirmar(!/new\s+Date\s*\(/.test(logica), "logica.js usa new Date(");
  afirmar(!/\.get(?:Hours|Minutes|Day|Date)\s*\(/.test(logica), "logica.js lee la hora local con getHours/getMinutes/getDay/getDate");
  afirmar(!/\b(?:1320|480|360)\b/.test(logica.replace(/CONFIG = Object\.freeze\(\{[\s\S]*?\n  \}\);/, "")),
    "logica.js tiene números de la ventana nocturna fuera de CONFIG");
});

// ---------------------------------------------------------------------------
// T-01 — NFR-005 sobre logica.js (DD-019). Búsqueda por uso/llamada, no por
// subcadena (PA-010): así "evaluación" no cuenta como aparición.
// T-03 extiende esta búsqueda a index.html (más abajo).
// ---------------------------------------------------------------------------
const PROHIBIDAS = [
  /\binnerHTML\b/g,
  /\bouterHTML\b/g,
  /\binsertAdjacentHTML\b/g,
  /\bdocument\s*\.\s*write(?:ln)?\s*\(/g,
  /\beval\s*\(/g,
];

function contarProhibidas(archivo) {
  const texto = fs.readFileSync(path.join(__dirname, archivo), "utf8");
  const hallazgos = [];
  for (const re of PROHIBIDAS) {
    const n = (texto.match(re) || []).length;
    if (n > 0) hallazgos.push(re.source + " ×" + n);
  }
  return hallazgos;
}

prueba("NFR-005 logica.js", () => {
  const h = contarProhibidas("logica.js");
  afirmar(h.length === 0, "apariciones: " + h.join(", "));
});

// ---------------------------------------------------------------------------
// T-03 — Presentación (FR-02-002, FR-02-003; DD-001, DD-011) e index.html
// ---------------------------------------------------------------------------
const M06 = "No se pudo calcular el cobro.";

// Exige que presentarCobro no lance y devuelva exactamente `esperado`.
function presenta(entrada, salida, opciones, esperado) {
  afirmar(typeof globalThis.presentarCobro === "function", "presentarCobro no es una función global");
  let r;
  try {
    r = presentarCobro(entrada, salida, opciones);
  } catch (e) {
    throw new Error("presentarCobro lanzó: " + (e && e.message ? e.message : String(e)));
  }
  const real = JSON.stringify(r);
  afirmar(real === JSON.stringify(esperado), "devolvió " + real + ", se esperaba " + JSON.stringify(esperado));
}

// FR-02-002 Mostrar el total (F-01)
prueba("FR-02-002 CA1", () => presenta(E, "2026-11-16T11:20", OP, { estado: "total", total: "Total: $40" }));
prueba("FR-02-002 CA2", () => presenta(E, "2026-11-16T10:10", PERDIDO, { estado: "total", total: "Total: $250" }));
prueba("FR-02-002 CA3", () => presenta(E, "2026-12-16T10:00", OP, { estado: "total", total: "Total: $4500" }));

// FR-02-003 Mostrar el error (los textos pasan tal como están, incluso vacíos)
prueba("FR-02-003 CA1", () => presenta("", "2026-11-16T11:00", OP, { estado: "error", mensaje: M01 }));

// DD-011 / SUP-011: lo lanzado que no es un Error se muestra como M-06 y
// presentarCobro nunca lanza.
prueba("DD-011 lanzado que no es Error → M-06", () => {
  const opciones = { get boletoPerdido() { throw "falla"; } };
  presenta(E, S, opciones, { estado: "error", mensaje: M06 });
});

// FR-02-004 CA2 / NFR-005 — la búsqueda se extiende a index.html (DD-019)
prueba("FR-02-004 CA2 / NFR-005 index.html", () => {
  const h = contarProhibidas("index.html");
  afirmar(h.length === 0, "apariciones: " + h.join(", "));
});

// DD-012, DD-013, DD-018 — estructura de index.html (no sustituye los CA [manual])
prueba("DD-012/DD-018 estructura de index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  afirmar(/<form\b[^>]*\bnovalidate\b/i.test(html), "el formulario no tiene novalidate");
  afirmar(!/<input\b[^>]*\b(required|step)\b/i.test(html), "un campo tiene required o step");
  afirmar(!/<script\b[^>]*\bsrc=["'](?!logica\.js["'])/i.test(html), "carga un script externo distinto de logica.js");
  const iLogica = html.search(/<script\b[^>]*\bsrc=["']logica\.js["']/i);
  const iInterno = html.search(/<script>/i);
  afirmar(iLogica !== -1, "no carga logica.js");
  afirmar(iInterno > iLogica, "el script interno no va después de logica.js");
  afirmar(/<style>/i.test(html), "no tiene <style> interno");
});

// ---------------------------------------------------------------------------
// T-04 — Revisión de seguridad del hito mínimo (ASVS 5.0 N1: 2.2.1, 1.2.1 y
// 1.3.2; NFR-005..007). Estas pruebas respaldan la revisión; no sustituyen
// FR-02-004 CA1 [manual].
// ---------------------------------------------------------------------------
const MENSAJES_SRS = [M01, M02, M03, M04, M05, M06];
const CARGAS = [
  "<img src=x onerror=alert(1)>",
  "<script>alert(1)</script>",
  "\"><svg onload=alert(1)>",
  "2026-11-16T10:00<b>",
];

// NFR-006 / ASVS 2.2.1 — por la ruta de la pantalla (presentarCobro), toda
// captura no válida de FR-03-001..004 da su M-nn y ningún total.
prueba("T-04 NFR-006 capturas no válidas por presentarCobro", () => {
  const casos = [
    ["2026-02-30T10:00", S, OP, M01],
    ["2026-11-16 10:00", S, OP, M01],
    ["2026-11-16T10:00:00", S, OP, M01],
    ["", S, OP, M01],
    [1763287200000, S, OP, M01],
    ["1999-12-31T23:59", S, OP, M01],
    [E, "2026-11-16T24:00", OP, M02],
    [E, "2027-02-29T10:00", OP, M02],
    ["", "", OP, M01],
    [E, S, undefined, M05],
    [E, S, null, M05],
    [E, S, {}, M05],
    [E, S, { boletoPerdido: "sí" }, M05],
    [E, S, { boletoPerdido: 1 }, M05],
    [E, "2026-11-16T09:59", OP, M03],
    [E, "2026-11-16T09:59", PERDIDO, M03],
    [E, "2026-12-16T10:01", OP, M04],
    [E, "2026-12-16T10:01", PERDIDO, M04],
  ];
  for (const [en, sa, op, m] of casos) presenta(en, sa, op, { estado: "error", mensaje: m });
});

// FR-03-005 / NFR-007 / ASVS 1.2.1 — ningún mensaje repite lo capturado,
// venga la carga en Entrada, en Salida o en las opciones.
prueba("T-04 FR-03-005 ningún mensaje repite lo capturado", () => {
  for (const carga of CARGAS) {
    const rs = [
      presentarCobro(carga, S, OP),
      presentarCobro(E, carga, OP),
      presentarCobro(E, S, { boletoPerdido: carga }),
    ];
    for (const r of rs) {
      afirmar(r.estado === "error" && !("total" in r), "devolvió " + JSON.stringify(r));
      afirmar(MENSAJES_SRS.includes(r.mensaje), "mensaje fuera de SRS-01 §3.0: " + JSON.stringify(r.mensaje));
      afirmar(!r.mensaje.includes(carga), "el mensaje repite lo capturado");
    }
  }
  for (const k of Object.keys(CONFIG.MENSAJES)) {
    afirmar(!/[<>&"']/.test(CONFIG.MENSAJES[k]), "CONFIG.MENSAJES." + k + " tiene caracteres de marcado");
  }
});

// ASVS 1.2.1 / DD-016 — en index.html las únicas propiedades que se asignan son
// className y textContent; no hay manejadores en atributos ni setAttribute.
// ASVS 1.3.2 — ni new Function ni temporizadores con texto en los 2 archivos.
prueba("T-04 ASVS 1.2.1/1.3.2 revisión estática de escrituras", () => {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const interno = (html.match(/<script>([\s\S]*?)<\/script>/i) || [])[1];
  afirmar(interno, "no se encontró el script interno");
  const asignadas = [...interno.matchAll(/\.\s*([A-Za-z_$][\w$]*)\s*=(?!=)/g)].map((x) => x[1]);
  const fuera = asignadas.filter((p) => p !== "className" && p !== "textContent");
  afirmar(fuera.length === 0, "asigna propiedades fuera de className/textContent: " + fuera.join(", "));
  afirmar(asignadas.includes("textContent"), "no escribe con textContent");
  afirmar(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(html), "hay manejadores de evento en atributos");
  afirmar(!/\bsetAttribute\s*\(/.test(interno), "usa setAttribute");
  for (const archivo of ["index.html", "logica.js"]) {
    const t = fs.readFileSync(path.join(__dirname, archivo), "utf8");
    afirmar(!/\bnew\s+Function\b|\bFunction\s*\(/.test(t), archivo + ": usa Function");
    afirmar(!/\bset(?:Timeout|Interval)\s*\(\s*["'`]/.test(t), archivo + ": temporizador con texto");
  }
});

// Simulación de FR-02-004 CA1 con una pantalla falsa: corre el script interno
// real de index.html. Los nodos no se pueden extender, así que cualquier
// propiedad de HTML lanza TypeError (modo estricto). No sustituye el [manual].
function simularPantalla(valorEntrada, valorSalida) {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const interno = html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const creados = [];
  function nodo(tag, extra) {
    const n = Object.assign({
      tagName: tag, hijos: [], className: "", textContent: "", oyentes: {},
      get firstChild() { return this.hijos[0] || null; },
      appendChild(c) { this.hijos.push(c); return c; },
      removeChild(c) { this.hijos.splice(this.hijos.indexOf(c), 1); return c; },
      addEventListener(tipo, f) { (this.oyentes[tipo] = this.oyentes[tipo] || []).push(f); },
    }, extra);
    return Object.preventExtensions(n);
  }
  const els = {
    formulario: nodo("form"),
    entrada: nodo("input", { value: valorEntrada }),
    salida: nodo("input", { value: valorSalida }),
    boletoPerdido: nodo("input", { checked: false }),
    resultado: nodo("div"),
  };
  const documento = {
    getElementById: (id) => els[id] || null,
    createElement: (tag) => { creados.push(tag); return nodo(tag); },
  };
  vm.runInNewContext(interno, { document: documento, presentarCobro: presentarCobro });
  let prevenido = false;
  for (const f of els.formulario.oyentes.submit || []) f({ preventDefault() { prevenido = true; } });
  return { zona: els.resultado, creados: creados, prevenido: prevenido };
}

prueba("T-04 simulación FR-02-004 CA1 (no sustituye el [manual])", () => {
  const casos = [
    ["<img src=x onerror=alert(1)>", "2026-11-16T11:00", M01],
    ["2026-11-16T10:00", "<script>alert(1)</script>", M02],
  ];
  for (const [en, sa, m] of casos) {
    const r = simularPantalla(en, sa);
    afirmar(r.prevenido, "el envío no llamó a preventDefault");
    afirmar(JSON.stringify(r.creados) === '["p"]', "creó elementos: " + JSON.stringify(r.creados));
    afirmar(r.zona.hijos.length === 1, "la zona tiene " + r.zona.hijos.length + " hijos");
    const p = r.zona.hijos[0];
    afirmar(p.textContent === m && p.className === "error", "la zona muestra " + JSON.stringify(p.textContent));
  }
});

// ---------------------------------------------------------------------------
// T-10 — Revisión final (NFR-001..007). NFR-002: 0 dependencias externas.
// Respalda la revisión del repositorio; no sustituye la confirmación de la pareja.
// ---------------------------------------------------------------------------
prueba("T-10 NFR-002 sin dependencias externas", () => {
  for (const f of ["package.json", "package-lock.json", "node_modules"]) {
    afirmar(!fs.existsSync(path.join(__dirname, f)), "existe " + f);
  }
  const propio = fs.readFileSync(__filename, "utf8");
  const modulos = [...propio.matchAll(/\brequire\s*\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1]);
  afirmar(modulos.length > 0, "no se encontró ningún módulo cargado en pruebas.js");
  const ajenos = modulos.filter((m) => !m.startsWith("node:"));
  afirmar(ajenos.length === 0, "pruebas.js carga módulos no nativos: " + ajenos.join(", "));
  const logica = fs.readFileSync(RUTA_LOGICA, "utf8");
  afirmar(!/^\s*(import|export)\b/m.test(logica), "logica.js usa import o export");
  afirmar(!/\brequire\s*\(/.test(logica), "logica.js usa require");
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const fuentes = [...html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']*)["']/gi)].map((m) => m[1]);
  afirmar(JSON.stringify(fuentes) === '["logica.js"]', "scripts externos: " + JSON.stringify(fuentes));
  afirmar(!/<link\b/i.test(html), "index.html carga recursos con <link>");
  afirmar(!/\b(?:src|href)\s*=\s*["']?(?:https?:)?\/\//i.test(html), "index.html apunta a un recurso remoto (CDN)");
});

// ---------------------------------------------------------------------------
// Resumen (DD-020)
// ---------------------------------------------------------------------------
console.log("");
console.log(pasan + " PASS / " + fallan + " FAIL");
process.exitCode = fallan > 0 ? 1 : 0;
