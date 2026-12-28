// Moldura comum de todas as páginas: <head>, navegação, rodapé.

import { SITE, wa, FOUNDED, BOOK_URL, VISKOO_SITES_URL } from './site.mjs';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const ICON_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M15.5 15.5 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

const col = (title, links, big = false) => `
          <div class="fly-col${big ? ' fly-col--big' : ''}">
            <h2 class="fly-title">${title}</h2>
            <ul role="list">${links.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
          </div>`;

const FLYOUTS = {
  metodo: [
    col('OPlanoÚnico™', [['Como funciona', '/#metodo'], ['Os 5 pilares', '/#pilares'], ['Marketing completo', '/marketing/'], ['Ebook do método', '/ebook/']], true),
    col('Os pilares', [['Mensagem Base', '/#pilares'], ['Base Receptiva', '/#pilares'], ['Ponto de Decisão', '/#pilares'], ['Aquisição Ativa', '/#pilares'], ['Painel de Decisão', '/#pilares']]),
    col('Comece por aqui', [['Agendar diagnóstico', SITE.calendar], ['Fazer o quiz', '/quiz/'], ['Aula secreta', '/aula-secreta/']]),
  ],
  posicionamento: [
    col('Posicionamento', [['Posicionamento exclusivo', '/#posicionamento'], ['Marca e percepção', '/branding/'], ['Marketing completo', '/marketing/']], true),
    col('Comece por aqui', [['Agendar diagnóstico', SITE.calendar], ['Fazer o quiz', '/quiz/']]),
  ],
  resultados: [
    col('Resultados', [['Casos reais', '/#resultados'], ['Experiência', '/#cases'], ['Josias Viskoo', '/#josias']], true),
    col('Na prática', [['+R$ 4 milhões em um projeto', '/#cases'], ['Leads qualificados toda semana', '/#resultados'], ['Mais de 10 anos de parceria', '/#cases']]),
  ],
  servicos: [
    col('Execução', [['Todos os serviços', '/produtos/'], ['Calculadora de orçamento', '/calculadora/'], ['Mapa de ofertas', '/seo-geo/ofertas/']], true),
    col('Atrair', [['Anúncios', '/anuncios/'], ['SEO/GEO', '/seo-geo/'], ['Google Negócios', '/google-negocios/'], ['Social Media', '/social-media/'], ['Produção', '/producao/']]),
    col('Converter', [['Sites', '/site/'], ['Site Ultra Rápido', '/site-ultra-rapido/'], ['Landing Page', '/landing-page/'], ['Loja Virtual', '/loja-virtual/']]),
    col('Escalar', [['CRM', '/crm/'], ['Agentes IA', '/agentes-ia/'], ['Automações', '/automacoes/'], ['Dashboard', '/dashboard/']]),
    col('Marca e produto', [['Branding', '/branding/'], ['UI/UX', '/ui-ux/'], ['Apps', '/apps/'], ['Viskoo TV', '/viskoo-tv/'], ['Hospedagem', '/hospedagem-web/']]),
  ],
  planos: [
    col('Planos', [['Estrutura Essencial', '/#planos'], ['Aceleração', '/#planos'], ['Performance Premium', '/#planos']], true),
    col('Monte o seu', [['Calculadora de orçamento', '/calculadora/'], ['Qual plano é para mim?', wa('Olá! Quero entender qual plano da Viskoo é para mim.')]]),
  ],
  agencias: [
    col('Para Agências', [['White Label', '/white-label/'], ['Viskoo Dashboard', '/dashboard/'], ['Viskoo Community', '/community/']], true),
    col('Parceria', [['Tráfego para parceiros', '/anuncios/#planos'], ['Falar com o Josias', wa('Olá! Tenho uma agência e quero saber mais sobre o modelo White Label.')]]),
  ],
  contato: [
    col('Fale com a Viskoo', [['WhatsApp', SITE.wa], ['Agendar diagnóstico', SITE.calendar]], true),
    col('Siga', [['Instagram', SITE.social.instagram], ['YouTube', SITE.social.youtube], ['LinkedIn', SITE.social.linkedin]]),
  ],
};

const NAV = [
  ['metodo', 'Método', '/#metodo'],
  ['posicionamento', 'Posicionamento', '/#posicionamento'],
  ['resultados', 'Resultados', '/#resultados'],
  ['servicos', 'Serviços', '/produtos/'],
  ['planos', 'Planos', '/#planos'],
  ['agencias', 'Para Agências', '/white-label/'],
  ['contato', 'Contato', SITE.wa],
];

