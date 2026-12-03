---
id: VISION-00
tipo: VISION
titulo: <nombre del proyecto>
estado: borrador
version: 0.1
autor: <tu nombre>
fecha: AAAA-MM-DD
depende_de: [AGENTE]
trazabilidad:
  origen: [idea de la pareja]
  afecta: [SRS-01]
---

# VISION-00 — <nombre del proyecto>

<!-- Fase 1 (Explorar). Marca cada decisión con quién la tomó: (cliente), (pareja) o (supuesto). -->

## 1. Experiencia
> ❓ **¿Qué hace el usuario en su primer minuto con el sistema? Descríbelo como si lo vieras.**
> 💡 "El bibliotecario escanea la credencial, captura el libro y ve la fecha de devolución y si el usuario tiene multas."

<respuesta>

## 2. Objetivo y resultado
> ❓ **¿Qué problema resuelve y cómo sabe el usuario que la operación salió bien o mal?**
> 💡 "Sale bien: se registra el préstamo y se muestra la fecha límite. Sale mal: aparece el motivo (multa pendiente, límite de libros) y no se registra nada."

<respuesta>

## 3. Usuarios y acciones
> ❓ **¿Quién usa el sistema y qué acciones puede hacer cada uno?**
> 💡 Tabla: `Bibliotecario → prestar, devolver, consultar` · `Administrador → cambiar tarifas de multa`.

<respuesta>

## 4. Alcance por hitos
> ❓ **¿Qué es lo mínimo útil, qué lo hace bueno y qué sería extra?**
> 💡 Mínimo = la operación completa de principio a fin, aunque sea sencilla. **No pases al siguiente hito sin terminar el anterior.**

| Hito | Incluye | Prioridad |
|---|---|---|
| Mínimo | | Must |
| Deseable | | Should |
| Extra | | Could |

## 5. Fuera de alcance
> ❓ **¿Qué NO vas a construir aunque el agente lo sugiera?**
> 💡 "Sin base de datos, sin inicio de sesión, sin reportes, sin librerías externas."

<respuesta>

## 6. Restricciones técnicas: con qué se construye
> ❓ **¿Con qué se construye, dónde se usa, cómo se prueba y qué forma general tiene la solución?**
> 💡 Lenguaje ("JavaScript puro"), dónde se usa ("navegador de escritorio"), cómo se prueba ("`node pruebas.js`") y la forma general
> ("una página que llama a una función de cálculo separada"). Lo que fije el cliente va sellado (cliente); lo demás lo eligen ustedes entre
> las opciones que proponga el chat.

<respuesta>

## 7. Criterio de terminado del proyecto
> ❓ **¿Cómo sabrás, en el tiempo del taller, que terminaste?**
> 💡 "Todos los ejemplos de los requisitos Must pasan sus pruebas, la revisión de seguridad está hecha y la bitácora está al día."

<respuesta>

---
<sub>Plantilla © 2026 Omar Francisco Velazquez Juarez · CC BY 4.0 · Taller SDD con IA</sub>
