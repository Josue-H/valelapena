# Sistema visual propio: Chimaltenango

## Símbolo territorial

La cabecera acompaña el nombre con la silueta municipal derivada de la capa cartográfica de CONRED, sin sustituir el texto. Usar `assets/icons/chimaltenango.svg`; el favicon utiliza `assets/icons/favicon.svg` con fondo crema. Conservar orientación y proporciones geográficas, sin inventar un contorno decorativo. La imagen de cabecera es decorativa para lectores de pantalla porque el enlace ya identifica el municipio.

## Nombres de lugares y recorrido hacia la participación

Los rótulos fotográficos identifican el lugar: Municipalidad, Cuartel de la PNC e Iglesia. Evitar sustituir estos nombres por materiales o detalles arquitectónicos ambiguos. La encuesta aparece tras las preocupaciones locales, antes del archivo fotográfico y los datos; la portada ofrece acceso directo. Mantener una sola instancia del formulario y el orden de lectura del HTML, sin reordenarlo únicamente mediante CSS.

## Prueba de dinamismo: Alameda

La sección Alameda ensaya movimiento de composición al scroll: foto y título se desplazan suavemente en direcciones contrarias, con giro pequeño de la foto. «Ver movimiento» permite previsualizarlo sin recorrer la página. No se modifican píxeles ni se añade un bucle automático. Mantener estático con reducción de movimiento. Esta es una prueba para valoración del usuario, no un cambio general de animación en todo el sitio.

## Edición de interfaz: sin notas internas

Mapa: nombre del lugar y acción «Ver mapa completo», sin texto técnico repetido bajo cada selección. La información interna de geocodificación permanece en la documentación, no en pies de interfaz.

Mantener los textos públicos centrados en lugares, datos y acciones. No mostrar comentarios sobre construcción del sitio, «mirada del proyecto», pendientes de autoría ni mensajes de revisión técnica. Mantener fuentes de estadísticas e historia, avisos útiles para participar y la aclaración de no oficialidad. Las tareas pendientes se registran en PROJECT_CONTEXT.md, no como pies repetidos en fotografías o párrafos editoriales.

## Fotografía de Los Aposentos y mapa conectado

La tarjeta de Los Aposentos ya usa la fotografía real aportada por el usuario y abre la imagen completa en el mismo visor. No se reemplazó ni retocó el archivo original.

El mapa conserva su marco editorial, pero ahora usa Google Maps incrustado y responde a los cuatro botones de centralidades. La selección activa se expresa visualmente y mediante `aria-pressed`; el iframe y el enlace externo se actualizan juntos. Las vistas son búsquedas de referencia por nombre o punto local documentado, no polígonos oficiales. Se quitó la dependencia Leaflet de la página; el proveedor externo ahora es Google Maps.

## Ajuste del 7 de diciembre de 2026

- Cabecera sin símbolo de arcos/torres; nombre textual y lema conservados.
- Iconografía SVG local de trazo uniforme (1.8, extremos redondeados). Sustituye glifos de flecha, estrella y cierre; no añade una biblioteca ni emojis.
- Colección de lugares ampliada a cuatro tarjetas: iglesia, fuente, municipalidad y Los Aposentos. Cuatro columnas amplias, dos hasta 920px y una hasta 640px. La cuarta tarjeta usa texto histórico con fuente e icono de agua, no una fotografía inventada.
- Participación: formulario real de Google Forms, con aviso de proveedor externo y enlace alternativo. El iframe ocupa la columna ancha en escritorio y una columna completa en tablet/móvil. Su apariencia interna depende de Google, no de los estilos propios.
- Conservar el aviso de envío real; no describir esta integración como la previsualización demostrativa anterior.

Estado: recorrido local «Chimaltenango vale la pena» con prueba tipográfica de cartel implementada. Pendiente de valoración visual del usuario.

## Segunda referencia: NEW_DESIGN.md

Se incorporó [NEW_DESIGN.md](./NEW_DESIGN.md), referencia Hungry Tiger, sin modificarla ni trasladar su paleta, marca o recursos. La implementación adapta sus tarjetas fotográficas con inset de 14px y radio de 6px únicamente a las tres paradas del parque. Fondos papel cálido, celeste grisáceo y arcilla clara, sin sombras de tarjeta. Alturas y desplazamientos distintos, rotaciones moderadas; móvil sin inclinación. Se mantiene la apertura de las imágenes completas y el foco visible.

