# 1 · Guía del chat: de la idea a los documentos

Esta guía es para la parte del taller que ocurre en **un chat de IA gratuito** (Claude, ChatGPT o Gemini). Aquí la IA **pregunta**
y ustedes **deciden**. Tenla abierta junto al chat y copia cada texto tal cual, cambiando solo lo que está entre `< >`.

**Orden de las guías:** 1 · chat → 2 · repositorio → 3 · Copilot. En algunos pasos esta guía los manda a las otras dos.

---

## 1. Su carpeta de trabajo
1. Descompriman el kit en una carpeta con el nombre de su proyecto, por ejemplo `C:\taller\estacionamiento`.
   Todo lo de hoy vive en esa carpeta.
2. Dentro, creen una carpeta llamada `docs`. Ahí van a guardar sus documentos.

## 2. Empezar la conversación: el prompt socrático
1. Abran `prompt-socratico.md` y **léanlo completo**: son las reglas con las que el chat va a trabajar con ustedes.
2. Llenen lo que está entre `< >`: su idea, sus nombres y quién es el cliente (el instructor).
3. Abran el chat gratuito que prefieran y peguen el prompt completo como **primer mensaje**.
4. **Revisen la respuesta** antes de seguir:
   - ¿Explicó con sus propias palabras cómo va a trabajar? ¿Coincide con lo que ustedes leyeron?
   - ¿Entendió quién decide qué?
   - ¿Abrió la bitácora?
   - ¿Hizo **una sola** pregunta?

   Si no, corríjanlo:
   ```text
   Revisa la regla 1: una pregunta por mensaje. Empieza otra vez.
   ```

## 3. La VISION
1. Cuando el chat la pida, peguen el contenido de `plantillas/VISION-00.md`.
2. Respondan **una pregunta a la vez**. Si el chat ofrece opciones, elijan una o propongan otra.
3. Si una pregunta dice **[PARA EL CLIENTE]**, no la respondan ustedes: pregúntensela al instructor y pásenle su respuesta al chat:
   ```text
   Respuesta del cliente: <lo que dijo el instructor>.
   ```
4. Si su proyecto no es el estacionamiento y no saben con qué construirlo, el chat les va a dar opciones. Elijan una.
5. Cuando estén conformes, escriban:
   ```text
   Cierra la fase.
   ```
   El chat entrega la VISION completa y la bitácora.
6. **Léanla antes de aprobar**, como si fueran el usuario:
   - ¿Describe paso a paso lo que hace el usuario?
   - ¿Dice qué ve el usuario cuando algo sale mal?
   - ¿Dice con qué se construye: lenguaje, dónde se usa y cómo se prueba?
   - ¿Hay algo marcado `(supuesto)` que ustedes no decidieron?
   - ¿Dice qué **no** se va a construir?
7. Si algo no está bien, díganlo:
   ```text
   Corrige esto: <lo que está mal>. Vuelve a entregar la VISION completa.
   ```
   Cuando esté bien:
   ```text
   Aprobada. Cambia el estado a aprobado y actualiza la bitácora con la aprobación y en qué estado quedamos.
   ```
8. Guarden en su carpeta `docs`: la VISION como `VISION-00.md` y la bitácora como `BITACORA.md`.

> **Ahora sigan la guía 2 · repositorio**: van a subir todo a GitHub. Después regresen aquí, al paso 4.

## 4. Los requisitos (SRS)
1. En el mismo chat:
   ```text
   Ahora los requisitos. Te pego la plantilla. Pregúntanos una cosa a la vez.
   ```
   Peguen el contenido de `plantillas/SRS-01.md`.
2. Respondan sus preguntas. Las reglas del negocio (cuánto, cuándo, qué se permite) van al instructor.
3. `Cierra la fase.`
4. **Léanlos antes de aprobar:**
   - ¿Cada requisito tiene al menos **dos ejemplos con números**, uno normal y uno en el borde?
     Ejemplo: "dado 61 minutos, entonces paga $30".
   - ¿Cada regla del negocio dice `(cliente)`? Si dice `(pareja)` o `(supuesto)` y no la decidieron ustedes, pregúntenla.
   - ¿Hay requisitos de seguridad: revisar lo que se captura y mostrar el texto sin que se ejecute?
   - ¿Quedó alguna pregunta sin responder? Entonces todavía no se aprueba.
   - ¿Hay algo que nadie pidió? Que lo quite o lo pase a "fuera de alcance".
5. Aprueben como en la VISION y **súbanlos**: guía 3 · Copilot, paso 3 (archivo `docs/SRS-01.md`).

## 5. El diseño (SDD)
1. ```text
   Ahora el diseño. Te pego la plantilla. Pregúntanos una cosa a la vez.
   ```
   Peguen el contenido de `plantillas/SDD-01.md`.
2. `Cierra la fase.` Antes de aprobar:
   - ¿Usa el lenguaje y la plataforma que decidieron en la VISION?
   - ¿Cada decisión dice qué requisitos cumple y qué otra opción se descartó?
3. Todavía no lo suban: las tareas van en el mismo documento.

## 6. Las tareas
1. ```text
   Ahora las tareas, en la sección 6 del mismo documento de diseño. Entre 4 y 5 tareas pequeñas, cada una con lo que implementa
   y cómo se comprueba. Pregúntanos una cosa a la vez.
   ```
2. `Cierra la fase.` Revisen que cada tarea sea pequeña y diga cómo se comprueba.
3. **Súbanlo:** guía 3 · Copilot, paso 3. El diseño con las tareas va en `docs/SDD-01.md`.

> **Ahora sigan la guía 3 · Copilot, desde el paso 4:** el agente construye.

## 7. El cambio del cliente (CR)
Cuando el instructor anuncie un cambio, **lo aprobado no se edita**: el cambio se escribe en un documento nuevo, el CR.
1. En el chat de sus documentos (si ya no está, abran uno nuevo y peguen `prompt-socratico.md`, `docs/BITACORA.md` y los documentos de `docs`):
   ```text
   El cliente pide este cambio: "<el pedido, tal cual lo dijo el instructor>". Ayúdanos a escribir el CR con la plantilla
   que te pego. Pregúntanos una cosa a la vez: qué cambia, qué requisitos y documentos toca, cómo choca con lo ya aprobado
   y qué no está claro.
   ```
   Peguen el contenido de `plantillas/CR-001.md`.
2. Lo que no esté claro y sea del negocio, pregúntenlo al instructor.
3. `Cierra la fase.` Lean el CR y apruébenlo como los demás documentos.
4. **Súbanlo** como `docs/CR-001.md` (guía 3 · Copilot, paso 3) y sigan en la guía 3, paso 7.

---

## Si algo sale mal
| Qué pasa | Qué hacer |
|---|---|
| El chat hace varias preguntas juntas | "Revisa la regla 1: una pregunta por mensaje." |
| El chat decide algo que no le dijeron | "Eso no lo decidimos. Márcalo como pregunta y pregúntanos." |
| El chat responde una regla del negocio | "Esa regla es del cliente. Márcala [PARA EL CLIENTE] y espera." |
| El chat no entrega la bitácora | "Entrega la bitácora completa, con lo que decidimos y en qué estado quedamos." |
| Se acabaron los mensajes gratuitos | Abran la cuenta del compañero. Peguen `prompt-socratico.md`, `docs/BITACORA.md` y los documentos que ya tengan. |
| La conversación se cortó o se perdió | Lo mismo: chat nuevo con sus archivos. Todo lo importante está en ellos. |
| Una respuesta del cliente contradice algo ya aprobado | No editen lo aprobado: escriban un CR (paso 7). |

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
