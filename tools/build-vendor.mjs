// Copies three.js + the addons we use into vendor/three, and bundles the MIT-licensed
// procedural-animals library (just the species that live in this valley) into vendor/animals.
import fs from 'fs';
import path from 'path';
import { build } from 'esbuild';
const here = import.meta.dirname, nm = path.join(here, 'node_modules'), out = path.join(here, '../vendor');
export const SPECIES = ['rabbit', 'sheep', 'chicken', 'crow', 'frog', 'eagle', 'deer', 'bear', 'fox', 'goat', 'rat'];

const cp = (a, b) => { fs.mkdirSync(path.dirname(b), { recursive: true }); fs.copyFileSync(a, b); };
const T = path.join(nm, 'three');
await build({ entryPoints: [`${T}/build/three.module.js`], bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'inline', outfile: `${out}/three/three.module.min.js`, logLevel: 'info' });
cp(`${T}/LICENSE`, `${out}/three/LICENSE`);
// addons, following their relative imports
const seen = new Set();
const addon = (rel) => {
  if (seen.has(rel)) return; seen.add(rel);
  const src = fs.readFileSync(`${T}/examples/jsm/${rel}`, 'utf8');
  cp(`${T}/examples/jsm/${rel}`, `${out}/three/addons/${rel}`);
  for (const m of src.matchAll(/from\s+['"](\.[^'"]+)['"]/g)) addon(path.posix.join(path.posix.dirname(rel), m[1]));
};
['loaders/GLTFLoader.js', 'utils/BufferGeometryUtils.js', 'objects/Water.js', 'postprocessing/EffectComposer.js',
  'postprocessing/RenderPass.js', 'postprocessing/UnrealBloomPass.js', 'postprocessing/OutputPass.js', 'postprocessing/ShaderPass.js'].forEach(addon);

const A = path.join(nm, 'procedural-animals');
const subset = { name: 'species-subset', setup(b) {
  b.onLoad({ filter: /procedural-animals[\\/]src[\\/]registry\.js$/ }, (a) => {
    const s = fs.readFileSync(a.path, 'utf8').replace(/^  (\w+): \(\) => import\(.*\n/gm, (l, id) => (SPECIES.includes(id) ? l : ''));
    return { contents: s, loader: 'js' };
  });
} };
const common = { bundle: true, minify: true, target: 'es2022', plugins: [subset], legalComments: 'inline', logLevel: 'info' };
await build({ ...common, entryPoints: [`${A}/src/index.js`], format: 'esm', external: ['three'], outfile: `${out}/animals/procedural-animals.js` });
await build({ ...common, entryPoints: [`${A}/src/worker.js`], format: 'iife', nodePaths: [nm], outfile: `${out}/animals/animal-worker.js` });
cp(`${A}/LICENSE`, `${out}/animals/LICENSE`);
cp(`${nm}/@dgreenheck/ez-tree/LICENSE`, path.join(here, '../assets/trees/LICENSE-ez-tree'));
