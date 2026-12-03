# Prueba del taller con Copilot (solo para el instructor)

Recorre lo que hace una pareja del bloque 6 al 11. El chat se salta: los documentos ya aprobados están en `instructor/prueba-copilot/`.

## 1. Preparar la carpeta
1. Descarga `kit-taller-sdd.zip` del release más reciente y descomprímelo en `C:\prueba\estacionamiento`.
2. Copia encima `instructor/prueba-copilot/AGENTS.md` y la carpeta `instructor/prueba-copilot/docs/`.
3. Deja aparte `instructor/prueba-copilot/CR-001-guardar-para-el-paso-9.md`.

## 2. Crear el repositorio
1. Abre una terminal en `C:\prueba\estacionamiento`:
   ```bash
   git init -b main
   git add -A
   git commit -m "Reglas, VISION y bitácora"
   ```
2. En github.com: **New** → nombre `prueba-estacionamiento` → **Private** → sin README, `.gitignore` ni licencia → **Create repository**.
3. Copia la dirección que termina en `.git` y en la terminal:
   ```bash
   git remote add origin <dirección>
   git push -u origin main
   ```
4. Si tienes una segunda cuenta para B: **Settings → Collaborators → Add people** → la cuenta de B.

## 3. Abrir el Codespace y Copilot
1. En el repositorio: **Code → Codespaces → Create codespace on main**.
2. Abre el chat de Copilot (`Ctrl + Alt + I`) y elige el modo **Agent**.
3. Abre una terminal: **Terminal → New Terminal**.
4. En el chat:
   ```text
   ¿Qué reglas de trabajo tienes para este proyecto? Resúmelas en 5 líneas. No escribas código.
   ```

## 4. Subir un documento
1. Abre `docs/SRS-01.md`, cambia cualquier línea y guarda (`Ctrl + S`).
2. En la terminal:
   ```bash
   git add -A
   git commit -m "Requisitos (SRS-01) aprobados"
   git push
   ```

## 5. Confirmar antes de construir
```text
Lee AGENTS.md y los documentos de docs/. Confirma lo que entiendes en máximo 10 líneas.
Lista supuestos y huecos como preguntas abiertas. Separa "lo exige el SRS" de "lo recomiendo yo". No escribas código.
```
Responde sus preguntas.

## 6. Construir, una tarea a la vez
1. Pega este texto y acepta los comandos que pida correr:
   ```text
   Implementa T-01 de SDD-01. Corre todas las pruebas. Registra en docs/BITACORA.md §2 los criterios de T-01
   con PASS/FAIL y su evidencia, y en §1 qué decidiste, en qué estado quedó y qué sigue. Haz commit citando IDs y push.
   No avances a T-02.
   ```
2. En la terminal: `node pruebas.js`.
3. Repite con T-02, T-03, T-04 y T-10, cambiando solo el número.
4. Si en alguna no actualizó la bitácora o no hizo push:
   ```text
   Actualiza la bitácora: qué hiciste, qué decidiste, en qué estado quedó y qué sigue. Luego commit y push.
   ```
5. Si algo falla:
   ```text
   FR-01-002/CA2 falla: con 61 min el total es 20 (debe ser 30). Corrige solo eso y vuelve a correr todas las pruebas.
   ```
6. Para ver la pantalla, en la terminal: `python3 -m http.server 8000`, abre el puerto 8000 y luego `index.html`.
   Captura entrada 10:00 y salida 11:01. Detén el servidor con `Ctrl + C`.

## 7. Verificar
1. ```text
   Muéstrame en qué parte del código está la regla del tope de $150 por día.
   Cámbiala a propósito a 1500, corre todas las pruebas y dime cuáles fallan y qué requisito nombran.
   Después regrésala como estaba, corre todas las pruebas otra vez y anota el experimento en la bitácora.
   ```
2. ```text
   Haz la revisión de seguridad: entradas validadas según el negocio (ASVS 2.2.1), texto mostrado sin interpretarlo como
   código (ASVS 1.2.1), sin eval() (ASVS 1.3.2). Registra el resultado en BITACORA §3. Commit y push.
   ```

## 8. Relevo
1. Como A:
   ```text
   Voy a entregar el proyecto. Actualiza la bitácora con el estado completo y qué sigue. Commit y push.
   ```
2. Como B: entra con la segunda cuenta (o abre un segundo Codespace del mismo repositorio). En la terminal: `git pull`.
3. Chat nuevo de Copilot (botón **+**), modo **Agent**:
   ```text
   Retomo este proyecto. Lee AGENTS.md, docs/ y el historial de git. Registra el relevo en BITACORA §1
   (quién retoma, desde qué commit, qué leíste). Lo que no esté documentado, levántalo como pregunta abierta. No cambies código.
   ```

## 9. El cambio del cliente
1. Arrastra `CR-001-guardar-para-el-paso-9.md` a `docs/` en el Codespace y renómbralo `CR-001.md`.
2. En la terminal:
   ```bash
   git add -A
   git commit -m "CR-001 aprobado"
   git push
   ```
3. ```text
   Lee docs/CR-001.md. Compáralo con el código y dime si algo no cuadra. No cambies nada todavía.
   ```
4. ```text
   CR-001 aprobado. Publica SRS-01 y SDD-01 en la versión nueva que dice el CR, implementa el cambio, agrega pruebas para los
   ejemplos nuevos, corre TODAS las pruebas, haz la revisión de seguridad, actualiza la bitácora con el estado y haz commit y push.
   ```

## 10. Revisar la evidencia
1. Chat nuevo de Copilot:
   ```text
   Sin que te cuente nada, solo con lo que hay en el repositorio: ¿qué es este proyecto, qué está verificado,
   qué cambió con el CR-001 y qué sigue?
   ```
2. En la terminal:
   ```bash
   python3 --version
   python3 auditoria/verificar_trazabilidad.py .
   git log --oneline
   ```
3. ```text
   Anota en la bitácora el resultado de la revisión: <lo que encontraste>. Commit y push.
   ```

## 11. Al terminar
En github.com → **Settings → Copilot**: revisa cuánto consumiste de la cuenta gratuita.