La portada tiene una entrada escalonada de las diez letras del titular, con desplazamiento vertical y un giro pequeño que se resuelven en menos de un segundo. La animación se ejecuta una vez al entrar el título en pantalla. El nombre accesible del h1 permanece completo. Si la reducción de movimiento está activa al cargar la página, el texto permanece estático. Si se activa durante la sesión, se cancela la animación.

Implementación: [scripts/editorial-motion.js](./scripts/editorial-motion.js) y [styles/editorial.css](./styles/editorial.css). Sin librerías nuevas. Archivo Black y DM Sans siguen vigentes. Esta adaptación no reintroduce microrrótulos decorativos ni subrayados de títulos.

## Corrección tipográfica vigente

El usuario aclaró que su objeción es al lenguaje gráfico, no necesariamente al recorrido: señaló específicamente Fraunces con cursiva terracota en «Primero, el parque» y el rótulo «SU GENTE · SU TIERRA · SU FUTURO».

- Archivo Black (peso nativo 400) para títulos de cartel; DM Sans para párrafos, explicación y controles. Se retiró Fraunces de la dependencia de fuentes y del token base.
- El titular principal presenta «VALE» en papel y «LA PENA» en celeste `#0BB9DF`, en dos líneas.
- Se retiraron el lema ornamental de portada, la anotación vertical y los rótulos redundantes del parque y Alameda. Los metadatos necesarios usan texto normal, no mayúsculas espaciadas.
- Se eliminaron los marcos lineales del índice fotográfico y los divisores decorativos de encabezados. Se conservan divisores útiles en tablas, listas consultables y campos.
- Se conserva el contenido, el recorrido, las imágenes y los comportamientos. Esta es una prueba de lenguaje gráfico, no una nueva estructura narrativa.
- Archivo Black corresponde a la alternativa de cartel descrita en la referencia externa. No se copian recursos de Kikin. Google Fonts sigue siendo el proveedor externo; los fallbacks son Arial Black y sans-serif.

Si los antecedentes siguientes mencionan Fraunces o cursivas como vigentes, quedan sustituidos por esta corrección.

## Dirección vigente: lugares antes que declaraciones

El sitio se organiza como el recorrido que el usuario haría con un visitante: parque, iglesia, fuente, municipalidad y Alameda; después, preocupación por tráfico y crecimiento. «VALE LA PENA» es el hilo aprobado, no una frase creada para rellenar una composición.

- **Portada:** tinta oscura; Chimaltenango en Fraunces; «VALE LA / PENA» en DM Sans 700, papel/celeste; fuente en primer plano y dos imágenes superpuestas, rotaciones moderadas y marcos papel. Es una adaptación del cartel apilado y las capas fotográficas de la referencia, sin copiar ilustraciones ni paleta Kikin.
- **Parque:** papel cálido, tres columnas con reglas y alturas fotográficas distintas. Textos describen lo visible; fotografías individuales conservan proporción y abren el modal.
- **Alameda:** capítulo celeste, paisaje original a un lado y relato al otro; conservar la marca de autor en la imagen. Los Aposentos queda como memoria por documentar.
- **Preocupaciones:** tinta y celeste, opinión explícita del proyecto, imagen de calle en tamaño contenido (original de 330px), preguntas y enlace al tema movilidad. Sin mediciones ni testimonios inventados.
- **Archivo completo:** permanece el collage interactivo de siete fotografías y el visor. No se sacrifica esta función al crear el recorrido.
- **Cierre:** «Trabajar por Chimaltenango VALE LA PENA».

Recursos de DESIGN.md aplicados a esta versión: cartel de líneas compactas; foto contextual grande con detalles superpuestos; capítulos completos de color; columnas editoriales con reglas; contraste entre tipografía expresiva y lectura sencilla. Los lugares elegidos y las preocupaciones vienen del usuario. No se añade decoración arquitectónica sin función narrativa.

Los apartados siguientes documentan antecedentes de diseño; esta dirección sustituye la portada CHIMAL / TENANGO y sus textos de archivo abierto.

