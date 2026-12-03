---
id: GUION-01
tipo: GUION
titulo: Guion del instructor — Taller SDD con IA (4 h)
estado: aprobado
version: 4.3
autor: Omar Francisco Velazquez Juarez
fecha: 2026-12-01
---

# Guion del instructor — De la idea a la evidencia: trabajar con una IA que colabora

**Duración:** 240 min. **Modalidad:** en parejas (A y B), cada uno con su laptop y su cuenta de GitHub. Previsto para 10 parejas.
**Herramientas:** un **chat gratuito** para especificar (fases 0 a 4) y **Copilot en modo agente, en Codespaces**, para construir (fases 5 a 7).
**Audiencia:** alumnos, profesores e investigadores.
**Proyecto:** el que elija cada pareja para estas cuatro horas. **Tú propones el estacionamiento** (`participante/estacionamiento.md`) y **eres el cliente de todos los proyectos**.
**Tesis:** *la IA es buena pero falla; trabajada como colaboradora, con reglas, registro y un repositorio, el ingeniero decide, verifica y deja evidencia.*

El hilo es un relato de trece bloques. Cada bloque es una frase del relato; donde hay práctica, la pareja la hace sobre su propio proyecto.
Los ejemplos salen del ejercicio de la pareja, no de otros proyectos. Los minutos se ajustan con tu ensayo cronometrado.

---

## Antes del taller (checklist)
- [ ] **Una semana antes,** pide a cada participante: cuenta de GitHub con sesión iniciada, un chat gratuito con sesión iniciada (Claude, ChatGPT
  o Gemini), Chrome o Edge, y saber `git commit`, `git push` y `git pull`. Pídeles que **piensen qué quieren programar en cuatro horas**.
- [ ] Descarga del release más reciente del repositorio `taller-sdd.pptx` y `kit-taller-sdd.zip`. Comparte el ZIP (enlace o memoria
  USB). No se imprime nada.
- [ ] Pide que Git esté instalado en la laptop de A (para el bloque 6). Si no lo está, el plan B de `2-guia-repositorio.md` lo hace todo en Codespaces.
- [ ] Para el estacionamiento, las reglas completas del cliente están en `instructor/cliente/reglas-estacionamiento.md` (turnos 0 y 1) y los
  cambios en `instructor/cliente/cambios.md`. Para los demás proyectos respondes sobre la marcha.
