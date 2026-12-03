# Ejemplo resuelto: cobro del estacionamiento

El proyecto completo, de la idea al cambio del cliente, hecho por una pareja (A y B) con el método del taller.

| Qué ver | Dónde |
|---|---|
| Decisiones del cliente y de la pareja | `estacionamiento/docs/VISION-00.md` y `SRS-01.md` (marcas `(cliente)`, `(pareja)`, `(supuesto)`) |
| Diseño y plan de tareas | `estacionamiento/docs/SDD-01.md` |
| Relevo, verificación y seguridad | `estacionamiento/docs/BITACORA.md` |
| Cambio controlado (tarifa nocturna) | `estacionamiento/docs/CR-001.md` |
| Reglas del agente de código | `estacionamiento/AGENTS.md` |
| Historial: un commit por tarea con IDs, de A y de B | `estacionamiento/historial-git.txt` · repositorio completo: `git clone estacionamiento/historial.bundle` |

**Probarlo:** `node pruebas.js` dentro de `estacionamiento/` y abrir `index.html` en el navegador.
**Auditarlo:** `python3 auditoria/verificar_trazabilidad.py ejemplo-resuelto/estacionamiento` desde la raíz del repositorio.

El `AGENTS.md` y los documentos son los de su momento: el formato de las plantillas vigentes está en `participante/plantillas/`.
