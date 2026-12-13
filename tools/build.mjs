import { copyFile, mkdir, rm } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const output = new URL('dist/', root);
const publicFiles = [
  'index.html',
  'styles/site.css',
  'styles/editorial.css',
  'scripts/alameda-scene.js',
  'scripts/editorial-motion.js',
  'scripts/sector-map.js',
  'assets/icons/chimaltenango.svg',
  'assets/icons/favicon.svg',
  'assets/photos/APOSENTOS.jpg',
  'assets/photos/alameda.png',
  'assets/photos/calle.png',
  'assets/photos/cruz.png',
  'assets/photos/fuente.png',
  'assets/photos/iglesia.png',
  'assets/photos/municipalidad.png',
  'assets/photos/piedra.png',
];

await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const destination = new URL(file, output);
  await mkdir(new URL('.', destination), { recursive: true });
  await copyFile(new URL(file, root), destination);
}

console.log('Recursos estáticos preparados en dist/.');
