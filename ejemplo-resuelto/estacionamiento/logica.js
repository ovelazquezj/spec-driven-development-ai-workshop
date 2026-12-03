// logica.js — Cobro del estacionamiento (script clásico, sin módulos).
// Globales: CONFIG, cobrar y presentarCobro. DD-002, DD-003

// SDD-01 §4.4, DD-003, DD-009
var CONFIG;
// FR-01-007, DD-003
var cobrar;
// FR-02-002, FR-02-003, DD-003, DD-011
var presentarCobro;

(function () {
  "use strict";

  // SDD-01 §4.4, BR-001..BR-009, BR-011, BR-012, SUP-003, SUP-005, SUP-008, SUP-013, DD-009, CR-001
  // Único lugar con los valores de las reglas y los mensajes M-01 a M-06.
  CONFIG = Object.freeze({
    TOLERANCIA_MIN: 15,
    PRIMERA_HORA_MIN: 60,
    PRIMERA_HORA_PESOS: 20,
    FRACCION_MIN: 15,
    FRACCION_PESOS: 10,
    BLOQUE_MIN: 1440,
    TOPE_BLOQUE_PESOS: 150,
    BOLETO_PERDIDO_PESOS: 250,
    ESTANCIA_MAX_MIN: 43200,
    ANIO_MIN: 2000,
    ANIO_MAX: 2099,
    // FR-01-008, BR-011, CR-001: ventana nocturna en minutos del día de reloj.
    NOCTURNA_INICIO_MIN: 1320,  // 22:00, inclusive
    NOCTURNA_FIN_MIN: 360,      // 06:00, exclusivo (05:59 sí cuenta)
    NOCTURNA_SALIDA_MIN: 480,   // 08:00, exclusivo: salir a las 08:00 ya no es nocturna
    NOCTURNA_TOPE_PESOS: 60,
    MENSAJES: Object.freeze({
      ENTRADA: "Captura una fecha y hora de entrada válida.",
      SALIDA: "Captura una fecha y hora de salida válida.",
      ORDEN: "La salida no puede ser anterior a la entrada.",
      MAXIMO: "La estancia no puede ser mayor a 30 días.",
      OPCIONES: "Las opciones del cobro no son válidas.",
      INESPERADO: "No se pudo calcular el cobro."
    })
  });

  // Hechos del calendario (no son reglas del negocio).
  var PATRON_FECHA_HORA = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
  var DIAS_POR_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var MS_POR_MINUTO = 60000;
  var MIN_POR_HORA = 60;
  var MIN_POR_DIA = 1440;

  // FR-03-001, DD-007
  function esBisiesto(anio) {
    return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
  }

  // FR-03-001, DD-007
  function diasDelMes(anio, mes) {
    return mes === 2 && esBisiesto(anio) ? 29 : DIAS_POR_MES[mes - 1];
  }

  // FR-03-001, FR-03-005, DD-007, DD-010
  // Devuelve los campos numéricos de una fecha y hora válida, o lanza un
  // Error con el mensaje fijo recibido (nunca con el valor capturado).
  function validarFechaHora(valor, mensaje) {
    if (typeof valor !== "string") throw new Error(mensaje);
    var partes = PATRON_FECHA_HORA.exec(valor);
    if (partes === null) throw new Error(mensaje);
    var anio = Number(partes[1]);
    var mes = Number(partes[2]);
    var dia = Number(partes[3]);
    var hora = Number(partes[4]);
    var minuto = Number(partes[5]);
    if (anio < CONFIG.ANIO_MIN || anio > CONFIG.ANIO_MAX) throw new Error(mensaje);
    if (mes < 1 || mes > 12) throw new Error(mensaje);
    if (dia < 1 || dia > diasDelMes(anio, mes)) throw new Error(mensaje);
    if (hora > 23 || minuto > 59) throw new Error(mensaje);
    return { anio: anio, mes: mes, dia: dia, hora: hora, minuto: minuto };
  }

  // FR-03-002, SUP-007, DD-010
  function validarOpciones(opciones) {
    if (typeof opciones !== "object" || opciones === null) {
      throw new Error(CONFIG.MENSAJES.OPCIONES);
    }
    if (opciones.boletoPerdido !== true && opciones.boletoPerdido !== false) {
      throw new Error(CONFIG.MENSAJES.OPCIONES);
    }
  }

  // FR-01-005 CA4, SUP-001, DD-006
  // Minutos absolutos de una fecha y hora ya validada, sin zona horaria.
  function minutosAbsolutos(f) {
    return Date.UTC(f.anio, f.mes - 1, f.dia, f.hora, f.minuto) / MS_POR_MINUTO;
  }

  // FR-01-008, BR-011, SUP-001, DD-021
  // Minuto del día de reloj (0 a 1439) de una fecha y hora ya validada.
  function minutoDelDia(f) {
    return f.hora * MIN_POR_HORA + f.minuto;
  }

  // FR-03-001, FR-03-002, FR-03-003, FR-03-004, BR-007, BR-009, BR-013 (pasos ① a ⑤), DD-010, DD-021
  // Valida la captura en orden y devuelve m (minutos de estancia) y el minuto
  // del día de la entrada, que necesita la tarifa nocturna (BR-011).
  function validarCaptura(entrada, salida, opciones) {
    var fEntrada = validarFechaHora(entrada, CONFIG.MENSAJES.ENTRADA); // ①
    var fSalida = validarFechaHora(salida, CONFIG.MENSAJES.SALIDA);    // ②
    validarOpciones(opciones);                                          // ③
    var m = minutosAbsolutos(fSalida) - minutosAbsolutos(fEntrada);
    if (m < 0) throw new Error(CONFIG.MENSAJES.ORDEN);                  // ④
    if (m > CONFIG.ESTANCIA_MAX_MIN) throw new Error(CONFIG.MENSAJES.MAXIMO); // ⑤
    return { minutos: m, minutoDiaEntrada: minutoDelDia(fEntrada) };
  }

  // FR-01-008, BR-011, SUP-013, DD-021
  // La estancia es nocturna si la entrada cae en la ventana (22:00 a 05:59) y
  // la salida es anterior a la primera 08:00 después de la entrada.
  function esNocturna(m, minutoDiaEntrada) {
    var enVentana = minutoDiaEntrada >= CONFIG.NOCTURNA_INICIO_MIN ||
      minutoDiaEntrada < CONFIG.NOCTURNA_FIN_MIN;
    if (!enVentana) return false;
    var hastaLimite = minutoDiaEntrada < CONFIG.NOCTURNA_SALIDA_MIN
      ? CONFIG.NOCTURNA_SALIDA_MIN - minutoDiaEntrada
      : MIN_POR_DIA - minutoDiaEntrada + CONFIG.NOCTURNA_SALIDA_MIN;
    return m < hastaLimite;
  }

  // FR-01-002, FR-01-003, FR-01-004, FR-01-005, BR-002..BR-005
  // costo(r) del SRS-01 §4: primera hora, fracciones iniciadas y tope por bloque.
  function costoBloque(r) {
    if (r === 0) return 0;
    var fracciones = r > CONFIG.PRIMERA_HORA_MIN
      ? Math.ceil((r - CONFIG.PRIMERA_HORA_MIN) / CONFIG.FRACCION_MIN)
      : 0;
    return Math.min(CONFIG.TOPE_BLOQUE_PESOS,
      CONFIG.PRIMERA_HORA_PESOS + CONFIG.FRACCION_PESOS * fracciones);
  }

  // FR-01-001, FR-01-002, FR-01-003, FR-01-004, FR-01-005, FR-01-006, FR-01-008, BR-001..BR-005, BR-008, BR-011, BR-012, BR-013 (pasos ⑥ a ⑨), DD-008, DD-022
  // Detalle interno del cobro (SDD-01 §4.2). Única fuente de la verdad de la
  // tarifa: la usan cobrar y presentarCobro.
  function calcularDetalle(m, minutoDiaEntrada, boletoPerdido) {
    var detalle = {
      minutos: m,
      boletoPerdido: false,
      tolerancia: false,
      nocturna: false,
      bloquesCompletos: 0,
      costoUltimoBloque: 0,
      total: 0
    };
    if (boletoPerdido) {                                                // ⑥
      detalle.boletoPerdido = true;
      detalle.total = CONFIG.BOLETO_PERDIDO_PESOS;
      return detalle;
    }
    if (m <= CONFIG.TOLERANCIA_MIN) {                                   // ⑦
      detalle.tolerancia = true;
      return detalle;
    }
    var n = Math.floor(m / CONFIG.BLOQUE_MIN);                          // ⑧
    var r = m - n * CONFIG.BLOQUE_MIN;
    detalle.bloquesCompletos = n;
    detalle.costoUltimoBloque = costoBloque(r);
    detalle.total = n * CONFIG.TOPE_BLOQUE_PESOS + detalle.costoUltimoBloque;
    if (esNocturna(m, minutoDiaEntrada) &&                              // ⑨
        detalle.total > CONFIG.NOCTURNA_TOPE_PESOS) {
      detalle.nocturna = true;
      detalle.bloquesCompletos = 0;
      detalle.costoUltimoBloque = 0;
      detalle.total = CONFIG.NOCTURNA_TOPE_PESOS;
    }
    return detalle;
  }

  // FR-01-001..008 y FR-03-001..005 (FR-01-006, FR-01-007, FR-01-008, FR-03-003, FR-03-004, FR-03-005), DD-002, DD-008, DD-010
  // Con una captura no válida lanza el Error M-nn (pasos ① a ⑤). Con una
  // captura válida devuelve el total como número entero ≥ 0 (pasos ⑥ a ⑧).
  cobrar = function (entrada, salida, opciones) {
    var c = validarCaptura(entrada, salida, opciones);
    return calcularDetalle(c.minutos, c.minutoDiaEntrada, opciones.boletoPerdido).total;
  };

  // FR-02-002, FR-02-003, FR-01-008 (CA12), SUP-011, DD-001, DD-008, DD-011, DD-018
  // Dice qué mostrar en la zona de resultado. Recibe los textos tal como están
  // (no valida por su cuenta) y nunca lanza. F-01 vive aquí (DD-018).
  presentarCobro = function (entrada, salida, opciones) {
    try {
      var c = validarCaptura(entrada, salida, opciones);
      var detalle = calcularDetalle(c.minutos, c.minutoDiaEntrada, opciones.boletoPerdido);
      return { estado: "total", total: "Total: $" + detalle.total };  // F-01
    } catch (e) {
      if (e instanceof Error) return { estado: "error", mensaje: e.message };
      return { estado: "error", mensaje: CONFIG.MENSAJES.INESPERADO }; // M-06
    }
  };
})();
