import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Google Negócios', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

export default {
  path: '/google-negocios/',
  priority: 0.8,
  crumb: 'Google Negócios',
  title: 'Google Meu Negócio e SEO Local em São Carlos | Viskoo',
  description: 'Perfil no Google otimizado para ser encontrado por clientes perto de você: fotos, categorias, avaliações e posts com gestão mensal ou setup completo.',
  waText: 'Olá! Estou na página Google Negócios e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Google Negócios · SEO local',
      title: 'Primeiro no seu bairro.',
      sub: 'Quem procura “perto de mim” decide em minutos. Seu perfil precisa estar completo, confiável e no topo.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Otimizar meu perfil', href: w('quero otimizar meu perfil') }],
      img: '/assets/img/heroes/local.webp', alt: 'Pino de mapa em vidro laranja sobre ondas concêntricas',
    }),
    pillarBand('02', 'O perfil no Google é muitas vezes o primeiro contato. Ele precisa estar pronto para vender.'),
    features({
      eyebrow: 'Presença local',
      title: 'Mais contexto<br><span class="muted">para quem pesquisa.</span>',
      items: [
        { t: 'Perfil', d: 'Dados comerciais organizados, categorias certas e serviços cadastrados.' },
        { t: 'Confiança', d: 'Fotos, respostas e avaliações que tiram a dúvida antes da ligação.' },
        { t: 'Descoberta', d: 'Posts e atualizações frequentes para aparecer mais vezes no mapa.' },
      ],
    }),
    band({
      kicker: 'Perfil no Google todo mundo tem.',
      title: 'O que falta é ser <span class="ember">o escolhido de quem está perto</span>.',
      sub: 'Por isso a gente cuida de avaliações, fotos e posts para quem está por perto ligar para você.',
    }),
    plans({
      tone: 'coal',
      title: 'Sua empresa mais fácil de encontrar.',
      items: [
        { name: 'Setup Completo', badge: 'Comece por aqui', featured: true, tag: 'Perfil pronto para competir.', price: { gated: 'R$ 450' }, period: 'pagamento único', cta: pl('Setup Completo'), features: ['Criação ou recuperação do perfil verificado', 'Informações completas e otimizadas', 'Fotos profissionais cadastradas', 'Categorias e serviços configurados', 'Estratégia para captar avaliações', 'Post inaugural'] },
        { name: 'Gestão Mensal', tag: 'Presença ativa todo mês.', price: { gated: 'R$ 220' }, period: '/mês', cta: pl('Gestão Mensal'), features: ['4 posts mensais no perfil', 'Atualização de fotos e informações', 'Monitoramento e resposta a avaliações', 'Relatório mensal de visibilidade e cliques', 'Perguntas e respostas acompanhadas'] },
      ],
      note: 'Sem fidelidade na gestão mensal.',
    }),
    faq({ items: [
      { q: 'Meu perfil foi criado por outra pessoa. Dá para recuperar?', a: 'Sim. O Setup Completo inclui a recuperação do acesso e a verificação do perfil.' },
      { q: 'Vocês respondem as avaliações por mim?', a: 'Na Gestão Mensal, sim: monitoramos e respondemos, alinhados ao tom da sua marca.' },
      { q: 'Isso substitui o SEO do site?', a: 'Não. O perfil domina o mapa; o site domina a busca orgânica. Juntos são mais fortes. Veja <a href="/seo-geo/">SEO/GEO</a>.' },
    ] }),
    cta({ title: 'Seja encontrado por perto.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
