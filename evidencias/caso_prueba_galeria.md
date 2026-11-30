# Casos de prueba de la galería

## 1. Imágenes responsive

**Procedimiento:** abrir `galeria/galeria.html`, abrir DevTools y cambiar el ancho del viewport.

| Viewport | Fuente esperada |
|---:|---|
| 480 px | `piston-biela-480w.jpg` y `ciguenal-480w.jpg` |
| 768 px | `piston-biela-768w.jpg` y `ciguenal-768w.jpg` |
| 1200 px | `piston-biela-1280w.jpg` y `ciguenal-1600w.jpg` |

**Resultado real:** completar después de observar la pestaña Network o la propiedad `currentSrc` en DevTools. Guardar la captura como `evidencias/devtools_responsive_images.png`.

## 2. Alternativa sin imágenes

Desactivar imágenes desde DevTools y comprobar que el `alt` explica qué recurso se habría mostrado. Resultado esperado: el visitante conserva la información principal y el texto de la figura.

Guardar la captura como `evidencias/accesibilidad_sin_imagenes.png`.

## 3. JSON-LD

Copiar el bloque `application/ld+json` en [Schema Markup Validator](https://validator.schema.org/). Resultado esperado: el JSON es válido y describe una galería real de esta página. Guardar la captura como `evidencias/schema_validacion.png`.
