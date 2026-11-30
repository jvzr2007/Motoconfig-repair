# Decisiones técnicas de la galería

## Imágenes adaptables

Se utiliza `picture` con tres fuentes: 480 px para móvil, 768 px para tablet y 1920 px para escritorio. El navegador elige la primera fuente cuyo `media` coincide con el ancho disponible y usa la imagen de respaldo de `img` si no coincide ninguna.

## Accesibilidad

Cada imagen tiene un `alt` descriptivo que explica qué aparece y para qué sirve en el proyecto. El texto de `figcaption` añade contexto visible, pero no sustituye al `alt`. También se incluye un enlace `Saltar al contenido` y el foco visible del CSS compartido.

## Metadatos

Se eligió el tipo Schema.org `ImageGallery` porque la página publica una colección de recursos visuales. El JSON-LD describe el nombre, el propósito, el creador, la licencia y las rutas de las imágenes. Los datos no deben modificarse sin actualizar el contenido real de la página.

## Licencia

La galería utiliza fotografías reales de motores procedentes de Wikimedia Commons. Se eligieron dos archivos con licencia CC0 y se documentaron autor, URL, fecha de consulta y licencia en `docs/licencias_recursos.md`. Los `alt` describen la fotografía como referencia visual y no afirman que muestre exactamente un MC Trail 300.

En el catálogo se usa una fotografía diferente para cada motor: Honda VTX para MC Street 125, Hayabusa para MC Trail 300 y un motor Honda V5 de MotoGP para MC Racing 600. Son referencias visuales y no fotografías de los modelos ficticios exactos.

El catálogo también incluye el MC Turbo 2.0 EA888, un motor turbo de gasolina del grupo VAG, con una fotografía real de un Audi EA888. La imagen está en dominio público y su procedencia está documentada en `docs/licencias_recursos.md`.
