# Instrucciones permanentes del proyecto

## Alcance

- Este proyecto desarrolla una plataforma de información y participación ciudadana dedicada exclusivamente al municipio de Chimaltenango, Guatemala.
- La plataforma no es un portal oficial de la Municipalidad. Toda comunicación pública debe identificar con claridad a las personas responsables, el financiamiento, la finalidad del proyecto y el tratamiento de datos.
- El trabajo debe ser incremental: conservar las funcionalidades existentes y comprender su propósito antes de extraer, reemplazar o rediseñar componentes.

## Contenido y fuentes

- Usar únicamente información municipal documentada, indicando fuente, año y alcance territorial.
- Mantener separados los datos censales, las proyecciones, los inventarios históricos y las referencias de planificación.
- No presentar inventarios históricos como registros vigentes.
- No incluir estadísticas de empadronamiento, padrón electoral, resultados electorales, intención de voto, segmentación política ni perfiles electorales.
- No inventar límites cartográficos, ubicaciones, testimonios, indicadores o estados actuales que no estén respaldados.
- Las consultas ciudadanas deben ser voluntarias, neutrales y no pedir nombres, DPI, teléfono, afiliación ni otros datos innecesarios.
- Si un formulario no tiene almacenamiento seguro, debe indicar de forma visible que es una demostración y que no envía ni guarda información.

- El formulario vigente es el Google Forms proporcionado por el usuario, no la antigua demostración local. Advertir que sí envía respuestas mediante Google y ofrecer enlace alternativo. No prometer anonimato técnico, plazos de conservación ni condiciones de tratamiento no confirmadas. No enviar respuestas de prueba a la encuesta real durante verificaciones.

## Identidad visual

- Corrección visual solicitada por el usuario: evitar la receta de titulares serif con segunda línea cursiva terracota, microrrótulos en mayúsculas espaciadas, tarjetas innecesarias, figuras planas y subrayados decorativos. La dirección tipográfica vigente usa Archivo Black para cartel y DM Sans para lectura; no reintroducir Fraunces ni cursivas de contraste sin una nueva decisión explícita.
- Conservar líneas solo cuando separan información consultable (datos, listas o campos), no como adorno sistemático debajo de los encabezados. Mantener el contenido y el recorrido al ajustar su lenguaje gráfico.

- [NEW_DESIGN.md](./NEW_DESIGN.md) es una segunda referencia externa, complementaria: adaptar tarjetas fotográficas de marco estrecho, esquinas pequeñas y colocación menos rígida; conservar la paleta propia. No copiar Hungry Tiger, recursos de producto, colores ni textos propietarios. No interpretar las tarjetas editoriales solicitadas como permiso para encerrar todo en tarjetas.
- La animación de letras es una interpretación propia solicitada por el usuario: breve, una sola entrada y sin bucles; mantener texto accesible y estático con `prefers-reduced-motion` y sin JavaScript.

- El hilo editorial aprobado por el usuario es «Chimaltenango vale la pena» y «Trabajar por Chimaltenango vale la pena». Debe tener presencia clara y estar sustentado por contenido local, no por eslóganes intercambiables.
- El recorrido nace de la mirada personal compartida por el usuario: parque (iglesia, fuente y municipalidad), Alameda y memoria de Los Aposentos; cariño por el clima, la gente y la tierra; preocupación por tráfico y crecimiento desordenado; amabilidad y esperanza. No convertir esta mirada en testimonio de toda la población ni en conclusión estadística.
- No inventar anécdotas, fechas históricas o citas de habitantes para dar sensación de autenticidad. Identificar opiniones del proyecto y contrastar afirmaciones medibles con fuentes.

- La dirección aprobada es “Contemporáneo con raíces culturales”. Debe sentirse editorial, local y auténtica; no genérica, SaaS ni institucional.
- Priorizar fotografías reales de Chimaltenango, collages dinámicos construidos con CSS/DOM, composiciones asimétricas, líneas finas, espacio negativo y tipografía expresiva.
- Conservar la paleta cálida y neutra con acentos celestes y terrosos. [DESIGN.md](./DESIGN.md) es una referencia complementaria de Kikin, no una identidad para copiar.
- No copiar nombres, logotipos, ilustraciones, textos, eslóganes ni recursos propietarios de Kikin.
- No generar ni alterar artificialmente las fotografías originales. Los recortes, rotaciones, capas y movimientos deben ser no destructivos.
- Las gráficas y mapas deben integrarse en el relato editorial y no convertirse en un dashboard administrativo.

## Calidad técnica

- Mantener navegación intuitiva, HTML semántico, foco visible, texto legible, buen contraste, adaptación móvil y soporte para `prefers-reduced-motion`.
- No ocultar restricciones de contenido mediante parches de JavaScript: las restricciones deben cumplirse en el HTML y los datos fuente.
- Preferir una futura separación progresiva de contenido, estilos y comportamiento antes que una reconstrucción completa.
- Verificar cambios en escritorio y móvil, incluyendo menú, collage, modal fotográfico, mapa, navegación de temas y formulario demostrativo.
- Evitar dependencias externas innecesarias y documentar cualquier dependencia de red, especialmente fuentes, Leaflet y OpenStreetMap.

## Documentación

- Mantener [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) actualizado cuando cambien la arquitectura, contenido, visualización o restricciones.
- Mantener [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) como sistema propio del proyecto. No editar [DESIGN.md](./DESIGN.md) salvo que se solicite expresamente actualizar la referencia externa.
