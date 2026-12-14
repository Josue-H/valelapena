# Contexto del proyecto: Plataforma ciudadana de Chimaltenango

La portada cuenta el recorrido desde la fuente del parque hasta la Alameda en primera persona. Sus enlaces llevan al parque, la Alameda, Los Aposentos y la encuesta. El relato local introduce la conversación sobre tráfico y crecimiento del municipio.

El recorrido alterna anchos y alturas de las fotografías. La Alameda enlaza visualmente los fondos de papel y celeste, y cada foto del parque tiene una entrada breve con soporte para reducción de movimiento.

La jerarquía tipográfica usa Archivo Black para el cartel y los nombres de las paradas. DM Sans diferencia las entradas del recorrido, el nombre del municipio en portada y el titular sobre tráfico y crecimiento.

Temas presenta un índice compacto y una columna amplia para la pregunta, la explicación y la fuente. Participación agrupa el aviso de privacidad y el enlace alternativo encima del formulario. El pie recupera el cartel «VALE / LA PENA» en dos líneas antes de la descripción y las fuentes del sitio.

## Preparación para Cloudflare Workers

El Worker `vale-la-pena` se configuró para servir `dist/` mediante Workers Static Assets. Una compilación local copia los archivos públicos sin transformación. El dominio previsto es `valelapena.gt`. El formulario y el mapa se cargan en iframes de Google, y el sitio no requiere un backend ni almacena respuestas. Los campos de Workers Builds, las verificaciones locales y los pasos para una futura publicación se documentan en [DEPLOYMENT.md](./DEPLOYMENT.md).

## Silueta municipal en la cabecera y favicon

Por solicitud del usuario se agregó el contorno del municipio de Chimaltenango a la marca textual y al ícono de pestaña. Fuente consultada el 8 de diciembre de 2026: CONRED, capa `limites_municipales_guatemala_340`, https://sig.conred.gob.gt/server/rest/services/Hosted/Limites_municipales_340/FeatureServer/0 . Se seleccionó la entidad con nombre y departamento «Chimaltenango», excluyendo Santiago Chimaltenango. Los SVG locales de `assets/icons/` conservan los vértices, norte arriba y proporción ajustada por latitud; son recursos de identidad, no una certificación de límites ni un mapa de navegación. No requieren consultar un servicio al abrir la página. El favicon usa fondo crema y silueta oscura para legibilidad.

## Repositorio de código

Repositorio solicitado por el usuario: https://github.com/Josue-H/valelapena . El sitio es estático y su entrada es `index.html`. README.md explica estructura, apertura y servicios externos; .gitignore excluye archivos temporales, entornos y credenciales locales. Subir el código no equivale a habilitar alojamiento público.

## Archivo de entrada

La página principal se llama `index.html` (antes `Chimaltenango_Sitio_Interactivo.html`). Se renombró sin cambiar su contenido ni las rutas relativas de estilos, scripts y fotografías. Los enlaces locales guardados con el nombre anterior deben abrirse con el nuevo nombre.

## Identificación de lugares y ubicación de la encuesta — 8 de diciembre de 2026

El usuario identificó la fotografía 02 como el cuartel de la PNC y la 06 como la iglesia. Se corrigieron rótulos y textos accesibles; el visor identifica también el cuartel. Se conserva el archivo `piedra.png`, sin modificar la fotografía. La portada dice «La municipalidad» en lugar de «Los arcos»: la arquitectura puede describirse en el texto, pero el rótulo debe identificar el lugar.

La encuesta se adelantó después de las preocupaciones sobre el municipio y antes del collage, datos y territorio. Esta ubicación conecta las preguntas locales con la participación voluntaria sin exigir recorrer toda la información. Se añadió acceso directo desde la portada, conservando el del menú y el enlace desde las preocupaciones. Se mantiene una sola encuesta, su ancla, los avisos de Google y la alternativa externa. No se enviaron respuestas de prueba.

