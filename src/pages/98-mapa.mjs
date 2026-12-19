// Mapa do site para conferência: lista todas as páginas, com link.
// Montado sozinho a partir de src/pages; páginas internas (fora do build) ficam na lista abaixo.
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
  pages.push({ g: f[0], href: p.path, name: p.crumb ? p.crumb.replace(/<[^>]+>/g, ' ').replace(/\s*›\s*/g, ' › ').replace(/\s+/g, ' ').trim() : p.title.split(' | ')[0], desc: p.path, tool: p.noindex ? 'Escondida do Google' : '' });
}
pages.forEach((p) => { if (p.href === '/') p.name = 'Home'; });

const INTERNAS = [
  { name: 'ATA de Reunião', href: '/ata/' },
  { name: 'Proposta Comercial', href: '/proposta/' },
  { name: 'Cadastro de cliente', href: '/cadastro/' },
  { name: 'Cadastros (admin)', href: '/cadastro/admin/' },
  { name: 'Assinatura', href: '/assinatura/' },
  { name: 'Quiz', href: '/quiz/' },
  { name: 'DNS', href: '/dns/' },
  { name: 'Briefing de site', href: '/site-briefing/' },
  { name: 'Raio-X do Site Ultra Rápido', href: '/site-ultra-rapido-briefing/raio-x-ultra-rapido.html' },
  { name: 'Painel de Performance (anúncios)', href: '/anuncios-saas/' },
];

export default {
  path: '/mapa/',
  noindex: true,
  ribbon: false,
  crumb: 'Mapa do site',
  title: 'Mapa do site | Viskoo',
  description: 'Todas as páginas do site da Viskoo, para conferência.',
  body: linkCards({
    eyebrow: 'Mapa do site',
    title: 'Todas as páginas.<br><span class="muted">Para conferir uma por uma.</span>',
    sub: 'Esta página não aparece no Google nem no menu. As marcadas como "Escondida do Google" também ficam fora das buscas.',
    groups: [
      ...GROUPS.map(([g, label]) => ({ label, items: pages.filter((p) => p.g === g) })).filter((x) => x.items.length),
      { label: 'Internas (uso da equipe, fora do build)', items: INTERNAS.map((x) => ({ ...x, desc: x.href, tool: 'Interna' })) },
    ],
  }),
};
