# Caso de prueba: navegación por teclado

**Práctica:** Tema 3.1 — Tabla de datos complejos  
**Página:** `tablas/tabla.html`  
**Fecha:** 01/11/2026

## Procedimiento

1. Abrir `tablas/tabla.html` en el navegador.
2. Pulsar `Tab` hasta llegar a la primera celda de datos.
3. Continuar pulsando `Tab` por las celdas de `MC Street 125`.
4. Repetir el recorrido en `MC Trail 300`, `MC Racing 600` y `MC Turbo 2.0 EA888`.
5. Comprobar que el foco se ve claramente en cada celda.
6. Confirmar que la primera columna identifica la fila y la cabecera superior identifica la característica.

## Resultado esperado

Cada celda de datos recibe un foco visible y puede relacionarse con su motor y su columna. Por ejemplo, al llegar a `300 cc`, el contexto esperado es **MC Trail 300 — Cilindrada — 300 cc**.

## Resultado obtenido

✅ La tabla muestra un foco visible al recorrer sus celdas con Tab.  
✅ La primera columna usa `scope="row"`.  
✅ Las cabeceras usan `scope="col"`.  
✅ La tabla incluye cuatro motores, sus referencias técnicas y un resumen final.
✅ Cada fila enlaza con el configurador del motor correspondiente.
✅ No se depende únicamente del color para interpretar los datos.

## Adaptación probada

Si el profesor solicita una columna nueva, se añadirá el encabezado en `<thead>` y una celda en cada fila de `<tbody>`. La relación semántica se mantiene porque la nueva columna tendrá su propio `th scope="col"`.