const nav = () => `
  <nav class="gn" id="gn" aria-label="Global">
    <div class="gn-inner">
      <a class="gn-logo" href="/" aria-label="Viskoo, início"><img src="/assets/img/viskoo-icon.svg" alt="" width="22" height="22"></a>
      <ul class="gn-list" role="list">${NAV.map(([k, l, h]) => `
        <li class="gn-item" data-flyout="${k}"><a class="gn-link" href="${h}">${l}</a></li>`).join('')}
      </ul>
      <div class="gn-actions">
        <button class="gn-icon" id="gn-search-btn" aria-label="Buscar" data-flyout="busca">${ICON_SEARCH}</button>
        <a class="gn-cta" href="${SITE.calendar}" target="_blank" rel="noopener">Diagnóstico</a>
        <button class="gn-icon gn-burger" id="gn-burger" aria-label="Abrir menu" aria-expanded="false" aria-controls="gn-mobile"><span></span><span></span></button>
      </div>
    </div>
    <div class="gn-flyout" id="gn-flyout" aria-hidden="true">
      <div class="gn-flyout-inner">${Object.entries(FLYOUTS).map(([k, cols]) => `
        <section class="fly" data-panel="${k}">${cols.join('')}
        </section>`).join('')}
        <section class="fly fly--search" data-panel="busca">
          <div class="fly-search">${ICON_SEARCH}<input id="search-input" type="search" placeholder="Buscar em viskoo.com.br" autocomplete="off" aria-label="Buscar"></div>
          <h2 class="fly-title">Links rápidos</h2>
          <ul class="fly-quick" id="search-results" role="list"></ul>
        </section>
      </div>
    </div>
    <div class="gn-mobile" id="gn-mobile" aria-hidden="true">
      <ul role="list">${NAV.map(([, l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}
        <li><a class="gn-mobile-cta" href="${SITE.calendar}" target="_blank" rel="noopener">Agendar diagnóstico</a></li>
      </ul>
      <div class="gn-mobile-sub">
        <p>Serviços</p>
        <ul role="list">${[
          ['Anúncios', '/anuncios/'], ['SEO/GEO', '/seo-geo/'], ['Google Negócios', '/google-negocios/'], ['Social Media', '/social-media/'], ['Produção', '/producao/'],
          ['Sites', '/site/'], ['Site Ultra Rápido', '/site-ultra-rapido/'], ['Landing Page', '/landing-page/'], ['Loja Virtual', '/loja-virtual/'],
          ['CRM', '/crm/'], ['Agentes IA', '/agentes-ia/'], ['Automações', '/automacoes/'], ['Branding', '/branding/'],
          ['Calculadora', '/calculadora/'], ['Todos os serviços', '/produtos/'],
        ].map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>
      </div>
    </div>
  </nav>
  <div class="gn-curtain" id="gn-curtain"></div>`;

const fcol = (title, links) => `
        <div class="footer-col">
          <h3>${title}</h3>
          <ul role="list">${links.map(([l, h]) => `<li><a href="${h}"${h === BOOK_URL || h === VISKOO_SITES_URL ? ' target="_blank" rel="noopener"' : ''}>${l}</a></li>`).join('')}</ul>
        </div>`;

