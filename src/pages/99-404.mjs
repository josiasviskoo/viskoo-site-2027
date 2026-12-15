import { SERVICES } from '../site.mjs';
import { hero, linkCards } from '../ui.mjs';
export default {
  path: '/404.html',
  noindex: true,
  title: 'Página não encontrada | Viskoo',
  description: 'O endereço acessado não existe ou mudou de lugar.',
  body: [
    hero({ eyebrow: '404', title: 'Essa página<br>mudou de lugar.', sub: 'O endereço não existe mais, mas o resultado continua aqui.', ctas: [{ label: 'Ir para o início', href: '/' }, { label: 'Ver serviços', href: '/produtos/' }] }),
    linkCards({ title: 'Talvez você procure:', groups: [{ items: SERVICES.filter((s) => ['/marketing/', '/anuncios/', '/site/', '/seo-geo/', '/white-label/', '/landing-page/'].includes(s.href)) }] }),
  ].join('\n'),
};
