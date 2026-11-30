# MotoConfig & Repair — Entrega 02 y Quincena 3

Mini-sitio HTML navegable y memoria profesional para el proyecto de LMSGI sobre reparación, venta y configuración de motores.

## Cómo reproducirlo

Abre `index.html` directamente en un navegador o sirve la carpeta con cualquier servidor estático. No necesita dependencias ni instalación.

## Estructura

```text
copilot demo/
├── index.html       # Inicio y presentación del proyecto
├── catalogo.html    # Listado de motores base
├── motor.html       # Detalle del motor MC Trail 300
├── motor-street.html # Detalle del motor MC Street 125
├── motor-racing.html # Detalle del motor MC Racing 600
├── motor-turbo.html  # Detalle del motor MC Turbo 2.0 EA888
├── configurador.html # Configurador interactivo con modelo 3D conceptual
├── js/configurador.js # Piezas, precios y cálculo del configurador
├── tablas/tabla.html # Tabla compleja y accesible de la práctica 3.1
├── galeria/galeria.html # Galería responsive y JSON-LD de la práctica 3.2
├── assets/images/ # Fotografías reales en variantes 480w, 768w y 1920w
├── drafts/tabla_v1.html # Borrador inicial de la tabla
├── drafts/galeria_v1.html # Borrador inicial de la galería
├── docs/tabla_decisiones.md # Decisiones semánticas de la tabla
├── docs/galeria_decisiones.md # Decisiones de multimedia y metadatos
├── docs/licencias_recursos.md # Procedencia y licencias
├── docs/memoria-proyecto.md # Memoria del proyecto con autoría personal anonimizada
├── assets/images/ # Fotografías reales responsive con texto alternativo
├── css/styles.css   # Estilos compartidos y diseño responsive
└── evidencias/ # Casos de prueba y reflexión de la práctica
```

## Conceptos HTML aplicados

- Documento HTML mínimo con `head`, `title`, metadatos y hoja de estilos.
- HTML semántico: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`, listas y elementos de definición.
- Atributos de accesibilidad: `lang`, `aria-label`, `aria-current` y textos `alt` descriptivos.
- Enlaces relativos para navegar entre inicio, catálogo y detalle.
- Rutas relativas para cargar las fotografías locales de `assets/images/`.
- Tabla comparativa accesible con `caption`, `scope`, `thead` y `tbody`.
- Tabla compleja con foco visible y caso de prueba de navegación con teclado.
- Galería semántica con `figure`, `picture`, `srcset` implícito mediante `source`, `alt` y JSON-LD.
- Configurador personalizado con modelo 3D conceptual, piezas compatibles por modelo y total calculado en tiempo real.

## Decisiones técnicas

1. La entidad central es el **motor base**, siguiendo el patrón técnico de una ficha de obra sin copiar el dominio KDP.
2. El sitio usa páginas HTML independientes para que la navegación funcione sin JavaScript ni servidor.
3. Se reutiliza una única hoja de estilos y fotografías con licencia documentada para que la entrega sea portable y reproducible.
4. El configurador recibe el modelo mediante la URL (`configurador.html?motor=trail`) y mantiene los precios de cada ficha en un único archivo JavaScript.

## Evidencias y pruebas

La carpeta `evidencias/` contiene casos de prueba y reflexiones de las prácticas 3.1 y 3.2. El registro general de uso de IA está en `evidencias/ia/registro-ia.md`. Las capturas de DevTools y Schema Validator deben añadirse después de realizar esas comprobaciones reales.

## Última actualización

- Se añadieron fichas independientes para Street 125, Trail 300, Racing 600 y Turbo 2.0 EA888.
- El Trail 300 identifica la referencia Kawasaki Ninja 300 EX300 (296 cc) y usa la nueva imagen aportada en `assets/images/`.
- Se creó un configurador por motor con piezas compatibles, suma automática de precios y vista conceptual con rotación.
- La tabla compleja ahora compara los cuatro motores y enlaza con su configurador.
- Se incorporaron animaciones suaves para tarjetas, botones, navegación e imágenes, con soporte para `prefers-reduced-motion`.
- La memoria descriptiva se incluye en la entrega con la autoría personal anonimizada; los datos de contacto son ejemplos genéricos.