## Prueba de movimiento — 8 de diciembre de 2026

Se añadió una prueba limitada a la sección Alameda: foto con leve desplazamiento/giro vinculado al scroll y título en dirección contraria. Botón «Ver movimiento» para repetir manualmente una secuencia de 1.3s, sin bucle. Se conserva el archivo fotográfico y el acceso al visor. Sin JavaScript la composición queda estática; reducción de movimiento cancela la secuencia y oculta el control. El trabajo por frame se limita con IntersectionObserver y requestAnimationFrame, sin dependencias nuevas.

El usuario observó que Alameda y cabecera aparecen casi en el mismo lugar. Las consultas son distintas, pero el resultado depende de Google. Se solicitó enlace/punto conocido de Alameda C para corregirlo con precisión; no se inventaron coordenadas ni se declaró resuelto ese pendiente.

## Edición de textos públicos

Se retiraron también las explicaciones repetidas del mapa: detalle técnico bajo cada sector, avisos de búsqueda por nombre y párrafo de proveedor/conexión. El estado accesible muestra únicamente el nombre seleccionado; se mantiene «Ver mapa completo». Las consultas y referencias cartográficas no cambiaron. La limitación de que no son delimitaciones oficiales permanece documentada internamente y en el contexto territorial general, sin repetirse por cada clic.

Por solicitud del usuario se retiraron de la interfaz las notas internas: banner de vista de trabajo, pendientes de derechos de fotografías, referencias a «archivo del proyecto», mensajes de prototipo y la frase «Esta es la mirada del proyecto». También se eliminaron pies repetidos y el bloque de memoria pendiente de Los Aposentos, cuya tarjeta ya tiene contenido. El visor conserva el nombre y texto alternativo de la imagen sin una advertencia de autoría repetida.

Se mantienen fuentes y fechas de información municipal, el aviso breve de envío a Google Forms, la recomendación de no introducir datos personales y la aclaración de que no es un portal municipal oficial. Las preocupaciones siguen redactadas como opiniones («Nos preocupan…»), sin convertirlas en conclusiones estadísticas.

Los pendientes de autoría, permisos de publicación, identificación de responsables, financiamiento y tratamiento de datos permanecen como tareas internas; retirar sus avisos de desarrollo no los resuelve ni autoriza publicar. No se eliminó ninguna marca de autor dentro de las fotografías.

## Último ajuste: fotografía de Los Aposentos y selección de mapa

- El usuario aportó [assets/photos/APOSENTOS.jpg](./assets/photos/APOSENTOS.jpg). Se integró sin alteraciones en la tarjeta de Los Aposentos y en el visor como octava fotografía. Se retiró el aviso de foto pendiente; la confirmación de derechos/autoría antes de publicar sigue vigente.
- Se diagnosticó que los cuatro botones de centralidades solo actualizaban texto. La instancia Leaflet era local al manejador del botón de apertura y no estaba conectada a los sectores.
- Se sustituyó ese visor por Google Maps incrustado, sin API key ni dependencias Leaflet/CDN. [scripts/sector-map.js](./scripts/sector-map.js) controla selección, apertura automática, estado accesible, título del iframe y enlace externo. Cada botón genera una búsqueda cartográfica distinta; no se inventaron coordenadas ni polígonos.
- Cabecera: Parque Central de Chimaltenango. Buena Vista Norte y Sur: búsqueda de Aldea Buena Vista en el municipio de Chimaltenango. Santa Isabel I y II: estación de Bomberos Municipales Santa Isabel como referencia (dirección publicada por ASONBOMD: km 56.5, ruta a San Martín Jilotepeque, zona 6). Alameda C: búsqueda por nombre exacto del sector y municipio. La localización final depende del proveedor y requiere revisión visual; las vistas no son delimitaciones oficiales ni acreditan ambos subsectores.
- Fuentes consultadas: https://asonbomd.org/chimaltenango/santa-isabel-chimaltenango/ ; https://mapcarta.com/19544422 (Buena Vista, referencia general de localidad, no límites Norte/Sur); PDM-OT existente para nombres de centralidades. No se incorporaron coordenadas ambiguas de otras localidades homónimas.
- Verificación de lógica con DOM simulado: los cuatro botones abren el visor, producen cuatro URLs distintas y actualizan la selección única. Sintaxis JavaScript correcta. No se confirmó visualmente el resultado de Google Maps en navegador en esta sesión.

