import { SITE, waPage } from '../site.mjs';
import { hero, pillarBand, features, split, plans, faq, cta, band } from '../ui.mjs';
const w = (x) => waPage('Landing Page', x);
const pl = (n) => ({ label: 'Falar sobre esse plano', href: w(`quero falar sobre o plano ${n}`) });

const features3 = {
  pronto: ['Template adaptado à identidade da marca', 'Copy a partir de briefing detalhado', 'Responsiva em todos os dispositivos', 'Formulário de captura de lead', 'Integração com WhatsApp'],
  exclusivo: ['Design 100% exclusivo', 'Copy estratégica com foco em conversão', 'Otimizada para velocidade', 'Formulário + WhatsApp + pixel', '2 rodadas de revisão', 'Integração com ferramenta de e-mail'],
  completa: ['Multi-seção com animações', 'Copy com storytelling', 'Sessão de fotos ou produção de vídeo', 'Pixel Meta + Google Tag Manager', '3 rodadas de revisão', 'Relatório de performance por 30 dias', 'Suporte técnico por 60 dias'],
};

export default {
  path: '/landing-page/',
  priority: 0.8,
  crumb: 'Landing Page',
  title: 'Landing Page para Campanhas e Leads | Viskoo',
  description: 'Landing pages focadas em conversão: uma oferta, uma página, uma ação. Para campanhas de tráfego pago, captação de leads e lançamentos.',
  waText: 'Olá! Estou na página Landing Page e gostaria de mais informações.',
  body: [
    hero({
      eyebrow: 'Landing Page',
      title: 'Visita que<br>vira contato.',
      sub: 'Uma oferta, uma página, uma ação. Sem menu, sem distração, sem desperdício da verba do anúncio.',
      ctas: [{ label: 'Ver os planos', href: '#planos' }, { label: 'Criar minha landing page', href: w('quero criar uma landing page') }],
    }),
    pillarBand('03', 'A página é onde o interesse vira decisão. Cada atrito custa venda.'),
    split({
      eyebrow: 'Conversão',
      title: 'Menos distração.<br><span class="muted">Mais ação.</span>',
      body: ['Oferta, prova, benefício e contato organizados em uma única jornada, alinhada ao anúncio que trouxe a pessoa.'],
      bullets: ['<strong>Campanha:</strong> mensagem alinhada ao público e à origem do tráfego', '<strong>Captação:</strong> estrutura para contatos mais qualificados', '<strong>Velocidade:</strong> simples de publicar, testar e otimizar'],
      img: '/assets/img/heroes/conversao.webp', alt: 'Funil de vidro com partículas convergindo para um ponto laranja', imgFit: 'contain',
    }),
    band({
      kicker: 'Página todo mundo faz.',
      title: 'O que falta é uma página que <span class="ember">leva a uma decisão</span>.',
      sub: 'Por isso cada bloco existe para tirar uma dúvida e aproximar o clique.',
    }),
    plans({
      tone: 'coal',
      title: 'Escolha o formato.',
      groups: [
        { label: 'Assinatura mensal', note: 'Mínimo de 3 meses. Hospedagem e ajustes inclusos enquanto a assinatura estiver ativa.', items: [
          { name: 'Layout Pronto', tag: 'Rápido e eficiente.', price: { gated: 'R$ 220' }, period: '/mês', cta: pl('Layout Pronto'), features: features3.pronto },
          { name: 'Layout Exclusivo', featured: true, tag: 'Feita do zero para a sua oferta.', price: { gated: 'R$ 370' }, period: '/mês', cta: pl('Layout Exclusivo'), features: features3.exclusivo },
          { name: 'One-Page Completa', tag: 'Para lançamentos e ofertas grandes.', price: { gated: 'R$ 600' }, period: '/mês', cta: pl('One-Page Completa'), features: features3.completa },
        ] },
        { label: 'Valor integral', note: 'Pagamento único: a página é sua.', items: [
          { name: 'Layout Pronto', tag: 'Rápido e eficiente.', price: { gated: 'R$ 900' }, period: 'pagamento único', cta: pl('Layout Pronto (valor integral)'), features: features3.pronto },
          { name: 'Layout Exclusivo', featured: true, tag: 'Feita do zero para a sua oferta.', price: { gated: 'R$ 1.500' }, period: 'pagamento único', cta: pl('Layout Exclusivo (valor integral)'), features: features3.exclusivo },
          { name: 'One-Page Completa', tag: 'Para lançamentos e ofertas grandes.', price: { gated: 'R$ 2.500' }, period: 'pagamento único', cta: pl('One-Page Completa (valor integral)'), features: features3.completa },
        ] },
      ],
    }),
    faq({ items: [
      { q: 'Landing page ou site?', a: 'Landing page para uma campanha ou oferta específica. Site para apresentar a empresa inteira. Muitas empresas precisam dos dois. Veja <a href="/site/">Sites</a>.' },
      { q: 'Vocês fazem o texto?', a: 'Sim. A copy parte de um briefing e, nos planos Exclusivo e Completa, é estratégica e focada em conversão.' },
      { q: 'Funciona com anúncios?', a: 'É para isso que ela existe. Pixel e tags configurados para medir cada conversão. Veja <a href="/anuncios/">Anúncios</a>.' },
    ] }),
    cta({ title: 'Uma página. Uma ação.', ctas: [{ label: 'Falar no WhatsApp', href: w('gostaria de mais informações') }, { label: 'Agendar diagnóstico', href: SITE.calendar }] }),
  ].join('\n'),
};
