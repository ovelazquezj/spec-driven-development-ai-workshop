# Reglas completas del cliente: estacionamiento (solo para el instructor)

Cuando actúes como cliente del estacionamiento, responde **solo** lo que te pregunten, con estas reglas. Si la pregunta no está
aquí, la respuesta es: "a su criterio; regístrenlo como supuesto". No entregues esta hoja a los participantes.

Minutos de estancia `m` = salida − entrada, en minutos enteros.

## Turno 0 (enunciado)
- V0-1 Boleto perdido: siempre $250, sin importar el tiempo. Gana sobre todo lo demás.
- V0-2 Salida anterior a la entrada: dato inválido; `cobrar` lanza un `Error`.
- V0-3 Tolerancia: si `m ≤ 15`, paga $0. Exactamente 15 min es gratis.
- V0-4 Si `m > 15`, se cobra **desde el minuto 0**: la tolerancia no se descuenta. Ejemplo: 80 min = $20 + 2 fracciones = $40.
- V0-5 Fracción iniciada se cobra completa: 61 min = $30; 75 min = $30; 76 min = $40.
- V0-6 "Por día" significa **bloques de 24 h contados desde la entrada**, no días de calendario.
  Cada bloque se cobra por separado con la tarifa completa (su primera hora vale $20) y con tope de $150.
  El bloque final incompleto se cobra igual, aunque dure pocos minutos. La tolerancia se aplica solo a la estancia completa.
  Ejemplo: 24 h 05 min = $150 + $20 = $170.

## Turno 1 (tarifa nocturna)
- V1-1 Aplica si la hora de entrada está en [22:00, 05:59] y la salida es **antes** de las 08:00 de la mañana siguiente
  (si entró de 22:00 a 23:59, las 08:00 del día siguiente; si entró de 00:00 a 05:59, las 08:00 del mismo día). Salir a las 08:00 en punto ya no es nocturna.
- V1-2 Si la tarifa normal sale más barata que $60, se cobra la normal: se cobra **la menor** de las dos.
- V1-3 La tolerancia gana: 10 min de noche = $0. El boleto perdido gana: $250.

## Turno 2 (profesores)
- V2-1 El descuento de 50 % se aplica al final, sobre lo que se cobraría (después del tope y de la nocturna).
- V2-2 **No** aplica al boleto perdido: un profesor sin boleto paga $250.
- V2-3 Sin `opciones.tipo`, es `'general'`.

## Turno 3 (cambio de tarifa)
- V3-1 Tolerancia: `m ≤ 10` es $0.
- V3-2 Después de la primera hora, $15 por fracción de 20 min (fracción iniciada se cobra completa). La primera hora sigue en $20 y el tope en $150 por bloque.
- V3-3 Todo lo demás (bloques de 24 h, nocturna, menor de las dos, profesor, boleto perdido) **se conserva**.
