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
    .replace(/(\s(?:href|src|poster|data-zoom)=")\/(?!\/)/g, `$1${up}`)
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

// llms-full.txt: texto limpo das páginas públicas, em Markdown, para agentes de IA
const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const toMd = (html) =>
  decode(
    html
      .replace(/<(script|style|svg|button|iframe)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<[^>]+aria-hidden="true"[^>]*>[\s\S]*?<\/(ul|div|span|i|b)>/gi, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n\n# $1\n\n')
      .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n\n## $1\n\n')
      .replace(/<(h3|h4|summary)[^>]*>([\s\S]*?)<\/\1>/gi, '\n\n### $2\n\n')
      .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '\n- $1')
      .replace(/<\/(p|div|section|article|header|figure)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .split('\n')
    .map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .filter((l, i, a) => l && !(l === '-' ) && !(l.startsWith('#') && a[i + 1] === undefined))
    .join('\n')
    .replace(/\n(?=#)/g, '\n\n')
    .replace(/(#[^\n]*)\n(?!\n)/g, '$1\n\n');
const full = built
  .filter((p) => !p.noindex && !p.canonical && p.path !== '/404.html')
  .sort((a, b) => ((a.priority ?? 0.6) < (b.priority ?? 0.6) ? 1 : -1))
  .map((p) => `---\n\nURL: ${SITE.url}${p.path}\nTítulo: ${p.title}\nResumo: ${p.description}\n\n${toMd(p.body)}`)
  .join('\n\n');
await writeFile(
  join(root, 'llms-full.txt'),
  `# Viskoo: conteúdo completo do site\n\n> Texto das páginas públicas de ${SITE.url}, sem menus nem rodapés. Fundada em 2012, em São Carlos/SP. Contato: WhatsApp ${SITE.phone} (${SITE.wa}).\n\n${full}\n`
);

// sitemap só com páginas indexáveis
const today = new Date().toISOString().slice(0, 10);
const urls = built
  .filter((p) => !p.noindex && !p.canonical && p.path !== '/404.html')
  .sort((a, b) => (a.priority ?? 0.6) < (b.priority ?? 0.6) ? 1 : -1)
  .map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${(p.priority ?? 0.6).toFixed(1)}</priority></url>`)
  .join('\n');
await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`\n${built.length} páginas geradas · sitemap.xml atualizado`);
