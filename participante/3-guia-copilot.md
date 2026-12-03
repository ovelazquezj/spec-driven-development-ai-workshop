# 3 · Guía de Copilot: construir, verificar y continuar

Esta guía es para la parte del taller que ocurre en **GitHub Codespaces con Copilot**, el agente de código. Tenla abierta junto al
Codespace y copia cada texto tal cual, cambiando solo lo que está entre `< >`.

**Orden de las guías:** 1 · chat → 2 · repositorio → 3 · Copilot.

**Antes de empezar, ya deben tener** su repositorio en GitHub con `AGENTS.md`, `docs/VISION-00.md` y `docs/BITACORA.md` (guía 2).

---

## 1. Abrir el Codespace y Copilot
1. En GitHub, abran su repositorio → botón verde **Code** → pestaña **Codespaces** → **Create codespace on main**.
   Se abre un editor en el navegador (VS Code). La primera vez tarda uno o dos minutos.
2. Abran el chat de Copilot: el icono de Copilot en la barra superior, o `Ctrl + Alt + I`.
3. En el selector que está debajo del cuadro de texto, cambien el modo a **Agent**. En modo Agent, Copilot puede leer y crear archivos y
   correr comandos en la terminal; siempre les pide permiso antes de correr un comando.
4. Abran también una terminal: menú **Terminal → New Terminal**.

> **No usen** la opción "Generate Agent Instructions": su `AGENTS.md` ya tiene sus reglas.

## 2. Comprobar que Copilot lee sus reglas
Copilot lee solo el archivo `AGENTS.md` de la raíz del repositorio. Compruébenlo antes de darle trabajo:
```text
¿Qué reglas de trabajo tienes para este proyecto? Resúmelas en 5 líneas. No escribas código.
```
**Si responde con sus reglas** (confirmar antes de construir, una tarea a la vez, no decidir por ustedes, llevar la bitácora…), sigan.
**Si no las menciona:** revisen que el archivo se llame exactamente `AGENTS.md` (con mayúsculas) y que esté en la raíz, no dentro de `docs/`
ni de `plantillas/`. Abran un chat nuevo y pregunten otra vez.

## 3. Subir cada documento que les entrega el chat
Los requisitos, el diseño, las tareas y el CR los escriben con el chat (guía 1). Cada vez que aprueben uno:
1. En el explorador de archivos del Codespace (a la izquierda), clic derecho en `docs` → **New File** → el nombre que toca:
   - `SRS-01.md` para los requisitos;
   - `SDD-01.md` para el diseño y las tareas;
   - `CR-001.md` para el cambio del cliente.

   Si el archivo ya existe, ábranlo y reemplacen su contenido.
2. Peguen el documento, revisen que diga `estado: aprobado` y guarden (`Ctrl + S`).
3. Abran `docs/BITACORA.md`, reemplacen su contenido por la bitácora nueva que les entregó el chat y guarden.
4. En la terminal, cambiando el mensaje según el documento:
   ```bash
   git add -A
   git commit -m "Requisitos (SRS-01) aprobados"
   git push
   ```

## 4. Construir
**4.1 Confirmar y validar** (un solo mensaje, antes de cualquier código):
```text
Lee AGENTS.md y los documentos de docs/. Confirma lo que entiendes en máximo 10 líneas.
Lista supuestos y huecos como preguntas abiertas. Separa "lo exige el SRS" de "lo recomiendo yo". No escribas código.
```
Lean su respuesta. Respondan sus preguntas; si son del negocio (cuánto, cuándo, qué se permite), pregúntenselas al cliente.

**4.2 Una tarea a la vez:**
```text
Implementa T-01 de SDD-01. Corre todas las pruebas. Registra en docs/BITACORA.md §2 los criterios de T-01
con PASS/FAIL y su evidencia, y en §1 qué decidiste, en qué estado quedó y qué sigue. Haz commit citando IDs y push.
No avances a T-02.
```
Copilot les pedirá permiso para correr comandos (pruebas, `git commit`, `git push`): léanlos y acepten.
Cuando termine, **revisen ustedes**: corran las pruebas en la terminal y abran el producto. Para una página web, en la terminal:
```bash
python3 -m http.server 8000
```
Codespaces muestra un aviso para abrir el puerto 8000 en el navegador; ahí abran `index.html`. Luego cambien `T-01` por `T-02` y repitan.

**4.3 Si algo falla,** digan qué requisito y qué ejemplo fallan, y qué vieron:
```text
FR-01-002/CA2 falla: con 61 min el total es 20 (debe ser 30). Corrige solo eso y vuelve a correr todas las pruebas.
```
❌ "No funciona, arréglalo".

**4.4 Recordatorio** (si terminó una tarea sin actualizar la bitácora o sin push):
```text
Actualiza la bitácora: qué hiciste, qué decidiste, en qué estado quedó y qué sigue. Luego commit y push.
```