## Cambios del 7 de diciembre de 2026

- Se retiró el símbolo SVG de arcos/torres de la cabecera; permanece el nombre textual Chimaltenango y «vale la pena» como navegación al inicio.
- Se añadieron iconos SVG locales reutilizables para enlaces externos, navegación, cierre, mapa y agua. Se sustituyeron los caracteres gráficos de flechas, estrella de mapa y cierre. No se incorporó una librería externa ni se modificaron las fotografías. Comprobación de código: ningún carácter Extended_Pictographic en el HTML y todas las referencias a símbolos SVG resueltas.
- Se agregó una cuarta tarjeta, Los Aposentos, con antecedentes de 1847 y 1955 atribuidos a la monografía municipal. Fuente: https://web.munidechimaltenango.gob.gt/wp-content/uploads/2025/03/PDF-MONOGRAFIA.pdf (apartado Los Aposentos, páginas del PDF 9–10; sin fecha editorial confirmada). No se añadieron horarios, tarifas ni condiciones actuales. No hay fotografía de ese lugar entre los recursos disponibles; la tarjeta es textual con un icono de agua hasta contar con una fotografía auténtica.
- El formulario local demostrativo fue retirado, incluidos su contador y manejador de previsualización. Lo sustituye un iframe de Google Forms con título accesible, carga diferida, aviso sobre envío real mediante proveedor externo y enlace alternativo para abrirlo directamente.
- URL proporcionada por el usuario: https://docs.google.com/forms/d/e/1FAIpQLSeDEdvZ0pH9Z02cGpEbALWAp8U6M8IGogWrufibD2_3cw7UPw/viewform . Su contenido público fue consultado sin enviar respuestas: ubicación general, necesidades (máximo tres), problema urgente y propuestas. No se observaron campos de nombre, DPI, teléfono ni afiliación. No se garantiza anonimato técnico ni se afirma una política de conservación que no se haya proporcionado.
- El iframe añade dependencia de Google Forms. El sitio no controla su interfaz ni su almacenamiento. Sigue pendiente identificar responsables, financiamiento y política de tratamiento de datos antes de publicación.
- Validación realizada: sintaxis JavaScript inline correcta, IDs únicos, referencias SVG resueltas, sin formulario demo ni símbolo de logo en el HTML. No se enviaron respuestas. Las herramientas de navegador/diagnósticos visuales no estuvieron disponibles en esta sesión: queda pendiente revisión visual del iframe y las cuatro tarjetas en escritorio/móvil.

## Dirección vigente: recorrido local y «VALE LA PENA»

### Referencia complementaria Hungry Tiger

El usuario añadió [NEW_DESIGN.md](./NEW_DESIGN.md) y pidió explorar letras móviles y tarjetas más naturales, sin copiar la paleta. Se aplicó una prueba concreta: tres tarjetas fotográficas del parque con marco de 14px, radio de 6px y colores claros derivados de papel/celeste/arcilla; pequeñas inclinaciones y escalonamiento en escritorio, alineación estable en móvil. No se agregaron tarjetas al resto de los contenidos.

Se añadió [scripts/editorial-motion.js](./scripts/editorial-motion.js): entrada breve por letras de «VALE LA PENA», sin bucle, progresiva, con h1 accesible y respeto a reducción de movimiento. La animación es interpretación propia, no coreografía afirmada como documentada en la referencia. No se añadieron dependencias ni se alteraron fotografías, texto municipal ni fuentes de datos. Los dos archivos de referencia externa permanecen intactos.

