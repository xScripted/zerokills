# Zero Kills Esports

Web estática construida con Astro y Svelte, sin servidor ni base de datos.

## Desarrollo

Requiere Node.js 22.23.4 o superior (se recomienda una versión LTS).

```sh
npm ci
npm run dev
```

`npm run build` genera la web en `dist/`; `npm run preview` permite revisarla localmente.

## Contenido

Las noticias, los partidos, los jugadores y los clips se editan en `src/data/content.ts`. El repositorio original no incluía los datos de la base de datos, por lo que las listas están inicialmente vacías. Las imágenes y los vídeos locales pueden colocarse en `public/` y referenciarse con rutas como `/img/ejemplo.jpg`.

Cada noticia necesita un `id` y un `title` únicos y genera una página en `/noticia/<id>/<título>`. Su descripción es texto plano. Los cambios de contenido requieren una nueva compilación y despliegue. El antiguo panel de administración y la API ya no forman parte del proyecto.

## Despliegue en Vercel

Importa el repositorio en Vercel y selecciona Astro si no se detecta automáticamente. Usa `npm run build` como comando de compilación y `dist` como directorio de salida. No se necesita adaptador de servidor ni variables de entorno.