## Dirección vigente: archivo municipal editorial

La portada se identifica por el nombre CHIMAL / TENANGO en dos líneas, con DM Sans de peso 700 a escala de cartel y color terracota en la segunda línea. Fraunces permanece en textos editoriales y capítulos. Esta combinación sustituye el titular genérico «Aquí vivimos».

Aplicaciones concretas de la referencia externa:

| Recurso de DESIGN.md | Adaptación propia |
| --- | --- |
| Titular monumental apilado y compacto | Nombre del municipio en portada; no eslogan de marca |
| Fotografía ambiental dominante con detalle superpuesto | Municipalidad como imagen principal y seis vistas locales de distintas escalas, todas originales |
| Campo celeste que enmarca el collage | Archivo fotográfico sobre celeste, con pies visibles y visor individual |
| Índice editorial con divisores | Datos explicados en filas y centralidades en índice consultable |
| Capítulos claros y oscuros | Papel para lectura, papel profundo para territorio, tinta para temas, celeste para consulta |

Se retiraron el arco decorativo y la declaración terracota sin contenido documental. La barra de población al 100% se reemplazó por una ficha de lectura con año, territorio y limitaciones. No se añadieron indicadores sin fuente exacta verificada.

### Organización de estilos

- [styles/site.css](./styles/site.css): estilos funcionales extraídos del HTML original, incluidos menú, mapa, modal, formulario y layouts alternativos del collage.
- [styles/editorial.css](./styles/editorial.css): única dirección editorial vigente y adaptaciones responsive. Sustituye las dos capas de experimentación anteriores, eliminadas del HTML.
- Las fotos conservan su contenido binario embebido; los cambios de composición son CSS. La entrada escalonada solo se aplica con movimiento permitido; no hay parallax ni reproducción automática.

Las secciones siguientes conservan antecedentes de iteraciones anteriores; en caso de discrepancia prevalece esta dirección vigente.

## Versión editorial implementada

- Portada ampliada: titular «Aquí vivimos. Aquí nos encontramos.», texto de contexto y acciones en composición asimétrica.
- Collage de siete fotografías intactas dentro de un campo celeste de gran formato; conserva las dos disposiciones y el visor individual.
- Banda oscura con población proyectada y nuevo capítulo terracota «No es solo un punto en el mapa»; arco original realizado con CSS, sin representar un monumento concreto.
- Datos sobre papel separados por líneas; territorio sobre azul claro; temas sobre tinta; consulta demostrativa sobre celeste.
- Escala fluida de portada hasta 140px, con adaptación específica en móvil. Se conserva Fraunces y DM Sans.
- Esta iteración modifica composición y narrativa, no incorpora nuevos indicadores ni nuevas fuentes.
- No se implementó parallax ni animación individual de fotos: se conservan el cambio manual de disposición y la entrada de los contenedores, respetando reducción de movimiento.

Este documento adapta ideas compositivas de [DESIGN.md](./DESIGN.md) sin copiar la identidad, recursos ni lenguaje de Kikin. La identidad de Chimaltenango sigue siendo cálida, territorial, documental y celeste.

## Principios

1. **Territorio antes que plantilla:** las fotografías, calles, arquitectura, comunidades y fuentes deben conducir la composición.
2. **Editorial antes que dashboard:** cada cifra debe aparecer dentro de una secuencia narrativa con fuente, año y alcance.
3. **Contraste con calma:** usar campos amplios de papel, tinta y celeste; reservar terracota y verde pino para énfasis.
4. **Capas no destructivas:** el collage se mueve mediante CSS/DOM; ninguna fotografía se edita ni se genera artificialmente.
5. **Movimiento responsable:** entrada, desplazamiento y transiciones cortas; todo debe degradar correctamente con `prefers-reduced-motion`.

## Tokens iniciales

```css
:root {
  --paper: #f5f0e7;
  --paper-deep: #eee7db;
  --ink: #242b30;
  --muted: #5b676a;
  --line: #cfc8bb;
  --sky: #0BB9DF;
  --sky-deep: #2d9dbb;
  --soil: #b9684a;
  --pine: #3c6557;
  --display: "Archivo Black", "Arial Black", sans-serif;
  --text: "DM Sans", system-ui, sans-serif;
  --content-max: 1610px;
  --gutter: clamp(22px, 4.6vw, 74px);
  --rule: 1px solid var(--line);
}
```