Verificado en navegador: 280, 390, 768, 1024 y 1440px sin desbordamiento horizontal; once caracteres animados en modo normal; animación `none` con reducción; apertura del visor desde tarjeta del parque correcta. El resto de las funciones permanece sin cambios en esta intervención.

### Corrección visual más reciente: tipografía y composición

El usuario aclaró con capturas que el problema no era necesariamente el recorrido, sino la receta gráfica: serif/cursiva terracota, pequeños lemas espaciados en mayúsculas, subrayados y tarjetas/divisores innecesarios. Se mantuvieron textos, fotografías y recorrido, cambiando la tipografía de títulos a Archivo Black; DM Sans sigue para lectura. Se retiraron Fraunces y las cursivas de encabezados, el lema «SU GENTE · SU TIERRA · SU FUTURO», la anotación vertical y los rótulos redundantes de parque y Alameda. Se quitaron bordes decorativos de títulos y del índice fotográfico, conservando los que ayudan a consultar datos y listas. La fuente Archivo Black se verificó cargada en navegador; la segunda línea de «Primero, el parque» ya no es cursiva ni terracota.

No confundir esta corrección con una nueva solicitud de cambiar el relato: el concepto «VALE LA PENA» y las paradas locales se mantienen.

La conversación con el usuario aportó el trasfondo que faltaba: mostraría primero el parque, la iglesia, la fuente y la municipalidad; después la Alameda; contaría recuerdos de Los Aposentos. Expresó preocupación por el tráfico y el crecimiento desordenado, y destacó la belleza del clima, la tierra y la gente, su amabilidad y esperanza. Esto es una mirada personal del impulsor, no una encuesta, un testimonio colectivo ni evidencia estadística.

Frases aprobadas como hilo del proyecto: **Chimaltenango vale la pena. Trabajar por Chimaltenango vale la pena.**

### Implementación actual

- Portada oscura con el nombre del municipio y el titular en dos líneas, «VALE» en papel y «LA PENA» en celeste `#0BB9DF`. El collage reúne tres fotografías originales de la fuente, los arcos de la municipalidad y la iglesia.
- Recorrido del parque con tres artículos fotográficos, texto descriptivo de lo visible y acceso al visor.
- Capítulo Alameda con fotografía sin recortar su marca de autor. La memoria de Los Aposentos se plantea como trabajo pendiente de documentación, sin inventar su historia.
- Transición al tráfico y crecimiento desordenado como preocupaciones del proyecto, acompañada por preguntas y una fotografía de calle. No se afirma que la imagen mida condiciones actuales.
- Enlace funcional desde esa transición al tema de movilidad. Archivo/collage de siete fotos, datos, comunidades, temas, formulario y mapa conservados.
- Cierre: «Trabajar por Chimaltenango VALE LA PENA».

### Fotografías y estructura técnica actuales

Las siete imágenes PNG antes embebidas se extrajeron sin modificar sus bytes a [assets/photos/](./assets/photos/). Todas las referencias del HTML y el visor ahora reutilizan esos mismos archivos. El HTML pasó de aproximadamente 6.5 MB a unas decenas de KB; el peso total aún incluye los originales, sin compresión ni regeneración. Conservar `assets` y `styles` al trasladar el sitio. Las autorías/licencias siguen pendientes de confirmar antes de publicar.

Pruebas de esta versión: cinco anchos (320–1440px) sin desbordamiento horizontal; fotos cargadas; visor desde portada y Alameda, navegación de fotos, selección de movilidad desde enlace, collage alternativo, buscador, menú móvil y previsualización de formulario correctos. Leaflet inicializa en el mapa bajo demanda; esto no certifica cartografía ni la disponibilidad permanente del proveedor externo. Se respeta reducción de movimiento.

Los apartados siguientes conservan el historial de versiones y la auditoría inicial; si difieren, prevalece esta dirección vigente.

## Última evolución implementada — diciembre de 2026

