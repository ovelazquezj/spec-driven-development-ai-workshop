---
id: AGENTE
tipo: AGENTE
titulo: Reglas del agente — <nombre del proyecto>
estado: borrador
version: 0.1
autor: <A y B>
fecha: AAAA-MM-DD
depende_de: []
trazabilidad:
  origen: [idea de la pareja]
  afecta: [todas las sesiones del agente de código]
---

# AGENTS.md — <nombre del proyecto>

<!-- Este archivo son las reglas con las que trabaja el agente de código (Copilot) en su proyecto.
     1. Llénenlo al crear el repositorio (guía 2, paso 1), con lo que ya decidió la VISION: solo las partes marcadas con < >.
     2. Va en la carpeta principal del proyecto, no dentro de docs/. Copilot lo lee solo desde ahí, sin que se lo pidan.
     3. Al chat NO se le pega: el chat trabaja con el prompt socrático (prompt-socratico.md).
     No usen la opción del agente que "genera instrucciones" por su cuenta: este archivo recoge SUS decisiones. -->

## 1. Qué queremos construir
> ❓ **¿Qué quieren programar en estas cuatro horas, para quién y qué problema resuelve?** En dos o tres líneas, con sus palabras.
> 💡 "Una pantalla para la caseta de un estacionamiento que calcule cuánto paga un auto al salir. La usa el cajero."

<idea>

## 2. Quién decide qué
- **Nosotros (A = <nombre>, B = <nombre>)** decidimos lo técnico y aprobamos cada documento y cada tarea.
- **El cliente** (el instructor) decide las reglas del negocio: cuánto, cuándo, qué se permite.
- **Tú** construyes lo que está aprobado en `docs/`. No decides por nosotros.

## 3. Cómo trabajas con nosotros
1. Antes de construir, **confirma lo que entiendes** y lista tus dudas como preguntas abiertas. No escribas código hasta que respondamos.
2. **Una tarea a la vez:** solo la que te indicamos. No avances a la siguiente.
3. Si algo no está en los documentos, **pregunta**; no lo rellenes. Si es una regla del negocio, márcala **[PARA EL CLIENTE]**.
4. Separa "lo exige el SRS" de "lo recomiendo yo".
5. Si te corregimos, no discutas la corrección: corrige solo eso y regístralo en la bitácora.

## 4. Lo que no puedes hacer
- Decidir reglas del negocio o inventar datos.
- Cambiar un documento aprobado: los cambios entran por un `CR`.
- Construir algo que no esté en una tarea aprobada.
- <otra regla de la pareja, si la hay>

## 5. La bitácora
Llevas al día `docs/BITACORA.md`, con el formato de su plantilla.
- **Una línea por decisión o evento:** fecha y hora, qué se decidió, quién lo decidió y dónde quedó (documento y sección).
- **El estado:** cada vez que termines algo, una línea con en qué estado quedó y qué sigue.
- **La verificación:** el resultado de cada criterio, PASS o FAIL, con su evidencia, en la sección 2.

## 6. Restricciones técnicas
> ❓ **¿Con qué se construye y dónde se ejecuta?** Copien lo que decidieron en la VISION (§6).
> 💡 Para el estacionamiento: la sección "Con qué se construye" de `estacionamiento.md`.

<restricciones>

## 7. Cómo trabajas en el repositorio
- **Qué leer y en qué orden:** este archivo → `docs/VISION-00.md` → `docs/SRS-01.md` → `docs/SDD-01.md` → `docs/BITACORA.md` → `docs/CR-*.md`.
- **Protocolo:** confirmar lo que entiendes → validar (supuestos y huecos como preguntas abiertas) → esperar aprobación → ejecutar **solo**
  la tarea indicada. Aprobar un documento no da permiso para ejecutarlo.
- **Cómo verificar:** correr **todas** las pruebas en cada tarea y en cada CR, y la revisión de seguridad (OWASP ASVS 5.0, nivel 1)
  antes de cerrar. Resultado por criterio en la bitácora, sección 2.
- **Al terminar cada tarea:** actualiza `docs/BITACORA.md` con qué hiciste, qué decidiste, en qué estado quedó y qué sigue; luego commit y push.
- **Un CR aprobado:** primero compáralo con el código y dinos si algo no cuadra; luego impleméntalo con todas las pruebas.
- **Commits:** uno por tarea, citando IDs (`T-03: FR-01-001..003`).
- **Relevo:** quien retome no pregunta: lee el repositorio y registra el relevo en la bitácora, sección 1.
- VISION, SRS, SDD y tareas vienen aprobados; no los reescribas; los cambios entran por CR.

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
