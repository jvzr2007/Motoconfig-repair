# Decisiones técnicas de la tabla

## Datos representados

La tabla representa una comparativa de motores base de MotoConfig & Repair. Cada fila es un motor y cada columna describe una característica: cilindrada, rendimiento, precio base, referencia técnica, componentes compatibles y enlace al configurador.

## Encabezados

- `th scope="col"` identifica los encabezados de las columnas.
- `th scope="row"` identifica el motor que da contexto a cada fila.
- La columna `Referencia técnica` distingue el nombre personalizado de la plataforma real usada como referencia.
- La columna `Configuración` enlaza con el configurador y conserva el parámetro del motor correspondiente.
- Las celdas numéricas y descriptivas son `td` porque contienen datos, no encabezados.
- `caption` explica el propósito de la tabla antes de que el lector explore sus datos.

Se decidió usar `scope` porque la tabla tiene una relación regular entre filas y columnas. Para una tabla con varios niveles de encabezados se estudiaría además el uso de `id` y `headers`.

## Navegación con teclado

Las celdas de datos tienen `tabindex="0"` para que el caso de prueba pueda recorrerlas con Tab y mostrar un foco visible. En una tabla de datos normal las celdas no son controles interactivos, pero esta decisión hace demostrable la navegación solicitada en la práctica sin convertir cada valor en un botón.

## Cambio previsto

Si se añadiera una columna `Variación de precio (%)`, habría que añadir un nuevo `th scope="col"` y una celda `td` en cada fila. Después se volverían a ejecutar el caso de prueba y la validación HTML.