Actualización vigente tras revisión del usuario: se sustituyó la portada de frases genéricas por el nombre CHIMAL / TENANGO en escala de cartel; se reorganizó el collage con una imagen principal, pies visibles y una nota sobre autorías pendientes. Se retiraron el capítulo terracota, el arco decorativo y la barra al 100%. Los datos incluyen ahora una ficha explicativa de año, alcance y limitaciones. Los titulares de territorio, temas y participación se refieren a contenidos concretos.

El CSS ya no está inline: [styles/site.css](./styles/site.css) conserva la base funcional y [styles/editorial.css](./styles/editorial.css) contiene la dirección editorial vigente. Se eliminaron las dos capas anteriores de ajustes añadidos. El HTML requiere conservar la carpeta `styles` junto al archivo al copiar o compartir el sitio. No es ya un archivo visualmente autocontenido.

Verificación vigente: anchos de 320, 390, 768, 1024 y 1440px sin desbordamiento horizontal; siete imágenes cargadas; buscador, selección de centralidad, cambio de collage, apertura de modal y siguiente foto comprobados; tema movilidad y previsualización local del formulario comprobados. Animación desactivada bajo reducción de movimiento. Se corrigieron la etiqueta del botón del menú tras navegar y el manejo explícito de Escape del modal. Las teselas del mapa siguen dependiendo de internet y no se verificaron en esta revisión.

Los párrafos siguientes describen la iteración previa y se conservan como historial, no como diseño vigente.

Se realizó una intervención visual transversal sobre la implementación existente: hero editorial de gran formato con nuevo texto cotidiano, collage en marco celeste, capítulo narrativo terracota con arco CSS, datos con reglas, territorio azul claro, temas oscuros y participación celeste. Se mantuvieron fotografías y comportamientos existentes. No se añadieron estadísticas pendientes de verificación ni se publicó el sitio.

Comprobaciones en navegador: viewport de 1440px y 390px sin desbordamiento horizontal del documento; cambio de collage a disposición B, apertura/cierre de visor, cambio al tema movilidad y previsualización local del formulario correctos. El mapa conserva su implementación previa; la carga de teselas externas no se volvió a verificar en esta iteración. Queda pendiente consolidar las reglas CSS acumuladas y completar revisión de contraste/teclado de todos los componentes. La afirmación inicial de codificación dañada no se confirmó: leer el archivo explícitamente como UTF-8 muestra los textos correctamente.

## Objetivo del sitio

Crear una plataforma de información y participación ciudadana dedicada al municipio de Chimaltenango, Guatemala. El sitio reúne información documentada sobre territorio, comunidades, historia, patrimonio, población, servicios públicos y necesidades ciudadanas, con lenguaje comprensible y fuentes verificables.

La plataforma no debe presentarse como un portal oficial de la Municipalidad ni como una iniciativa independiente si no lo es. Antes de cualquier publicación deben quedar identificados responsables reales, financiamiento, finalidad y tratamiento de datos.

## Estado auditado al 1 de diciembre de 2026

El repositorio no contiene control Git, `package.json`, configuración de build ni una estructura de componentes. Solo contiene:

- [index.html](./index.html): implementación autocontenida de 2,266 líneas y aproximadamente 6.5 MB.
- [DESIGN.md](./DESIGN.md): referencia externa de diseño de Kikin.

La implementación combina HTML, un bloque CSS inline y dos bloques de JavaScript inline. Las fotografías están embebidas como `data:image/png;base64` dentro del HTML. Las fuentes se cargan desde Google Fonts y el mapa se carga desde Leaflet/ OpenStreetMap.

### Primera fase completada

- Se eliminaron del HTML los indicadores, enlaces y textos relacionados con empadronamiento, padrón electoral y TSE.
- Se eliminó el script de saneamiento que modificaba el contenido después de cargar la página.
- La visualización de datos ahora muestra únicamente la proyección municipal de 124,073 habitantes para 2026, con fuente y advertencia de que no es un conteo censal.
- El buscador de centralidades quedó integrado en el script principal.
- Se conservaron el collage, el modal fotográfico, el mapa, los temas, el formulario demostrativo, el menú móvil y las reglas responsive.

