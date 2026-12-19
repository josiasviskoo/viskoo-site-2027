// Gera o site estático: node src/build.mjs
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { page } from './layout.mjs';
import { SITE, YEARS } from './site.mjs';
import { SEARCH_TERMS } from './search-terms.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'src', 'pages');
const files = (await readdir(dir)).filter((f) => f.endsWith('.mjs')).sort();

// Caminhos relativos: o site funciona no servidor, em subpasta e aberto direto do disco.
// A 404 fica com caminhos absolutos porque é servida em qualquer endereço.
function relativize(html, path) {
  const depth = path.split('/').filter(Boolean).length;
  const up = depth ? '../'.repeat(depth) : './';
  return html
    .replace(/(\s(?:href|src|data-zoom)=")\/(?!\/)/g, `$1${up}`)
    .replace(/(\ssrcset=")([^"]*)"/g, (_, a, list) => `${a}${list.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`)
    .replace('<html lang="pt-BR">', `<html lang="pt-BR" data-root="${up}">`);
}

const built = [];
for (const f of files) {
  const mod = await import(pathToFileURL(join(dir, f)).href);
  const p = mod.default;
  const out = p.path === '/404.html' ? join(root, '404.html') : join(root, p.path, 'index.html');
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, p.path === '/404.html' ? page(p) : relativize(page(p), p.path));
  built.push(p);
  console.log('✓', p.path);
}

// índice da busca do menu: dicionário (search-terms.mjs) + páginas que ele não cobre
const strip = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const covered = new Set(SEARCH_TERMS.map((e) => e.u));
const index = [
  ...SEARCH_TERMS.map((e) => ({ c: e.kind, t: e.t, d: e.d, u: e.u, k: e.k.join('|') })),
  ...built
    .filter((p) => !p.noindex && !p.canonical && p.path !== '/404.html' && !covered.has(p.path))
    .map((p) => ({ c: 'Página', t: strip(p.crumb || p.title.split('|')[0]) || 'Início', d: p.description, u: p.path, k: '' })),
];
await writeFile(join(root, 'assets', 'js', 'search-index.js'), `window.VK_SEARCH=${JSON.stringify(index)};\n`);

// llms.txt: tempo de Viskoo (fundada em 2012) sempre atualizado
const llmsPath = join(root, 'llms.txt');
const llms = await readFile(llmsPath, 'utf8');
await writeFile(llmsPath, llms.replace(/fundada em 2012 e com mais de \d+ anos de experiência|com mais de \d+ anos de experiência/, `fundada em 2012 e com mais de ${YEARS} anos de experiência`));

// sitemap só com páginas indexáveis
const today = new Date().toISOString().slice(0, 10);
const urls = built
  .filter((p) => !p.noindex && !p.canonical && p.path !== '/404.html')
  .sort((a, b) => (a.priority ?? 0.6) < (b.priority ?? 0.6) ? 1 : -1)
  .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.6).toFixed(1)}</priority></url>`)
  .join('\n');
await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`\n${built.length} páginas geradas · sitemap.xml atualizado`);
