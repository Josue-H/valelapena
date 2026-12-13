# Despliegue en Cloudflare Workers Static Assets

## Configuración en Cloudflare

En **Workers & Pages → Create application → GitHub**, selecciona el repositorio privado del proyecto y el flujo de **Workers**. Usa estos valores cuando se autorice la publicación.

| Campo | Valor |
| --- | --- |
| Project name | `vale-la-pena` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (raíz del repositorio, donde está `wrangler.toml`) |
| Production branch | `main` |
| Variables de entorno | Dejar vacías las variables de compilación y de ejecución. |
| Bindings necesarios | Ninguno. Wrangler configura los recursos con `assets.directory = "./dist"`. |

Workers Builds instala las dependencias de `package-lock.json` antes del comando de compilación. Conserva el token administrado por Workers Builds y el Node.js predeterminado de la imagen. La ruta de salida `dist/` se configura en Wrangler y es independiente de **Root directory**. Mantén desactivadas las compilaciones de vista previa si solo se quiere publicar en el dominio principal. [Configuración de Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

## Código y dependencias

- Sitio estático de HTML, CSS y JavaScript nativo, con SVG y fotografías locales. Node.js y Wrangler son herramientas de compilación y verificación. El navegador recibe los archivos originales sin transformación.
- `tools/build.mjs` limpia `dist/` y copia una lista explícita de archivos públicos. Si se agrega un recurso local al sitio, inclúyelo en esa lista con el nombre y las mayúsculas exactas. La salida excluye documentación interna, configuración, dependencias, historial Git y archivos locales de credenciales.
- `/` sirve `index.html`. Los enlaces como `/#datos` y `/#participa` son anclas del documento. Los recursos se sirven bajo `/styles/`, `/scripts/` y `/assets/`. Las rutas inexistentes devuelven HTTP 404.
- Google Fonts carga Archivo Black y DM Sans. El mapa usa un iframe y enlaces de Google Maps mediante búsquedas públicas. La encuesta usa un iframe de Google Forms y ofrece un enlace alternativo. Google recibe las respuestas. El proyecto carece de API propia, backend, base de datos y claves para esos servicios. Las URLs de lectura del formulario y del mapa son públicas.
- `.gitignore` excluye `.env`, `.env.*`, `.dev.vars`, `.dev.vars.*`, cachés locales, `node_modules/`, `.wrangler/` y `dist/`. Las excepciones `.env.example` y `.dev.vars.example` son para plantillas sin valores reales. Si se incorporan credenciales en el futuro, guárdalas como secretos de Cloudflare y mantenlas fuera de los archivos servidos al navegador.

## Prueba local

Con Node.js 22 o posterior y npm, desde la raíz del proyecto ejecuta lo siguiente.

```sh
npm ci
npm run build
npx wrangler deploy --dry-run
npx wrangler dev --ip 127.0.0.1
```

`--dry-run` valida el empaquetado local. `wrangler dev` sirve la vista local en `http://127.0.0.1:8787`. Comprueba allí `/`, `/#participa`, `/styles/site.css`, `/scripts/sector-map.js` y `/assets/photos/APOSENTOS.jpg`. Una ruta inexistente y `/DEPLOYMENT.md` deben devolver 404. Comprueba el menú, el collage, el visor fotográfico, los temas y la apertura del mapa en escritorio y móvil. Para la encuesta, revisa el aviso de envío a Google, el iframe y el enlace alternativo sin enviar respuestas.

Se verificaron la instalación desde el lockfile, la compilación, el empaquetado simulado y las respuestas HTTP en Wrangler local. Los 16 archivos generados son idénticos a sus fuentes. En Chrome a 1440 y 390 px se comprobaron el menú, el collage, el visor, los temas y la configuración de los iframes. Las solicitudes a Google se bloquearon durante esta prueba y no se enviaron respuestas a la encuesta.

## Publicación futura en valelapena.gt

1. Resuelve los pendientes de identificación de responsables, financiamiento, finalidad, tratamiento de datos y permisos fotográficos descritos en [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md).
2. Confirma en GitHub que el repositorio sea privado y que `main` incluya la configuración y el lockfile. Autoriza a la aplicación de Cloudflare en GitHub para acceder a ese repositorio. [Integración de GitHub](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)
3. Activa `valelapena.gt` como zona de Cloudflare en la misma cuenta del Worker y completa la delegación de nameservers en el registrador según el panel. Conserva los registros DNS que ya usen otros servicios. Si hay un CNAME en el nombre que ocupará el Worker, resuelve el conflicto antes de continuar. `wrangler.toml` declara el dominio raíz como **Custom Domain** y desactiva `workers.dev` y las URLs de vista previa. Cloudflare gestiona el registro DNS y el certificado para ese dominio. [Dominios personalizados de Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
4. Selecciona **Save and Deploy** solo al autorizar el lanzamiento. El primer despliegue aplicará el dominio configurado y los siguientes cambios en `main` podrán publicarse automáticamente. Confirma el dominio y el estado del certificado en **Settings → Domains & Routes** y revisa el sitio por HTTPS. [Conexión y despliegue con Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)
