// Bundle only the motion layer. The published site remains plain, static HTML.
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
process.chdir(root);
await mkdir('js/dist', {recursive:true});
const { outputFiles } = await build({
  entryPoints: ['src/motion.js','src/kinetic.js'],
  bundle:true, format:'esm', platform:'browser', target:'es2021', minify:true,
  splitting:true, outdir:'js/dist', write:false, legalComments:'none',
  banner:{js:'/*! Built from src/ by npm run build. See licenses.txt for third-party notices. */'}
});
for (const file of outputFiles) {
  // A new material also needs a fresh dynamic import on cached Pages sites.
  const output = file.text.replace('import("./kinetic.js")', 'import("./kinetic.js?v=20261220-ai1")');
  await writeFile(file.path, output);
  console.log(file.path.split(/[\\/]/).pop(), Math.round(gzipSync(file.contents).length/1024)+' KB gzip');
}
const deps=['three','motion','framer-motion','motion-dom','motion-utils'];
const licenses=await Promise.all(deps.map(async name => {
  const dir = 'node_modules/'+name+'/';
  const {version}=JSON.parse(await readFile(dir+'package.json','utf8'));
  return name+' '+version+'\n\n'+(await readFile(dir+(name==='three'?'LICENSE':'LICENSE.md'),'utf8')).trim();
}));
await writeFile('js/dist/licenses.txt',licenses.join('\n\n-----\n\n')+'\n');
