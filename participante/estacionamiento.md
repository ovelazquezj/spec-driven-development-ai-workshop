# El proyecto que propone el instructor: cobro de un estacionamiento

Úsenlo si no traen un proyecto propio. El instructor es el cliente: lo que no esté aquí, pregúntenselo a él.

## Lo que pide el cliente
"Necesitamos una pantalla para la caseta que calcule cuánto paga un auto al salir.

- Los primeros 15 minutos son gratis: es la tolerancia.
- Después se cobran $20 por la primera hora y $10 por cada fracción de 15 minutos adicional.
- Nadie paga más de $150 por día.
- Si el cliente perdió su boleto, paga $250.

El cajero captura la fecha y hora de entrada, la de salida, y marca si se perdió el boleto."

## Con qué se construye (lo fija el cliente)
Copien esta sección en la §6 de su `AGENTS.md`:

- **Lenguaje:** JavaScript puro, sin librerías.
- **Dónde se usa:** en el navegador de la caseta. La pantalla es `index.html`.
- **Forma general:** la lógica va en `logica.js`, separada de la pantalla. Define la función `cobrar(entrada, salida, opciones)`:
  - `entrada` y `salida`: texto `"AAAA-MM-DDTHH:MM"` en hora local;
  - `opciones`: `{ boletoPerdido: true o false }`;
  - devuelve el total en pesos, como número.
- **Cómo se prueba:** pruebas automáticas en `pruebas.js`, que corren con `node pruebas.js`.
- **Seguridad:** se revisa lo que se captura y el texto se muestra sin que se ejecute.

## Lo mínimo para hoy
El cálculo con las cuatro reglas y la pantalla de la caseta. Lo que se les ocurra además va en la VISION como "deseable" o
"fuera de alcance".