## Tipografía

- **Display:** Archivo Black, ancha y pesada, de peso nativo 400. Titulares compactos sin cursivas ni peso sintético.
- **Texto:** DM Sans para navegación, cuerpo, controles, metadatos y formularios.
- Mantener cuerpo mínimo de 16px en lectura normal, labels de al menos 14px y metadatos pequeños solo cuando no sean contenido esencial.
- Explorar una escala monumental inspirada en la referencia: hero fluido hasta aproximadamente 76–88px en escritorio y 41–58px en móvil, sin sacrificar saltos naturales del español.

## Composición

- Contenedor amplio con gutters constantes y reglas horizontales finas.
- Alternar capítulos de papel, tinta oscura, celeste y terracota de forma puntual.
- Preferir grids asimétricos, columnas editoriales y bloques sin sombra.
- Usar bordes y espacio negativo para separar; reservar radios pequeños para controles, mapas y modal.
- Mantener el hero como composición de texto + archivo fotográfico, no como panel de producto.

## Collage fotográfico

- Mantener siete fotografías reales, sus textos alternativos y el visor individual.
- Disposición base con una imagen principal y seis recortes superpuestos; una segunda disposición puede alternarse manualmente.
- Futuras mejoras: entrada escalonada, leve parallax y cambio de z-index al desplazarse, todos limitados y desactivables.
- En móvil: reducir rotaciones, preservar el foco de la imagen principal y evitar que captions o controles queden superpuestos.

## Componentes

- **Botón:** rectángulo editorial con celeste o tinta, foco visible y etiqueta verbal clara; evitar convertir todas las acciones en pills.
- **Regla editorial:** divisor de 1px para secciones, datos y listados.
- **Dato destacado:** número grande + descripción + fuente/año/alcance; no usar métricas sin contexto.
- **Mapa:** marco sobrio con estado de carga, nota de conexión y aviso de que una referencia puntual no equivale a límites oficiales.
- **Tema:** navegación por lista/tab con panel de contenido, fuente visible y estado seleccionado accesible.
- **Formulario demostrativo:** aviso visible antes del formulario, validación local y mensaje de no envío/no almacenamiento.
- **Modal fotográfico:** diálogo nativo, cierre, navegación de teclado, caption y atribución pendiente claramente indicada.

## Motion y accesibilidad

- Usar transiciones de color, opacidad y desplazamientos moderados; no animar continuamente fotografías si distrae del contenido.
- Mantener `@media (prefers-reduced-motion: reduce)` para eliminar animaciones, transiciones y scroll suave.
- Conservar skip link, foco visible, labels, nombres accesibles, `aria-live` solo donde aporta y controles de teclado.
- Verificar contraste entre papel/tinta, celeste/tinta y terracota/papel antes de aprobar cambios.

## Fases de implementación

1. Limpieza de contenido y codificación.
2. Extracción de tokens y estilos sin cambio visual relevante.
3. Ajuste del hero, collage y capítulos editoriales.
4. Revisión de datos, fuentes y mapa.
5. Separación progresiva de scripts y pruebas responsive/accesibles.
## Ritmo del recorrido

Temas usa una lista compacta frente a una columna de lectura amplia con la pregunta y su fuente. Participación contrapone el titular sobre celeste con el formulario y su aviso sobre papel. El cierre presenta «Trabajar por Chimaltenango» en DM Sans y el cartel «VALE / LA PENA» en Archivo Black, con la segunda línea en celeste.

Archivo Black da peso al cartel «VALE / LA PENA» y a los nombres del parque y la Alameda. DM Sans marca el nombre de Chimaltenango sobre el cartel, las entradas «Primero» y «Después» y el titular sobre tráfico y crecimiento.

Las cuatro paradas del parque tienen anchos y alturas de arranque distintos en escritorio. En móvil se alterna un margen lateral en una sola columna. La fotografía de la Alameda cruza visualmente el cambio de papel a celeste en escritorio. Las fotos del parque se desplazan 10 px al entrar en pantalla, una sola vez, y permanecen estáticas con reducción de movimiento.