- [ ] Prueba el clip de *Booby Trap* (https://www.youtube.com/watch?v=L0mRMp2kbQY) en el equipo y el audio del aula. Se reproduce desde
  YouTube, sin descargarlo.

**Lo que recibe el participante:** `kit-taller-sdd.zip`, con tres guías numeradas en el orden de uso (`1-guia-chat.md`,
`2-guia-repositorio.md`, `3-guia-copilot.md`), `estacionamiento.md`, `prompt-socratico.md`, las plantillas (incluida la de ADR, para
después del taller) y el script de la revisión final.

---|---|---|---|
| 0:00–0:02 | 0 | ¿Qué quiero programar en estas cuatro horas? | 2 |
| 0:02–0:12 | 1 | El dilema actual: la IA es buena, pero falla | 10 |
| 0:12–0:20 | 2 | ¿Y si la IA fuera una herramienta colaborativa? | 8 |
| 0:20–0:31 | 3 | El ser humano crea e imagina: de la idea | 11 |
| 0:31–0:37 | 4 | Pero antes: las reglas del chat (prompt socrático) | 6 |
| 0:37–0:42 | 5 | Y entonces, registrar todo: la bitácora | 5 |
| 0:42–1:12 | — | Práctica: el primer mensaje y la VISION con el chat | 30 |
| 1:12–1:30 | 6 | Y ahora, el coordinador: las reglas del agente de código y el repositorio | 18 |
| 1:30–1:40 | — | Descanso | 10 |
| 1:40–2:20 | 7 | El chat construye los requisitos y las tareas; ustedes los leen, cuestionan, modifican y aprueban | 40 |
| 2:20–2:50 | 8 | El agente construye | 30 |
| 2:50–3:05 | 9 | Verificar | 15 |
| 3:05–3:35 | 10 | Otro lo continúa, y el cliente cambia algo: relevo y CR | 30 |
| 3:35–3:50 | 11 | Lo más importante: la evidencia que se puede rastrear y auditar | 15 |
| 3:50–4:00 | 12 | Cierre | 10 |
| | | **Total** | **240** |

---

## 0 · ¿Qué quiero programar en estas cuatro horas? (2 min)
Pregunta detonadora, sin respuesta todavía. "Piénsenlo en pareja. Yo les propongo uno: el cobro de un estacionamiento. En un rato me lo van a contar."

## 1 · El dilema actual: la IA es buena, pero falla (10 min)
La evolución de cómo trabajamos con la IA generativa, y dónde falla cada etapa. Solo estudios revisados por pares.

| Etapa | Qué gana | Dónde falla |
|---|---|---|
| **Chat** | Respuestas al instante | Ante descripciones ambiguas, incompletas o inconsistentes, más del 60 % de las respuestas de los modelos de código generan código en lugar de preguntar (F47, HumanEvalComm, ACM TOSEM 2025; modelos de 2024). |
| **Prompting** | Pedir mejor | Con asistente se escribió código menos seguro y se confió más en él (F15, Perry et al., ACM CCS 2023). En 89 escenarios, cerca del 40 % de 1,689 programas generados eran vulnerables (F32, Pearce et al.). |
| **Vibe coding** | El agente escribe y ejecuta | El término lo acuñó Karpathy en 2025: "olvidar que el código existe" (F10). Es la definición, no un estudio: no se le pone cifra. |

Remate: "La IA es buena. El problema es que falla con seguridad, y si nadie pregunta ni revisa, nadie lo nota."

## 2 · ¿Y si la IA fuera una herramienta colaborativa? (8 min)
- **Clip** (5 min) al inicio del bloque: *Star Trek: The Next Generation*, T3 E6, *Booby Trap*.
- **La idea** (3 min): un agente que ayuda a pensar, propone y discute, pero no resuelve por ti: colabora. La decisión es humana.
  Los cuatro papeles de hoy: ustedes deciden y aprueban; el chat pregunta y redacta; el agente ejecuta y prueba; el cliente (tú) fija las reglas del negocio.

## 3 · El ser humano crea e imagina: de la idea (11 min)
**Cada pareja expone su proyecto en 1 minuto** (qué, para quién, qué problema resuelve). Como cliente, acota cada uno: "en estas cuatro
horas, solo esto". Quien no tenga idea, toma el estacionamiento. Cierre: "para escribirla vamos a conversar con un chat… pero antes…".

## 4 · Pero antes: las reglas del chat (6 min)
Antes de hablar con la IA se le ponen reglas: quién decide qué, cómo trabaja y qué no puede hacer. Para el chat, esas reglas son el
**prompt socrático** (`prompt-socratico.md`): una pregunta por mensaje, opciones con su consecuencia, `[PARA EL CLIENTE]`, lo que nadie
sabe se pregunta, cada decisión con su dueño. Es su primer mensaje.

## 5 · Y entonces, registrar todo: la bitácora (5 min)
El prompt socrático le pide al chat que lleve la bitácora desde el primer mensaje: fecha, qué se decidió, quién lo decidió y dónde
quedó, y una línea de estado al cerrar algo. Al cerrar cada fase, el chat la entrega para copiarla. "Lo que no se registra, no pasó."

## Práctica: el primer mensaje y la VISION con el chat (30 min)
- **Su carpeta y el primer mensaje** (5 min, `1-guia-chat.md`, pasos 1 y 2): descomprimen el kit, abren `prompt-socratico.md`, lo leen
  completo, llenan su idea, sus nombres y el cliente, y lo pegan. Revisan que el chat explique con sus palabras cómo va a trabajar,
  abra la bitácora y haga **una** pregunta.
- **Lo que dice una VISION** (5 min): qué hace el usuario, qué es lo mínimo, qué pasa cuando sale mal, qué queda fuera y **con qué se
  construye**.
- **La VISION con el chat** (20 min, paso 3): el chat pregunta, ustedes deciden. Las preguntas `[PARA EL CLIENTE]` te las traen a la
  mesa. "Cierra la fase": leen la VISION como el usuario antes de aprobar.

**Listo cuando:** en `docs/` están su VISION aprobada y su bitácora, en su laptop.

## 6 · Y ahora, el coordinador: las reglas del agente de código y el repositorio (18 min)
| Min | Qué pasa |
|---|---|
| 0–5 | **La idea:** el repositorio coordina a personas y agentes sin que tengan que estar conectados al mismo tiempo. Lo que hay en él es la verdad del proyecto; los reportes y la bitácora son la conversación asíncrona. Ejemplos de tu práctica: un compañero continúa leyendo el repositorio sin preguntar; un agente en otra máquina recibe tareas por commit; dos repositorios que solo se hablan por un contrato versionado. |
| 5–7 | **Las reglas del agente de código:** `AGENTS.md` (o `CLAUDE.md`, según el agente) vive en el repositorio, Copilot lo lee solo en cada sesión y dice cómo construir. Al chat no se le pega. |
| 7–12 | **Práctica:** copian `plantillas/AGENTS.md` a la carpeta principal y lo llenan con su idea, sus nombres, una regla propia y lo que su VISION dice sobre con qué se construye (`2-guia-repositorio.md`, paso 1). |
| 12–18 | **Práctica: el repositorio desde cero** (`2-guia-repositorio.md`, pasos 2 a 7). A: `git init -b main`, `git add -A`, `git commit -m "Reglas, VISION y bitácora"`; repositorio **vacío** en GitHub; `git remote add origin <dirección>` y `git push -u origin main`; invita a B. B abre **su propio Codespace desde su laptop**, ve el commit y agrega su línea a la bitácora. A abre también su Codespace. |

**Listo cuando:** en GitHub se ven el commit de A y el de B, y los dos tienen su Codespace abierto.
**Si A no tiene Git en su laptop:** plan B de `2-guia-repositorio.md`.

## Descanso (10 min)

## 7 · El chat construye los requisitos y las tareas; ustedes los leen, cuestionan, modifican y aprueban (40 min)
| Min | Qué pasa |
|---|---|
| 0–5 | **La idea:** el chat redacta los requisitos (SRS), el diseño (SDD) y las tareas, siempre igual: se los piden, responden sus preguntas, "cierra la fase", lo leen, lo aprueban y lo suben a `docs/` con commit (`1-guia-chat.md`, pasos 4 a 6). Lo que importa:  El trabajo del ingeniero es **leer, cuestionar, modificar y aprobar**: ¿cada requisito se puede comprobar con un ejemplo con números? ¿quién decidió cada regla? ¿qué pasa en el borde? ¿hay algo que nadie pidió? |
| 5–38 | **Práctica:** en el mismo chat (o en uno nuevo con el prompt socrático, la bitácora y la VISION): "ahora los requisitos", "ahora el diseño" y "ahora las tareas". Al cerrar cada fase leen, corrigen y aprueban; copian los documentos a `docs/` en el Codespace y hacen commit. Las reglas del negocio te las preguntan a ti. |
| 38–40 | Bitácora al día en `docs/`. Commit y push. |

**Listo cuando:** SRS y SDD (con sus 4 o 5 tareas) aprobados, sin preguntas abiertas y push hecho.
**Si una pareja con proyecto propio se atora:** como cliente, recorta su alcance a lo mínimo.

## 8 · El agente construye (30 min)
En Copilot (modo **Agent**): confirmar y validar; responder sus preguntas; **una tarea por instrucción**, todas las pruebas y commit con IDs
(`3-guia-copilot.md`, paso 4). Si algo falla: el criterio que falla y lo que vieron, nunca "arréglalo".

**Listo cuando:** las tareas del mínimo están hechas, las pruebas pasan y cada tarea tiene su commit.

## 9 · Verificar (15 min)
- **Una prueba solo demuestra algo si puede fallar:** le piden al agente que les muestre dónde está una regla en el código, la cambie a
  propósito, corra las pruebas, les diga cuáles fallan y la regrese (`3-guia-copilot.md`, paso 5). No hace falta saber el lenguaje.
- **Revisión de seguridad** con el agente, registrada en la bitácora.
- **La prueba a mano:** usan lo que construyeron como lo usaría el cliente.

**Listo cuando:** el experimento, la seguridad y la prueba a mano están en la bitácora, y todas las pruebas pasan.

## 10 · Otro lo continúa, y el cliente cambia algo: relevo y CR (30 min)
| Min | Qué pasa |
|---|---|
| 0–4 | A deja la bitácora al día, commit y push. **B retoma desde su laptop, en su propio Codespace,** con un chat nuevo del agente, sin preguntarle a A, y registra el relevo. |
| 4 | **Anuncias el cambio:** para el estacionamiento, la tarifa nocturna; para los demás, inventas en su mesa un cambio pequeño que toque una regla ya aprobada. |
| 4–30 | **El CR nace en el chat** donde hicieron sus documentos: B le pega el pedido y la plantilla, y el chat pregunta una cosa a la vez (qué cambia, qué toca, cómo choca con lo aprobado, qué no está claro). Las preguntas de negocio vienen a ti. B aprueba y sube el CR. En el Codespace, el agente lo compara con el código y lo implementa con **todas** las pruebas, bitácora, commit y push. |

**Orden si el tiempo aprieta:** relevo registrado y CR analizado y aprobado primero; la implementación avanza hasta donde llegue y lo que falte queda en la bitácora.

## 11 · Lo más importante: la evidencia que se puede rastrear y auditar (15 min)
| Min | Qué pasa |
|---|---|
| 0–4 | **La idea:** este método deja evidencia. Para el **desarrollador**, quien continúa sabe qué se decidió y por qué. Para el **alumno**, demuestra su trabajo de ingeniero, no solo el código. Para el **investigador**, lo prometido queda fechado antes de los resultados. Para el **profesor**, evalúa el proceso con evidencia. |
| 4–15 | **Autoauditoría:** cada pareja audita su propio repositorio con `3-guia-copilot.md`, paso 8: una sesión nueva del agente que explica el proyecto sin que le cuenten nada, el script de trazabilidad, el historial de commits y la bitácora. |

## 12 · Cierre (10 min)
- **Llévenlo a su trabajo:** el primer paso para alumnos, profesores e investigadores (en la diapositiva).
- **Licencias:** hoy alcanzó con cuentas gratuitas; para trabajar así en proyectos reales se requiere una licencia de pago.
- **Tarea:** un cambio más con su CR (para el estacionamiento: "los profesores con tarjeta tienen 50 % de descuento", `instructor/cliente/cambios.md`).
  Entregar el repositorio y el reporte del script. Material: MIT (código) y CC BY 4.0 (instrumentos); cita: `CITATION.cff`.

---

## Cómo probarlo tú antes del taller
Sigue `instructor/prueba-copilot.md`: recorre con Copilot lo que hace una pareja del bloque 6 al 11, con los documentos del
estacionamiento ya aprobados (`instructor/prueba-copilot/`). Lo que se atore, se corrige en las guías antes del taller.

## Plan B
| Falla | Acción |
|---|---|
| Codespaces no abre o se agota Copilot | Construir en el chat, una tarea por mensaje como archivo completo (`3-guia-copilot.md`, "Si algo sale mal"). |
| Se agota la cuota del chat | Conversación nueva o cuenta del compañero: pegar el prompt socrático, la bitácora y los documentos. |
| Un proyecto propio no cabe | Recortar su alcance a lo mínimo, como cliente. |
| Una pareja muy atrasada en el bloque 7 | Como cliente, recorta su alcance a lo mínimo. |
| El reloj se atrasa | Se recorta la construcción (bloque 8). Relevo, CR y evidencia se conservan. |
