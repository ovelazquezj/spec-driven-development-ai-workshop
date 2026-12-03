---
id: BITACORA
tipo: BITACORA
titulo: Bitácora de <nombre del proyecto>
estado: vivo
version: —
autor: <tu nombre>
fecha: AAAA-MM-DD
depende_de: [SRS-01, SDD-01]
trazabilidad:
  origen: []
  afecta: [auditoría]
---

# BITACORA — <nombre del proyecto>

<!-- Nace en la fase 0, con las reglas del agente (AGENTS.md §5): el chat la lleva desde el primer mensaje y la entrega al cerrar
     cada fase; después la sigue el agente de código. Ustedes la revisan: si falta una decisión o un sello, corríjanla.
     Una línea por evento. Lo más reciente al final. Si pasa de ~150 líneas, resume y archiva. -->

## 1. Decisiones y relevos
> ❓ **¿Qué decidiste, cuándo y dónde está la evidencia? ¿Quién retomó el trabajo de quién?**
> 💡 `2026-11-05 10:05 · Reglas del agente (AGENTS.md v0.1) pegadas al chat · (pareja)`
> 💡 `2026-11-05 10:20 · 15 min exactos pagan $0 · (cliente) · SRS-01 PA-001`
> 💡 `2026-11-05 10:42 · Aprobado SRS-01 v1.0 · PA-001..003 respondidas (cliente)`
> 💡 Relevo: `2026-11-05 12:10 · B retoma desde el commit 3fbd038, sin contacto con A · leyó AGENTS.md, SRS-01, SDD-01, esta BITACORA`

| Fecha/hora | Evento | Referencia |
|---|---|---|
| | | |

## 2. Verificación
> ❓ **¿Qué criterios de aceptación comprobaste y con qué resultado?**
> 💡 Una fila por CA. Evidencia = qué observaste (salida de `node pruebas.js`, valor, captura). El script de auditoría lee esta tabla.
> Antes de cerrar una tarea o un CR se vuelven a correr **todas** las pruebas.

| Fecha/hora | CA | Resultado | Evidencia |
|---|---|---|---|
| | <FR-xx-nnn/CAn> | <PASS, FAIL o PENDIENTE-HUMANO> | |

## 3. Revisión de seguridad
> ❓ **¿Qué revisaste de seguridad antes de cerrar cada tarea o CR, y qué encontraste?**
> 💡 `T-05 · ASVS 2.2.1 entradas validadas: PASS · ASVS 1.2.1 salida codificada: FAIL (innerHTML en el nombre) → corregido · ASVS 1.3.2 sin eval(): PASS`

| Fecha/hora | Tarea o CR | Requisito ASVS | Resultado | Evidencia |
|---|---|---|---|---|
| | | | | |

## 4. Interacción con el agente
> ❓ **¿Qué instrucciones clave diste y qué corregiste del agente?**
> 💡 `T-04 · el agente propuso guardar en localStorage (fuera de alcance) → rechazado, ver VISION-00 §5`. Esto es evidencia de tu trabajo como arquitecto.

| Fecha/hora | Instrucción / corrección | Resultado |
|---|---|---|
| | | |

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
