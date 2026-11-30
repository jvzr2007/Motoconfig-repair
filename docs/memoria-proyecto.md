# Memoria descriptiva del proyecto: MotoConfig & Repair

**Autoría:** Proyecto académico; datos personales anonimizados para publicación
**Asignatura:** LMSGI  
**Práctica:** Quincena 3 — Definición profesional del proyecto y aprendizaje con IA  
**Fecha:** octubre de 2026

## Bloque A. Identidad y propósito del sitio

### 1. Nombre y eslogan

El sitio se llama **MotoConfig & Repair** porque reúne las dos funciones principales del proyecto: configurar motores y consultar reparaciones. El nombre combina una palabra reconocible en el sector con una descripción directa del servicio.

**Eslogan:** *Configura, repara y mejora tu motor.*

### 2. Descripción general

MotoConfig & Repair es una web de consulta para un taller especializado en motores y componentes mecánicos. Permite conocer motores base, comparar cilindrada, rendimiento y precio, y consultar las piezas compatibles con cada modelo. También explica cómo se puede preparar una configuración personalizada. La primera versión es un catálogo informativo; en fases posteriores incorporará formularios y datos cargados desde ficheros.

### 3. Problema que resuelve

La información sobre motores, piezas y proveedores suele estar separada entre catálogos técnicos y conversaciones del taller. La web la organiza en fichas comprensibles para reducir dudas e incompatibilidades antes de pedir una pieza o una reparación. Merece existir porque facilita que un cliente llegue al taller con una idea más clara y que el personal consulte los datos de una forma ordenada.

### 4. Objetivos

El objetivo principal es **informar y comparar** motores base antes de elegir una configuración. Los objetivos secundarios son **orientar una reparación** mediante la ficha de componentes y **facilitar el contacto o la solicitud de presupuesto** en una futura versión.

### 5. Primeros 30 segundos y acción final

Durante los primeros 30 segundos, el visitante debe entender qué ofrece el taller, identificar el enlace al catálogo y reconocer que puede consultar una ficha técnica. La acción final esperada es abrir una ficha, seleccionar una configuración orientativa o contactar con el taller para pedir asesoramiento o presupuesto.

### 6. Diferenciación

