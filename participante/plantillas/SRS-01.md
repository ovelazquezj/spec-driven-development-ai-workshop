---
id: SRS-01
tipo: SRS
titulo: Requisitos de <nombre del proyecto>
estado: borrador
version: 0.1
autor: <tu nombre>
fecha: AAAA-MM-DD
depende_de: [VISION-00]
trazabilidad:
  origen: [VISION-00]
  afecta: [SDD-01]
---

# SRS-01 — Requisitos de <nombre del proyecto>

<!-- Fase 2 (Especificar): qué y por qué, sin tecnología. Marca cada decisión: (cliente), (pareja) o (supuesto). -->

## 1. Glosario
> ❓ **¿Qué palabras del dominio podrían entenderse de dos formas?**
> 💡 Defínelas una vez y úsalas siempre igual. Ej.: "**Préstamo vencido**: préstamo cuya fecha límite ya pasó a las 23:59 de ese día." Si el agente usa otro término, corrígelo.

| Término | Definición |
|---|---|
| | |

## 2. Áreas del sistema
> ❓ **¿En qué grandes áreas se agrupa lo que hace el sistema?**
> 💡 Cada área da el `AA` de los IDs: `01` Reglas de cálculo · `02` Interfaz · `03` Validación de datos…

| AA | Área |
|---|---|
| 01 | |

## 3. Requisitos funcionales
> ❓ **¿Qué debe hacer el sistema que el usuario pueda observar y tú puedas comprobar?**
> 💡 Un FR = una idea. Presente indicativo. Números concretos. Mínimo 2 CA: uno del camino feliz y uno de error o borde.

### FR-01-001 — <título corto>
- **Descripción:** El sistema …
- **Prioridad:** Must | Should | Could
- **Decidió:** (cliente) | (pareja) | (supuesto)
- **CA1 — Dado** … **cuando** … **entonces** …
- **CA2 — Dado** … **cuando** … **entonces** …

### FR-01-002 — <título corto>
- **Descripción:**
- **Prioridad:**
- **Decidió:**
- **CA1 —**
- **CA2 —**

<!-- Copia el bloque por cada requisito. No reutilices IDs. -->

## 4. Reglas del negocio (BR)
> ❓ **¿Qué reglas nunca se rompen, pase lo que pase?**
> 💡 "BR-001: Un usuario con multa pendiente no puede pedir libros." "BR-002: La multa nunca es negativa."

| ID | Regla | Decidió |
|---|---|---|
| BR-001 | | |

## 5. Requisitos no funcionales (NFR), incluida la seguridad
> ❓ **¿Qué umbral medible debe cumplir: rendimiento, compatibilidad, seguridad?**
> 💡 Cada NFR lleva métrica, umbral y forma de verificarlo. Incluye al menos estos de seguridad (OWASP ASVS 5.0, nivel 1):
> - **Validación de entradas** según el negocio (ASVS 2.2.1): "NFR-00x · fecha de devolución anterior al préstamo · se rechaza con mensaje y no se registra nada · prueba automática."
> - **Codificación de salida** (ASVS 1.2.1): "NFR-00y · un nombre con `<script>` capturado · se muestra como texto, no se ejecuta · prueba automática."

| ID | Métrica | Umbral | Verificación |
|---|---|---|---|
| NFR-001 | | | |

## 6. Supuestos
> ❓ **¿Qué estás dando por hecho? ¿En qué evidencia te basas?**
> 💡 Etiqueta: `[evidencia]` (cita la fuente), `[supuesto]` (tu decisión) o `[sin soporte]` (validar antes de aprobar).

| ID | Supuesto | Etiqueta | Fuente / justificación |
|---|---|---|---|
| SUP-001 | | | |

## 7. Preguntas abiertas
> ❓ **¿Qué no sabes todavía y no quieres que el agente invente?**
> 💡 El chat o el agente **agrega aquí** lo que detecte y **no lo resuelve solo**. Las reglas del negocio las responde el cliente; tú anotas su respuesta antes de aprobar.

| ID | Pregunta | Respuesta | Quién respondió | Estado |
|---|---|---|---|---|
| PA-001 | | | (cliente) / (pareja) | abierta |

## 8. Historial
> ❓ **¿Qué versiones ha tenido este documento y qué CR las originó?**
> 💡 Después de aprobado, **solo un CR cambia este documento**.

| Versión | Fecha | Cambio | Origen |
|---|---|---|---|
| 0.1 | | Borrador inicial | VISION-00 |

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