const footer = (crumb) => `
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-notes">
        <p>Os resultados exibidos são de clientes reais da Viskoo, com nomes e dados pessoais ocultados. Resultados variam conforme mercado, oferta e investimento.</p>
        <p>OPlanoÚnico™ é um método proprietário da Viskoo.</p>
      </div>
      ${crumb ? `<nav class="crumbs" aria-label="Você está em"><a href="/"><img src="/assets/img/viskoo-icon.svg" alt="Viskoo" width="14" height="14"></a><span>›</span>${crumb}</nav>` : ''}
      <nav class="footer-dir" aria-label="Diretório">${[
        fcol('Método', [['OPlanoÚnico™', '/#metodo'], ['Marketing completo', '/marketing/'], ['Posicionamento', '/#posicionamento'], ['Ebook', '/ebook/'], ['Livro', BOOK_URL], ['Aula secreta', '/aula-secreta/'], ['Quiz', '/quiz/']]),
        fcol('Atrair', [['Anúncios', '/anuncios/'], ['SEO/GEO', '/seo-geo/'], ['Google Negócios', '/google-negocios/'], ['Social Media', '/social-media/'], ['Produção', '/producao/'], ['Branding', '/branding/']]),
        fcol('Converter', [['Sites', '/site/'], ['Site Ultra Rápido', '/site-ultra-rapido/'], ['Site Express', '/site-institucional-express/'], ['Viskoo Sites', VISKOO_SITES_URL], ['Landing Page', '/landing-page/'], ['Loja Virtual', '/loja-virtual/'], ['E-commerce', '/e-commerce/'], ['UI/UX', '/ui-ux/']]),
        fcol('Escalar', [['CRM', '/crm/'], ['Agentes IA', '/agentes-ia/'], ['Automações', '/automacoes/'], ['Apps', '/apps/'], ['Viskoo TV', '/viskoo-tv/'], ['Hospedagem', '/hospedagem-web/']]),
        fcol('Viskoo', [['Todos os serviços', '/produtos/'], ['Calculadora', '/calculadora/'], ['White Label', '/white-label/'], ['Dashboard', '/dashboard/'], ['Community', '/community/'], ['WhatsApp ' + SITE.phoneDisplay, SITE.wa]]),
      ].join('')}
      </nav>
      <div class="footer-legal">
        <img class="footer-logo" src="/assets/img/viskoo-icon.svg" alt="Viskoo" width="18" height="18">
        <p>Copyright © <span id="year">2026</span> Viskoo. CNPJ ${SITE.cnpj}. Todos os direitos reservados.</p>
        <ul role="list"><li><a href="/termos-de-uso/">Termos de Uso</a></li><li><a href="/privacidade/">Privacidade</a></li><li><a href="/mapa/">Mapa do site</a></li></ul>
        <ul class="footer-social" role="list">${[
          ['Instagram', SITE.social.instagram], ['YouTube', SITE.social.youtube], ['LinkedIn', SITE.social.linkedin], ['Facebook', SITE.social.facebook],
        ].map(([l, h]) => `<li><a href="${h}" target="_blank" rel="noopener">${l}</a></li>`).join('')}</ul>
        <p class="footer-locale">${SITE.city}</p>
      </div>
    </div>
  </footer>`;

const pixel = `
  <script>
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init','${SITE.pixel}');fbq('track','PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${SITE.pixel}&ev=PageView&noscript=1" alt=""></noscript>`;


/* ---------------------------------------------------------
   Dados estruturados (JSON-LD), só com o que está visível na página.
   Grafo: empresa + fundador + site + página + trilha; e, quando a página tem,
   serviço e perguntas frequentes.
   --------------------------------------------------------- */
const strip = (h = '') => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const ORG = `${SITE.url}/#org`;
const PERSON = `${SITE.url}/#josias`;
const SITE_ID = `${SITE.url}/#website`;
const NO_SERVICE = new Set(['/', '/produtos/', '/seo-geo/ofertas/', '/mapa/', '/links/', '/calculadora/', '/privacidade/', '/termos-de-uso/', '/aula-secreta/', '/404.html']);

function jsonld(p, url, image) {
  const graph = [
    {
      '@type': 'ProfessionalService',
      '@id': ORG,
      name: 'Viskoo',
      legalName: 'Viskoo',
      description: 'Marketing de resultado em São Carlos/SP: entendimento do cliente, posicionamento exclusivo e aquisição previsível de clientes com o método OPlanoÚnico™.',
      url: `${SITE.url}/`,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/assets/img/viskoo-logo.png` },
      image,
      telephone: SITE.phone,
      taxID: SITE.cnpj,
      foundingDate: String(FOUNDED),
      founder: { '@id': PERSON },
      areaServed: [{ '@type': 'City', name: 'São Carlos' }, { '@type': 'State', name: 'São Paulo' }, { '@type': 'Country', name: 'Brasil' }],
      address: { '@type': 'PostalAddress', addressLocality: 'São Carlos', addressRegion: 'SP', addressCountry: 'BR' },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: SITE.phone, url: SITE.wa, availableLanguage: 'pt-BR' },
      knowsAbout: ['Marketing digital', 'Tráfego pago', 'Google Ads', 'Meta Ads', 'SEO', 'GEO', 'Criação de sites', 'Landing pages', 'Branding', 'CRM', 'Automação de marketing', 'Agentes de IA'],
      sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.youtube, SITE.social.facebook],
    },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: 'Josias Viskoo',
      jobTitle: 'Fundador e estrategista de marketing',
      worksFor: { '@id': ORG },
      image: `${SITE.url}/marketing/assets/img/josias-viskoo-marketing-819x1024.png`,
      sameAs: [SITE.social.instagramJosias, SITE.social.twitter],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${SITE.url}/`,
      name: 'Viskoo',
      inLanguage: 'pt-BR',
      publisher: { '@id': ORG },
    },
  ];
  if (p.path === '/404.html') return graph.slice(0, 1);

  // trilha: Início › (links do crumb) › página
  const crumbs = [{ name: 'Início', item: `${SITE.url}/` }];
  if (p.path !== '/') {
    const links = [...(p.crumb || '').matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)];
    links.forEach((m) => crumbs.push({ name: strip(m[2]), item: SITE.url + m[1] }));
    const last = strip((p.crumb || '').replace(/<a [^>]*>[^<]*<\/a>/g, '').replace(/›/g, '')) || p.title.split(' | ')[0];
    crumbs.push({ name: last, item: url });
  }
  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
  });

  graph.push({
    '@type': p.path === '/' ? ['WebPage', 'AboutPage'] : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: p.title,
    description: p.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    primaryImageOfPage: { '@type': 'ImageObject', url: image },
  });

  // serviço: páginas de produto e serviço
  if (!NO_SERVICE.has(p.path) && (p.service || /class="(band|plans)/.test(p.body))) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: crumbs[crumbs.length - 1].name,
      description: p.description,
      url,
      provider: { '@id': ORG },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      availableChannel: { '@type': 'ServiceChannel', serviceUrl: url, servicePhone: SITE.phone },
    });
  }

  // perguntas frequentes visíveis na página
  const faqs = [...p.body.matchAll(/<summary>([\s\S]*?)<span class="faq-x"[\s\S]*?<div class="faq-a">([\s\S]*?)<\/div>/g)];
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((m) => ({ '@type': 'Question', name: strip(m[1]), acceptedAnswer: { '@type': 'Answer', text: strip(m[2]) } })),
    });
  }
  return [{ '@context': 'https://schema.org', '@graph': [...graph, ...(p.jsonld || [])] }];
}

