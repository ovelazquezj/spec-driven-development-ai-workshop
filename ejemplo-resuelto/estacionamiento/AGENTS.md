# AGENTS.md — Cobro del estacionamiento

## Qué es
Pantalla de caseta que calcula cuánto paga un auto al salir. Tiene 3 archivos:
- `logica.js`: script clásico con `CONFIG`, `cobrar(entrada, salida, opciones)` y `presentarCobro`.
- `index.html`: la interfaz.
- `pruebas.js`: las pruebas, que se corren con `node pruebas.js`.

Usa JavaScript puro, sin librerías, sin `npm` y sin `package.json`. Las pruebas corren en Node 18 o superior y usan solo módulos nativos.

**VISION, SRS, SDD y tareas vienen aprobados; no los reescribas; los cambios entran por CR.**

## Qué leer, en este orden
1. `docs/VISION-00.md`: experiencia, hitos y fuera de alcance.
2. `docs/SRS-01.md`: glosario, FR con sus CA, BR, NFR, SUP y textos exactos (§3.0).
3. `docs/SDD-01.md`: módulos, CONFIG, decisiones DD, tareas T-nn (§6) y trazabilidad (§7).
4. `docs/BITACORA.md`: estado actual y tablero de madurez.
5. `docs/CR-*.md`: cambios aprobados después de la línea base, si existen.

## Protocolo por tarea: Confirmar → Validar → Aprobar → Instruir
1. **Confirmar.** Repite la tarea T-nn que te pidieron, los FR y CA que cubre según SDD-01 §6, los archivos que vas a tocar y las DD que aplican. Todavía no escribes código.
2. **Validar.** Compara la tarea con SRS y SDD. Si algo falta, se contradice o es ambiguo, regístralo como PA en la BITACORA y pregunta. No lo inventes.
3. **Aprobar.** Espera a que la pareja diga "aprobado". Sin esa palabra, no ejecutas nada.
4. **Instruir.** Ejecuta solo esa tarea:
   - primero escribe las pruebas de sus CA y míralas fallar;
   - luego implementa;
   - corre todas las pruebas;
   - actualiza la BITACORA;
   - hace el commit de la tarea, citando sus IDs (sin `git push`).

El detalle de cada paso está en `guia-protocolo.md`.

## Lo que no puedes hacer
- Reescribir VISION, SRS o SDD, ni cambiar sus IDs. Los cambios entran por CR.
- Hacer más de una tarea por instrucción, o construir T-05 a T-09 sin una instrucción explícita.
- Inventar o cambiar reglas del negocio, o poner números de reglas fuera de `CONFIG`.
- Usar `import` o `export` en `logica.js`, librerías, CDN, `npm` o `package.json`.
- Usar `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` o `eval`. Tampoco puedes nombrarlas en `logica.js` ni en `index.html`, ni siquiera en comentarios (DD-019).
- Hacer que un mensaje de error repita lo que capturó el usuario.
- Marcar como PASS un CA [manual]: solo registras lo que reporte la pareja.
- Hacer `git push`, reescribir el historial o borrar pruebas que fallan para que todo "pase".

## Cómo verificar, antes de cerrar cada tarea
1. Corre `node pruebas.js`. Deben pasar **TODAS** las pruebas (`M FAIL = 0` y código de salida 0), no solo las de la tarea.
2. La búsqueda de NFR-005 en `index.html` y `logica.js` debe dar 0.
3. Haz la **revisión de seguridad** (ASVS 5.0 N1):
   - 2.2.1: validación según el negocio, cubierta por FR-03 y NFR-006;
   - 1.2.1: toda escritura en pantalla con `textContent`, cubierta por FR-02-004 y NFR-007.

   Es obligatoria en T-04 y en T-10, y en toda tarea que toque `index.html`.
4. Pide a la pareja que verifique los CA [manual] de la tarea.
5. Actualiza `docs/BITACORA.md` en el mismo commit: los CA en PASS o FAIL, el resultado de las pruebas y el tablero.

## Commits
Un commit por tarea, con este formato:
```
T-02: FR-01-001..007
node pruebas.js: 48 PASS / 0 FAIL
```
Si el cambio viene de un CR, el formato es: `CR-001: BR-006, FR-01-006`.