### Segunda fase: evolución visual inicial

- El hero ahora tiene mayor escala tipográfica, más espacio vertical y una etiqueta editorial territorial.
- El collage recibió un marco más definido, mayor presencia, sombras más suaves y una composición visual más dominante.
- La transición hacia los datos usa una banda oscura más alta, una cifra más monumental y una línea gráfica sutil.
- Se añadió una entrada progresiva contenida para hero, collage y dato destacado, desactivada por `prefers-reduced-motion`.
- En móvil se conservaron el apilamiento, el collage de 490px y el menú accesible.

## Tecnologías y dependencias observadas

- HTML5 semántico, CSS moderno, CSS Grid y media queries.
- JavaScript nativo sin framework ni bundler.
- `dialog` nativo para el visor fotográfico.
- Leaflet 1.9.4 desde `unpkg.com` para el mapa bajo demanda.
- OpenStreetMap como capa cartográfica externa.
- Google Fonts: Fraunces y DM Sans.
- SVG inline para marca, controles y decoración.

## Funcionalidades implementadas

- Skip link, cabecera, navegación anclada y menú móvil.
- Hero editorial con identidad de Chimaltenango y collage de siete fotografías originales.
- Botón para alternar dos disposiciones del collage.
- Visor fotográfico modal con navegación anterior/siguiente y teclado.
- Banda de datos con la proyección municipal de 124,073 habitantes para 2026.
- Bloque de datos con fuente INE y una visualización de barra de la proyección.
- Buscador de cuatro centralidades documentadas y detalle textual de cada una.
- Mapa externo bajo demanda centrado en una ubicación de referencia de la cabecera; declara expresamente que no representa límites administrativos.
- Navegación por cinco temas: agua y saneamiento, movilidad, ambiente, espacios públicos y patrimonio/cultura.
- Formulario de consulta ciudadana demostrativo: validación, contador de caracteres y previsualización local sin envío ni almacenamiento.
- Pie con descargo de responsabilidad, enlaces de fuentes y retorno al inicio.
- Soporte parcial de `prefers-reduced-motion`.

## Identidad visual actual

La implementación actual ya expresa “Contemporáneo con raíces culturales” mediante:

- Fondo papel cálido `#f5f0e7`, tinta azul-gris oscura `#242b30`, líneas beige, celeste `#0BB9DF`, celeste profundo `#2d9dbb`, terracota `#b9684a` y verde pino `#3c6557`.
- Fraunces para titulares expresivos y DM Sans para lectura, navegación y controles.
- Hero en dos columnas con titular grande, coordenadas y collage fotográfico superpuesto.
- Secciones editoriales con reglas, columnas asimétricas, numeración y fondos alternos.
- Mapas, visualizaciones y formulario integrados como capítulos narrativos, no como tarjetas de dashboard.

## Comparación con DESIGN.md

### Elementos compatibles para adaptar

- Escala mayor y más monumental de titulares, ajustada a Fraunces y a la legibilidad del español.
- Alternancia de capítulos papel, tinta, celeste y terracota sin reemplazar la paleta actual.
- Composiciones de gran formato con fotografías reales y capas superpuestas.
- Líneas finas y grids editoriales en lugar de tarjetas flotantes repetitivas.
- Espacio negativo y declaraciones centradas para separar capítulos.
- Visualizaciones como evidencia editorial: una cifra dominante, fuente clara y explicación breve.
- Transiciones suaves entre capítulos y animaciones contenidas, siempre respetando reducción de movimiento.

### Elementos que no se adoptarán literalmente

