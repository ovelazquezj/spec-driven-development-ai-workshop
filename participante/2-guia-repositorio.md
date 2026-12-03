# 2 · Guía del repositorio: subir el proyecto a GitHub

Hasta aquí todo vive en la carpeta de **A**. Ahora esa carpeta se convierte en un repositorio de Git y se sube a GitHub, para que **B**,
el agente de código y cualquier persona puedan continuar desde ahí. Copien cada comando tal cual, cambiando solo lo que está entre `< >`.

**Antes de empezar, en la carpeta de A deben estar:** `docs/VISION-00.md` y `docs/BITACORA.md`, aprobadas con el chat (guía 1).

---

## 1. Las reglas del agente de código: `AGENTS.md`
El chat trabaja con el prompt socrático. El agente de código (Copilot) trabaja con otras reglas, que viven en el repositorio, en un
archivo: `AGENTS.md`. Copilot lo lee solo, sin que se lo peguen. Es el primer archivo de su repositorio.
1. Copien `plantillas/AGENTS.md` a la carpeta principal de su proyecto (junto a `docs`, no dentro).
2. Ábranlo y llenen solo lo que está entre `< >`:
   - **§1 Qué queremos construir:** su idea, en dos o tres líneas.
   - **§2 Quién decide qué:** sus nombres (A y B).
   - **§4 Lo que no puedes hacer:** una regla propia, si la tienen.
   - **§6 Restricciones técnicas:** lo que dice su VISION sobre con qué se construye. Para el estacionamiento, la sección
     "Con qué se construye" de `estacionamiento.md`.
3. Lean el resto: son las reglas que le van a exigir a Copilot cuando construya.

## 2. A: crear el repositorio en su laptop
1. Abran una terminal **dentro de la carpeta del proyecto**:
   - Windows: en el Explorador de archivos, abran la carpeta, escriban `cmd` en la barra de dirección y presionen Enter.
   - O en cualquier terminal:
     ```bash
     cd C:\taller\estacionamiento
     ```
2. Si es la primera vez que usan Git en esta laptop, digan quién es el autor:
   ```bash
   git config --global user.name "<Nombre Apellido>"
   git config --global user.email "<correo>"
   ```
3. Creen el repositorio y guarden el primer punto del proyecto:
   ```bash
   git init -b main
   git add -A
   git commit -m "Reglas, VISION y bitácora"
   ```

## 3. A: crear el repositorio en GitHub, vacío
1. En github.com, botón **New** (repositorio nuevo).
2. Nombre: el de su proyecto. Marquen **Private**.
3. **No marquen** README, `.gitignore` ni licencia: el repositorio debe nacer vacío.
4. **Create repository**. GitHub muestra una dirección que termina en `.git`: cópienla.

## 4. A: conectar la carpeta con GitHub y subirla
```bash
git remote add origin <la dirección que copiaron>
git push -u origin main
```
La primera vez, Windows abre una ventana para iniciar sesión en GitHub: acéptenla.
Recarguen la página del repositorio en GitHub: deben ver sus archivos.

## 5. A: invitar a B
En GitHub: **Settings → Collaborators → Add people** → la cuenta de B → **Add**.

## 6. B: recibir el proyecto en su propia laptop
1. Acepte la invitación (llega por correo o en las notificaciones de GitHub).
2. Abra el repositorio → botón verde **Code** → pestaña **Codespaces** → **Create codespace on main**.
   Es **su propio** Codespace: un editor en el navegador, con terminal y Copilot.
3. En la terminal del Codespace (menú **Terminal → New Terminal**):
   ```bash
   git log --oneline
   ```
   Debe ver el commit de A.
4. Abra `docs/BITACORA.md` y agregue al final una línea: `B recibe el proyecto desde el commit <los 7 caracteres que vio>`. Guarde.
5. En la terminal:
   ```bash
   git add -A
   git commit -m "B recibe el proyecto"
   git push
   ```

## 7. A: su Codespace
A también abre un Codespace del repositorio (**Code → Codespaces → Create codespace on main**). Desde aquí, los dos trabajan en el
repositorio, no en la carpeta de la laptop.

> **Listo cuando:** en GitHub se ven el commit de A y el de B. **Regresen a la guía 1 · chat, paso 4.**

---

## Si algo sale mal
| Qué pasa | Qué hacer |
|---|---|
| `git` no se reconoce en la laptop | Git no está instalado. Plan B: creen el repositorio vacío en GitHub (paso 3), ábranlo en un Codespace y arrastren sus archivos al explorador de la izquierda; luego, en la terminal del Codespace: `git add -A`, `git commit -m "Reglas, VISION y bitácora"`, `git push`. |
| `git init -b main` da error | Versión vieja de Git: usen `git init` y después `git branch -M main`. |
| `git push` dice "rejected" | El repositorio de GitHub no nació vacío. Corran `git pull --rebase origin main` y luego `git push`. |
| No aparece la ventana para iniciar sesión | Corran `git push -u origin main` otra vez; si pide usuario y contraseña, el usuario es su cuenta de GitHub. |
| A B no le llega la invitación | Que entre a github.com/notifications, o que A copie el enlace de la invitación desde Settings → Collaborators. |

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
