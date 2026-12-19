// Mapa do site para conferência: lista todas as páginas, com link.
// Montado sozinho a partir de src/pages. Público (link no rodapé): páginas internas da equipe não entram.
import { readdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { linkCards } from '../ui.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const files = (await readdir(here)).filter((f) => f.endsWith('.mjs') && !f.startsWith('98-') && !f.startsWith('99-')).sort();

const GROUPS = [
  ['0', 'Início'],
  ['1', 'Marketing e aquisição'],
  ['2', 'Sites, lojas e agências'],
  ['3', 'Tecnologia, IA e estrutura'],
  ['4', 'Produtos Viskoo'],
  ['5', 'Materiais e atalhos'],
  ['6', 'Legal'],
];

const pages = [];
for (const f of files) {
  const p = (await import(pathToFileURL(`${here}/${f}`).href)).default;
  pages.push({ g: f[0], href: p.path, name: p.crumb ? p.crumb.replace(/<[^>]+>/g, ' ').replace(/\s*›\s*/g, ' › ').replace(/\s+/g, ' ').trim() : p.title.split(' | ')[0], desc: p.path, tool: '' });
}
pages.forEach((p) => { if (p.href === '/') p.name = 'Home'; });


export default {
  path: '/mapa/',
  noindex: true,
  ribbon: false,
  crumb: 'Mapa do site',
  title: 'Mapa do site | Viskoo',
  description: 'Todas as páginas do site da Viskoo, para conferência.',
  body: linkCards({
    h: 'h1',
    eyebrow: 'Mapa do site',
    title: 'Todas as páginas.<br><span class="muted">Em um lugar só.</span>',
    sub: 'Tudo o que a Viskoo faz, em um lugar só.',
    groups: [
      ...GROUPS.map(([g, label]) => ({ label, items: pages.filter((p) => p.g === g) })).filter((x) => x.items.length),
    ],
  }),
};