Como referencias de estructura se pueden observar [Webike](https://www.webike.es/), orientada a piezas y accesorios de moto, y [BiciMotos](https://www.bicimotos.com/), como ejemplo de catálogo especializado. MotoConfig & Repair mejorará la claridad de la ficha: separará datos del motor, componentes compatibles y configuración, en lugar de mostrar únicamente listados de productos. Las direcciones se usan como referencias de navegación y no se copia su contenido, diseño ni imágenes.

### 7. Responsable

El responsable es **MotoConfig & Repair**, una entidad ficticia creada para el proyecto académico. Se presenta ante el visitante como un taller especializado que combina asesoramiento técnico, reparación y preparación personalizada.

### 8. Tono

El tono será **cercano, claro y técnico cuando sea necesario**. El cliente puede no conocer términos como cilindrada o árbol de levas, por lo que cada concepto debe explicarse sin perder precisión. Para el personal de taller se conservarán identificadores y especificaciones concretas.

## Bloque B. Público objetivo

### 1. Usuario tipo

**Carlos, 32 años**, trabaja como repartidor y tiene conocimientos básicos de mecánica. Visita la web desde su móvil para comparar un motor de sustitución, consultar el precio base y saber qué piezas debe preguntar en el taller. Necesita textos breves, botones grandes y una navegación que no dependa de conocimientos técnicos.

### 2. Segundo perfil

**Marta, 45 años**, es responsable de compras de un pequeño taller y tiene conocimientos avanzados de mecánica. Utiliza principalmente un ordenador para comparar varias cilindradas, revisar referencias y consultar componentes compatibles. Necesita tablas, identificadores y datos técnicos que pueda leer rápidamente.

### 3. Dudas iniciales del usuario

1. ¿Qué motor es compatible con mi vehículo o proyecto?
2. ¿Qué cilindrada y nivel de rendimiento tiene cada modelo?
3. ¿Cuál es el precio base y qué piezas lo pueden encarecer?
4. ¿Qué componentes son compatibles con el motor elegido?
5. ¿La pieza está pensada para uso urbano, mixto o de alto rendimiento?
6. ¿Cómo puedo pedir una reparación o un presupuesto?

### 4. Accesibilidad

Se utilizará contraste suficiente, tipografía legible, enlaces descriptivos y estados de foco visibles. Todas las imágenes informativas tendrán `alt`; la tabla tendrá `caption`, `th`, `scope` y una estructura que pueda interpretar un lector de pantalla. El sitio se podrá recorrer con teclado, no dependerá solo del color y se evitarán recursos pesados para conexiones lentas.

### 5. Idioma

La primera versión estará en español. Cada documento HTML tendrá `lang="es"` y los textos, mensajes de validación, etiquetas y textos alternativos estarán redactados en español. Si se añade inglés, se marcarán los fragmentos con `lang="en"` y se mantendrá el español como idioma principal.

### 6. Dispositivo

Se prevé un uso mixto, con prioridad inicial para móvil por parte de clientes y para ordenador por parte del taller. En móvil el menú se apilará, las tarjetas pasarán a una columna y la tabla tendrá desplazamiento horizontal controlado. En ordenador se mostrarán varias tarjetas y columnas para comparar más información de una vez.

## Bloque C. Contenidos y las 10 páginas

### 1. Páginas del sitio

| Archivo | Título visible | Objetivo |
|---|---|---|
| `index.html` | MotoConfig & Repair | Presentar el servicio y dirigir al visitante |
| `catalogo.html` | Catálogo de configuraciones | Listar y comparar motores base |
| `motor.html` | MC Trail 300 | Mostrar la ficha de la entidad central |
| `componentes.html` | Componentes compatibles | Listar piezas disponibles |
| `componente.html` | Ficha de componente | Detallar una pieza concreta |
| `configurador.html` | Configurador custom | Seleccionar piezas y estimar un precio |
| `reparaciones.html` | Reparaciones y diagnóstico | Explicar el proceso de recepción y diagnóstico |
| `proveedores.html` | Proveedores | Presentar fabricantes y distribuidores |
| `faq.html` | Preguntas frecuentes | Resolver dudas habituales |
| `contacto.html` | Contacto y presupuesto | Recibir una consulta del visitante |

En esta entrega están implementadas `index.html`, `catalogo.html` y `motor.html`. Las otras siete páginas están definidas para que el crecimiento del proyecto tenga una dirección concreta.

### 2. Contenido de cada página

| Página | Información y recursos |
|---|---|
| Inicio | Presentación, beneficios, fotografía del motor y enlaces al catálogo y ficha |
| Catálogo | Cuatro motores, tarjetas con imagen `alt`, especificaciones, precios y tabla comparativa |
| Detalle de motor | Identificador, cilindrada, rendimiento, precio, imagen, `dl` de datos y lista de componentes |
| Componentes | Código, tipo, especificaciones, precio y filtros por tipo |
| Detalle de componente | Descripción, compatibilidad, imagen, proveedor y advertencias de instalación |
| Configurador | Formulario de motor y piezas, resumen, cálculo de precio y validación JavaScript |
| Reparaciones | Pasos del diagnóstico, documentación necesaria y formulario de solicitud |
| Proveedores | Tabla de proveedores, contacto, categorías y formatos de catálogo |
| FAQ | Preguntas y respuestas mediante bloques desplegables accesibles |
| Contacto | Formulario, horario, correo, teléfono y ubicación textual del taller |

### 3. Entidad central

La entidad central es el **motor base**, equivalente a la ficha de obra del ejemplo KDP. Su ficha contiene `id_motor`, nombre, tipo de rendimiento, cilindrada, precio base, descripción, imagen, componentes compatibles y enlace al configurador. La página que representa esta ficha es `motor.html`, dedicada actualmente al MC Trail 300.

### 4. Listados, catálogos y detalles

`catalogo.html`, `componentes.html` y `proveedores.html` serán páginas de listado. `motor.html` y `componente.html` serán páginas de detalle. El catálogo enlaza cada tarjeta con su ficha; la ficha enlaza a componentes y configurador; las páginas secundarias conservarán enlaces al catálogo y al inicio.

### 5. Contenido repetido

Todas las páginas compartirán una cabecera con el logotipo enlazado al inicio, el menú principal y el estado activo de la página. También compartirán un pie con autoría, contacto, aviso legal, fecha de actualización y enlaces secundarios. La estructura se repetirá, pero el `title`, el `h1`, la descripción y el contenido principal cambiarán.

### 6. Textos y fuentes

La redacción del nombre, descripciones de motores, explicaciones de componentes, mensajes y navegación será propia. Los datos técnicos se contrastarán con manuales de fabricante y fichas de proveedores. Si se incorporan datos externos, se anotará la fuente y su licencia en el README o en la propia página. No se copiarán textos comerciales ni fotografías de terceros.

### 7. Imágenes

La imagen actual es un SVG local creado para este proyecto y se cita indicando que es un recurso propio. Para futuras fotografías se priorizarán imágenes propias o bancos con licencia libre compatible. Cada imagen tendrá un nombre descriptivo, `alt` y, cuando no sea propia, una atribución visible o en una sección de créditos.

### 8. Contenido estático y dinámico

El nombre del taller, explicaciones, menú, preguntas frecuentes y estructura son contenidos estáticos. Los motores, componentes, precios, proveedores y configuraciones son datos que en una fase posterior se cargarán desde JSON. El resultado del configurador y las noticias RSS serán contenidos dinámicos.

### 9. Información siempre visible

El nombre del sitio, enlace al inicio, navegación principal, forma de contacto, autoría del proyecto y fecha de actualización aparecerán en todas las páginas. El aviso legal y la política de privacidad estarán en el pie cuando exista un formulario que recopile datos.

### 10. Jerarquía de títulos

**`catalogo.html`**

- `h1` Catálogo de configuraciones
  - `h2` MC Street 125
  - `h2` MC Trail 300
  - `h2` MC Racing 600
  - `h2` Datos de los motores

**`motor.html`**

- `h1` MC Trail 300
  - `h2` Motor base Trail
  - `h2` Componentes compatibles

## Bloque D. Menú de navegación

### 1. Menú principal definitivo

1. **Inicio** → `index.html`
2. **Catálogo** → `catalogo.html`
3. **Componentes** → `componentes.html`
4. **Configurador** → `configurador.html`
5. **Reparaciones** → `reparaciones.html`
6. **Preguntas frecuentes** → `faq.html`
7. **Contacto** → `contacto.html`

El primer nivel tiene siete elementos como máximo. Las fichas de motor y componente se alcanzan desde sus respectivos listados, no se añaden como elementos independientes para no saturar el menú.

### 2. Orden

El orden sigue el recorrido del usuario: conocer el proyecto, explorar motores, revisar piezas, personalizar, solicitar reparación, resolver dudas y contactar. También coloca las acciones de consulta antes de la acción final de contacto.

### 3. Submenús y menús secundarios

Habrá un submenú de **Catálogo** con `Motores base`, `Componentes` y `Proveedores`. En móvil se mostrará como un bloque desplegable o una lista apilada. Las fichas concretas no necesitan submenú porque se enlazan desde las tarjetas.

### 4. Identificación de la página actual

El enlace actual tendrá una clase visual `active` y `aria-current="page"`. Además, cada página tendrá un `h1` visible y un título descriptivo en la pestaña del navegador. Las fichas podrán incorporar una miga de pan como `Inicio > Catálogo > MC Trail 300`.

### 5. Regreso al inicio

El nombre y el logotipo serán un enlace a `index.html` desde cualquier página. El pie también tendrá un enlace explícito a Inicio.

### 6. Pie de página

El pie incluirá autoría, año y fecha de actualización, correo y teléfono de contacto, enlace al aviso legal, privacidad, mapa del sitio y RSS cuando exista. En la práctica académica se podrá indicar que la entidad es ficticia.

### 7. Menú móvil y boceto

En móvil el menú se apilará debajo de la marca; la primera versión no necesita un componente complejo de hamburguesa. El boceto textual que se adjuntará como evidencia será:

```text
+-----------------------------+
| MC  MotoConfig          ☰   |
+-----------------------------+
| Inicio                      |
| Catálogo                    |
| Componentes                |
| Configurador                |
| Reparaciones               |
| FAQ                         |
| Contacto                    |
+-----------------------------+
```

### 8. Uso con teclado

El orden de foco seguirá el orden visual: enlace para saltar al contenido, logotipo, menú, contenido y pie. Se usarán elementos nativos (`a`, `button`, `input`, `select`) y se conservará un indicador de foco visible. Se añadirá un enlace `Saltar al contenido` antes de la cabecera.

### 9. Sitemap

```text
Inicio (index.html)
├── Catálogo (catalogo.html)
│   ├── MC Trail 300 (motor.html)
│   ├── Componentes (componentes.html)
│   │   └── Ficha de componente (componente.html)
│   └── Proveedores (proveedores.html)
├── Configurador (configurador.html)
├── Reparaciones (reparaciones.html)
├── Preguntas frecuentes (faq.html)
└── Contacto (contacto.html)
```

### 10. Comprensibilidad de las etiquetas

Las etiquetas `Inicio`, `Catálogo`, `Componentes`, `Reparaciones`, `Preguntas frecuentes` y `Contacto` son comprensibles sin conocer el dominio. La palabra `Configurador` puede generar alguna duda; por eso irá acompañada de un texto introductorio como “Personaliza tu motor”. Esta interpretación deberá validarse pidiendo a otra persona que lea el menú y anote qué espera encontrar en cada enlace.

### 11. Número de clics

Desde Inicio se llega a cualquier sección principal en un clic. Una ficha de motor requiere dos clics: Inicio → Catálogo → ficha. Una ficha de componente requiere tres como máximo: Inicio → Catálogo → Componentes → ficha. Ninguna página requiere más de tres clics desde Inicio.

## Bloque E. Funcionalidades

### 1. Priorización MoSCoW

**Imprescindibles (Must have):**

- Navegación entre páginas.
- Catálogo de motores y tabla comparativa.
- Ficha técnica del motor.
- Formulario de contacto o presupuesto.
- Validación básica del formulario.
- Accesibilidad semántica y responsive.

**Deseables (Should have):**

- Buscador y filtros de motores y componentes.
- Configurador con cálculo de precio.
- Carga de motores desde JSON.
- Tabla de proveedores.

**Opcionales (Could have):**

- RSS de novedades.
- Catálogo XML con XPath y XSLT.
- Galería multimedia del taller.
- Exportación de una configuración a PDF.

**No prioritarias (Won’t have en esta fase):**

- Cuentas de usuario.
- Pago online.
- Reserva con calendario conectado a un sistema externo.
- Inventario en tiempo real de proveedores.

### 2. Funcionalidades, datos y tecnología

| Funcionalidad | Página | Datos necesarios | Tecnología |
|---|---|---|---|
| Navegación | Todas | Rutas y nombres de páginas | HTML semántico y CSS |
| Catálogo | `catalogo.html` | Motor, cilindrada, rendimiento y precio | HTML, CSS y futuro JSON |
| Ficha | `motor.html` | Identificador y componentes | HTML, `dl`, listas y SVG |
| Contacto | `contacto.html` | Nombre, correo, asunto y mensaje | HTML, CSS y JavaScript |
| Filtros | `catalogo.html` | Texto, cilindrada y rendimiento | JavaScript y JSON |
| Configurador | `configurador.html` | Motor base, piezas y precios | HTML, JavaScript y JSON |
| Tabla | `catalogo.html` | Filas de motores y columnas comparables | HTML accesible |
| Catálogo técnico | `proveedores.html` | Motores y proveedores | XML, XPath y XSLT |
| Novedades | Pie de página | Título, fecha, enlace y resumen | RSS o Atom |
| Multimedia | `reparaciones.html` | Vídeo o galería y transcripción | HTML5 y texto alternativo |

### 3. Formulario

El formulario principal será de **contacto y solicitud de presupuesto**:

| Campo | Tipo | Obligatorio | Validación |
|---|---|---:|---|
| Nombre y apellidos | `text` | Sí | Entre 2 y 80 caracteres |
| Correo electrónico | `email` | Sí | Formato de correo válido |
| Teléfono | `tel` | No | Solo números, espacios y prefijo permitido |
| Tipo de solicitud | `select` | Sí | Reparación, configuración o consulta |
| Motor de interés | `select` | No | Debe corresponder a un motor del catálogo |
| Mensaje | `textarea` | Sí | Entre 20 y 1.000 caracteres |
| Aceptación de privacidad | `checkbox` | Sí | Debe estar marcada antes de enviar |

### 4. Mensajes del formulario

Si falta un campo se mostrará: **“Revisa los campos marcados. El nombre, el correo, el tipo de solicitud y el mensaje son obligatorios.”** Si el correo no es válido: **“Escribe un correo electrónico válido, por ejemplo nombre@dominio.com.”** Si todo es correcto: **“Tu solicitud se ha enviado correctamente. El taller contactará contigo para confirmar los siguientes pasos.”**

### 5. JavaScript

En el catálogo, el visitante escribirá un término o elegirá un filtro de cilindrada. JavaScript leerá esos controles, comparará sus valores con los motores cargados y ocultará las tarjetas que no coincidan. En el configurador, el visitante elegirá un motor y piezas; el script sumará sus precios, mostrará el total y avisará si falta una selección. El formulario validará los campos antes de mostrar el mensaje de éxito.

### 6. JSON

El catálogo futuro cargará desde JSON motores, características y componentes:

```json
[
  {
    "id_motor": "MC-TR-300",
    "nombre": "MC Trail 300",
    "tipo_rendimiento": "Rendimiento",
    "cilindrada": 300,
    "precio_base": 3450,
    "componentes": ["P-FOR-01", "LEV-TR-01"]
  },
  {
    "id_motor": "MC-RC-600",
    "nombre": "MC Racing 600",
    "tipo_rendimiento": "Alto rendimiento",
    "cilindrada": 600,
    "precio_base": 6900,
    "componentes": ["CIG-REF-01", "INY-600-01"]
  }
]
```

### 7. Tabla

La tabla representa una **comparativa de motores base**. Sus columnas son `Motor`, `Cilindrada`, `Rendimiento`, `Precio base` y `Ficha`; cada fila representa un motor. La primera fila contiene encabezados de columna y cada nombre de motor actúa como encabezado de fila mediante `th scope="row"`.

### 8. XML, XPath y XSLT

Se preparará un XML para intercambiar un catálogo técnico con proveedores. Dos consultas XPath útiles serían:

- `/catalogo/motor[cilindrada > 300]/nombre`: obtener nombres de motores de más de 300 cc.
- `/catalogo/motor[componentes/componente[@tipo='piston']]/nombre`: localizar motores que tienen un pistón registrado.

XSLT podrá transformar ese XML en una tabla HTML para consulta en el navegador.

### 9. RSS/Atom

El canal publicará tres novedades iniciales: “Nueva ficha del MC Trail 300”, “Consejos para revisar un inyector” y “Disponible el configurador de piezas”. Se actualizará una vez al mes o cuando se incorpore un motor, componente o guía relevante.

### 10. Multimedia

Se incluirá una galería de imágenes propias de componentes y, si se produce, un vídeo corto del proceso de diagnóstico. Aporta información real sobre la identificación de piezas y no será un elemento decorativo. Cada vídeo tendrá subtítulos y una transcripción; cada imagen tendrá `alt` y la galería podrá recorrerse con teclado.

### 11. Funcionalidades descartadas

Se descartan temporalmente el pago online, las cuentas de usuario, el inventario conectado a proveedores y las reservas en tiempo real porque requieren backend, base de datos, seguridad y servicios externos que exceden el objetivo de esta práctica. Se documentan como evolución futura, no como funcionalidades ocultas.

### 12. Historias de usuario de las funcionalidades imprescindibles

- Como cliente quiero navegar del inicio al catálogo para encontrar un motor adecuado.
- Como cliente quiero comparar cilindrada, rendimiento y precio para elegir una plantilla informada.
- Como cliente quiero leer una ficha técnica para comprobar qué componentes son compatibles.
- Como cliente quiero enviar una solicitud de presupuesto para recibir asesoramiento del taller.
- Como usuario con necesidades de accesibilidad quiero recorrer la web con teclado y lector de pantalla para consultar la misma información que el resto.

### 13. Criterios de aceptación

1. **Navegación:** al abrir cualquiera de las páginas principales, el logotipo lleva a Inicio, el enlace activo identifica la página actual y los enlaces del menú no producen errores 404.
2. **Comparación:** al abrir `catalogo.html`, se muestran tres motores en tarjetas y en la tabla accesible; la tabla tiene `caption`, cinco columnas y una fila por motor.
3. **Ficha:** al abrir `motor.html`, se muestran el identificador, cilindrada, rendimiento, precio base, imagen con `alt` y lista de componentes compatibles.
4. **Formulario:** si se intenta enviar el formulario sin nombre, correo, solicitud, mensaje o aceptación de privacidad, se muestra un mensaje de error y no se confirma el envío.
5. **Filtro:** al escribir “Trail” en el buscador, la lista muestra solo los motores cuyo nombre contiene ese término y permite limpiar el filtro.
6. **Accesibilidad:** al pulsar Tab se puede llegar a todos los enlaces y controles, y cada imagen informativa tiene un texto alternativo que explica su contenido.

## Fuentes y aprendizaje con IA

Se ha utilizado GitHub Copilot en VS Code como apoyo para organizar la estructura, revisar semántica y proponer criterios de aceptación. Gemini se utilizará como tutor de contraste para los conceptos del manual. El alumno decide qué se incorpora, adapta el vocabulario al dominio y verifica el resultado con el navegador y un parser HTML. El registro detallado está en [`evidencias/ia/registro-ia.md`](../evidencias/ia/registro-ia.md).

## Práctica 3.2. Galería, multimedia y metadatos

La galería de componentes está en [`galeria/galeria.html`](../galeria/galeria.html). Publica el motor completo y un esquema de componentes mediante `figure`, `picture`, `source`, `img` y `figcaption`. Cada imagen tiene un `alt` descriptivo y tres variantes locales para móvil, tablet y escritorio: 480w, 768w y 1920w.

La página incluye un bloque JSON-LD de tipo `ImageGallery` con nombre, descripción, creador, licencia y recursos visuales. Las ilustraciones son propias y su procedencia está documentada en [`docs/licencias_recursos.md`](licencias_recursos.md). Las decisiones de responsive, accesibilidad y metadatos están explicadas en [`docs/galeria_decisiones.md`](galeria_decisiones.md).

La comprobación se hará con DevTools observando `currentSrc` o la pestaña Network en tres anchos, desactivando imágenes para revisar los `alt` y validando el JSON-LD en Schema Markup Validator. Las capturas se guardarán en `evidencias/` cuando se realicen las pruebas.
