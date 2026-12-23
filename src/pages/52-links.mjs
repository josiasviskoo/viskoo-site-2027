import { SITE, BOOK_URL } from '../site.mjs';

const links = [
  { href: '/', t: 'O método OPlanoÚnico™', d: 'Como aplicamos na prática' },
  { href: BOOK_URL, t: 'Livro: Meu cliente sempre tem razão', d: 'Venda no WhatsApp · impresso e ebook' },
  { href: '/ebook/', t: 'Ebook OPlanoÚnico™', d: 'Para donos de negócio organizarem o marketing' },
  { href: '/anuncios/', t: 'Tráfego pago', d: 'Google e Meta com estrutura e vendas' },
  { href: '/aula-secreta/', t: 'Aula secreta', d: 'Para donos de negócio · tempo limitado' },
  { href: '/white-label/', t: 'Para agências', d: 'White label com IA' },
];

export default {
  path: '/links/',
  noindex: true,
  ribbon: false,
  bare: true,
  title: 'Links | Viskoo',
  description: 'Links da Viskoo: método OPlanoÚnico™, ebook, tráfego pago e aula secreta.',
  body: `
    <section class="links-page">
      <div class="links-card reveal">
        <img class="links-avatar" src="/marketing/assets/img/josias-viskoo-marketing-819x1024.png" alt="Josias Viskoo" width="96" height="96">
        <p class="links-handle">@josias.viskoo.mkt</p>
        <h1 class="links-title">Marketing precisa aparecer no seu faturamento.</h1>
        <p class="links-sub">Marketing estruturado para empresas que querem previsibilidade.</p>
        <ul class="links-list" role="list">${links
          .map((l) => `<li><a href="${l.href}"><strong>${l.t}</strong><span>${l.d}</span><i aria-hidden="true">›</i></a></li>`)
          .join('')}
        </ul>
        <a class="btn btn--primary btn--lg links-wa" href="${SITE.wa}?text=${encodeURIComponent('Olá! Vim pelos links do Instagram.')}" target="_blank" rel="noopener">Falar no WhatsApp</a>
        <p class="links-foot"><a href="/"><img src="/assets/img/viskoo-icon.svg" alt="Viskoo" width="22" height="22"></a></p>
      </div>
    </section>`,
};