- Verdes eléctricos, amarillo de cierre y tipografías Deacon/Graphik como identidad principal.
- Paisajes ilustrados, emblemas coleccionables, nombres, logos, slogans o recursos propietarios de Kikin.
- Lenguaje de marketing, afirmaciones de impacto o patrones de conversión propios de una marca comercial.
- Monoespaciado técnico extendido a todo el sitio.

## Propuesta de evolución progresiva

1. **Integridad de contenido y fuente única:** completada la eliminación de restos de padrón/TSE y del script que los reemplazaba en runtime. Queda pendiente una revisión global de codificación UTF-8 y de fuentes exactas.
2. **Sistema propio:** consolidar tokens de color, tipografía, escala editorial, reglas, estados de interacción y breakpoints en [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md).
3. **Hero y collage:** conservar la composición actual, aumentar gradualmente la jerarquía tipográfica, mejorar la secuencia de entrada y añadir movimiento sutil ligado al scroll sin afectar la lectura.
4. **Capítulos editoriales:** reforzar la alternancia papel/oscuro/celeste, sustituir agrupaciones que parezcan tarjetas por divisores y composiciones de columna, y mantener la fuente visible junto a cada indicador.
5. **Datos y mapa:** separar proyección 2026, Censo 2018, pobreza 2023, nueve zonas urbanas, cuatro centralidades históricas e inventario histórico de 130 lugares poblados por fuente, año y alcance. No mezclarlos en una cifra agregada ni convertirlos en límites cartográficos.
6. **Participación transparente:** conservar el formulario demostrativo, mejorar su aviso de no almacenamiento y añadir después la sección de responsables/financiamiento/tratamiento de datos con información real proporcionada por el equipo.
7. **Extracción técnica gradual:** separar primero contenido y datos del HTML, después CSS y finalmente scripts, sin cambiar la experiencia en una sola operación.

## Archivos y componentes que requerirán cambios

- [index.html](./index.html): corrección de contenido prohibido, UTF-8, datos, accesibilidad, estilos y scripts inline.
- Futuro `data/municipio.js` o `data/municipio.json`: fuentes e indicadores estructurados por año y alcance.
- Futuro `styles/tokens.css` y `styles/site.css`: extracción progresiva del sistema visual y estilos responsive.
- Futuro `scripts/collage.js`, `scripts/map.js`, `scripts/topics.js` y `scripts/participation.js`: separación de comportamientos sin cambiar su contrato público.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md): contrato visual propio que se actualizará antes de cada fase de rediseño.

## Fuentes actualmente referenciadas

- INE: proyecciones de población 2015–2030; la interfaz usa 124,073 como proyección municipal 2026.
- INE: el proyecto debe incorporar y etiquetar por separado el Censo 2018 de 96,985 habitantes cuando se confirme el documento exacto.
- SEGEPLAN: PDM-OT de Chimaltenango, usado para contexto territorial, centralidades y temas de planificación.
- MINECO: perfil/documento de Chimaltenango, usado como contexto de patrimonio y cultura.
- OpenStreetMap: mapa externo de referencia, no fuente de límites oficiales.
- El indicador de pobreza general municipal de 43.05% para 2023 y los inventarios de nueve zonas urbanas, cuatro centralidades y 130 lugares poblados quedan pendientes de enlazar a su fuente exacta antes de incorporarse a la interfaz.

## Restricciones y pendientes

- No mostrar empadronamiento, padrón electoral, resultados electorales, intención de voto ni segmentación política.
- Verificar derechos y atribución de las fotografías antes de publicar.
- Identificar responsables reales y financiamiento.
- Revisar normativa electoral y de protección de datos aplicable antes de cualquier uso público.
- Confirmar datos actuales de servicios, cobertura, residuos, movilidad y espacios públicos; el PDM-OT no debe presentarse como fotografía actual de todos esos temas.
- Resolver la dependencia de red de Google Fonts, Leaflet y OpenStreetMap o documentar una estrategia de fallback/offline.
- Incorporar pruebas de accesibilidad y visualización en escritorio y móvil después de cada fase.
