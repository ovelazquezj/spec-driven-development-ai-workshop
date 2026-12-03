# Fuentes citadas en el taller
Solo se citan estudios revisados por pares, documentación oficial y, en un caso, el origen de un término. Cada una con su límite.

| # | Fuente | Qué se toma de ella | Dónde se usa |
|---|---|---|---|
| F47 | Wu, J. J. W.; Fard, F. H. *HumanEvalComm: Benchmarking the Communication Competence of Code Generation for LLMs and LLM Agent*. ACM TOSEM. doi.org/10.1145/3715109 · arxiv.org/abs/2406.00215 | "More than 60% of responses from Code LLMs still generate code rather than ask questions" ante descripciones ambiguas, incompletas o inconsistentes (respuesta a RQ1, PDF v3). Límite: modelos de 2024. | Bloque 1: el chat ante pedidos ambiguos |
| F15 | Perry, N. et al. *Do Users Write More Insecure Code with AI Assistants?* ACM CCS 2023. arxiv.org/abs/2211.03622 | Con asistente se escribió código menos seguro, y los participantes confiaron más en él. | Bloque 1: el prompting |
| F32 | Pearce, H.; Ahmad, B.; Tan, B.; Dolan-Gavitt, B.; Karri, R. *Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions*. IEEE S&P 2022. arxiv.org/abs/2108.09293 | En 89 escenarios se generaron 1,689 programas; cerca del 40 % eran vulnerables. | Bloque 1: el prompting |
| F10 | Karpathy, A. Publicación en X que acuña "vibe coding". x.com/karpathy/status/1886192184808149383 | "fully give in to the vibes… forget that the code even exists". | Bloque 1: origen del término "vibe coding" (no es un estudio) |
| F46 | OWASP. *Application Security Verification Standard (ASVS)* 5.0.0. asvs.owasp.org · github.com/OWASP/ASVS (CC BY-SA 4.0) | Requisitos de verificación numerados. Subconjunto del taller (nivel 1): 2.2.1 validar entradas según el negocio; 2.1.1 reglas de validación documentadas; 1.2.1 codificar la salida según el contexto HTML; 1.3.2 evitar `eval()` y la ejecución dinámica. | Requisitos y revisión de seguridad |
| F45 | Tanaka, H.; Igaki, H.; Shimari, K.; Honda, K.; Fukuyasu, N. *Practical Implementation Report on Introducing Spec-Driven Development Using AI Agents in Software Development PBL*. CSEE&T 2026. arxiv.org/abs/2608.30572 | Único reporte académico encontrado de SDD con agentes en un curso universitario. Los agentes subieron la productividad; la comprensión del código cayó en la semana de mayor uso de IA y se recuperó tras la intervención del profesor. Recomiendan revisiones de comprensión regulares y exigir que el alumno explique el código generado. | Rúbrica: pedir que el alumno explique el código |

---
<sub>© 2026 Omar Francisco Velazquez Juarez · CC BY 4.0</sub>
