# Chimaltenango vale la pena

Sitio de información y participación ciudadana dedicado al municipio de Chimaltenango, Guatemala. No es un portal oficial de la Municipalidad.

## Abrir el sitio

Abrir `index.html` en un navegador. Es un sitio estático de HTML, CSS y JavaScript: no requiere instalación de paquetes, compilación ni backend.

Para preparar el sitio para Cloudflare Workers Static Assets, consulta [DEPLOYMENT.md](./DEPLOYMENT.md). La compilación copia los archivos públicos a `dist/` y conserva los nombres exactos de los recursos.

## Archivos

- `index.html`: contenido, navegación, datos, visor fotográfico y formulario incrustado.
- `styles/`: estilos base y dirección editorial.
- `scripts/`: animación tipográfica, movimiento de la Alameda y selección del mapa.
- `assets/photos/`: fotografías utilizadas sin alteraciones destructivas.
- `AGENTS.md`: instrucciones permanentes para mantener el sitio.
- `PROJECT_CONTEXT.md`: estado del desarrollo, decisiones, fuentes y pendientes.
- `DESIGN_SYSTEM.md`: sistema visual propio.
- `DESIGN.md` y `NEW_DESIGN.md`: referencias externas complementarias.

## Servicios externos

Las fuentes de Google Fonts, el mapa de Google Maps y la encuesta de Google Forms requieren conexión a Internet. La encuesta envía respuestas a Google; el sitio no tiene almacenamiento propio. No enviar respuestas de prueba al formulario real.

## Estado

La carga del código en GitHub no activa por sí sola el alojamiento del sitio. Antes de una publicación pública, revisar los pendientes de responsables, financiamiento, tratamiento de datos y permisos fotográficos registrados en `PROJECT_CONTEXT.md`. La precisión de la referencia cartográfica de Alameda C sigue pendiente de confirmación.
