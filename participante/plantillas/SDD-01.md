---
id: SDD-01
tipo: SDD
titulo: Diseño de <nombre del proyecto>
estado: borrador
version: 0.1
autor: <tu nombre>
fecha: AAAA-MM-DD
depende_de: [SRS-01]
srs_origen_version: 1.0
implementa: []            # lista de FR-… que este diseño cubre
trazabilidad:
  origen: [SRS-01]
  afecta: [código]
---

# SDD-01 — Diseño de <nombre del proyecto>

<!-- Fase 3 (Diseñar): §1 a §5. Fase 4 (Descomponer): §6. Marca cada decisión: (cliente), (pareja) o (supuesto). -->

## 1. Vista general
> ❓ **¿En qué módulos se divide el sistema y qué responsabilidad tiene cada uno?**
> 💡 Ej.: `Reglas` (cálculos puros, sin interfaz), `Validacion` (datos de entrada), `Interfaz` (captura y muestra), `CONFIG` (valores). Separar las reglas de la interfaz permite probarlas con `node`.

| Módulo | Responsabilidad | FR que satisface |
|---|---|---|
| | | |

## 2. Estados u operaciones
> ❓ **¿Por qué estados pasa el sistema, o qué pasos sigue una operación, y qué evento provoca cada paso?**
> 💡 `CAPTURA →(Calcular)→ RESULTADO`; `CAPTURA →(dato inválido)→ ERROR → CAPTURA`.

```text
<diagrama en texto>
```

## 3. Flujo de una operación
> ❓ **¿Qué ocurre, en orden, desde que el usuario captura hasta que ve el resultado?**
> 💡 `leer entradas → validar (BR, NFR de seguridad) → calcular con CONFIG → mostrar codificado → registrar`.

<respuesta>

## 4. Modelo de datos y CONFIG
> ❓ **¿Qué datos entran y salen, y qué valores numéricos tienen las reglas?**
> 💡 Concentra todos los números en un objeto `CONFIG`. Así un CR cambia un valor, no 10 lugares del código.

```js
const CONFIG = { /* … */ };
```

## 5. Decisiones de diseño
> ❓ **¿Qué decidiste, qué FR/NFR satisface y qué alternativa descartaste?**
> 💡 Si la decisión es grande o discutible, abre un ADR y enlázalo.

| ID | Decisión | Satisface | Alternativa descartada | Decidió | ADR |
|---|---|---|---|---|---|
| DD-001 | | | | | — |

## 6. Plan de tareas
> ❓ **¿En qué orden se construye para que cada paso sea verificable?**
> 💡 Primero el hito mínimo completo. Una tarea = una instrucción al agente = un commit. Cada tarea termina cuando sus CA están en PASS y **todas** las pruebas anteriores siguen pasando.

| Tarea | Descripción | Implementa | Se verifica con | Hito |
|---|---|---|---|---|
| T-01 | | | | Mínimo |

## 7. Convención de trazabilidad en el código
> ❓ **¿Cómo encontrará un auditor el código de cada requisito?**
> 💡 Comentario antes de cada función: `// FR-01-003, DD-002`. Commits: `T-03: FR-01-001..003`.

<respuesta>

## 8. Historial
> ❓ **¿Qué versiones ha tenido el diseño y qué CR o ADR las originó?**

| Versión | Fecha | Cambio | Origen |
|---|---|---|---|
| 0.1 | | Borrador inicial | SRS-01 v1.0 |

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
