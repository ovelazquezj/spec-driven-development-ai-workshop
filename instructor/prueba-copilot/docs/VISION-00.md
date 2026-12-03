---
id: VISION-00
tipo: VISION
titulo: Cobro del estacionamiento
estado: aprobado
version: 1.1
autor: Pareja del ejemplo (A y B)
fecha: 2026-11-16
depende_de: [ENUNCIADO-01]
trazabilidad:
  origen: [ENUNCIADO-01]
  afecta: [SRS-01]
---

# VISION-00 — Cobro del estacionamiento

## 1. Experiencia
Llega un auto a la caseta. En el navegador de escritorio, el cajero tiene abierta una sola pantalla en español con:
- dos campos de fecha y hora (`datetime-local`), con etiquetas visibles "Entrada" y "Salida";
- una casilla "Boleto perdido";
- un botón "Calcular".

El cajero captura la entrada que trae el boleto y la hora de salida, y pulsa "Calcular". En la zona del resultado aparece el total en pesos enteros, por ejemplo `Total: $40`. Si falta un dato o la captura no es válida, en esa misma zona aparece un mensaje que explica el motivo y no se muestra ningún total. Si el cajero cambia cualquier dato, el resultado anterior se borra. (pareja)
Si el cliente perdió su boleto, el cajero marca la casilla. El campo de entrada sigue activo. Si el cajero no conoce la hora de entrada, captura la misma que la salida (SRS-01 SUP-002). (pareja)
En el hito deseable, el cajero también ve el tiempo de estancia (por ejemplo `1 h 20 min`), pulsa "Nuevo cobro" para limpiar la pantalla antes del siguiente auto y puede operar todo con Tab y Enter. (pareja)

## 2. Objetivo y resultado
- **Problema:** el cajero necesita saber cuánto cobrar al salir sin calcular a mano las reglas de tolerancia, fracciones, tope por bloque de 24 h y boleto perdido. (cliente)
- **Objetivo:** el cajero obtiene el total correcto para cualquier captura válida y un mensaje claro para cualquier captura inválida, con el 100 % de los CA automáticos pasando en `node pruebas.js`. No hay meta de tiempo. (pareja)
- **Sale bien:** se muestra el total en el formato `$N`. (pareja)
- **Sale mal:** se muestra el motivo del error en la zona del resultado y no se muestra ningún total. (pareja)

## 3. Usuarios y acciones
| Usuario | Acciones |
|---|---|
| Cajero (único usuario) (pareja) | Capturar entrada y salida, marcar boleto perdido, calcular el total. Deseable: ver el tiempo de estancia e iniciar un nuevo cobro. |

## 4. Alcance por hitos
| Hito | Incluye | Prioridad |
|---|---|---|
| Mínimo | `cobrar()` en `logica.js` con todas las reglas del cliente. `pruebas.js` con todos los CA automáticos. Pantalla con captura (`datetime-local` y casilla), botón "Calcular", total y mensaje de error en la zona del resultado. Etiquetas visibles en cada campo. El resultado se borra al editar un campo o la casilla (FR-02-010). Validación de entradas según el negocio (ASVS 2.2.1). Salida codificada en la pantalla (ASVS 1.2.1). (pareja) | Must |
| Deseable | Tiempo de estancia junto al total. Botón "Nuevo cobro". Operación completa con teclado (Tab y Enter para calcular). (pareja) | Should |
| Extra | Desglose completo del cobro (bloques, último bloque, tolerancia, boleto perdido). Anuncio del resultado a lectores de pantalla. (pareja) | Could |

- No se pasa al siguiente hito sin terminar el anterior.
- En el taller se construye solo el hito mínimo y la revisión final. El deseable y el extra quedan especificados para después. (pareja)

## 5. Fuera de alcance (pareja)
- Cobro o pago real.
- Impresión de ticket.
- Tarifas por tipo de vehículo.
- Inicio de sesión de cajeros.
- Reportes o corte de caja.
- Varias casetas.
- Leer la hora automáticamente del reloj: el cajero la captura.
- Facturación.
- Guardar datos: no hay persistencia ni historial.
- Otros actores (supervisor, administrador).

## 6. Restricciones técnicas
- `index.html` con la interfaz. JavaScript puro, sin librerías. (cliente)
- La lógica va en `logica.js`, un script clásico sin `import`/`export`, que se carga con `<script src="logica.js">`. (cliente)
- `logica.js` define la función global `cobrar(entrada, salida, opciones)` (cliente):
  - `entrada` y `salida`: texto `"AAAA-MM-DDTHH:MM"` en hora local.
  - `opciones`: `{ boletoPerdido: boolean }`.
  - Devuelve el total en pesos, como número.
- Pruebas de todos los CA en `pruebas.js`, ejecutables con `node pruebas.js`, solo con módulos nativos de Node, sin `npm` ni `package.json`. (cliente / pareja)
- Seguridad OWASP ASVS 5.0, nivel 1: entradas validadas según el negocio (2.2.1) y salida codificada en la pantalla (1.2.1). (cliente)
- Plataforma: navegador de escritorio actual (Chrome/Edge). (pareja)
- Funciona con doble clic (`file://`) y en la vista previa de Codespaces, sin servidor. (pareja)
- Sin persistencia: cada cálculo es independiente. (pareja)
- Interfaz en español. Montos en pesos enteros con el formato `$150`. (pareja)
- `pruebas.js` carga `logica.js` con `node:fs` y `node:vm` (SDD-01 DD-004). (pareja)

## 7. Criterio de terminado del proyecto
El proyecto está terminado cuando se cumple todo lo siguiente (pareja):
- Todos los CA Must en PASS: los automáticos al correr `node pruebas.js` y los [manual] verificados por la pareja, todos registrados en la BITACORA.
- Revisión de seguridad hecha (ASVS 2.2.1 y 1.2.1) y registrada.
- Tablero de madurez al día en la BITACORA.
- Cada tarea T-nn en su propio commit que cita sus IDs.
- CR-001 aplicado por B en el relevo.