/**
 * Página completa.
 * @param {object} p  path, title, description, image, noindex, crumb, waText, body, jsonld, ribbon, scripts, styles, service (força o schema Service), imageAlt
 */
export function page(p) {
  // Modo apresentação: páginas de produto e serviço (as que têm a faixa de destaque)
  const present = p.present ?? (!p.bare && /class="band"/.test(p.body));
  const url = SITE.url + p.path;
  const image = SITE.url + (p.image || '/assets/img/og-viskoo.jpg');
  const ld = jsonld(p, url, image);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}">
  ${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${p.canonical ? SITE.url + p.canonical : url}">`}
  <meta name="theme-color" content="#000000">
  <meta name="color-scheme" content="dark">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="Viskoo">
  <meta property="og:title" content="${esc(p.ogTitle || p.title)}">
  <meta property="og:description" content="${esc(p.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:secure_url" content="${image}">${p.image ? '' : `
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">`}
  <meta property="og:image:alt" content="${esc(p.imageAlt || 'Josias Viskoo e o logo da Viskoo')}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" href="/assets/img/viskoo-icon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/dm-sans-300-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/css/fonts.css">
  <link rel="stylesheet" href="/assets/css/tokens.css">
  <link rel="stylesheet" href="/assets/css/main.css">
  <link rel="stylesheet" href="/assets/css/pages.css">${present ? '\n  <link rel="stylesheet" href="/assets/css/apresentacao.css">' : ''}${[].concat(p.styles || []).map((href) => `\n  <link rel="stylesheet" href="${href}">`).join('')}
  <script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>${pixel}
</head>
<body${p.bodyClass ? ` class="${p.bodyClass}"` : ''}>
${p.bare ? '' : nav()}

  <main id="main">${p.ribbon === false || p.bare ? '' : `
    <div class="ribbon"><p>${p.ribbon || `Descubra onde o seu marketing está perdendo vendas. <a href="${SITE.calendar}" target="_blank" rel="noopener">Agende seu diagnóstico <span aria-hidden="true">›</span></a>`}</p></div>`}
${p.body}${present ? `
    <div class="present-launch"><button class="present-btn" type="button" data-present><span class="present-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg></span>Assistir página</button></div>` : ''}
  </main>
${p.bare ? '' : footer(p.crumb)}
${p.bare ? '' : `
  <a class="wa-float" href="${wa(p.waText || 'Olá! Vim pelo site da Viskoo e gostaria de mais informações.')}" target="_blank" rel="noopener" aria-label="Conversar no WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>
  </a>`}
  <div class="lightbox" id="lightbox" hidden><button class="lightbox-x" aria-label="Fechar">×</button><img alt=""></div>

  <script src="/assets/js/planos-gate.js"></script>
  <script src="/assets/js/search-index.js" defer></script>
  <script src="/assets/js/main.js" defer></script>${present ? '\n  <script src="/assets/js/apresentacao.js" defer></script>' : ''}${[].concat(p.scripts || []).map((src) => `\n  <script src="${src}" defer></script>`).join('')}
</body>
</html>
`;
}
