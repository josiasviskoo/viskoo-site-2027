import { waPage } from '../site.mjs';
import { hero, linkCards, cta, band } from '../ui.mjs';
const w = (x) => waPage('SEO/GEO - Ofertas', x);

export default {
  path: '/seo-geo/ofertas/',
  priority: 0.5,
  crumb: '<a href="/seo-geo/">SEO/GEO</a><span>›</span>Ofertas',
  title: 'Ofertas de Marketing, SEO/GEO e Presença Digital | Viskoo',
  description: 'Mapa das ofertas da Viskoo por intenção de busca: marketing em São Carlos, SEO e GEO, SEO local, sites, landing pages, tráfego pago, social media, automação e agentes de IA.',
  body: [
    hero({ eyebrow: 'Mapa de ofertas', title: 'Cada busca,<br>uma resposta.', sub: 'Organizamos as ofertas pela intenção de quem procura. Escolha o que você precisa resolver.', ctas: [{ label: 'Organizar minha presença', href: w('quero organizar minha presença') }] }),
    linkCards({
      title: 'Páginas por intenção de busca.',
      groups: [{ items: [
        { tool: 'Marketing', name: 'Marketing em São Carlos', desc: 'Estratégia, aquisição, conversão e previsibilidade comercial para empresas locais.', href: '/marketing/' },
        { tool: 'SEO/GEO', name: 'SEO e GEO', desc: 'Conteúdo, arquitetura e sinais para Google e respostas de IA.', href: '/seo-geo/' },
        { tool: 'SEO local', name: 'Google Negócios', desc: 'Perfil no Google e presença para buscas em São Carlos e região.', href: '/google-negocios/' },
        { tool: 'Sites', name: 'Criação de sites', desc: 'Sites para empresas com estrutura para busca, WhatsApp e conversão.', href: '/site/' },
        { tool: 'Landing Page', name: 'Landing pages', desc: 'Páginas para campanhas, captação de leads e ofertas.', href: '/landing-page/' },
        { tool: 'Anúncios', name: 'Google Ads e Meta Ads', desc: 'Tráfego pago com mensuração, leitura de dados e otimização.', href: '/anuncios/' },
        { tool: 'Social Media', name: 'Social media', desc: 'Conteúdo e presença com estratégia comercial.', href: '/social-media/' },
        { tool: 'Automações', name: 'Automação de marketing', desc: 'Fluxos conectados para reduzir retrabalho.', href: '/automacoes/' },
        { tool: 'Agentes IA', name: 'Agentes de IA', desc: 'Atendimento, agenda, vendas e suporte com IA.', href: '/agentes-ia/' },
      ] }],
    }),
    band({
      kicker: 'Oferta de marketing não falta.',
      title: 'O que falta é saber <span class="ember">por onde começar</span>.',
      sub: 'Por isso tudo aqui parte de um diagnóstico, não de um pacote.',
    }),
    cta({ title: 'Não sabe por onde começar?', sub: 'O diagnóstico mostra qual peça falta primeiro.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }] }),
  ].join('\n'),
};