## 5. Verificar
**5.1 ¿Las pruebas pueden fallar?**
```text
Muéstrame en qué parte del código está la regla de <una regla importante, por ejemplo el tope de $150 por día>.
Cámbiala a propósito (por ejemplo, a 1500), corre todas las pruebas y dime cuáles fallan y qué requisito nombran.
Después regrésala como estaba, corre todas las pruebas otra vez y anota el experimento en la bitácora.
```
Si fallan pruebas, sirven. Si no falla ninguna, esa regla no tiene prueba:
```text
Ninguna prueba falló al cambiar <la regla>. Agrega la prueba de su requisito y corre todas las pruebas.
```
**5.2 Seguridad:**
```text
Haz la revisión de seguridad: entradas validadas según el negocio (ASVS 2.2.1), texto mostrado sin interpretarlo como
código (ASVS 1.2.1), sin eval() (ASVS 1.3.2). Registra el resultado en BITACORA §3. Commit y push.
```

## 6. El relevo: B continúa desde su laptop
**A, antes de irse:**
```text
Voy a entregar el proyecto. Actualiza la bitácora con el estado completo y qué sigue. Commit y push.
```
**B, en su propio Codespace:** en la terminal `git pull`, y un chat **nuevo** de Copilot (botón **+** del chat), en modo Agent:
```text
Retomo este proyecto. Lee AGENTS.md, docs/ y el historial de git. Registra el relevo en BITACORA §1
(quién retoma, desde qué commit, qué leíste). Lo que no esté documentado, levántalo como pregunta abierta. No cambies código.
```
Lean lo que registró: cada pregunta abierta es algo que A no dejó escrito.

## 7. El cambio del cliente
El CR **se escribe en el chat** donde hicieron sus documentos (guía 1, paso 7). Cuando esté aprobado y subido a `docs/CR-001.md`:

**7.1 Compararlo con el código, sin cambiar nada:**
```text
Lee docs/CR-001.md. Compáralo con el código y dime si algo no cuadra. No cambies nada todavía.
```
**7.2 Implementarlo** (si todo cuadra, o después de corregir el CR):
```text
CR-001 aprobado. Publica SRS-01 y SDD-01 en la versión nueva que dice el CR, implementa el cambio, agrega pruebas para los
ejemplos nuevos, corre TODAS las pruebas, haz la revisión de seguridad, actualiza la bitácora con el estado y haz commit y push.
```

## 8. Revisar la evidencia que dejaron
1. Un chat **nuevo**, sin historial:
   ```text
   Sin que te cuente nada, solo con lo que hay en el repositorio: ¿qué es este proyecto, qué está verificado,
   qué cambió con el CR-001 y qué sigue?
   ```
   ¿Le atinó? Lo que no supo contestar es lo que no quedó escrito.
2. **El script de trazabilidad.** Viene en el kit, en `auditoria/verificar_trazabilidad.py`, y subió a su repositorio con lo demás.
   Se corre en la terminal **del Codespace**, no en su laptop: el Codespace ya trae Python, no hay que instalar nada.
   1. Comprueben que Python está:
      ```bash
      python3 --version
      ```
      Debe responder `Python 3.` y un número.
   2. Córranlo sobre su repositorio (el punto final significa "esta carpeta"):
      ```bash
      python3 auditoria/verificar_trazabilidad.py .
      ```
   3. Lean el reporte: dice cuántos requisitos tienen diseño, código, prueba y verificación en la bitácora. Lo que diga **CRÍTICO** es
      lo que falta. Pídanle a Copilot que se los explique si no lo entienden:
      ```text
      Explícame este reporte de trazabilidad y qué falta para que no haya hallazgos críticos. No cambies nada.
      ```
3. En la terminal:
   ```bash
   git log --oneline
   ```
   ¿Hay un commit por tarea? ¿Se ve que A entregó y B continuó? ¿Está el CR?
4. Respondan en una línea: **¿alguien podría continuar este proyecto mañana?** Si no, ¿qué le faltaría?
5. Pidan al agente que lo anote:
   ```text
   Anota en la bitácora el resultado de la revisión: <sus respuestas>. Commit y push.
   ```

---

## Si algo sale mal
| Qué pasa | Qué hacer |
|---|---|
| Copilot no aparece o no hay modo Agent | Revisen que iniciaron sesión en GitHub dentro del Codespace (icono de cuenta, abajo a la izquierda). Recarguen la página. |
| Copilot dice que se acabó su cuota | Sigan en el Codespace del compañero, o construyan en el chat gratuito: una tarea por mensaje, como archivo completo, y súbanlo al repositorio. |
| El agente hizo más de una tarea | "Deshaz lo que no era de T-0n con git y quédate solo con T-0n." Revisen con `git log` y `git diff`. |
| El agente no actualizó la bitácora | El recordatorio del paso 4.4. |
| `git push` falla con "rejected" | En la terminal: `git pull --rebase` y luego `git push`. |
| La conversación se alargó y el agente se confunde | Chat nuevo: "Lee AGENTS.md, SDD-01 y BITACORA; continúa con T-0n." El estado vive en los archivos. |
| No saben qué hizo el agente | `git log --oneline` y `git show` del último commit; y la bitácora. |
| `python3 --version` no responde o dice "command not found" | Pídanle a Copilot: "Corre auditoria/verificar_trazabilidad.py sobre este repositorio y explícame el reporte". Si tampoco puede, avisen al instructor. |
| "No such file" al correr el script | La carpeta `auditoria` no subió al repositorio. Arrástrenla desde el kit al explorador del Codespace; luego `git add -A`, `git commit -m "Script de auditoría"`, `git push`. |
| El script dice que no hay requisitos | El chat no usó los IDs de la plantilla (`FR-01-001`). Pídanle a Copilot que se los muestre en `docs/SRS-01.md`. |

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
