# Spec-Driven Development (SDD) con IA · AI Spec-Driven Development Workshop

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25402264.svg)](https://doi.org/10.5281/zenodo.25402264)

**Taller práctico de 4 horas: de la idea a un producto con evidencia auditable, trabajando con la IA como colaboradora.**
**A 4-hour hands-on workshop: from an idea to a product with auditable evidence, working with AI as a collaborator.**

[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-lightgrey.svg)](LICENSE-CC-BY-4.0.md)
[![Cite](https://img.shields.io/badge/cite-CITATION.cff-green.svg)](CITATION.cff)
![Idioma: Español](https://img.shields.io/badge/idioma-español-orange.svg)

**Autor / Author:** Omar Francisco Velazquez Juarez · [![ORCID](https://img.shields.io/badge/ORCID-0009--0000--0741--7237-A6CE39?logo=orcid&logoColor=white)](https://orcid.org/0009-0000-0741-7237)

📖 **[Wiki](../../wiki)** · ⬇️ **[Descargas: presentación y kit del participante](../../releases/latest)**

---

## ¿Qué es?
La IA es buena, pero falla: ante un pedido ambiguo responde con código en lugar de preguntar. Este taller enseña a trabajar con ella
como **colaboradora**: la IA pregunta, propone y ejecuta; el ingeniero **decide, verifica y deja evidencia**.

En parejas, cada participante lleva **su propia idea** (o el cobro de un estacionamiento que propone el instructor) por este camino:

1. **Un chat que pregunta.** Con el *prompt socrático*, un chat gratuito pregunta una cosa a la vez y redacta lo que la pareja decide: la VISION, los requisitos, el diseño y las tareas. Lleva una bitácora desde el primer mensaje.
2. **Un repositorio que coordina.** Todo vive en Git. Ahí están también las reglas del agente de código (`AGENTS.md`).
3. **Un agente que construye.** Copilot en GitHub Codespaces implementa una tarea a la vez, con pruebas que pueden fallar y revisión de seguridad (OWASP ASVS).
4. **Otro lo continúa, y el cliente cambia algo.** B retoma el proyecto solo con lo que hay en el repositorio, y el cambio entra por un *Change Request*.
5. **La evidencia.** Cada decisión, prueba y cambio queda registrado y se puede auditar.

## ¿Por dónde empiezo?
| Soy… | Empieza aquí |
|---|---|
| **Participante** | [Descarga el kit](../../releases/latest) y abre `1-guia-chat.md` · [Wiki: participantes](../../wiki/Participantes) |
| **Instructor** | [`instructor/guion.md`](instructor/guion.md) y [la presentación](../../releases/latest) · [Wiki: instructores](../../wiki/Instructores) |
| **Profesor** | [`auditoria/rubrica.md`](auditoria/rubrica.md) · [Wiki: profesores](../../wiki/Profesores) |
| **Investigador** | [Wiki: investigadores](../../wiki/Investigadores) |

## Contenido
| Carpeta | Qué contiene |
|---|---|
| [`participante/`](participante/) | Las tres guías en orden de uso (chat, repositorio y Copilot), el prompt socrático, el proyecto del estacionamiento y las plantillas |
| [`instructor/`](instructor/) | El guion de las 4 horas, las reglas completas del cliente y una prueba paso a paso con Copilot |
| [`auditoria/`](auditoria/) | La rúbrica y `verificar_trazabilidad.py`, que revisa la cadena requisito → diseño → código → verificación |
| [`ejemplo-resuelto/`](ejemplo-resuelto/) | El estacionamiento completo, de la idea al cambio del cliente, con su historial de Git |
| [`docs/`](docs/) | El estándar del método y las fuentes citadas |

## Para usar el método en tus proyectos: plugin para Claude Code
Fuera del taller, el estándar STD-00 está empaquetado como un plugin de Claude Code, `sdd-ia`, para usar el método en cualquier proyecto:
las 8 fases, los 7 documentos, los IDs, las plantillas, el prompt socrático y el script de auditoría de trazabilidad, generalizado a
cualquier lenguaje. Trae un comando para cada paso (`/sdd-ia:iniciar`, `/sdd-ia:vision`, `/sdd-ia:srs`, `/sdd-ia:disenar`,
`/sdd-ia:tareas`, `/sdd-ia:implementar T-nn`, `/sdd-ia:verificar`, `/sdd-ia:cr`, `/sdd-ia:relevo`, `/sdd-ia:auditar`) y pide
confirmación humana antes de editar un documento con `estado: aprobado`: los cambios entran por un CR.

Es un complemento **opcional**, recomendación del autor para quien ya usa Claude Code; no es un requisito del estándar. El taller no lo
necesita: se imparte con un chat y Copilot en Codespaces, y los participantes trabajan con el kit.

```
/plugin marketplace add ovelazquezj/sdd-ia-plugin
/plugin install sdd-ia@sdd-ia
```
Repositorio: [ovelazquezj/sdd-ia-plugin](https://github.com/ovelazquezj/sdd-ia-plugin) · código MIT; documentación y plantillas CC BY 4.0.

## Licencia y cita
El código tiene licencia [MIT](LICENSE); las guías, plantillas y demás instrumentos, [CC BY 4.0](LICENSE-CC-BY-4.0.md).
Si usas o adaptas este material, cítalo con [`CITATION.cff`](CITATION.cff).

---

## English
**What is it?** A 4-hour hands-on Spec-Driven Development workshop (in Spanish). Working in pairs, participants take their own idea
to a product with auditable evidence: a free chat with a Socratic prompt asks one question at a time and drafts what the pair
decides (vision, requirements, design and tasks); everything lives in a Git repository; GitHub Copilot in Codespaces builds one
task at a time with tests and an OWASP ASVS security review; a teammate takes over using only the repository, and a client change
goes through a Change Request.

**What's inside:** participant guides and templates, the instructor script, a solved example (a parking-fee calculator) with its Git
history, a grading rubric and a traceability script for assessing AI-built projects. Slides and the participant kit are in
[Releases](../../releases/latest); see the [Wiki](../../wiki) for details. Code: MIT · Content: CC BY 4.0.
